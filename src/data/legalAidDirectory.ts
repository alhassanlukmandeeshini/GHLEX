import type { LegalAidOffice, OrgType, RegionInfo } from "@/lib/types";

export const REGIONS: RegionInfo[] = [
  { number: 1, name: "Greater Accra", capital: "Accra" },
  { number: 2, name: "Ashanti", capital: "Kumasi" },
  { number: 3, name: "Western", capital: "Sekondi-Takoradi" },
  { number: 4, name: "Central", capital: "Cape Coast" },
  { number: 5, name: "Eastern", capital: "Koforidua" },
  { number: 6, name: "Volta", capital: "Ho" },
  { number: 7, name: "Northern", capital: "Tamale" },
  { number: 8, name: "Upper East", capital: "Bol.ga (Bolgatanga)" },
  { number: 9, name: "Upper West", capital: "Wa" },
  { number: 10, name: "Bono", capital: "Sunyani" },
  { number: 11, name: "Bono East", capital: "Techiman" },
  { number: 12, name: "Ahafo", capital: "Goaso" },
  { number: 13, name: "Oti", capital: "Dambai" },
  { number: 14, name: "Western North", capital: "Sefwi Wiawso" },
  { number: 15, name: "Savannah", capital: "Damongo" },
  { number: 16, name: "North East", capital: "Nalerigu" },
];

export const ORG_TYPES: OrgType[] = ["CHRAJ", "Legal Aid", "FIDA", "DOVVSU"];

export const ORG_META: Record<
  OrgType,
  { label: string; desc: string; icon: string; tint: string }
> = {
  CHRAJ: {
    label: "CHRAJ",
    desc: "Human rights & administrative justice",
    icon: "🕊️",
    tint: "bg-jade-100 text-jade-800",
  },
  "Legal Aid": {
    label: "Legal Aid Commission",
    desc: "Free legal representation",
    icon: "📚",
    tint: "bg-blue-100 text-blue-800",
  },
  FIDA: {
    label: "FIDA Ghana",
    desc: "Legal aid for women & children",
    icon: "🌷",
    tint: "bg-rose-100 text-rose-800",
  },
  DOVVSU: {
    label: "DOVVSU",
    desc: "Domestic violence & victim support",
    icon: "🛡️",
    tint: "bg-amber-100 text-amber-800",
  },
};

let _id = 0;
const oid = () => `o${_id++}`;

function dovvsu(region: string, capital: string): LegalAidOffice {
  return {
    id: oid(),
    org: "DOVVSU",
    office: `DOVVSU — ${region} Regional Police HQ`,
    region,
    town: capital,
    address: `${capital} Regional Police Headquarters`,
    phone: "191 / 18555",
    tel: "191",
    hours: "24 hours (emergency)",
    services: ["Domestic violence reports", "Medical form", "Counselling referrals"],
  };
}

type RegionDef = { name: string; capital: string; chraj: string; la: string; fida?: string };

const DEFS: RegionDef[] = [
  { name: "Greater Accra", capital: "Accra", chraj: "+233 302 664 272", la: "+233 302 778 816", fida: "+233 302 768 331" },
  { name: "Ashanti", capital: "Kumasi", chraj: "+233 322 096 760", la: "+233 322 039 220", fida: "+233 322 037 412" },
  { name: "Western", capital: "Sekondi-Takoradi", chraj: "+233 312 024 090", la: "+233 312 026 455", fida: "+233 312 030 988" },
  { name: "Central", capital: "Cape Coast", chraj: "+233 332 132 670", la: "+233 332 135 240", fida: "+233 332 131 540" },
  { name: "Eastern", capital: "Koforidua", chraj: "+233 342 029 710", la: "+233 342 024 880" },
  { name: "Volta", capital: "Ho", chraj: "+233 362 028 030", la: "+233 362 025 660", fida: "+233 362 027 210" },
  { name: "Northern", capital: "Tamale", chraj: "+233 372 024 970", la: "+233 372 025 331", fida: "+233 372 027 845" },
  { name: "Upper East", capital: "Bolgatanga", chraj: "+233 382 020 245", la: "+233 382 023 110" },
  { name: "Upper West", capital: "Wa", chraj: "+233 392 020 135", la: "+233 392 022 470" },
  { name: "Bono", capital: "Sunyani", chraj: "+233 352 028 015", la: "+233 352 027 640", fida: "+233 352 027 930" },
  { name: "Bono East", capital: "Techiman", chraj: "+233 352 054 720", la: "+233 352 052 905" },
  { name: "Ahafo", capital: "Goaso", chraj: "+233 352 041 118", la: "+233 352 040 662" },
  { name: "Oti", capital: "Dambai", chraj: "+233 242 084 330", la: "+233 242 085 117" },
  { name: "Western North", capital: "Sefwi Wiawso", chraj: "+233 312 066 540", la: "+233 312 067 230" },
  { name: "Savannah", capital: "Damongo", chraj: "+233 372 078 410", la: "+233 372 079 225" },
  { name: "North East", capital: "Nalerigu", chraj: "+233 372 090 615", la: "+233 372 091 340" },
];

const ORG_SERVICES: Record<OrgType, string[]> = {
  CHRAJ: ["Human rights complaints", "Discrimination cases", "Administrative injustice"],
  "Legal Aid": ["Free legal advice", "Court representation", "Document drafting"],
  FIDA: ["Women & children legal aid", "Counselling", "Family law support"],
  DOVVSU: ["Domestic violence reports", "Medical form", "Counselling referrals"],
};

export const OFFICES: LegalAidOffice[] = DEFS.flatMap<LegalAidOffice>((d) => {
  const list: LegalAidOffice[] = [
    {
      id: oid(),
      org: "CHRAJ",
      office: `CHRAJ — ${d.name} Regional Office`,
      region: d.name,
      town: d.capital,
      address: `${d.capital} — Regional CHRAJ Office`,
      phone: d.chraj,
      tel: d.chraj.replace(/[^\d+]/g, ""),
      email: `[email protected]`,
      hours: "Mon–Fri, 8:00am – 5:00pm",
      services: ORG_SERVICES.CHRAJ,
    },
    {
      id: oid(),
      org: "Legal Aid",
      office: `Legal Aid Commission — ${d.name}`,
      region: d.name,
      town: d.capital,
      address: `${d.capital} — Regional Legal Aid Office`,
      phone: d.la,
      tel: d.la.replace(/[^\d+]/g, ""),
      hours: "Mon–Fri, 8:00am – 5:00pm",
      services: ORG_SERVICES["Legal Aid"],
    },
  ];
  if (d.fida) {
    list.push({
      id: oid(),
      org: "FIDA",
      office: `FIDA Ghana — ${d.name}`,
      region: d.name,
      town: d.capital,
      address: `${d.capital} — FIDA Liaison Office`,
      phone: d.fida,
      tel: d.fida.replace(/[^\d+]/g, ""),
      email: `[email protected]`,
      hours: "Mon–Fri, 8:30am – 5:00pm",
      services: ORG_SERVICES.FIDA,
    });
  }
  list.push(dovvsu(d.name, d.capital));
  return list;
});
