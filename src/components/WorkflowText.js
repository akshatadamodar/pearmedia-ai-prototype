import { useState } from "react";
import { getEnhancedPrompt } from "../utils/apiHelpers";

function WorkflowText() {
  const [input, setInput] = useState("");
  const [enhanced, setEnhanced] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleEnhance = async () => {
    setLoading(true);
    const result = await getEnhancedPrompt(input);
    setEnhanced(result);
    setLoading(false);
  };

  const handleGenerateImage = () => {
    const imgUrl = `https://loremflickr.com/400/300/${input}`;
    setImage(imgUrl);
  };

  return (
    <div>
      <h2>Text → Image</h2>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter prompt..."
      />

      <br />

      <button onClick={handleEnhance}>Enhance</button>

      {loading && <p>✨ Enhancing prompt...</p>}

      {enhanced && (
        <>
          <textarea value={enhanced} readOnly />
          <br />
          <button onClick={handleGenerateImage}>
            Generate Image
          </button>
        </>
      )}

      {image && (
        <div>
          <h3>Generated Image</h3>
          <img src={image} alt="generated" />
        </div>
      )}
    </div>
  );
}

export default WorkflowText;