import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeTodo } from '../features/todo/todoSlice'
import { FaTrash } from 'react-icons/fa'

function Todo() {
    const todos=useSelector(state=>state.todos)
    const dispatch=useDispatch()
    
  return (
    <div className=' my-2'>
        <p className=' text-white text-center text-lg '>Todos</p>
        {todos.map((todo)=>(
            <div key={todo.id} className=' bg-white rounded-md shadow-md my-2 px-2 flex flex-wrap justify-between'>
                <p className='  text-lg'>{todo.text}</p>
                <button onClick={()=>{dispatch(removeTodo(todo.id))}}><FaTrash/></button>
            </div>
        ))

        }
    </div>
  )
}

export default Todo
