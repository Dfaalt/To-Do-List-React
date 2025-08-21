import { createContext, useContext, useState, useCallback } from "react";
import ConfirmModal from "../components/ConfirmModal";

const ConfirmContext = createContext(null);

export const ConfirmProvider = ({ children }) => {
  const [state, setState] = useState({
    show: false,
    title: "Confirm",
    body: "",
    onConfirm: null,
  });

  const open = useCallback((body, onConfirm, title = "Confirm") => {
    setState({ show: true, body, onConfirm, title });
  }, []);

  const close = useCallback(() => {
    setState((s) => ({ ...s, show: false }));
  }, []);

  const value = useCallback(
    (body, onConfirm, title) => {
      open(body, onConfirm, title);
    },
    [open]
  );

  return (
    <ConfirmContext.Provider value={value}>
      {children}
      <ConfirmModal
        show={state.show}
        title={state.title}
        body={state.body}
        onCancel={close}
        onConfirm={() => {
          state.onConfirm?.();
          close();
        }}
      />
    </ConfirmContext.Provider>
  );
};

export const useConfirm = () => {
  const ctx = useContext(ConfirmContext);
  if (!ctx) throw new Error("useConfirm must be used within ConfirmProvider");
  return ctx; // fungsi confirm(body, onConfirm, title?)
};
