import { createSlice, nanoid } from "@reduxjs/toolkit"

const initialState = {
    todos: [
        {
            id: 1,
            text: "learn redux"
        }
    ],
    editingTodo: null
}

export const todoSlice = createSlice({
    name: "Todo",
    initialState,
    reducers: {
        addTodo: (state, action) => {
            const todo = {
                id: nanoid(),
                text: action.payload
            }
            state.todos.push(todo)
        },
        removeTodo: (state, action) => {
            state.todos = state.todos.filter((todo) => todo.id != action.payload)
            if (state.editingTodo && state.editingTodo.id == action.payload) {
                state.editingTodo = null
            }
        },
        updateTodo: (state, action) => {
            const { id, text } = action.payload
            const todo = state.todos.find((todo) => todo.id == id)
            if (todo) {
                todo.text = text
            }
            state.editingTodo = null
        },
        setEditingTodo: (state, action) => {
            state.editingTodo = action.payload;
        }
    }
})

export const { addTodo, removeTodo, updateTodo, setEditingTodo } = todoSlice.actions

export default todoSlice.reducer
