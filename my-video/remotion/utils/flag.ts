import countries from "../../public/flags/country.json";

type Country = {
  name: string;
  code: string;
};

const countryMap: Record<string, string> = {};

// Build lookup map
countries.forEach((c: Country) => {
  countryMap[c.name.toLowerCase()] = c.code;
});

// Optional aliases (important for real-world data)
const aliases: Record<string, string> = {
  usa: "united states",
  uk: "united kingdom",
  uae: "united arab emirates",
};

// Resolver using flagcdn
export const getFlag = (
  country: string,
  size: number = 320
): string => {

  const normalized =
    aliases[country.toLowerCase()] || country.toLowerCase();

  const code = countryMap[normalized];

  return `https://flagcdn.com/w${size}/${code}.png`;
};