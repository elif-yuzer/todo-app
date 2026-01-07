import React, { memo } from "react";
import imgIcon from '../assets/images/icon-cross.svg'

const TodoList = memo(({ todos,toggleTodo,setTodos }) => {
  console.log("TodoList render edliliyor bos bır fonksıyon olmasına ragmen");

  const handleDelete=(id)=>{
      setTodos(todos.filter((todo=> todo.id!==id ))
       
)}

  
  return (
    <div>
      <ul id="todo-list">
        {todos.map((todo) => (
             
          <li key={todo.id} className={todo.isCompleted ? "completed" : ""}>
           <input onChange={()=>toggleTodo(todo.id)} type="checkbox" checked={todo.isCompleted} />
          
            <div className="todo-content">
              <span>{todo.gorev}</span>
              <span className="todo-date">
                {new Date(todo.date).toLocaleString("tr-TR", {
                  dateStyle: "short",
                  timeStyle: "short",
                })}
              </span>
            </div>
            <button onClick={()=>handleDelete(todo.id)} className="delete-btn">
              <img src={imgIcon} alt="delete" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
});

export default TodoList;
