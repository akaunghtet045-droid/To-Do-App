
import { useEffect, useRef, useState } from 'react'
import todoicon from '../icon/todo_icon.png'
import Todolist from './Todolist'


function Todo() {

  const [todolist,settodolist] = useState(localStorage.getItem("todo") ? JSON.parse(localStorage.getItem("todo")) : [])

  const inputtext = useRef()

  const app = () => {

    if (inputtext === "") {
      return null
    }
    const inputvalue = inputtext.current.value.trim()

    const newtodo = {
      id:Date.now(),
      text: inputvalue,
      iscomplete: false
      
    }

    settodolist((prev) => [...prev,newtodo])
    inputtext.current.value = "";
  }

  const removeicon = (id) => {
    settodolist((prev) => {
      return prev.filter((todo) => todo.id !== id)
    }) 
  }

  const toggle = (id) => {
    settodolist((prev) => {
      return prev.map((todo) => {
        if (todo.id === id) {
          return {...todo, iscomplete : !todo.iscomplete}
        } 
        return todo
      }) 
    })
  }

  useEffect(() => {
    localStorage.setItem("todo",JSON.stringify(todolist))}
  ,[todolist])

  return (
    <div className="bg-white place-self-center w-11/12 max-w-md flex flex-col p-7 min-h-[550px]  rounded-2xl">
        
    {/*---------title-------*/}

    <div className="flex items-center mt-7 gap-2">
        <img src={todoicon} alt="todo" className='w-8'/>
        <h1 className="text-3xl font-semibold">To-Do List</h1>
    </div>

    {/*---------inputbox-------*/}

    <div className='flex items-center my-7 bg-gray-200 rounded-full'>
        <input ref={inputtext}  className='bg-transparent border-0 outline-none flex-1 h-14 pl-6 pr-2 placeholder:text-slate-600' type="text"  placeholder='Add your task'/>
        <button onClick={app} className=' border-none rounded-full bg-orange-600 w-30 h-14 text-white text-lg font-medium cursor-pointer'>ADD +</button>
    </div>

    {/*---------todo list-------*/}
    <div>
      {todolist.map((todo,index) => {
        return <Todolist key={index} text={todo.text} id={todo.id} iscomplete={todo.iscomplete} deleteicon={removeicon} toggle={toggle}/>
      })}
    </div>
  

    </div>
  )
}

export default Todo