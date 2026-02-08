import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AddTodo from './component/addtodo'
import Todos from './component/todos'

function App() {
  
  return (
  <>  <h1 >Redux Toolkit Todo</h1>
    <AddTodo />
    <Todos />
  </>
  )
}

export default App
