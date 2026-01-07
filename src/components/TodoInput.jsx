import React, {memo} from 'react'
import { use } from 'react'
import { useState } from 'react'



const TodoInput = memo(({name ,newTodo}) => {
     const [task,setTask]=useState("")

     const [isDateVisible , setDateVisible]=useState(false)
     const [taskDate,setTaskDate]=useState("")

      const handleChange=(e)=>{
        setTask(e.target.value)
       
  }

  const handleSubmit=(e)=>{
    e.preventDefault()
    newTodo(task,taskDate)
     setTaskDate("")
    setTask("")
    setDateVisible(false)
    
   
  }
  const handleDate=()=>{
   setDateVisible(true)
    
   

  }
  const handleDateChange=(e)=>{
    /* const yeniTarih=e.target.value
    setTaskDate(yeniTarih)
      console.log(yeniTarih) */
      setTaskDate(e.target.value)
      
    
  }
 /*  console.log("TodoInput render edildi"); */
  return (
    <div className='todoInputContainer'>
        <form id='todo-form' onSubmit={handleSubmit}>
            <input type="text"
            id='todo-input'
            placeholder='Create a new todo...'
            autoComplete='off'
            value={task}
            name={name}
            onChange={handleChange}
             />
             {!isDateVisible && <button  type='button' id='date-btn' onClick={handleDate}>📅</button>  }
              {isDateVisible && <input onChange={handleDateChange}  id='date-input' type="datetime-local"  value={taskDate}/>}
         
        </form>
       
       
    </div>
  )
})

export default TodoInput