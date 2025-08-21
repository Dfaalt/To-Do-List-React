export const ACTIONS = {
  ADD: "ADD",
  TOGGLE: "TOGGLE",
  REMOVE: "REMOVE",
  UPDATE: "UPDATE",
  CLEAR_COMPLETED: "CLEAR_COMPLETED",
  TOGGLE_ALL: "TOGGLE_ALL",
};

export const todoReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.ADD:
      return [action.payload, ...state];
    case ACTIONS.TOGGLE:
      return state.map((t) =>
        t.id === action.payload ? { ...t, completed: !t.completed } : t
      );
    case ACTIONS.REMOVE:
      return state.filter((t) => t.id !== action.payload);
    case ACTIONS.UPDATE:
      return state.map((t) =>
        t.id === action.payload.id ? { ...t, ...action.payload.fields } : t
      );
    case ACTIONS.CLEAR_COMPLETED:
      return state.filter((t) => !t.completed);
    case ACTIONS.TOGGLE_ALL: {
      const allDone = state.every((t) => t.completed);
      return state.map((t) => ({ ...t, completed: !allDone }));
    }
    default:
      return state;
  }
};
