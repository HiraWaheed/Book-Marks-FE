import { useState } from "react";
import { useAudioRecorder } from "./hooks/useAudioRecorder";
import { transcribeAudio, lookupWord, processTranscript } from "./services/api";
import ResultCard from "./components/ResultCard";

function App() {
  const [transcript, setTranscript] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleTranscribe = async (blob) => {
    setLoading(true);
    setTranscript("");
    setResult(null);
    const data = await transcribeAudio(blob);
    setTranscript(data.transcript);
    setLoading(false);
  };

  const handleLookup = async () => {
    if (!transcript) return;
    setLoading(true);
    const data = await processTranscript(transcript);
    setResult(data);
    setLoading(false);
  };

  const { recording, startRecording, stopRecording } = useAudioRecorder(handleTranscribe);

  const handleReset = () => {
    setTranscript("");
    setResult(null);
  };

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1>Book Marks</h1>

      {!recording && (
        <button onClick={startRecording}>🎤 Start Recording</button>
      )}
      {recording && (
        <button onClick={stopRecording}>⏹ Stop Recording & Transcribe</button>
      )}

      {loading && <p>Transcribing...</p>}

      {transcript && !loading && (
        <div>
          <p>Transcript: <strong>{transcript}</strong></p>
          <button onClick={handleLookup}>Look up meaning</button>
          <button onClick={handleReset}>Reset</button>
        </div>
      )}

      <ResultCard result={result} />
    </div>
  );
}

export default App;