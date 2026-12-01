/**
 * Countries and the currency each one sees budget ranges in.
 *
 * Shared by the contact form (browser) and the contact route (server), so the
 * label a visitor picks is exactly the label that arrives in the email.
 */

/** ISO 3166-1 alpha-2 codes for every country and territory. */
export const countryCodes = [
  "AF", "AX", "AL", "DZ", "AS", "AD", "AO", "AI", "AQ", "AG", "AR", "AM", "AW",
  "AU", "AT", "AZ", "BS", "BH", "BD", "BB", "BY", "BE", "BZ", "BJ", "BM", "BT",
  "BO", "BQ", "BA", "BW", "BV", "BR", "IO", "BN", "BG", "BF", "BI", "CV", "KH",
  "CM", "CA", "KY", "CF", "TD", "CL", "CN", "CX", "CC", "CO", "KM", "CG", "CD",
  "CK", "CR", "CI", "HR", "CU", "CW", "CY", "CZ", "DK", "DJ", "DM", "DO", "EC",
  "EG", "SV", "GQ", "ER", "EE", "SZ", "ET", "FK", "FO", "FJ", "FI", "FR", "GF",
  "PF", "TF", "GA", "GM", "GE", "DE", "GH", "GI", "GR", "GL", "GD", "GP", "GU",
  "GT", "GG", "GN", "GW", "GY", "HT", "HM", "VA", "HN", "HK", "HU", "IS", "IN",
  "ID", "IR", "IQ", "IE", "IM", "IL", "IT", "JM", "JP", "JE", "JO", "KZ", "KE",
  "KI", "KP", "KR", "XK", "KW", "KG", "LA", "LV", "LB", "LS", "LR", "LY", "LI",
  "LT", "LU", "MO", "MG", "MW", "MY", "MV", "ML", "MT", "MH", "MQ", "MR", "MU",
  "YT", "MX", "FM", "MD", "MC", "MN", "ME", "MS", "MA", "MZ", "MM", "NA", "NR",
  "NP", "NL", "NC", "NZ", "NI", "NE", "NG", "NU", "NF", "MK", "MP", "NO", "OM",
  "PK", "PW", "PS", "PA", "PG", "PY", "PE", "PH", "PN", "PL", "PT", "PR", "QA",
  "RE", "RO", "RU", "RW", "BL", "SH", "KN", "LC", "MF", "PM", "VC", "WS", "SM",
  "ST", "SA", "SN", "RS", "SC", "SL", "SG", "SX", "SK", "SI", "SB", "SO", "ZA",
  "GS", "SS", "ES", "LK", "SD", "SR", "SJ", "SE", "CH", "SY", "TW", "TJ", "TZ",
  "TH", "TL", "TG", "TK", "TO", "TT", "TN", "TR", "TM", "TC", "TV", "UG", "UA",
  "AE", "GB", "US", "UM", "UY", "UZ", "VU", "VE", "VN", "VI", "WF", "EH", "YE",
  "ZM", "ZW",
] as const;

export type CountryCode = (typeof countryCodes)[number];

const regionNames = new Intl.DisplayNames(["en"], { type: "region" });

export function countryName(code: string) {
  try {
    return regionNames.of(code) ?? code;
  } catch {
    return code;
  }
}

/** Every country, sorted by English name, for the select list. */
export const countries = countryCodes
  .map((code) => ({ code, name: countryName(code) }))
  .sort((a, b) => a.name.localeCompare(b.name, "en"));

export function isCountryCode(value: unknown): value is CountryCode {
  return (
    typeof value === "string" &&
    (countryCodes as readonly string[]).includes(value.toUpperCase())
  );
}

/* ------------------------------------------------------------------------ */
/* Currencies                                                               */
/* ------------------------------------------------------------------------ */

/**
 * Budget bands, defined once in US dollars. Each currency below shows the
 * same bands converted and rounded, except the naira, which keeps the exact
 * figures the company quotes in.
 */
const usdBandEdges = [1500, 3500, 10000, 25000] as const;

type CurrencyConfig = {
  /** Approximate units per US dollar. Used only to draw rounded bands. */
  perUsd: number;
  /** Exact band edges, used instead of converting from dollars. */
  edges?: readonly [number, number, number, number];
};

/*
  Approximate rates, reviewed December 2026. Bands are rounded to two
  significant figures, so a rate only needs revisiting if it moves by more
  than about ten percent. The naira uses fixed edges and never needs a rate.
*/
export const currencies = {
  USD: { perUsd: 1 },
  NGN: { perUsd: 1500, edges: [2_000_000, 5_000_000, 15_000_000, 40_000_000] },
  EUR: { perUsd: 0.92 },
  GBP: { perUsd: 0.78 },
  XOF: { perUsd: 605 },
  XAF: { perUsd: 605 },
  GHS: { perUsd: 12 },
  KES: { perUsd: 129 },
  ZAR: { perUsd: 18 },
  PHP: { perUsd: 57 },
  INR: { perUsd: 85 },
  CAD: { perUsd: 1.38 },
  AUD: { perUsd: 1.53 },
  AED: { perUsd: 3.6725 },
} as const satisfies Record<string, CurrencyConfig>;

