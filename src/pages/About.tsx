export default function About() {
  return (
    <section className="prose max-w-2xl space-y-3">
      <h1 className="text-2xl font-bold">About MyShelf</h1>
      <p>
        MyShelf is a personal reading tracker built for CSCI 39548 Assignment 4,
        hope ya' enjoy.
      </p>
      <p className="text-sm text-[#7a6d55] dark:text-[#a99e86]">
        Built with React Router, TanStack Query, Zustand, Tailwind, and
        json-server.
      </p>
    </section>
  );
}
