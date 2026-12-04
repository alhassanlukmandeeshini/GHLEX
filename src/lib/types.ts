export type DomainId =
  | "arrest"
  | "tenancy"
  | "labour"
  | "consumer"
  | "domestic"
  | "student";

export type Language = "english" | "twi";

export interface ContactInfo {
  id: string;
  name: string;
  short: string;
  role: string;
  /** E.164 digits, used for tel: links */
  tel?: string;
  /** human-friendly phone string */
  phone?: string;
  altPhone?: string;
  email?: string;
  website?: string;
  address?: string;
  hours?: string;
  free?: boolean;
  note?: string;
}

export interface Referral {
  contactId: string;
  /** override label shown on the card */
  label?: string;
}

export interface DomainTheme {
  text: string;
  bg: string;
  bgSoft: string;
  border: string;
  ring: string;
  gradient: string;
  chip: string;
  dot: string;
}

export interface LegalDomain {
  id: DomainId;
  icon: string;
  title: string;
  titleTwi: string;
  short: string;
  statute: string;
  statuteFull: string;
  keywords: string[];
  rights: string[];
  rightsTwi: string[];
  steps: string[];
  stepsTwi: string[];
  referrals: Referral[];
  examples: string[];
  theme: DomainTheme;
}

export interface ClassificationResult {
  primary: LegalDomain | null;
  confidence: number;
  matchedKeywords: string[];
  runnersUp: { domain: LegalDomain; score: number }[];
  language: Language;
  rawText: string;
}

export type OrgType = "CHRAJ" | "Legal Aid" | "FIDA" | "DOVVSU";

export interface LegalAidOffice {
  id: string;
  org: OrgType;
  office: string;
  region: string;
  town: string;
  address: string;
  phone?: string;
  tel?: string;
  email?: string;
  hours?: string;
  services: string[];
}

export interface RegionInfo {
  name: string;
  capital: string;
  number: number;
}
