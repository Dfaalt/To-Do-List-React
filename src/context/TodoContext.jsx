import {
  createContext,
  useContext,
  useReducer,
  useMemo,
  useState,
  useEffect,
} from "react";
import { todoReducer } from "../reducers/todoReducer"; // ACTIONS gak wajib kalau gak dipakai di sini

const STORAGE_KEY = "todos:v1";

const initTodos = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const TodoContext = createContext();

const TodoProvider = ({ children }) => {
  // ✅ langsung load dari localStorage saat reducer dibuat (tanpa HYDRATE)
  const [todos, dispatch] = useReducer(todoReducer, [], initTodos);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("created");

  // ✅ persist tiap kali todos berubah
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch {}
  }, [todos]);

  const filtered = useMemo(() => {
    let list = [...todos];
    if (filter === "active") list = list.filter((t) => !t.completed);
    if (filter === "completed") list = list.filter((t) => t.completed);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((t) => t.title.toLowerCase().includes(q));
    }
    if (sortBy === "due") {
      list.sort((a, b) => {
        const da = a.dueDate ? new Date(a.dueDate).getTime() : Infinity;
        const db = b.dueDate ? new Date(b.dueDate).getTime() : Infinity;
        return da - db;
      });
    } else if (sortBy === "difficulty") {
      const rank = { Easy: 1, Medium: 2, Hard: 3 };
      list.sort(
        (a, b) => rank[b.difficulty || "Easy"] - rank[a.difficulty || "Easy"]
      );
    } else {
      list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    }
    return list;
  }, [todos, filter, query, sortBy]);

  const stats = useMemo(() => {
    const total = todos.length;
    const done = todos.filter((t) => t.completed).length;
    return { total, done, left: total - done };
  }, [todos]);

  const value = {
    todos,
    filtered,
    filter,
    setFilter,
    query,
    setQuery,
    dispatch,
    stats,
    sortBy,
    setSortBy,
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};

const useTodos = () => useContext(TodoContext);

export { TodoProvider, useTodos };
