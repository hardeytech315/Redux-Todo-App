import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, editTask, deleteTask } from "../redux/actions";

function Task({ task }) {

  const dispatch = useDispatch();
  const [edit, setEdit] = useState(false);
  const [text, setText] = useState(task.description);

  const handleSave = () => {
    dispatch(editTask(task.id, text));
    setEdit(false);
  };

  return (
    <div className="task">

      {edit ? (
        <>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <button onClick={handleSave}>Save</button>
        </>
      ) : (
        <>
          <span className={task.isDone ? "completed" : ""}>
            {task.description}
          </span>

          <div className="task-buttons">

            <button
              className="done-btn"
              onClick={() => dispatch(toggleTask(task.id))}
            >
              Done
            </button>

            <button
              className="edit-btn"
              onClick={() => setEdit(true)}
            >
              Edit
            </button>

            <button
              className="delete-btn"
              onClick={() => dispatch(deleteTask(task.id))}
            >
              Delete
            </button>

          </div>
        </>
      )}

    </div>
  );
}

export default Task;