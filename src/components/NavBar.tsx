import { NavLink, Link } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { useUiStore } from "../store/uiStore";
import { STATUSES } from "../api";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `btn-vintage px-3 py-1.5 text-sm font-medium capitalize ${
    isActive ? "is-active" : ""
  }`;

export default function NavBar() {
  // this selector returns a new object every render. without useShallow,
  // zustand compares by identity, sees "changed" every time, and re-renders
  // forever. useShallow compares the object's values instead of its reference.
  const { theme, density, toggleTheme, setDensity } = useUiStore(
    useShallow((s) => ({
      theme: s.theme,
      density: s.density,
      toggleTheme: s.toggleTheme,
      setDensity: s.setDensity,
    }))
  );

  return (
    <header className="sticky top-0 z-10 border-b border-[#d8c8a6] bg-[#f4ecd6]/90 backdrop-blur dark:border-[#4a4234] dark:bg-[#332e26]/90">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 px-4 py-3">
        <Link
          to="/"
          className="mr-2 text-lg font-bold text-[#8a6d3b] dark:text-[#d3b483]"
        >
          MyShelf
        </Link>
        {/* end keeps home from staying highlighted on every route */}
        <NavLink to="/" end className={linkClass}>
          Home
        </NavLink>
        {STATUSES.map((status) => (
          <NavLink key={status} to={`/list/${status}`} className={linkClass}>
            {status}
          </NavLink>
        ))}
        <NavLink to="/about" className={linkClass}>
          About
        </NavLink>

        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="btn-vintage px-3 py-1 text-sm font-medium"
            title="Toggle theme"
          >
            {theme === "light" ? "Dark" : "Light"}
          </button>
          <select
            value={density}
            onChange={(e) => setDensity(e.target.value as typeof density)}
            className="btn-vintage px-2 py-1 text-sm font-medium"
            title="Density"
          >
            <option value="comfortable">Comfortable</option>
            <option value="compact">Compact</option>
          </select>
        </div>
      </nav>
    </header>
  );
}
