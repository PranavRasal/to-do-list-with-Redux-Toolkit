import { configureStore } from '@reduxjs/toolkit';
import todoReducer from '../feacture/todos/todoSlice';


export const store = configureStore({
    reducer : todoReducer

    
})