import { useTodos } from "../context/TodoContext";

const Filters = () => {
  const { filter, setFilter, sortBy, setSortBy } = useTodos();

  return (
    <div className="d-flex flex-wrap gap-2 align-items-center mb-3 w-100">
      <div className="btn-group">
        {["all", "active", "completed"].map((f) => {
          let btnClass = "btn btn-outline-secondary"; // default abu-abu

          if (filter === f) {
            if (f === "all") btnClass = "btn btn-primary";
            if (f === "active") btnClass = "btn btn-warning";
            if (f === "completed") btnClass = "btn btn-success";
          }

          return (
            <button key={f} className={btnClass} onClick={() => setFilter(f)}>
              {f[0].toUpperCase() + f.slice(1)}
            </button>
          );
        })}
      </div>

      <div className="input-group" style={{ maxWidth: 170 }}>
        <span className="input-group-text">
          <i className="bi bi-sort-down"></i>
        </span>
        <select
          className="form-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="created">Newest</option>
          <option value="due">Due Date</option>
          <option value="difficulty">Difficulty</option>
        </select>
      </div>
    </div>
  );
};

export default Filters;
