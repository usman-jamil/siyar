import { QueryClient, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiUrl } from '../site.ts';
import { setLiked, useLiked } from './liked.ts';

type Counts = Record<string, number>;

const countsKey = ['likes'];

/**
 * The free plan of the Worker has a daily limit, so all counts come in one request
 * per visit. Nothing is asked again on another page, on focus or after a failure.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: Infinity, gcTime: Infinity, retry: false, refetchOnReconnect: false },
    // Without this, a like given offline would wait and be sent much later.
    mutations: { networkMode: 'always' },
  },
});

const request = async <T>(path: string, method = 'GET'): Promise<T> => {
  const response = await fetch(`${apiUrl}/api/likes${path}`, { method });
  if (!response.ok) throw new Error(`The like counter answered ${response.status}`);
  return response.json() as Promise<T>;
};

const useCounts = () => useQuery({ queryKey: countsKey, queryFn: () => request<Counts>('') });

/** How many people like a story. 0 while loading and when the Worker cannot be reached. */
export const useLikeCount = (slug: string) => useCounts().data?.[slug] ?? 0;

export const useLike = (slug: string) => {
  const counts = useCounts();
  const liked = useLiked(slug);
  const client = useQueryClient();
  const setCount = (change: (count: number) => number) =>
    client.setQueryData<Counts>(countsKey, (old) => old && { ...old, [slug]: change(old[slug] ?? 0) });

  const mutationKey = ['like', slug];
  const { mutate } = useMutation({
    mutationKey,
    mutationFn: (like: boolean) => request<{ likes: number }>(`/${slug}`, like ? 'POST' : 'DELETE'),
    // The button answers at once, and goes back if the Worker does not agree.
    onMutate: (like) => {
      setLiked(slug, like);
      setCount((count) => Math.max(0, count + (like ? 1 : -1)));
    },
    onSuccess: ({ likes }) => setCount(() => likes),
    onError: (_error, like) => {
      setLiked(slug, !like);
      setCount((count) => Math.max(0, count + (like ? -1 : 1)));
    },
  });

  return {
    liked,
    count: counts.data?.[slug] ?? 0,
    ready: counts.isSuccess,
    unavailable: counts.isError,
    toggle: () => {
      // Asks the client, because `isPending` is only right after the next render.
      if (client.isMutating({ mutationKey }) === 0) mutate(!liked);
    },
  };
};
