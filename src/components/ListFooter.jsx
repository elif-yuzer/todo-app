import React from "react";

const ListFooter = ({ todos, setTodos, changeFilter }) => {
  console.log(todos);

  const handleClearTask = () => {
    setTodos(todos.filter((todo) => todo.isCompleted == false));
  };

  const kalanTodo = todos.filter((todo) => todo.isCompleted === false).length;
  return (
    <div>
      <div className="list-footer">
        <span id="items-left">{kalanTodo} items left</span>
        <div className="filters desktop-only">
          <button
            onClick={() => changeFilter("All")}
            className="filter-btn active"
          >
            All
          </button>
          <button onClick={() => changeFilter("Active")} className="filter-btn">
            Active
          </button>
          <button
            onClick={() => changeFilter("Completed")}
            className="filter-btn"
          >
            Completed
          </button>
        </div>
        <button onClick={handleClearTask} id="clear-btn">
          Clear Completed
        </button>
      </div>
      <div className="filter-box mobile-only">
        <button className="filter-btn active">All</button>
        <button className="filter-btn">Active</button>
        <button className="filter-btn">Completed</button>
      </div>
    </div>
  );
};

export default ListFooter;
