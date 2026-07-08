import { Link } from "react-router-dom";
import type { Item } from "../api";
import { useUiStore } from "../store/uiStore";

const statusColors: Record<Item["status"], string> = {
  want: "bg-[#e7dabd] text-[#5c4f3a] dark:bg-[#4a4234] dark:text-[#d9cdb4]",
  active: "bg-amber-600 text-white dark:bg-amber-700",
  done: "bg-emerald-700 text-white dark:bg-emerald-800",
  dropped: "bg-rose-700 text-white dark:bg-rose-800",
};

export default function ItemGrid({ items }: { items: Item[] }) {
  // density is read straight from the store, no prop drilling
  const density = useUiStore((s) => s.density);
  const compact = density === "compact";

  if (items.length === 0) {
    return <p className="text-[#7a6d55] dark:text-[#a99e86]">No items match.</p>;
  }

  return (
    <ul
      className={
        compact
          ? "grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4"
          : "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      }
    >
      {items.map((item) => (
        <li key={item.id}>
          <Link
            to={`/items/${item.id}`}
            className={`block rounded-lg border border-[#d8c8a6] bg-[#f7f1e1] shadow-sm transition hover:shadow-md dark:border-[#4a4234] dark:bg-[#35302a] ${
              compact ? "p-2" : "p-4"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className={`font-semibold ${compact ? "text-sm" : "text-base"}`}>
                {item.title}
              </h3>
              <span
                className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-bold capitalize ${statusColors[item.status]}`}
              >
                {item.status}
              </span>
            </div>
            <p className={`text-[#7a6d55] dark:text-[#a99e86] ${compact ? "text-xs" : "text-sm"}`}>
              {item.creator} · {item.year} · {item.genre}
            </p>
            {!compact && item.rating !== null && (
              <p className="mt-1 text-sm text-[#b8860b]">
                {"★".repeat(item.rating)}
                {"☆".repeat(5 - item.rating)}
              </p>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}
