import { useSearchParams } from "react-router-dom";
import { OWNERS } from "../api";

// url-driven per-user view: ?owner=alice filters to one shelf, no auth
export default function OwnerFilter() {
  const [searchParams, setSearchParams] = useSearchParams();
  const owner = searchParams.get("owner") ?? "";

  return (
    <select
      value={owner}
      onChange={(e) => {
        const value = e.target.value;
        // merge, don't replace, so the ?q= search survives
        setSearchParams(
          (prev) => {
            if (value) prev.set("owner", value);
            else prev.delete("owner");
            return prev;
          },
          { replace: true }
        );
      }}
      className="btn-vintage px-2 py-2 text-sm font-medium capitalize"
      title="Owner"
    >
      <option value="">Everyone</option>
      {OWNERS.map((o) => (
        <option key={o} value={o} className="capitalize">
          {o}
        </option>
      ))}
    </select>
  );
}
