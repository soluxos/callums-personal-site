// Server only. The books Callum has finished most recently, from the Read shelf on Your Next Tale. The app
// keeps its books in Supabase, and this reads the same public rows as the bookcase page there does. It needs
// NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, which are set in Netlify.

// The profile behind the address of that page. user_books has no link to profiles to look it up through.
const USER_ID = "2973a639-8da5-46cf-9034-3f45acd42491";
const REVALIDATE_SECONDS = 60 * 60;
const MOST = 10;
// With fewer than this there isn't a pile of them.
const ENOUGH = 4;

// A path in the public "books" bucket, or now and then a whole address. Ones in the bucket can be asked for
// at the size they're needed.
const cover = (path, base) =>
  /^https?:\/\//.test(path)
    ? path
    : `${base}/storage/v1/render/image/public/books/${path}?width=480&height=720&resize=contain&quality=80`;

/** The latest books, or null if there's no reaching them. The card on About says something else then. */
export async function getBooks() {
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!base || !key) return null;

  try {
    const query = new URLSearchParams({
      // The inner joins keep it to books that are on the Read shelf.
      select:
        "date_finished,books(id,title,authors,cover_url),bookshelf_books!inner(bookshelves!inner(slug))",
      user_id: `eq.${USER_ID}`,
      "bookshelf_books.bookshelves.slug": "eq.read",
      date_finished: "not.is.null",
      order: "date_finished.desc,created_at.desc",
      limit: String(MOST),
    });
    const answer = await fetch(`${base}/rest/v1/user_books?${query}`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!answer.ok) return null;
    const rows = await answer.json();
    if (!Array.isArray(rows)) return null;
    const books = rows.flatMap(({ books: book }) =>
      book?.title && book.cover_url
        ? [{ title: book.title, cover: cover(book.cover_url, base) }]
        : []
    );
    return books.length >= ENOUGH ? books : null;
  } catch {
    return null;
  }
}
