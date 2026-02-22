import { CompanyInfo, BankDetails } from "./types";

export const COMPANY: CompanyInfo = {
  name: "ZAF BAT",
  tagline: "Elegance, Expertise, Excellence",
  address: "Avenue des Champs-Élysées, 75008",
  city: "Paris",
  country: "France",
  phone: "+33 6 12 34 56 78",
  email: "contact@zafbat.com",
  website: "www.zafbat.com",
};

export const BANK: BankDetails = {
  bankName: "BNP Paribas",
  accountName: "ZAF BAT Villa Construction SARL",
  iban: "FR76 3000 4000 0300 0012 3456 789",
  swiftBic: "BNPAFRPPXXX",
};

export const VAT_RATE = 20;

export const DEFAULT_PAYMENT_SCHEDULE = [
  { label: "Prior to Work Commencement", percentage: 45 },
  { label: "Upon Structural Completion", percentage: 30 },
  { label: "Final Payment Upon Project Handover", percentage: 25 },
];
