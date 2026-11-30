import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import http from "node:http";

vi.mock("server-only", () => ({}));

let received: { path: string; body: Record<string, unknown> }[] = [];
let server: http.Server;

beforeAll(async () => {
  server = http.createServer((req, res) => {
    let raw = "";
    req.on("data", (c) => (raw += c));
    req.on("end", () => {
      received.push({ path: req.url ?? "", body: JSON.parse(raw || "{}") });
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ id: "test-email-id" }));
    });
  });
  await new Promise<void>((r) => server.listen(0, r));
  const { port } = server.address() as { port: number };
  process.env.RESEND_BASE_URL = `http://127.0.0.1:${port}`;
});

afterAll(() => {
  server.close();
  delete process.env.RESEND_API_KEY;
});

describe("email templates", () => {
  it("escapes anything a customer types", async () => {
    const { quoteRequestEmail } = await import("@/lib/email");
    const email = quoteRequestEmail({ businessName: "Bright", name: "<script>x</script>", contact: "a@b.co", message: "<img src=x onerror=alert(1)>" });
    expect(email.html).not.toContain("<script>");
    expect(email.html).not.toContain("<img");
    expect(email.html).toContain("&lt;script&gt;");
    expect(email.replyTo).toBe("a@b.co");
  });

  it("links phone numbers and doesn't set reply-to for them", async () => {
    const { quoteRequestEmail } = await import("@/lib/email");
    const email = quoteRequestEmail({ businessName: "Bright", name: "Gareth", contact: "07700 900456", message: null });
    expect(email.html).toContain('href="tel:07700900456"');
    expect(email.replyTo).toBeUndefined();
  });

  it("shows the star rating in review emails", async () => {
    const { newReviewEmail } = await import("@/lib/email");
    const email = newReviewEmail({ businessName: "Bright", author: "Priya", rating: 4, body: "Great", slug: "bright" });
    expect(email.subject).toBe("New 4-star review from Priya");
    expect(email.html).toContain("★★★★☆");
  });
});

describe("sendEmail", () => {
  it("skips quietly without an API key", async () => {
    delete process.env.RESEND_API_KEY;
    const { sendEmail } = await import("@/lib/email");
    expect(await sendEmail({ to: "x@y.co", subject: "s", html: "h", text: "t" })).toEqual({ sent: false });
  });

  it("sends through Resend when a key is set", async () => {
    process.env.RESEND_API_KEY = "re_test_key";
    received = [];
    const { sendEmail } = await import("@/lib/email");
    const result = await sendEmail({ to: "owner@example.com", subject: "Hello", html: "<p>Hi</p>", text: "Hi", replyTo: "c@d.co" });
    expect(result).toEqual({ sent: true });
    expect(received).toHaveLength(1);
    expect(received[0].path).toBe("/emails");
    expect(received[0].body).toMatchObject({ to: "owner@example.com", subject: "Hello", reply_to: "c@d.co" });
  });
});
