export default function ResultCard({ result }) {
  if (!result) return null;
  return (
    <div style={{ border: "1px solid #ccc", padding: "1rem", marginTop: "1rem" }}>
      <h3>{result.word}</h3>
      <p>{result.meaning}</p>
      <small>Source: {result.source}</small>
    </div>
  );
}