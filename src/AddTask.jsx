import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/actions";

function AddTask() {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (text.trim() === "") return;

    dispatch(
      addTask({
        id: Date.now(),
        description: text,
        isDone: false,
      })
    );

    setText("");
  };

  return (
    <div style={{ margin: "20px" }}>
      <input
        type="text"
        placeholder="Add new task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ padding: "10px", width: "250px" }}
      />

      <button
        onClick={handleAdd}
        style={{
          padding: "10px 20px",
          marginLeft: "10px",
          cursor: "pointer",
        }}
      >
        Add
      </button>
    </div>
  );
}

export default AddTask;
