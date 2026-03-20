import React from "react";

function Task2(props) {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Task2 - Props Example</h2>

      <h3>Array Prop</h3>
      <p>{props.numbers.join(", ")}</p>

      <h3>Object Prop</h3>
      <p>Name: {props.person.name}</p>
      <p>Age: {props.person.age}</p>

      <h3>Boolean Prop</h3>
      <p>{props.isStudent ? "Student" : "Not a Student"}</p>

    </div>
  );
}

export default Task2;