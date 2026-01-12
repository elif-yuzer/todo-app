import React, { memo } from "react";
import imgIcon from "../assets/images/icon-cross.svg";

const TodoList = memo(({ todos, toggleTodo, onDelete }) => {
  //console.log("TodoList render edliliyor bos bır fonksıyon olmasına ragmen");

  const handleDelete = (id) => {
    onDelete(id);
  };

  return (
    <div>
      <ul id="todo-list">
        {todos.map((todo) => {
          const d = todo.date ? new Date(todo.date) : null;
          const hasValidDate = d && !Number.isNaN(d.getTime());
          return (
            <li key={todo.id} className={todo.isCompleted ? "completed" : ""}>
              <input
                onChange={() => toggleTodo(todo.id)}
                type="checkbox"
                checked={todo.isCompleted}
              />
              <div className="todo-content">
                <span>{todo.gorev}</span>
                {hasValidDate && (
                  <span className="todo-date">
                    {d.toLocaleString("tr-TR", {
                      dateStyle: "short",
                      timeStyle: "short",
                    })}
                  </span>
                )}
              </div>
              <button
                onClick={() => handleDelete(todo.id)}
                className="delete-btn"
              >
                <img src={imgIcon} alt="delete" />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
});

export default TodoList;
