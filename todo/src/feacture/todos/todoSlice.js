import {createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
    todos: [{id:1,text :'hello world'}]
}
export const todoSlice = createSlice({
    name:'todos',
    initialState,  
    reducers:{
      addTodo :(state , action )=>{
        const newtodo ={
        id:nanoid(),
        text:action.payload
        }
        state.todos.push(newtodo)
      },
      removetodo :(state, action)=>{
        state.todos = state.todos.filter((todo)=>todo.id !== action.payload)
      },
      update :(state , action)=>{
        const {id , text} = action.payload
        const existingtodo = state.todos.find((todo)=>todo.id === id)       
        if (existingtodo) {
          existingtodo.text = text
        }                           
      },

    } 
})
export const {addTodo ,removetodo , update }=todoSlice.actions
export default todoSlice.reducer