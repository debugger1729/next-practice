import { useMutation, useQuery } from "@tanstack/react-query";

type FetchOptions = {
  headers?: HeadersInit;
  enabled?: boolean;
  staleTime?: number;
  cacheTime?: number;
};

// ============ GET (Query) ============
export function useGet<T>(
  url: string,
  queryKey: string[],
  options?: FetchOptions,
) {
  return useQuery<T>({
    queryKey,
    enabled: options?.enabled ?? true,
    staleTime: options?.staleTime ?? 0,
    gcTime: options?.cacheTime ?? 5 * 60 * 1000,
    queryFn: async () => {
      const res = await fetch(url, {
        method: "GET",
        headers: { "content-type": "application/json", ...options?.headers },
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.message || "Something went wrong");
      }
      return data as T;
    },
  });
}

type PostOptions<TData> = {
  url: string;
  onSuccess?: (data: TData) => void;
  onError?: (error: Error) => void;
};

export function usePost<TData = any, TVariables = any>(
  options: PostOptions<TData>,
) {
  return useMutation<TData, Error, TVariables>({
    mutationFn: async (body: TVariables) => {
      const res = await fetch(options.url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(data?.message || "Something went wrong");
      }

      return data as TData;
    },

    onSuccess: options.onSuccess,
    onError: options.onError,
  });
}
