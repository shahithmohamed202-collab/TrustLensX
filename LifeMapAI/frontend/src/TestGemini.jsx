import { useState } from "react";
import { askAI } from "./services/gemini";

export default function TestGemini() {
  const [response, setResponse] = useState("");

  const testAI = async () => {

    console.log(
      "Gemini Key:",
      import.meta.env.VITE_GEMINI_API_KEY
    );

    try {

      const result = await askAI(
        "Tell me about Ooty in 50 words"
      );

      setResponse(result);

    } catch (error) {

      console.error(
        "Gemini Error:",
        error
      );

      setResponse(
        "Gemini Failed"
      );
    }
  };

  return (
    <div>
      <button onClick={testAI}>
        Test Gemini
      </button>

      <pre>{response}</pre>
    </div>
  );
}