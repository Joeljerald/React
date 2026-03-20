import { useState } from "react";

function Speed() {
  const [speed, setSpeed] = useState("");

  const getMessage = () => {
    const s = Number(speed);

    if (speed === "") return "";
    if (s > 80) return "Over Speeding";
    if (s >= 40 && s <= 80) return "Normal Speed";
    return "Too Slow";
  };

  return (
    <div>
      <input
        type="number"
        value={speed}
        onChange={(e) => setSpeed(e.target.value)}
        placeholder="Enter speed"
      />

      <h1>{getMessage()}</h1>
    </div>
  );
}

export default Speed;