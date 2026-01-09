const base_url = process.env.NEXT_PUBLIC_API_BASE_URL!
const token = process.env.NEXT_PUBLIC_API_KEY!

async function fetchAPI<T>(url: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${base_url}${url}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
      "Content-Type": "application/json",
      ...options.headers,
    },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch ${url}`);
  }

  return res.json();
}

export async function GET<T>(url: string): Promise<T> {
  return fetchAPI<T>(url, { method: "GET" });
}

export async function POST<T>(url: string, body: unknown): Promise<T> {
  return fetchAPI<T>(url, {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export async function DELETE<T>(url: string, body?: unknown): Promise<T> {
  return fetchAPI<T>(url, {
    method: "DELETE",
    body: body ? JSON.stringify(body) : undefined,
  });
}
