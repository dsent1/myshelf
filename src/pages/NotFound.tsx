import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="py-16 text-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="mt-2 text-[#7a6d55] dark:text-[#a99e86]">
        That page doesn't exist.
      </p>
      <Link
        to="/"
        className="btn-vintage mt-4 inline-block px-4 py-2 text-sm font-medium"
      >
        Back to the catalog
      </Link>
    </section>
  );
}
