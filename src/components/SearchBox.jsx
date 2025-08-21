import { useTodos } from "../context/TodoContext";

const SearchBox = () => {
  const { query, setQuery } = useTodos();
  return (
    <div className="row mb-3">
      <div className="col-12 col-md-6 ">
        <div className="input-group">
          <span className="input-group-text">
            <i className="bi bi-search"></i>
          </span>
          <input
            className="form-control"
            placeholder="Search tasks..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

export default SearchBox;
