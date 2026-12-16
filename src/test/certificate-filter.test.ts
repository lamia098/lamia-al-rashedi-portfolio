import { describe, expect, it } from "vitest";

import { certificates, filterCertificates } from "@/data/portfolio";

describe("certificate search", () => {
  it("shows every certificate when the search is empty", () => {
    expect(filterCertificates(certificates, "  ")).toHaveLength(certificates.length);
  });

  it("filters certificates by name, ignoring upper and lower case", () => {
    const found = filterCertificates(certificates, "GITHUB");

    expect(found.length).toBeGreaterThan(0);
    expect(found.length).toBeLessThan(certificates.length);
    for (const certificate of found) {
      expect(JSON.stringify([certificate.title, certificate.issuer]).toLowerCase()).toContain(
        "github",
      );
    }
  });

  it("shows nothing when no certificate matches", () => {
    expect(filterCertificates(certificates, "zzzz-no-such-certificate")).toEqual([]);
  });
});
