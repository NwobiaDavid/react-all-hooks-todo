import {useContext, useMemo, useCallback } from 'react'
import { TodoContext } from '../App'

function TodoList() {
  const { todos, dispatch } = useContext(TodoContext);

  const toggleTodo = useCallback(
    (index) => {
      dispatch({ type: "TOGGLE", payload: index });
    },
    [dispatch]
  );

  const removeTodo = useCallback(
    (index) => {
      dispatch({ type: "REMOVE", payload: index });
    },
    [dispatch]
  );

   const completedCount = useMemo(() => {
    console.log("Calculating completed todos...");
    return todos.filter((todo) => todo.completed).length;
  }, [todos]);
  
  return (
   <div className="w-full max-w-md">
      <p className="mb-3 text-gray-600">
        ✅ Completed: {completedCount} / {todos.length}
      </p>
      <ul className="space-y-3">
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
    </div>
  );
}

export default TodoList