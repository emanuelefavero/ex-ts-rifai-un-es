export const fetchJson = async (
  url: string,
  options?: RequestInit,
): Promise<unknown> => {
  const response = await fetch(url, options);
  if (!response.ok)
    throw new Error(
      `${options?.method ?? 'GET'} ${url} failed: ${response.status} ${response.statusText}`,
    );
  return response.json();
};
