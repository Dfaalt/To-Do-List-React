import { useTodos } from "../context/TodoContext";

const Stats = () => {
  const { stats } = useTodos();
  return (
    <div className="d-flex gap-3 align-items-center small text-secondary my-2">
      <span>
        <i className="bi bi-list-check me-1"></i>Total: {stats.total}
      </span>
      <span>
        <i className="bi bi-check2-circle me-1"></i>Done: {stats.done}
      </span>
      <span>
        <i className="bi bi-hourglass-split me-1"></i>Left: {stats.left}
      </span>
    </div>
  );
}

export default Stats;