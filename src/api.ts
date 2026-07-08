// single source of truth for the backend url
export const API_URL = "http://localhost:3001";

export type Status = "want" | "active" | "done" | "dropped";

export const STATUSES: Status[] = ["want", "active", "done", "dropped"];

export interface Item {
  id: number;
  title: string;
  creator: string;
  year: number;
  genre: string;
  status: Status;
  rating: number | null;
  note: string | null;
  owner: string;
}

// the shelf owners, used by the ?owner= filter
export const OWNERS = ["alice", "bob"] as const;

async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) throw new Error(`Request failed: ${res.status} ${res.statusText}`);
  return res.json() as Promise<T>;
}

export async function fetchItems(): Promise<Item[]> {
  return handle(await fetch(`${API_URL}/items`));
}

export async function fetchItem(id: number): Promise<Item | undefined> {
  const res = await fetch(`${API_URL}/items/${id}`);
  // json-server 404s on a bad id — return undefined so the detail page
  // can show its not-found state instead of crashing
  if (res.status === 404) return undefined;
  return handle(res);
}

export async function fetchItemsByGenre(genre: string): Promise<Item[]> {
  return handle(await fetch(`${API_URL}/items?genre=${encodeURIComponent(genre)}`));
}

export async function patchItem(id: number, patch: Partial<Item>): Promise<Item> {
  const res = await fetch(`${API_URL}/items/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patch),
  });
  return handle(res);
}
