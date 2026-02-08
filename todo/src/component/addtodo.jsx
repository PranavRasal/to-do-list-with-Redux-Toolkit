import React, {useState} from 'react'
import {useDispatch} from 'react-redux'
import {addTodo} from '../feacture/todos/todoSlice' 

function AddTodo() {

    const [input, setInput] = useState('')
    const dispatch = useDispatch()

    const addTodoHandler = (e) => {
        e.preventDefault()
        if (input.trim()) {
          dispatch(addTodo(input))
          setInput('')
        }
    }

  return (
    <form onSubmit={addTodoHandler} className="mb-8">
      <div className="flex gap-3">
        <input
          type="text"
          className="flex-1 bg-white/20 backdrop-blur rounded-xl border-2 border-white/30 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/50 text-base outline-none text-white placeholder-indigo-200 py-3 px-5 leading-6 transition-all duration-200 ease-in-out"
          placeholder="What needs to be done?"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          type="submit"
          className="text-white bg-gradient-to-r from-indigo-500 to-purple-600 border-0 py-3 px-8 focus:outline-none hover:from-indigo-600 hover:to-purple-700 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 ease-in-out"
        >
          ➕ Add
        </button>
      </div>
    </form>
  )
}

export default AddTodo