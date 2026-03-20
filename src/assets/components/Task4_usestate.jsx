import { useState } from "react";

function Message() {
  const [text, setText] = useState("Welcome");

  const handleClick = () => {
    setText("You clicked the button");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>{text}</h2>

      <button
        onClick={handleClick}
        style={{
          padding: "10px 20px",
          cursor: "pointer"
        }}
      >
        Click Me
      </button>
    </div>
  );
}

export default Message;