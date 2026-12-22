/** @fileoverview Exercise solutions */

// Types
type TypeGuard<T> = (data: unknown) => data is T;

type Destination = {
  name: string;
  country: string;
};

type Weather = {
  temperature: number;
  weather_description: string;
};

type Airport = {
  name: string;
};

type DashboardData = {
  city: string | null;
  country: string | null;
  temperature: number | null;
  weather: string | null;
  airport: string | null;
};

// Type Guards
const isRecord = (data: unknown): data is Record<string, unknown> =>
  typeof data === 'object' && data !== null && !Array.isArray(data);

const isDestination = (data: unknown): data is Destination =>
  isRecord(data) &&
  typeof data.name === 'string' &&
  typeof data.country === 'string';

const isWeather = (data: unknown): data is Weather =>
  isRecord(data) &&
  typeof data.temperature === 'number' &&
  typeof data.weather_description === 'string';

const isAirport = (data: unknown): data is Airport =>
  isRecord(data) && typeof data.name === 'string';

// Config
const BASE_URL: string = 'http://localhost:3333';
const QUERY: string = 'london';

// Api
const fetchJson = async (
  url: string,
  options?: RequestInit,
): Promise<unknown> => {
  const response: Response = await fetch(url, options);
  if (!response.ok)
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  return response.json();
};

const fetchResource = async <T>(
  resource: string,
  query: string,
  guard: TypeGuard<T>,
): Promise<T | null> => {
  const data: unknown = await fetchJson(
    `${BASE_URL}/${resource}?search=${encodeURIComponent(query)}`,
  );

  if (!Array.isArray(data))
    throw new Error(`Expected an array for ${resource}`);
  if (data.length === 0) return null;

  const item: unknown = data[0];
  if (!guard(item)) throw new Error(`Invalid data for ${resource}`);

  return item;
};

const readResult = <T>(
  resource: string,
  result: PromiseSettledResult<T>,
): T | null => {
  if (result.status === 'fulfilled') return result.value;

  console.error(`Failed to fetch ${resource}:`, result.reason);
  return null;
};

const getDashboardData = async (query: string): Promise<DashboardData> => {
  const [destinationResult, weatherResult, airportResult]: [
    PromiseSettledResult<Destination | null>,
    PromiseSettledResult<Weather | null>,
    PromiseSettledResult<Airport | null>,
  ] = await Promise.allSettled([
    fetchResource('destinations', query, isDestination),
    fetchResource('weathers', query, isWeather),
    fetchResource('airports', query, isAirport),
  ]);

  const destination: Destination | null = readResult(
    'destinations',
    destinationResult,
  );
  const weather: Weather | null = readResult('weathers', weatherResult);
  const airport: Airport | null = readResult('airports', airportResult);

  return {
    city: destination?.name ?? null,
    country: destination?.country ?? null,
    temperature: weather?.temperature ?? null,
    weather: weather?.weather_description ?? null,
    airport: airport?.name ?? null,
  };
};

// Run
const main = async (): Promise<void> => {
  try {
    const data: DashboardData = await getDashboardData(QUERY);

    // console.log('Dashboard data:', data); // Debug

    const messages: (string | false | null)[] = [
      data.city && data.country && `${data.city} is in ${data.country}.`,

      data.temperature != null &&
        data.weather != null &&
        `Today there are ${data.temperature} degrees and the weather is ${data.weather}.`,

      data.airport && `The main airport is ${data.airport}.`,
    ];

    console.log(messages.filter(Boolean).join('\n'));
  } catch (error: unknown) {
    if (error instanceof Error) console.error('Error:', error.message);
    else console.error('Error:', error);
  }
};

await main();
