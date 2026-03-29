import { useState } from "react";
import "./App.css";
import WorkflowText from "./components/WorkflowText";
import WorkflowImage from "./components/WorkflowImage";

function App() {
  const [tab, setTab] = useState("text");

  return (
    <div className="container">
      <h1 className="title">Pear Media App</h1>

      <div className="tabs">
        <button
          className={tab === "text" ? "active" : ""}
          onClick={() => setTab("text")}
        >
          Text Workflow
        </button>

        <button
          className={tab === "image" ? "active" : ""}
          onClick={() => setTab("image")}
        >
          Image Workflow
        </button>
      </div>

      {tab === "text" && <WorkflowText />}
      {tab === "image" && <WorkflowImage />}
    </div>
  );
}

export default App;