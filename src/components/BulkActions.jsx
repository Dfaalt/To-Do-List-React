import { ACTIONS } from "../reducers/todoReducer";
import { useTodos } from "../context/TodoContext";
import { useConfirm } from "../context/ConfirmContext";
import { toast } from "react-toastify";

const BulkActions = () => {
  const { todos, dispatch } = useTodos();
  const confirm = useConfirm();
  const hasTodos = todos.length > 0;
  const hasCompleted = todos.some((t) => t.completed);

  return (
    <div className="d-flex gap-2 mb-3">
      <button
        className="btn btn-outline-primary my-2"
        onClick={() => dispatch({ type: ACTIONS.TOGGLE_ALL })}
        disabled={!hasTodos}
        title={!hasTodos ? "No tasks yet" : "Mark all as done/undone"}
      >
        <i className="bi bi-check2-all me-1"></i> Toggle All
      </button>

      <button
        className="btn btn-outline-danger my-2"
        onClick={() => {
          confirm("Clear all completed tasks? You can't undo this.", () => {
            dispatch({ type: ACTIONS.CLEAR_COMPLETED });
            toast.info("All completed tasks cleared!");
          });
        }}
        disabled={!hasCompleted}
        title={!hasCompleted ? "No completed tasks" : "Delete completed tasks"}
      >
        <i className="bi bi-trash me-1"></i> Clear Completed
      </button>
    </div>
  );
};

export default BulkActions;
