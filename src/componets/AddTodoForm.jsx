import React from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../features/todo/todoSlice'

function AddTodoForm() {
    const dispatch = useDispatch()
    const addNewTodo=()=>{
        const text= document.querySelector(`#todotext`).value
        dispatch(addTodo(text))
        document.querySelector(`#todotext`).value=""
    }
  return (
    <div className=' w-full rounded-lg overflow-hidden my-6 flex flex-wrap shadow-lg'>
        <input type="text" name="" id="todotext" placeholder=' Enter what you want to do.' className=' w-[80%] border text-xl font-semibold outline-none p-1' />
        <button className=' w-[20%] text-lg bg-green-600 text-white font-semibold' onClick={addNewTodo}>Add New</button>
    </div>
  )
}

export default AddTodoForm
