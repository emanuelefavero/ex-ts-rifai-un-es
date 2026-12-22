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
const BASE_URL = 'http://localhost:3333';
const QUERY = 'london';

// Functions
const fetchJson = async (url: string, options?: RequestInit) => {
  const response = await fetch(url, options);
  if (!response.ok)
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  return response.json();
};

const fetchResource = async <T>(
  resource: string,
  query: string,
  guard: TypeGuard<T>,
) => {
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

const getDashboardData = async (query: string) => {
  const [destinationResult, weatherResult, airportResult] =
    await Promise.allSettled([
      fetchResource('destinations', query, isDestination),
      fetchResource('weathers', query, isWeather),
      fetchResource('airports', query, isAirport),
    ]);

  for (const result of [destinationResult, weatherResult, airportResult])
    if (result.status === 'rejected') console.error(result.reason); // Log error

  const destination =
    destinationResult.status === 'fulfilled' ? destinationResult.value : null;
  const weather =
    weatherResult.status === 'fulfilled' ? weatherResult.value : null;
  const airport =
    airportResult.status === 'fulfilled' ? airportResult.value : null;

  return {
    city: destination?.name ?? null,
    country: destination?.country ?? null,
    temperature: weather?.temperature ?? null,
    weather: weather?.weather_description ?? null,
    airport: airport?.name ?? null,
  };
};

// Run
const main = async () => {
  try {
    const data = await getDashboardData(QUERY);

    // console.log('Dashboard data:', data); // Debug

    const messages = [
      data.city && data.country && `${data.city} is in ${data.country}.`,

      data.temperature != null &&
        data.weather != null &&
        `Today there are ${data.temperature} degrees and the weather is ${data.weather}.`,

      data.airport && `The main airport is ${data.airport}.`,
    ];

    console.log(messages.filter(Boolean).join('\n'));
  } catch (error) {
    if (error instanceof Error) console.error('Error:', error.message);
    else console.error('Error:', error);
  }
};

await main();
