const ListFooter = ({ todos, filter, changeFilter, clearCompleted }) => {
  const handleClearTask = () => {
    clearCompleted();
  };

  const kalanTodo = todos.filter((todo) => todo.isCompleted === false).length;

  return (
    <div>
      <div className="list-footer">
        <span id="items-left">{kalanTodo} items left</span>

        <div className="filters desktop-only">
          <button
            onClick={() => changeFilter("All")}
            className={filter === "All" ? "filter-btn active" : "filter-btn"}
          >
            All
          </button>
          <button
            onClick={() => changeFilter("Active")}
            className={filter === "Active" ? "filter-btn active" : "filter-btn"}
          >
            Active
          </button>
          <button
            onClick={() => changeFilter("Completed")}
            className={
              filter === "Completed" ? "filter-btn active" : "filter-btn"
            }
          >
            Completed
          </button>
        </div>

        <button onClick={handleClearTask} id="clear-btn">
          Clear Completed
        </button>
      </div>

      <div className="filter-box mobile-only">
        <button
          onClick={() => changeFilter("All")}
          className={filter === "All" ? "filter-btn active" : "filter-btn"}
        >
          All
        </button>
        <button
          onClick={() => changeFilter("Active")}
          className={filter === "Active" ? "filter-btn active" : "filter-btn"}
        >
          Active
        </button>
        <button
          onClick={() => changeFilter("Completed")}
          className={
            filter === "Completed" ? "filter-btn active" : "filter-btn"
          }
        >
          Completed
        </button>
      </div>
    </div>
  );
};

export default ListFooter;
