import dispatcher from "./dispatcher";

let state = [];
const listeners = new Set()

function reduce(state, action) {
  switch (action.type) {
    case 'ADD': {
      const title = action.payload?.title?.trim();
      if (!title) {
        return state;
      }

      const newTask = {
        id: action.payload.id ?? crypto.randomUUID(),
        title,
        isDone: false,
      };

      return [...state, newTask];
    }

    case 'DELETE': {
      const targetId = action.payload?.id;
      if (targetId === undefined) {
        return state;
      }

      return state.filter((task) => task.id !== targetId);
    }

    case 'DELETEALL': {
      return [];
    }

    case 'DONE': {
      const targetId = action.payload?.id;
      if (targetId === undefined) {
        return state;
      }

      return state.map((task) =>
        task.id === targetId ? { ...task, isDone: !task.isDone } : task
      );
    }

    default:
      return state;
  }
}

dispatcher.register((action) =>{
  const nextState = reduce(state, action)
  if(nextState === state) return;
  state = nextState;
  listeners.forEach((listener) => listener());
})

export const store = {
  getState: () => state,
  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};