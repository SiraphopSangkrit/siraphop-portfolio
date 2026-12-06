import { useQuery, useQueryClient } from "@tanstack/react-query";

/** Fetch an API route and unwrap `{ success, data, error }`. Never reads HTTP caches. */
export async function api<T>(url: string): Promise<T> {
  const res = await fetch(url, { cache: "no-store" });
  const json = (await res.json()) as { success?: boolean; data?: T; error?: string };
  if (!res.ok || !json.success) throw new Error(json.error || `Request failed (${res.status})`);
  return json.data as T;
}

/** Admin list: server-rendered `initial` shows instantly, then always revalidates. */
export function useApiList<T>(key: string, url: string, initial: T[]) {
  const qc = useQueryClient();
  const { data } = useQuery({ queryKey: [key], queryFn: () => api<T[]>(url), initialData: initial });
  return { data, invalidate: () => qc.invalidateQueries({ queryKey: [key] }) };
}
