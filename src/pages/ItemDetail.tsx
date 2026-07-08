import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  fetchItem,
  fetchItemsByGenre,
  patchItem,
  STATUSES,
  type Item,
  type Status,
} from "../api";
import ItemGrid from "../components/ItemGrid";

const activeStatusColors: Record<Status, string> = {
  want: "bg-[#8a6d3b] text-[#faf3e0]",
  active: "bg-amber-600 text-white",
  done: "bg-emerald-700 text-white",
  dropped: "bg-rose-700 text-white",
};

export default function ItemDetail() {
  const params = useParams();
  const id = Number(params.id); // useparams returns strings
  const queryClient = useQueryClient();
  const [noteDraft, setNoteDraft] = useState<string | null>(null);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["items", id],
    queryFn: () => fetchItem(id),
  });

  // dependent query: enabled: !!data waits until the item has loaded
  // and we know its genre before fetching related items
  const related = useQuery({
    queryKey: ["items", "related", data?.genre],
    queryFn: () => fetchItemsByGenre(data!.genre),
    enabled: !!data,
  });

  // optimistic update on status change, with rollback on error
  const statusMutation = useMutation({
    mutationFn: (status: Status) => patchItem(id, { status }),
    onMutate: async (status) => {
      // cancel in-flight fetches so they don't clobber the optimistic value
      await queryClient.cancelQueries({ queryKey: ["items", id] });
      const previous = queryClient.getQueryData<Item>(["items", id]);
      queryClient.setQueryData<Item>(["items", id], (old) =>
        old ? { ...old, status } : old
      );
      return { previous };
    },
    onError: (_err, _status, context) => {
      // roll back to the snapshot taken in onmutate
      queryClient.setQueryData(["items", id], context?.previous);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["items"] });
    },
  });

  const noteMutation = useMutation({
    mutationFn: (note: string | null) => patchItem(id, { note }),
    onSuccess: () => {
      setNoteDraft(null);
      queryClient.invalidateQueries({ queryKey: ["items"] });
    },
  });

  const ratingMutation = useMutation({
    mutationFn: (rating: number | null) => patchItem(id, { rating }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["items"] });
    },
  });

  if (isLoading) return <p className="animate-pulse">Loading item…</p>;
  if (isError)
    return (
      <p className="text-rose-600 dark:text-rose-400">
        Could not load this item: {(error as Error).message}
      </p>
    );

  // bad id: query finished but there's no data
  if (!data)
    return (
      <section className="py-16 text-center">
        <h1 className="text-2xl font-bold">Not found</h1>
        <p className="mt-2 text-[#7a6d55] dark:text-[#a99e86]">
          No item with id {params.id} exists.
        </p>
        <Link to="/" className="mt-4 inline-block text-[#8a6d3b] underline dark:text-[#d3b483]">
          Back to the catalog
        </Link>
      </section>
    );

  const relatedItems = (related.data ?? []).filter((i) => i.id !== data.id);

  return (
    <article className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">{data.title}</h1>
        <p className="mt-1 text-[#7a6d55] dark:text-[#a99e86]">
          {data.creator} · {data.year} · {data.genre}
        </p>
      </div>

      <section>
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-[#7a6d55]">
          Status
        </h2>
        <div className="flex flex-wrap gap-2">
          {STATUSES.map((status) => (
            <button
              key={status}
              onClick={() => statusMutation.mutate(status)}
              disabled={statusMutation.isPending}
              className={`rounded-md px-3 py-1.5 text-sm font-bold capitalize transition-colors ${
                data.status === status
                  ? activeStatusColors[status]
                  : "btn-vintage"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
        {statusMutation.isError && (
          <p className="mt-2 text-sm text-rose-600 dark:text-rose-400">
            Status change failed and was rolled back.
          </p>
        )}
      </section>

      <section>
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-[#7a6d55]">
          Rating
        </h2>
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              onClick={() => ratingMutation.mutate(n)}
              disabled={ratingMutation.isPending}
              className="text-2xl text-[#b8860b]"
              aria-label={`Rate ${n} stars`}
            >
              {data.rating !== null && n <= data.rating ? "★" : "☆"}
            </button>
          ))}
          {data.rating !== null && (
            <button
              onClick={() => ratingMutation.mutate(null)}
              className="ml-3 text-sm text-[#7a6d55] underline"
            >
              clear
            </button>
          )}
        </div>
      </section>

      <section>
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-[#7a6d55]">
          Note
        </h2>
        <textarea
          value={noteDraft ?? data.note ?? ""}
          onChange={(e) => setNoteDraft(e.target.value)}
          rows={3}
          placeholder="Add a note…"
          className="w-full max-w-lg rounded-md border border-[#c9b98f] bg-[#fbf6e8] p-2 text-sm dark:border-[#5a5140] dark:bg-[#3a332a]"
        />
        <div className="mt-2">
          <button
            onClick={() => noteMutation.mutate(noteDraft?.trim() ? noteDraft : null)}
            disabled={noteDraft === null || noteMutation.isPending}
            className="btn-vintage px-4 py-1.5 text-sm font-medium disabled:opacity-50"
          >
            {noteMutation.isPending ? "Saving…" : "Save note"}
          </button>
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-[#7a6d55]">
          More like this ({data.genre})
        </h2>
        {related.isLoading && <p className="animate-pulse">Finding similar items…</p>}
        {related.isError && (
          <p className="text-rose-600 dark:text-rose-400">Could not load related items.</p>
        )}
        {related.data && <ItemGrid items={relatedItems} />}
      </section>
    </article>
  );
}
