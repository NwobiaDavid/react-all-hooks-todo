/* eslint-disable react-refresh/only-export-components */
import { useState, useEffect, createContext } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";


export const TodoContext = createContext();

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <TodoContext.Provider value={{ todos, setTodos, input, setInput }}>
      <div className="min-h-screen w-screen flex flex-col items-center bg-gray-100 p-6">
        <h1 className="text-3xl font-bold mb-6">Earth's Todo 🌍</h1>
        <TodoInput />
        <TodoList />
      </div>
    </TodoContext.Provider>
  );
}

export default App;
