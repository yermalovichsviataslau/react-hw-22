export const add = (title) => ({
  type: "ADD",
  payload: { id: crypto.randomUUID(), title },
});

export const deleteTask = (id) => ({
  type: "DELETE",
  payload: { id },
});

export const deleteAllTask = () => ({
  type: "DELETEALL",
});

export const isDone = (id) => ({
  type: "DONE",
  payload: { id },
});