import { useState } from "react";
import { useTodos } from "../context/TodoContext";
import { ACTIONS } from "../reducers/todoReducer";
import { useConfirm } from "../context/ConfirmContext";
import { toast } from "react-toastify";
import { DIFFICULTY } from "../utils/constants";

const TodoItem = ({ todo }) => {
  const { dispatch } = useTodos();
  const confirm = useConfirm();
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(todo.title);

  // state untuk edit difficulty & due date
  const [editDifficulty, setEditDifficulty] = useState(
    todo.difficulty || "Medium"
  );
  const [editDueDate, setEditDueDate] = useState(todo.dueDate || "");

  // save: ikut kirim difficulty & due date
  const save = () => {
    const v = text.trim();
    if (!v) return;
    dispatch({
      type: ACTIONS.UPDATE,
      payload: {
        id: todo.id,
        fields: {
          title: v,
          difficulty: editDifficulty,
          dueDate: editDueDate || null,
        },
      },
    });
    setEditing(false);
    toast.success("Task updated!");
  };

  //  hitung berdasarkan tanggal (tanpa jam)
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  let isOverdue = false;
  let isDueToday = false;

  if (!todo.completed && todo.dueDate) {
    const due = new Date(todo.dueDate);
    due.setHours(0, 0, 0, 0);

    isOverdue = due < startOfToday; // kemarin-kemarin → overdue
    isDueToday = due.getTime() === startOfToday.getTime(); // tepat hari ini
  }

  const difficultyClass = (p) => {
    if (p === "Hard") return "text-bg-danger";
    else if (p === "Medium") return "text-bg-warning";
    else return "text-bg-secondary";
  };

  return (
    <li className="list-group-item d-flex align-items-center gap-2">
      {/* toggle complete */}
      <input
        className="form-check-input"
        type="checkbox"
        checked={todo.completed}
        onChange={() => dispatch({ type: ACTIONS.TOGGLE, payload: todo.id })}
      />
      {/* blok editing: dari input single → form kecil (title + date + difficulty) */}
      {editing ? (
        <div className="d-flex flex-wrap align-items-center gap-2 flex-grow-1">
          {/* Title */}
          <input
            className="form-control"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") save(); // Enter = Save
              if (e.key === "Escape") setEditing(false); // Escape = Cancel
            }}
            autoFocus
            placeholder="Edit title"
          />

          {/* Due Date */}
          <div className="input-group" style={{ width: 180 }}>
            <span className="input-group-text">
              <i className="bi bi-calendar-event"></i>
            </span>
            <input
              type="date"
              className="form-control"
              value={editDueDate}
              onChange={(e) => setEditDueDate(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") save(); // Enter = Save
                if (e.key === "Escape") setEditing(false); // Escape = Cancel
              }}
            />
          </div>

          {/* Difficulty */}
          <div className="input-group" style={{ width: 160 }}>
            <span className="input-group-text">
              <i className="bi bi-flag"></i>
            </span>
            <select
              className="form-select"
              value={editDifficulty}
              onChange={(e) => setEditDifficulty(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") save(); // Enter = Save
                if (e.key === "Escape") setEditing(false); // Escape = Cancel
              }}
            >
              {/* sesuaikan opsi dengan constants kamu */}
              {DIFFICULTY.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        </div>
      ) : (
        <span
          className="flex-grow-1 d-flex align-items-center flex-wrap gap-2"
          onDoubleClick={() => setEditing(true)}
          title="Double click to edit"
          role="button"
        >
          {/* Title – coret & pudar saat completed */}
          <span
            className={
              todo.completed
                ? "text-decoration-line-through text-secondary"
                : ""
            }
          >
            {todo.title}
          </span>

          {/* Difficulty badge – background tetap, teks aja yang dicoret/pudar */}
          {todo.difficulty && (
            <span className={`badge ${difficultyClass(todo.difficulty)}`}>
              <span
                className={
                  todo.completed
                    ? "text-decoration-line-through opacity-75"
                    : ""
                }
              >
                {todo.difficulty}
              </span>
            </span>
          )}

          {/* Due date badge – background tetap, teks aja yang dicoret/pudar */}
          {todo.dueDate && (
            <span
              className={`badge ${
                todo.completed
                  ? "text-bg-success"
                  : isOverdue
                  ? "text-bg-danger"
                  : isDueToday
                  ? "text-bg-warning text-dark"
                  : "text-bg-info"
              }`}
            >
              <i className="bi bi-calendar-event me-1"></i>
              <span
                className={
                  todo.completed
                    ? "text-decoration-line-through opacity-75"
                    : ""
                }
              >
                {todo.dueDate}
                {isOverdue ? " • Overdue" : isDueToday ? " • Today" : ""}
              </span>
            </span>
          )}
        </span>
      )}
      {/* Tombol Edit / Save */}
      <button
        className={`btn btn-sm ${
          editing ? "btn-outline-success" : "btn-outline-secondary"
        }`}
        onClick={() => {
          if (editing) {
            save(); // ✔ Save kalau lagi edit
          } else {
            setEditing(true); // ✎ Masuk mode edit
          }
        }}
        title={editing ? "Save" : "Edit"}
      >
        <i className={`bi ${editing ? "bi-check-lg" : "bi-pencil"}`}></i>
      </button>

      {/* Tombol Cancel / Delete */}
      <button
        className="btn btn-sm btn-outline-danger"
        title={editing ? "Cancel" : "Delete"}
        onClick={() => {
          if (editing) {
            // ❌ Cancel edit
            setText(todo.title);
            setEditDifficulty(todo.difficulty || "Medium");
            setEditDueDate(todo.dueDate || "");
            setEditing(false);
            return;
          }

          // 🗑 Delete task
          confirm(`Delete task "${todo.title}"?`, () => {
            dispatch({ type: ACTIONS.REMOVE, payload: todo.id });
            toast.success(`Task "${todo.title}" deleted!`);
          });
        }}
      >
        <i className="bi bi-x-lg"></i>
      </button>
    </li>
  );
};

export default TodoItem;
