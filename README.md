# MyShelf

MyShelf is a personal reading tracker I built for CSCI 39548 Assignment 4. The
shelf is a small library organized around five authors — John Green, Frank
Herbert, Franz Kafka, Ernest Hemingway, and Susanna Clarke. Every book has a
status (want, active, done, or dropped), an optional 1 to 5 star rating, and a
note. You can browse the whole catalog, filter it by status, search by title,
open a book's detail page to change its status or rating or note, and switch the
theme and layout density.

To run it you need Node 18 or newer and two terminals. In the first terminal run
the backend, which is json-server reading from db.json, and in the second run the
Vite dev server.

```bash
npm install
npm run server   # terminal A — json-server on http://localhost:3001
npm run dev      # terminal B — the app on http://localhost:5173
```

Open http://localhost:5173 in your browser. The data file rewrites itself every
time you change a book, so if you want to get back to the original 20 books at
any point, run `npm run reset-db`. You can play with the library as you'd like

A few notes on how it's put together. Routing is handled by React Router, with
pages at `/` for the catalog, `/items/:id` for a book, `/list/:status` for a
filtered view, `/about`, and a catch-all 404. The search box and the owner
filter both write to the URL as `?q=` and `?owner=`, so a search or a filtered
view survives a refresh and can be pasted to someone else. Data loading and
writing go through TanStack Query: one query for the list, one for each book,
and mutations for status, rating, and note that refresh the list after they
save. The theme and density live in a small Zustand store that saves itself to
localStorage, so those choices persist in between diff visits.

For the stretch features, the status buttons on a book's detail page update
optimistically and roll back if the save fails, the "more like this" section
uses a dependent query that only runs once the book has loaded so it knows the
genre, and the owner dropdown is a URL-driven per-user view — pick alice or bob,
or just paste `?owner=alice`, and the shelf filters with no login required.


screenshots:

The catalog in light mode:

![Catalog page](docs/catalog.png)

A book's detail page with status, rating, note, and the "more like this" section:

![Book detail page](docs/detail.png)

The dropped list in dark mode with compact density:

![Dark theme, compact density](docs/dark-compact.png)

