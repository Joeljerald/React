import { useState } from "react";

function Age() {
  const [age, setAge] = useState("");

  const getMessage = () => {
    const a = Number(age);

    if (age === "") return "";
    if (a < 13) return "Child";
    if (a >= 13 && a <= 19) return "Teenager";
    return "Adult";
  };

  return (
    <div>
      <input
        type="number"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        placeholder="Enter age"
      />

      <h1>{getMessage()}</h1>
    </div>
  );
}

export default Age;