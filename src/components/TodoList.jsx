import {useContext} from 'react'
import { TodoContext } from '../App'

function TodoList() {
  const { todos, setTodos } = useContext(TodoContext);

  const toggleTodo = (index) => {
    setTodos(
      todos.map((todo, i) =>
        i === index ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const removeTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <ul className="space-y-3 w-full max-w-md">
      {todos.map((todo, index) => (
        <li
          key={index}
          className="flex justify-between items-center bg-white p-3 rounded-lg shadow"
        >
          <span
            onClick={() => toggleTodo(index)}
            className={`cursor-pointer ${
              todo.completed ? "line-through text-gray-400" : "text-gray-800"
            }`}
          >
            {todo.text}
          </span>
          <button
            onClick={() => removeTodo(index)}
            className="text-red-500 hover:text-red-700"
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TodoList