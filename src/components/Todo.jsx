import { useState } from "react";
import dispatcher from "../flux/dispatcher";
import { add, deleteTask, deleteAllTask, isDone } from "../flux/actions";
import { useStore } from "../flux/useStore";

function Todo() {
  const [title, setTitle] = useState("");
  const tasks = useStore((state) => state);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    dispatcher.dispatch(add(title));
    setTitle("");
  };

  return (
    <div>
      <h1>Todo</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="title">
          Title:
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>
        <button type="submit">Добавить</button>
        {tasks.length > 0 && (
          <button
            type="button"
            onClick={() => dispatcher.dispatch(deleteAllTask())}
          >
            Удалить все
          </button>
        )}
      </form>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <span
              style={{
                textDecoration: task.isDone ? "line-through" : "none",
                cursor: "pointer",
              }}
              onClick={() => dispatcher.dispatch(isDone(task.id))}
            >
              {task.title}
            </span>
            <button
              type="button"
              onClick={() => dispatcher.dispatch(deleteTask(task.id))}
            >
              Удалить
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;