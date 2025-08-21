import TodoItem from "./TodoItem";
import { useTodos } from "../context/TodoContext";

const TodoList = () => {
  const { filtered } = useTodos();
  if (!filtered.length) {
    return (
      <div className="text-center text-secondary py-4">No tasks found.</div>
    );
  }
  return (
    <ul className="list-group shadow-sm">
      {filtered.map((t) => (
        <TodoItem key={t.id} todo={t} />
      ))}
    </ul>
  );
};

export default TodoList;
