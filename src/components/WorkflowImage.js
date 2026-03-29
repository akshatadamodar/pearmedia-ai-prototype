import { useState } from "react";

function WorkflowImage() {
  const [image, setImage] = useState(null);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    setImage(URL.createObjectURL(file));
  };

  return (
    <div>
      <h2>Image → Style</h2>

      <input type="file" onChange={handleUpload} />

      {image && (
        <div>
          <h3>Preview</h3>
          <img src={image} alt="preview" />
        </div>
      )}
    </div>
  );
}

export default WorkflowImage;