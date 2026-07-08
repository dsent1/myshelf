import { useSearchParams } from "react-router-dom";

// the search text lives in the url (?q=...), not in usestate,
// so a search survives refresh and can be shared
export default function SearchBox() {
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get("q") ?? "";

  return (
    <input
      type="search"
      value={q}
      onChange={(e) => {
        const value = e.target.value;
        // merge, don't replace, so other params (owner) survive
        setSearchParams(
          (prev) => {
            if (value) prev.set("q", value);
            else prev.delete("q");
            return prev;
          },
          { replace: true }
        );
      }}
      placeholder="Search by title…"
      className="w-full max-w-sm rounded-md border border-[#c9b98f] bg-[#fbf6e8] px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#a6854d] dark:border-[#5a5140] dark:bg-[#3a332a]"
    />
  );
}
