import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/actions";

function AddTask() {

  const [description, setDescription] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    const newTask = {
      id: Date.now(),
      description,
      isDone: false
    };

    dispatch(addTask(newTask));
    setDescription("");
  };

  return (
   <div className="add-task">
  <input
    type="text"
    placeholder="Add a new task..."
    value={description}
    onChange={(e) => setDescription(e.target.value)}
  />

  <button onClick={handleAdd}>Add</button>
</div>
  );
}

export default AddTask;