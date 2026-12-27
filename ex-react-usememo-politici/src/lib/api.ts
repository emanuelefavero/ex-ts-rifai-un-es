export const fetchJson = async (
  url: string,
  options?: RequestInit,
): Promise<unknown> => {
  const response = await fetch(url, options);
  if (!response.ok) throw new Error(`Failed to fetch: ${response.statusText}`);
  return response.json();
};
