import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { fetchItems } from "../api";
import SearchBox from "../components/SearchBox";
import OwnerFilter from "../components/OwnerFilter";
import ItemGrid from "../components/ItemGrid";

export default function Catalog() {
  const [searchParams] = useSearchParams();
  const q = (searchParams.get("q") ?? "").toLowerCase();
  const owner = searchParams.get("owner") ?? "";

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["items"],
    queryFn: fetchItems,
  });

  if (isLoading) return <p className="animate-pulse">Loading catalog…</p>;
  if (isError)
    return (
      <p className="text-rose-600 dark:text-rose-400">
        Could not load the catalog: {(error as Error).message}. Is json-server
        running on port 3001?
      </p>
    );

  const items = (data ?? []).filter(
    (item) =>
      item.title.toLowerCase().includes(q) &&
      (owner === "" || item.owner === owner)
  );

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">All items</h1>
        <div className="flex flex-wrap items-center gap-2">
          <OwnerFilter />
          <SearchBox />
        </div>
      </div>
      <ItemGrid items={items} />
    </section>
  );
}
