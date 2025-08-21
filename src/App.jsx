/* eslint-disable react-refresh/only-export-components */
import { useState, useEffect, useReducer, createContext, useRef, useSyncExternalStore } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import todoStore from "./stores/todoExternalStore";

export const TodoContext = createContext();

function todoReducer(state, action) {
  switch (action.type) {
    case "ADD":
      return [...state, { text: action.payload, completed: false }];
    case "TOGGLE":
      return state.map((todo, index) =>
        index === action.payload ? { ...todo, completed: !todo.completed } : todo
      );
    case "REMOVE":
      return state.filter((_, index) => index !== action.payload);
    default:
      return state;
  }
}

function initTodos() {
  return todoStore.getSnapshot();
}

function App() {
  const [todos, dispatch] = useReducer(todoReducer, [], initTodos);
  const [input, setInput] = useState("");
  const inputComponentRef = useRef(null);

  const externalTodos = useSyncExternalStore(
    todoStore.subscribe,
    todoStore.getSnapshot,
    todoStore.getSnapshot // server snapshot same as client here
  );

   useEffect(() => {
    const same =
      JSON.stringify(externalTodos) === JSON.stringify(todos);
    if (!same) {
      todoStore.set(todos);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [todos]);

  useEffect(() => {
    const same =
      JSON.stringify(externalTodos) === JSON.stringify(todos);
    if (!same) {
      dispatch({ type: "SET", payload: externalTodos });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalTodos]);

  return (
    <TodoContext.Provider value={{ todos, dispatch, input, setInput }}>
      <div className="min-h-screen w-screen flex flex-col items-center bg-gray-100 p-6">
        <h1 className="text-3xl font-bold mb-6">Earth's Todo 🌍</h1>
        <TodoInput ref={inputComponentRef} />
         <button
          onClick={() => inputComponentRef.current.focusInput()}
          className="mb-4 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
        >
          Focus Input (Parent Control)
        </button>

        <div className="w-full max-w-md mb-4 text-sm text-gray-600">
          {JSON.stringify(externalTodos) === JSON.stringify(todos) ? (
            <span>Synced (multi-tab)</span>
          ) : (
            <span>Syncing…</span>
          )}
        </div>

        <TodoList />
      </div>
    </TodoContext.Provider>
  );
}

export default App;
