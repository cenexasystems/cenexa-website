export const INDIAN_STATE_CODES: Record<string, string> = {
  "01": "Jammu and Kashmir",
  "02": "Himachal Pradesh",
  "03": "Punjab",
  "04": "Chandigarh",
  "05": "Uttarakhand",
  "06": "Haryana",
  "07": "Delhi",
  "08": "Rajasthan",
  "09": "Uttar Pradesh",
  "10": "Bihar",
  "11": "Sikkim",
  "12": "Arunachal Pradesh",
  "13": "Nagaland",
  "14": "Manipur",
  "15": "Mizoram",
  "16": "Tripura",
  "17": "Meghalaya",
  "18": "Assam",
  "19": "West Bengal",
  "20": "Jharkhand",
  "21": "Odisha",
  "22": "Chhattisgarh",
  "23": "Madhya Pradesh",
  "24": "Gujarat",
  "26": "Dadra and Nagar Haveli and Daman and Diu",
  "27": "Maharashtra",
  "29": "Karnataka",
  "30": "Goa",
  "31": "Lakshadweep",
  "32": "Kerala",
  "33": "Tamil Nadu",
  "34": "Puducherry",
  "35": "Andaman and Nicobar Islands",
  "36": "Telangana",
  "37": "Andhra Pradesh",
  "38": "Ladakh",
};

const STATE_ALIASES: Array<[RegExp, string]> = [
  [/\btamil\s*nadu\b|\bchennai\b|\bcoimbatore\b|\bmadurai\b/i, "33"],
  [/\bkarnataka\b|\bbengaluru\b|\bbangalore\b/i, "29"],
  [/\bmaharashtra\b|\bmumbai\b|\bpune\b/i, "27"],
  [/\bkerala\b|\bkochi\b|\btrivandrum\b/i, "32"],
  [/\btelangana\b|\bhyderabad\b/i, "36"],
  [/\bandhra\s*pradesh\b|\bvisakhapatnam\b|\bvijayawada\b/i, "37"],
  [/\bdelhi\b|\bnew\s*delhi\b/i, "07"],
  [/\bgujarat\b|\bahmedabad\b|\bsurat\b/i, "24"],
  [/\bwest\s*bengal\b|\bkolkata\b/i, "19"],
  [/\bpuducherry\b|\bpondicherry\b/i, "34"],
  [/\brajasthan\b|\bjaipur\b/i, "08"],
  [/\buttar\s*pradesh\b|\blucknow\b|\bnoida\b/i, "09"],
  [/\bharyana\b|\bgurugram\b|\bgurgaon\b/i, "06"],
  [/\bpunjab\b|\bchandigarh\b/i, "03"],
  [/\bodisha\b|\bbhubaneswar\b/i, "21"],
  [/\bmadhya\s*pradesh\b|\bindore\b|\bbhopal\b/i, "23"],
  [/\bgoa\b/i, "30"],
  [/\bassam\b|\bguwahati\b/i, "18"],
  [/\bbihar\b|\bpatna\b/i, "10"],
  [/\bjharkhand\b|\branchi\b/i, "20"],
  [/\bchhattisgarh\b|\braipur\b/i, "22"],
  [/\buttarakhand\b|\bdehradun\b/i, "05"],
  [/\bhimachal\s*pradesh\b|\bshimla\b/i, "02"],
  [/\bjammu\b|\bkashmir\b|\bsrinagar\b/i, "01"],
  [/\bladakh\b|\bleh\b/i, "38"],
];

export const PLACE_OF_SUPPLY_OPTIONS: Array<{ value: string; label: string }> = [
  ...Object.entries(INDIAN_STATE_CODES).map(([code, name]) => ({
    value: `${code} - ${name.toUpperCase()}`,
    label: `${code} - ${name.toUpperCase()}`,
  })),
  { value: "96 - OUTSIDE INDIA (EXPORT)", label: "96 - OUTSIDE INDIA (EXPORT)" },
];

const GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;

export function isValidIndianGstin(raw: string): boolean {
  const normalized = raw.trim().toUpperCase();
  if (!GSTIN_REGEX.test(normalized)) return false;
  return Boolean(INDIAN_STATE_CODES[normalized.slice(0, 2)]);
}

function formatStateCode(code: string): string {
  const name = INDIAN_STATE_CODES[code];
  return name ? `${code} - ${name.toUpperCase()}` : "";
}

function matchStateFromText(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return "";

  const codePrefix = /^(\d{2})\s*[-–]/.exec(trimmed);
  if (codePrefix && INDIAN_STATE_CODES[codePrefix[1]]) {
    return formatStateCode(codePrefix[1]);
  }

  for (const [code, name] of Object.entries(INDIAN_STATE_CODES)) {
    if (trimmed.toLowerCase() === name.toLowerCase()) {
      return formatStateCode(code);
    }
  }

  for (const [pattern, code] of STATE_ALIASES) {
    if (pattern.test(trimmed)) {
      return formatStateCode(code);
    }
  }

  const pinMatch = /\b([1-8]\d{5})\b/.exec(trimmed);
  if (pinMatch) {
    const prefix2 = Number(pinMatch[1].slice(0, 2));
    if (prefix2 >= 60 && prefix2 <= 64) return formatStateCode("33");
    if (prefix2 >= 56 && prefix2 <= 59) return formatStateCode("29");
    if (prefix2 >= 40 && prefix2 <= 44) return formatStateCode("27");
    if (prefix2 >= 67 && prefix2 <= 69) return formatStateCode("32");
    if (prefix2 === 50) return formatStateCode("36");
    if (prefix2 >= 51 && prefix2 <= 53) return formatStateCode("37");
    if (prefix2 === 11) return formatStateCode("07");
    if (prefix2 >= 70 && prefix2 <= 74) return formatStateCode("19");
    if (prefix2 >= 38 && prefix2 <= 39) return formatStateCode("24");
  }

  return "";
}

export function resolvePlaceOfSupply(input: {
  explicitPlaceOfSupply?: string | null;
  customerGstin?: string | null;
  stateRegion?: string | null;
  country?: string | null;
  billingAddress?: string | null;
}): string {
  const explicit = String(input.explicitPlaceOfSupply || "").trim();
  if (explicit) {
    return matchStateFromText(explicit) || explicit.toUpperCase();
  }

  const gstin = String(input.customerGstin || "").trim().toUpperCase();
  if (isValidIndianGstin(gstin)) {
    return formatStateCode(gstin.slice(0, 2));
  }

  const country = String(input.country || "").trim();
  if (country && !/^(india|in)$/i.test(country)) {
    return `96 - OUTSIDE INDIA (${country.toUpperCase()})`;
  }

  const stateRegion = String(input.stateRegion || "").trim();
  if (stateRegion) {
    return matchStateFromText(stateRegion) || stateRegion.toUpperCase();
  }

  const billingAddress = String(input.billingAddress || "").trim();
  if (billingAddress) {
    return matchStateFromText(billingAddress);
  }

  return "";
}

export function formatCompanyAddress(row: Record<string, unknown>): string {
  const line1 = String(row.address_line1 || row.address || "").trim();
  const extraParts = [row.address_city, row.address_state, row.address_pincode, row.address_country]
    .map((part) => String(part || "").trim())
    .filter(Boolean)
    .filter((part) => !line1.toLowerCase().includes(part.toLowerCase()));

  return [line1, ...extraParts].filter(Boolean).join(", ");
}
