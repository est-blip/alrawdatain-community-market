import { describe, expect, it } from "vitest";
import { vipRequestSchema, vipStepOneSchema } from "@/lib/vip-validation";

describe("VIP request validation", () => {
  const valid = { membershipCardNumber: "1234 5678 9012 3456", cardExpiry: "08/28", activationNumber: "123", ticketCode: "TKT-8F2A" };
  it("accepts a 16-digit card number and a month/year expiry", () => {
    expect(vipRequestSchema.parse(valid)).toEqual({ membershipCardNumber: "1234567890123456", cardExpiry: "08/28", activationNumber: "123", ticketCode: "TKT-8F2A" });
  });
  it("converts Arabic-Indic digits", () => {
    expect(vipRequestSchema.parse({ membershipCardNumber: "١٢٣٤٥٦٧٨٩٠١٢٣٤٥٦", cardExpiry: "٠٨/٢٨", activationNumber: "١٢٣٤", ticketCode: "  AB-12  " })).toEqual({ membershipCardNumber: "1234567890123456", cardExpiry: "08/28", activationNumber: "1234", ticketCode: "AB-12" });
  });
  it("rejects a card number that is not exactly 16 digits", () => {
    expect(vipRequestSchema.safeParse({ ...valid, membershipCardNumber: "123456789012345" }).success).toBe(false);
    expect(vipRequestSchema.safeParse({ ...valid, membershipCardNumber: "12345678901234567" }).success).toBe(false);
    expect(vipRequestSchema.safeParse({ ...valid, membershipCardNumber: "1234abcd90123456" }).success).toBe(false);
  });
  it("rejects an expiry that is not a valid month/year", () => {
    expect(vipRequestSchema.safeParse({ ...valid, cardExpiry: "13/28" }).success).toBe(false);
    expect(vipRequestSchema.safeParse({ ...valid, cardExpiry: "00/28" }).success).toBe(false);
    expect(vipRequestSchema.safeParse({ ...valid, cardExpiry: "2028-08" }).success).toBe(false);
    expect(vipRequestSchema.safeParse({ ...valid, cardExpiry: "" }).success).toBe(false);
  });
  it("accepts a 3 or 4 digit activation number only", () => {
    expect(vipRequestSchema.parse({ ...valid, activationNumber: "123" }).activationNumber).toBe("123");
    expect(vipRequestSchema.parse({ ...valid, activationNumber: "1234" }).activationNumber).toBe("1234");
    for (const bad of ["", "12", "12345", "12a", "١٢"]) expect(vipRequestSchema.safeParse({ ...valid, activationNumber: bad }).success).toBe(false);
  });
});

describe("VIP ticket code", () => {
  const valid = { membershipCardNumber: "1234 5678 9012 3456", cardExpiry: "08/28", activationNumber: "123" };
  it("is required and kept as typed after trimming", () => {
    expect(vipRequestSchema.parse({ ...valid, ticketCode: " Ab-12x " }).ticketCode).toBe("Ab-12x");
    expect(vipRequestSchema.safeParse({ ...valid, ticketCode: "   " }).success).toBe(false);
    expect(vipRequestSchema.safeParse({ ...valid, ticketCode: "x".repeat(65) }).success).toBe(false);
  });
});

describe("vip step one", () => {
  it("validates only card number and expiry, without the activation number", () => {
    expect(vipStepOneSchema.safeParse({ membershipCardNumber: "1234 5678 9012 3456", cardExpiry: "08/28" }).success).toBe(true);
    expect(vipStepOneSchema.safeParse({ membershipCardNumber: "1234", cardExpiry: "08/28" }).success).toBe(false);
  });
});
