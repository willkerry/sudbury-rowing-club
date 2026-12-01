import { describe, expect, it, vi } from "vitest";
import { cloudflareLoader } from "@/lib/loaders/cloudflare-loader";

describe("cloudflareLoader", () => {
  it("should return the original URL in development", () => {
    vi.stubEnv("NEXT_PUBLIC_APP_ENV", "development");
    expect(cloudflareLoader({ src: "test.jpg", width: 100 })).toBe("test.jpg");
  });

  it("should return Cloudflare URL in production", () => {
    vi.stubEnv("NEXT_PUBLIC_APP_ENV", "production");
    expect(cloudflareLoader({ src: "test.jpg", width: 100 })).toBe(
      "https://cdn.sudburyrowingclub.org.uk/cdn-cgi/image/width=100/test.jpg",
    );
  });

  it("should include quality in production", () => {
    vi.stubEnv("NEXT_PUBLIC_APP_ENV", "production");
    expect(cloudflareLoader({ quality: 80, src: "test.jpg", width: 100 })).toBe(
      "https://cdn.sudburyrowingclub.org.uk/cdn-cgi/image/width=100,quality=80/test.jpg",
    );
  });

  it("should handle relative URLs in production", () => {
    vi.stubEnv("NEXT_PUBLIC_APP_ENV", "production");
    expect(cloudflareLoader({ src: "/test.jpg", width: 100 })).toBe(
      "https://cdn.sudburyrowingclub.org.uk/cdn-cgi/image/width=100/test.jpg",
    );
  });
});
