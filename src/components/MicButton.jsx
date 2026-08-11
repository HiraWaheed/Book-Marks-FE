export default function MicButton({ onClick, listening }) {
  return (
    <button onClick={onClick} disabled={listening}>
      {listening ? "Listening..." : "🎤 Speak a word"}
    </button>
  );
}