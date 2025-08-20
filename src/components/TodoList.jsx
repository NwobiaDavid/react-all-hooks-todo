import {useContext, useMemo, useCallback, useLayoutEffect, useRef } from 'react'
import { TodoContext } from '../App'

function TodoList() {
  const { todos, dispatch } = useContext(TodoContext);
  const listRef = useRef(null);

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
  
  useLayoutEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [todos]);

  return (
   <div className="w-full max-w-md">
      <p className="mb-3 text-gray-600">
        ✅ Completed: {completedCount} / {todos.length}
      </p>
      <ul ref={listRef} className="space-y-3 max-h-64 overflow-y-auto border border-gray-100 rounded-lg p-2 bg-gray-50">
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