export type CurrencyCode = keyof typeof currencies;
export const currencyCodes = Object.keys(currencies) as CurrencyCode[];

const eurozone = [
  "AT", "BE", "HR", "CY", "EE", "FI", "FR", "DE", "GR", "IE", "IT", "LV", "LT",
  "LU", "MT", "NL", "PT", "SK", "SI", "ES", "AD", "MC", "SM", "VA", "ME", "XK",
  "GF", "GP", "MQ", "RE", "YT", "BL", "MF", "PM",
];
/* West African CFA franc: Benin, Burkina Faso, Côte d'Ivoire and others. */
const xof = ["BJ", "BF", "CI", "GW", "ML", "NE", "SN", "TG"];
/* Central African CFA franc. */
const xaf = ["CM", "CF", "TD", "CG", "GQ", "GA"];

const countryCurrency: Record<string, CurrencyCode> = {
  NG: "NGN",
  GB: "GBP",
  GG: "GBP",
  JE: "GBP",
  IM: "GBP",
  GH: "GHS",
  KE: "KES",
  ZA: "ZAR",
  PH: "PHP",
  IN: "INR",
  CA: "CAD",
  AU: "AUD",
  AE: "AED",
  ...Object.fromEntries(eurozone.map((code) => [code, "EUR"])),
  ...Object.fromEntries(xof.map((code) => [code, "XOF"])),
  ...Object.fromEntries(xaf.map((code) => [code, "XAF"])),
};

/** The currency a visitor from this country sees. US dollars otherwise. */
export function currencyFor(country: string | undefined): CurrencyCode {
  return (country && countryCurrency[country.toUpperCase()]) || "USD";
}

/* ------------------------------------------------------------------------ */
/* Budget bands                                                             */
/* ------------------------------------------------------------------------ */

export const budgetBands = ["b1", "b2", "b3", "b4", "b5", "unsure"] as const;
export type BudgetBand = (typeof budgetBands)[number];

/** Rounds to two significant figures, so bands read as quoted prices. */
function roundNice(value: number) {
  const magnitude = 10 ** Math.max(0, Math.floor(Math.log10(value)) - 1);
  return Math.round(value / magnitude) * magnitude;
}

function edgesFor(currency: CurrencyCode): number[] {
  const config: CurrencyConfig = currencies[currency];
  if (config.edges) return [...config.edges];
  return usdBandEdges.map((edge) => roundNice(edge * config.perUsd));
}

function money(value: number, currency: CurrencyCode) {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency,
    notation: value >= 1_000_000 ? "compact" : "standard",
    maximumFractionDigits: value >= 1_000_000 ? 1 : 0,
    /* The narrow symbol reads "₦2M" or "₱85,000" rather than "NGN 2M". */
    currencyDisplay: "narrowSymbol",
  }).format(value);
}

/** The label for one band in one currency, as the form shows it. */
export function budgetLabel(band: BudgetBand, currency: CurrencyCode) {
  if (band === "unsure") return "Not sure yet";
  const edges = edgesFor(currency);
  const index = Number(band.slice(1)) - 1;
  if (index === 0) return `Under ${money(edges[0], currency)}`;
  if (index === edges.length) return `Over ${money(edges[edges.length - 1], currency)}`;
  return `${money(edges[index - 1], currency)} to ${money(edges[index], currency)}`;
}

/**
 * Best guess at the visitor's country from the browser's language setting,
 * used only when the hosting platform does not report one. "en-PH" gives PH.
 */
export function countryFromLocale(locales: readonly string[]) {
  for (const locale of locales) {
    try {
      /* No maximize(): a bare "en" would otherwise be guessed as the US. */
      const region = new Intl.Locale(locale).region;
      if (region && isCountryCode(region)) return region.toUpperCase();
    } catch {
      /* Ignore malformed locale strings. */
    }
  }
  return undefined;
}

/**
 * The visitor's country from the hosting platform's request headers. Vercel
 * sends x-vercel-ip-country and Cloudflare sends cf-ipcountry. Returns null
 * when neither is present, such as in local development.
 */
export function readCountry(headers: Headers) {
  const value =
    headers.get("x-vercel-ip-country") ?? headers.get("cf-ipcountry");
  return isCountryCode(value) ? value.toUpperCase() : null;
}
