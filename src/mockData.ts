export type CountryInfo = {
  capital: string;
  population: number;
  currency: string;
};

export const countryMockData: Record<string, CountryInfo> = {
  Poland: { capital: 'Warsaw', population: 38_000_000, currency: 'PLN' },
  Germany: { capital: 'Berlin', population: 83_000_000, currency: 'EUR' },
  Japan: { capital: 'Tokyo', population: 125_000_000, currency: 'JPY' },
  Brazil: { capital: 'Brasilia', population: 214_000_000, currency: 'BRL' },
  Canada: { capital: 'Ottawa', population: 39_000_000, currency: 'CAD' },
  France: { capital: 'Paris', population: 67_000_000, currency: 'EUR' },
};
