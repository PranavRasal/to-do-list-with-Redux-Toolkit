import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removetodo } from '../feacture/todos/todoSlice'

function Todos() {
    const todos = useSelector(state => state.todos)
    const dispatch = useDispatch()

  return (
    <div className="mt-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-white">Your Tasks</h2>
        <span className="bg-indigo-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
          {todos.length} {todos.length === 1 ? 'Task' : 'Tasks'}
        </span>
      </div>
      
      {todos.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🎉</div>
          <p className="text-indigo-200 text-lg">No tasks yet! Add one to get started.</p>
        </div>
      ) : (
        <ul className="list-none space-y-3">
          {todos.map((todo, index) => (
            <li
              className="group flex justify-between items-center bg-white/20 backdrop-blur px-5 py-4 rounded-xl border border-white/30 hover:bg-white/30 transition-all duration-200 ease-in-out transform hover:scale-[1.02] hover:shadow-lg"
              key={todo.id}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-3 flex-1">
                <div className="flex-shrink-0 w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {index + 1}
                </div>
                <div className='text-white text-lg break-words flex-1'>{todo.text}</div>
              </div>
              <button
                onClick={() => dispatch(removetodo(todo.id))}
                className="ml-4 text-white bg-red-500/80 border-0 py-2 px-3 focus:outline-none hover:bg-red-600 rounded-lg transition-all duration-200 transform hover:scale-110 group-hover:shadow-lg"
                title="Delete task"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                  />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Todos