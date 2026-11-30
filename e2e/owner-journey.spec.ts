import { expect, test } from "@playwright/test";
import { makePhoto, signIn } from "./helpers";

test("owner signs up, publishes a job, gets a review and a quote request", async ({ page, browser }, info) => {
  const id = `${info.project.name}${Date.now().toString(36)}`;
  const email = `owner-${id}@example.com`;
  const slug = `test-${id}`.slice(0, 40);

  // Sign up with a one-time code
  await signIn(page, email);
  await expect(page).toHaveURL(/\/app\/setup/);

  // Set up the business
  await page.getByLabel("Business name").fill("Brightside Exterior Cleaning");
  await page.getByLabel("Your page address").fill(slug);
  await page.getByLabel("What you do").fill("Driveways, patios and roofs");
  await page.getByLabel("Area you cover").fill("Leeds");
  await page.getByLabel("WhatsApp number").fill("07700 900123");
  await page.getByRole("button", { name: "Create my page" }).click();
  await expect(page.getByText("Your page is live.")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Get your page working" })).toBeVisible();
  await expect(page.getByText("1 of 5")).toBeVisible();

  // Add a job
  await page.getByRole("link", { name: "Add a job" }).click();
  await page.getByLabel("Before photo").setInputFiles({ name: "before.jpg", mimeType: "image/jpeg", buffer: await makePhoto(page, "#555544") });
  await expect(page.getByText("Before ✓")).toBeVisible();
  await page.getByLabel("After photo").setInputFiles({ name: "after.jpg", mimeType: "image/jpeg", buffer: await makePhoto(page, "#ddd7c8") });
  await expect(page.getByText("After ✓")).toBeVisible();
  await page.getByRole("button", { name: "Driveway clean" }).click();
  await page.getByLabel("Where?").fill("Headingley");
  await page.getByRole("button", { name: "Write it for me" }).click();
  await expect(page.getByLabel("Caption")).toHaveValue(/Driveway clean in Headingley/);

  // Consent is required
  await page.getByRole("button", { name: "Publish to my page" }).click();
  await expect(page).toHaveURL(/\/app\/jobs\/new/);
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Publish to my page" }).click();
  await expect(page.getByText("Live on your page.")).toBeVisible();

  // Fix a typo in the caption
  await page.getByText("Edit details").click();
  await page.getByLabel("Caption", { exact: true }).fill("Moss gone, joints re-sanded. Looks brand new.");
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByText("Saved. Your page is updated.")).toBeVisible();

  // The video maker loads
  await expect(page.getByRole("button", { name: /Make my video/ })).toBeEnabled({ timeout: 15_000 });

  // Create a review link
  await page.getByLabel("Customer's first name (optional)").fill("Priya");
  await page.getByRole("button", { name: "Create review link" }).click();
  const message = await page.locator("p", { hasText: "would you mind leaving a quick review" }).textContent();
  const reviewUrl = message!.match(/https?:\/\/\S+\/r\/[A-Za-z0-9_-]+/)![0];

  // Customer leaves a review (fresh browser, signed out)
  const customer = await browser.newContext();
  const cpage = await customer.newPage();
  await cpage.goto(reviewUrl);
  await expect(cpage.getByRole("heading", { name: "How did we do?" })).toBeVisible();
  await cpage.locator("label", { hasText: "5 stars" }).click();
  await expect(cpage.getByRole("radio", { name: "5 stars" })).toBeChecked();
  await cpage.getByLabel("Your review").fill("Driveway looks brand new. On time and tidy.");
  await expect(cpage.getByLabel("Your name, as shown on the review")).toHaveValue("Priya");
  await cpage.getByRole("button", { name: "Post my review" }).click();
  await expect(cpage.getByText("Thank you!")).toBeVisible();

  // The link can't be reused
  await cpage.goto(reviewUrl);
  await expect(cpage.getByRole("heading", { name: /Already done/ })).toBeVisible();

  // Public page shows the job and review, and takes a quote request
  await cpage.goto(`/${slug}`);
  await expect(cpage.getByRole("heading", { name: "Brightside Exterior Cleaning" })).toBeVisible();
  await expect(cpage.getByRole("heading", { name: "Driveway clean" })).toBeVisible();
  await expect(cpage.getByText("Driveway looks brand new.")).toBeVisible();
  await expect(cpage.getByText("Moss gone, joints re-sanded. Looks brand new.")).toBeVisible();
  await expect(cpage.getByRole("link", { name: "WhatsApp" })).toHaveAttribute("href", /wa\.me\/447700900123/);
  await expect(cpage.getByRole("link", { name: /Made with DAYMAKER/ })).toBeVisible();
  await cpage.getByLabel("Your name").fill("Gareth");
  await cpage.getByLabel("Phone or email").fill("07700 900456");
  await cpage.getByLabel("What do you need? (optional)").fill("Patio clean please");
  await cpage.getByRole("button", { name: "Send request" }).click();
  await expect(cpage.getByText(/Your request has been sent/)).toBeVisible();
  await customer.close();

  // Owner sees it all on the dashboard
  await page.goto("/app");
  await expect(page.getByText("Gareth")).toBeVisible();
  await expect(page.getByText("Patio clean please")).toBeVisible();
  await expect(page.getByText("Driveway looks brand new.")).toBeVisible();

  // Checklist moved on (job added + review asked)
  await expect(page.getByText(/[3-5] of 5/)).toBeVisible();

  // Plan page works without payment keys
  await page.goto("/app/billing");
  await expect(page.getByText("Pro is coming soon")).toBeVisible();

  // Email settings toggle
  await page.goto("/app/settings");
  await page.getByLabel("Email me when someone asks for a quote or leaves a review").uncheck();
  await page.getByRole("button", { name: "Save email settings" }).click();
  await expect(page.getByText("Saved. Emails are off.")).toBeVisible();

  // Export works
  const exported = await page.request.get("/app/export");
  expect(exported.ok()).toBeTruthy();
  const data = await exported.json();
  expect(data.business.slug).toBe(slug);
  expect(data.jobs).toHaveLength(1);

  // Delete the account and everything goes
  await page.goto("/app/settings");
  await page.getByLabel("Type DELETE to confirm").fill("DELETE");
  await page.getByRole("button", { name: "Delete everything" }).click();
  await expect(page.getByText("Your account and everything in it has been deleted.")).toBeVisible();
  const gone = await page.goto(`/${slug}`);
  expect(gone?.status()).toBe(404);
});

test("signed-out visitors cannot open the dashboard", async ({ page }) => {
  await page.goto("/app");
  await expect(page).toHaveURL(/\/login/);
});

test("landing page and free tool load", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Your best work/ })).toBeVisible();
  await page.goto("/pricing");
  await expect(page.getByRole("heading", { name: "Simple pricing" })).toBeVisible();
  await page.goto("/tools/before-after-video");
  await page.getByLabel("Before photo").setInputFiles({ name: "b.jpg", mimeType: "image/jpeg", buffer: await makePhoto(page, "#333333") });
  await page.getByLabel("After photo").setInputFiles({ name: "a.jpg", mimeType: "image/jpeg", buffer: await makePhoto(page, "#eeeeee") });
  await expect(page.getByRole("button", { name: /Make my video/ })).toBeEnabled({ timeout: 15_000 });
});
