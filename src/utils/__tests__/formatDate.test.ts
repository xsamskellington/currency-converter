import { formatLastUpdated } from "@/utils/formatDate";

describe("formatLastUpdated", () => {
  it("formats a date string correctly", () => {
    const result = formatLastUpdated("2024-01-15");
    expect(result).toContain("Jan");
    expect(result).toContain("15");
    expect(result).toContain("2024");
    expect(result).toContain("UTC");
  });

  it("formats different months correctly", () => {
    expect(formatLastUpdated("2024-06-01")).toContain("Jun");
    expect(formatLastUpdated("2024-12-31")).toContain("Dec");
  });
});
