import API_BASE from "../constants";
export async function lookupWord(word, bookTitle) {
  const res = await fetch(`${API_BASE}/lookup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ word, book_title: bookTitle || null }),
  });
  return res.json();
}