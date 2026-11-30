import { useState } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { addTodo, updateTodo } from '../features/todo/todoSlice';

function TodoForm({ editingTodo }) {
  const [input, setInput] = useState(editingTodo ? editingTodo.text : '');
  const dispatch = useDispatch();

  const submitHandler = (e) => {
    e.preventDefault();
    const trimmedInput = input.trim();
    if (!trimmedInput) return;

    if (editingTodo) {
      dispatch(updateTodo({ id: editingTodo.id, text: trimmedInput }));
    } else {
      dispatch(addTodo(trimmedInput));
    }
    setInput("");
  };

  return (
    <form onSubmit={submitHandler}>
      <input
        type="text"
        autoFocus={Boolean(editingTodo)}
        className="bg-gray-800 rounded border border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-900 text-base outline-none text-gray-100 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
        placeholder='Enter a todo...'
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button
        type='submit'
        className="text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg ml-4"
      >
        {editingTodo ? 'Edit Todo' : 'Add Todo'}
      </button>
    </form>
  );
}

function AddTodo() {
  const editingTodo = useSelector((state) => state.editingTodo);
  return <TodoForm key={editingTodo ? editingTodo.id : 'add'} editingTodo={editingTodo} />;
}

export default AddTodo