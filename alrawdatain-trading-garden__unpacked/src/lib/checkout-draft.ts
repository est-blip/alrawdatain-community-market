export const CHECKOUT_DRAFT_KEY = "rawdatain-checkout-draft";
export type CheckoutDraft = {
  customer: string;
  phone: string;
  area: string;
  address: { block: string; street: string; house: string; notes: string };
};
