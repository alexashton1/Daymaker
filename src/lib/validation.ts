import { z } from "zod";

export const RESERVED_SLUGS = new Set([
  "app", "api", "auth", "login", "logout", "signup", "admin", "tools", "r", "p", "legal",
  "privacy", "terms", "pricing", "billing", "webhook", "about", "help", "support", "blog", "settings", "static",
  "daymaker", "www", "mail", "dashboard", "account", "favicon-ico", "robots-txt", "sitemap-xml",
]);

/** Turn a business name into a suggested page address, e.g. "Brightside Cleaning Ltd" -> "brightside-cleaning-ltd". */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40)
    .replace(/-+$/g, "");
}

export function isValidSlug(slug: string): boolean {
  return /^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$/.test(slug) && !RESERVED_SLUGS.has(slug);
}

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Keep this under ${max} characters`)
    .transform((v) => (v === "" ? null : v));

const phone = z
  .string()
  .trim()
  .max(30)
  .refine((v) => v === "" || /^[+0-9 ()-]{6,30}$/.test(v), "Enter a phone number using digits, spaces or +")
  .transform((v) => (v === "" ? null : v));

export const businessSchema = z.object({
  name: z.string().trim().min(2, "Enter your business name").max(80),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .refine(isValidSlug, "Use 3-40 lowercase letters, numbers or dashes (and not a reserved word)"),
  services: optionalText(120),
  area: optionalText(80),
  phone,
  whatsapp: phone,
  instagram: optionalText(60).transform((v) => (v ? v.replace(/^@/, "") : v)),
  google_review_url: z
    .string()
    .trim()
    .max(500)
    .refine((v) => v === "" || /^https:\/\/\S+$/.test(v), "This should be a link starting with https://")
    .transform((v) => (v === "" ? null : v)),
  brand_color: z
    .string()
    .trim()
    .regex(/^#[0-9A-Fa-f]{6}$/, "Pick a colour")
    .default("#0E3B43"),
});

export const jobSchema = z.object({
  title: z.string().trim().min(2, "Give the job a short title").max(80),
  caption: optionalText(600),
  location: optionalText(60),
  before_path: z.string().min(10).max(200),
  after_path: z.string().min(10).max(200),
  consent: z.literal("on", { message: "Please confirm the customer is happy for the photos to be shared" }),
});

export const reviewSchema = z.object({
  token: z.string().min(10).max(64),
  author: z.string().trim().min(1, "Add your name").max(60),
  rating: z.coerce.number().int().min(1, "Pick a star rating").max(5),
  body: z.string().trim().min(2, "Write a few words").max(800),
});

export const quoteSchema = z.object({
  slug: z.string().trim().min(3).max(40),
  name: z.string().trim().min(1, "Add your name").max(80),
  contact: z.string().trim().min(3, "Add a phone number or email").max(120),
  message: z.string().trim().max(1000).optional().default(""),
  // honeypot: real people leave this empty
  website: z.string().max(0).optional().default(""),
});

export function firstError(error: z.ZodError): string {
  return error.issues[0]?.message ?? "Please check the form";
}

/** Phone numbers for wa.me must be digits only, in international format. UK 07... becomes 447... */
export function whatsappNumber(raw: string | null | undefined): string | null {
  if (!raw) return null;
  let digits = raw.replace(/[^0-9+]/g, "");
  if (digits.startsWith("+")) digits = digits.slice(1);
  else if (digits.startsWith("00")) digits = digits.slice(2);
  else if (digits.startsWith("0")) digits = "44" + digits.slice(1);
  return /^[0-9]{8,15}$/.test(digits) ? digits : null;
}
