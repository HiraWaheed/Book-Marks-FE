import { useState } from "react";
import { useSpeechRecognition } from "./hooks/useSpeechRecognition";
import { lookupWord } from "./services/api";
import MicButton from "./components/MicButton";
import ResultCard from "./components/ResultCard";

function App() {
  const { transcript, listening, startListening } = useSpeechRecognition();
  const [result, setResult] = useState(null);

  const handleMicClick = async () => {
    startListening();
  };

  const handleLookup = async () => {
    if (!transcript) return;
    const data = await lookupWord(transcript);
    setResult(data);
  };

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1>Book Marks</h1>
      <MicButton onClick={handleMicClick} listening={listening} />
      {transcript && (
        <div>
          <p>You said: <strong>{transcript}</strong></p>
          <button onClick={handleLookup}>Look up meaning</button>
        </div>
      )}
      <ResultCard result={result} />
    </div>
  );
}

export default App;