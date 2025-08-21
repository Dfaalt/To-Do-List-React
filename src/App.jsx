import Header from "./components/Header";
import TodoInput from "./components/TodoInput";
import SearchBox from "./components/SearchBox";
import Filters from "./components/Filters";
import Stats from "./components/Stats";
import TodoList from "./components/TodoList";
import BulkActions from "./components/BulkActions";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { useEffect } from "react";

const App = () => {
  // Aktifkan tema gelap Bootstrap (opsional)
  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", "dark"); // ganti "light" bila perlu
  }, []);

  return (
    <div className="container py-2">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-8 col-xl-8">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-4">
              <Header />
              <TodoInput />
              <SearchBox />
              <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
                <Filters />
                <Stats />
              </div>
              <TodoList />
              <BulkActions />
              <p className="text-center text-secondary mt-2 mb-0 small">
                Tip: double-click task untuk edit 🔧
              </p>
              <p className="text-center text-secondary mt-2 small">By Dfaalt</p>
              <ToastContainer
                position="top-right"
                autoClose={2000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                pauseOnHover
                theme="dark"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
