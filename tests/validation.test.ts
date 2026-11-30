import { describe, expect, it } from "vitest";
import { businessSchema, isValidSlug, quoteSchema, slugify, whatsappNumber } from "@/lib/validation";

describe("slugify", () => {
  it("makes a clean page address from a business name", () => {
    expect(slugify("Brightside Exterior Cleaning Ltd")).toBe("brightside-exterior-cleaning-ltd");
    expect(slugify("  Jo's Dogs & Grooming!! ")).toBe("jo-s-dogs-and-grooming");
    expect(slugify("Café Crème")).toBe("cafe-creme");
  });
  it("caps the length at 40 characters without a trailing dash", () => {
    const s = slugify("a".repeat(39) + " b");
    expect(s.length).toBeLessThanOrEqual(40);
    expect(s.endsWith("-")).toBe(false);
  });
});

describe("isValidSlug", () => {
  it("accepts normal addresses", () => {
    expect(isValidSlug("brightside")).toBe(true);
    expect(isValidSlug("leeds-cleaning-2")).toBe(true);
  });
  it("rejects reserved words, bad characters and bad lengths", () => {
    for (const bad of ["app", "admin", "login", "ab", "-start", "end-", "UPPER", "has space", "a".repeat(41)]) {
      expect(isValidSlug(bad)).toBe(false);
    }
  });
});

describe("whatsappNumber", () => {
  it("converts UK mobile numbers to international format", () => {
    expect(whatsappNumber("07700 900123")).toBe("447700900123");
    expect(whatsappNumber("+44 7700 900123")).toBe("447700900123");
    expect(whatsappNumber("0044 7700 900123")).toBe("447700900123");
  });
  it("rejects nonsense", () => {
    expect(whatsappNumber("hello")).toBeNull();
    expect(whatsappNumber("")).toBeNull();
    expect(whatsappNumber(null)).toBeNull();
  });
});

describe("businessSchema", () => {
  const base = {
    name: "Brightside",
    slug: "brightside",
    services: "",
    area: "",
    phone: "",
    whatsapp: "",
    instagram: "@bright",
    google_review_url: "",
    brand_color: "#0E3B43",
  };
  it("turns empty optional fields into null and strips @ from Instagram", () => {
    const parsed = businessSchema.parse(base);
    expect(parsed.services).toBeNull();
    expect(parsed.instagram).toBe("bright");
  });
  it("only accepts https review links", () => {
    expect(businessSchema.safeParse({ ...base, google_review_url: "javascript:alert(1)" }).success).toBe(false);
    expect(businessSchema.safeParse({ ...base, google_review_url: "https://g.page/r/abc" }).success).toBe(true);
  });
  it("rejects invalid colours", () => {
    expect(businessSchema.safeParse({ ...base, brand_color: "red;background:url(x)" }).success).toBe(false);
  });
});

describe("quoteSchema", () => {
  it("rejects bots that fill the hidden field", () => {
    expect(quoteSchema.safeParse({ slug: "abc", name: "A", contact: "0770", website: "spam" }).success).toBe(false);
  });
});
