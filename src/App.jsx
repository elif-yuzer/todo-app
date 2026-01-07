import { useState,useEffect } from "react";
import Header from "./components/Header";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import ListFooter from "./components/ListFooter";

function App() {
  const [todos,setTodos]=useState(JSON.parse(localStorage.getItem("todos")) || [])
    
  
  const [theme,setTheme]=useState("light")
  const toggleTheme=()=>{
    setTheme(theme=="light" ? "dark" : "light")
  }
  const [filter,setFilter]=useState("All")
  //sideeffect doma mudahale ettım
  useEffect(()=>{
   theme=="dark" ? document.body.classList.add("dark-theme") :document.body.classList.remove("dark-theme")
  },[theme])

  useEffect(()=>{
    localStorage.setItem("todos" , JSON.stringify(todos))
  },[todos])

  const addTodo=(text,tarih)=>{
     
    /* console.log(gorev,tarih); */
    const yeniObje= {
      id:Date.now(),
      gorev:text,
      date:tarih,
      isCompleted:false
    }
  setTodos([...todos, yeniObje])
  }
  const toggleTodo=(id)=>{
   setTodos(todos.map((todo)=>todo.id===id ? {...todo, isCompleted:!todo.isCompleted} : todo))
  }

  let filteredTodos=todos
  if(filter==="Active"){
    filteredTodos=todos.filter(todo=>todo.isCompleted == false)
  }
  if(filter==="Completed"){
    filteredTodos=todos.filter(todo=>todo.isCompleted == true)
  }
  
  return (
    <div className="page-background" >
     <div className="todo-container">
       <Header onColorChange={toggleTheme} theme={theme}/>
       <TodoInput newTodo={addTodo}/>
       <TodoList todos={filteredTodos} toggleTodo={toggleTodo} setTodos={setTodos}/>
       <ListFooter todos={filteredTodos} setTodos={setTodos} changeFilter={setFilter}  />
     </div>
   
    </div>
  );
}

export default App;