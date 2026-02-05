import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import AddTodoForm from './componets/AddTodoForm'
import Todo from './componets/Todo'


function App() {
  const [count, setCount] = useState(0)

  return (
    <div className=' h-dvh w-full bg-slate-600 py-3 md:px-[20%]'>
      <p className=' text-2xl font-semibold text-white text-center underline'>React-Redux Toolkit Todo</p>
      <AddTodoForm/>
      <Todo/>
    </div>
  )
}

export default App
