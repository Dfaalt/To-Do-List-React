import { useState } from "react";
import { useTodos } from "../context/TodoContext";
import { ACTIONS } from "../reducers/todoReducer";
import { nanoid } from "nanoid";
import { DIFFICULTY } from "../utils/constants";

const TodoInput = () => {
  const [title, setTitle] = useState("");
  const { dispatch } = useTodos();
  const [dueDate, setDueDate] = useState(""); // "YYYY-MM-DD"
  const [difficulty, setDifficulty] = useState("Medium");

  const addTodo = (e) => {
    e.preventDefault();
    const v = title.trim();
    if (!v) return;
    dispatch({
      type: ACTIONS.ADD,
      payload: {
        id: nanoid(),
        title: v,
        completed: false,
        createdAt: Date.now(),
        dueDate: dueDate || null,
        difficulty,
      },
    });
    setTitle("");
    setDueDate("");
    setDifficulty("Medium");
  };

  return (
    <form onSubmit={addTodo} className="row g-2 mb-3">
      <div className="col-12 col-md-6">
        <div className="input-group">
          <span className="input-group-text">
            <i className="bi bi-plus-lg"></i>
          </span>
          <input
            className="form-control"
            placeholder="Add a new task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
      </div>

      <div className="col-6 col-md-3">
        <input
          type="date"
          className="form-control"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
      </div>

      <div className="col-6 col-md-2">
        <select
          className="form-select"
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
        >
          {DIFFICULTY.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>

      <div className="col-12 col-md-1 d-grid">
        <button className="btn btn-primary">Add</button>
      </div>
    </form>
  );
};

export default TodoInput;
