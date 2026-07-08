import { useQuery } from "@tanstack/react-query";
import { useParams, useSearchParams } from "react-router-dom";
import { fetchItems, STATUSES, type Status } from "../api";
import SearchBox from "../components/SearchBox";
import OwnerFilter from "../components/OwnerFilter";
import ItemGrid from "../components/ItemGrid";
import NotFound from "./NotFound";

export default function StatusList() {
  const { status } = useParams();
  const [searchParams] = useSearchParams();
  const q = (searchParams.get("q") ?? "").toLowerCase();
  const owner = searchParams.get("owner") ?? "";

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["items"],
    queryFn: fetchItems,
  });

  if (!STATUSES.includes(status as Status)) return <NotFound />;

  if (isLoading) return <p className="animate-pulse">Loading…</p>;
  if (isError)
    return (
      <p className="text-rose-600 dark:text-rose-400">
        Could not load items: {(error as Error).message}
      </p>
    );

  const items = (data ?? []).filter(
    (item) =>
      item.status === status &&
      item.title.toLowerCase().includes(q) &&
      (owner === "" || item.owner === owner)
  );

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold capitalize">{status}</h1>
        <div className="flex flex-wrap items-center gap-2">
          <OwnerFilter />
          <SearchBox />
        </div>
      </div>
      <ItemGrid items={items} />
    </section>
  );
}
