import {useRef, useContext} from 'react'
import { TodoContext } from '../App'

function TodoInput() {
  const { todos, setTodos, input, setInput } = useContext(TodoContext);
  const inputRef = useRef(null);

  const addTodo = () => {
    if (input.trim() === "") return;
    setTodos([...todos, { text: input, completed: false }]);
    setInput("");
    inputRef.current.focus();
  };

  return (
    <div className="flex gap-2 mb-6">
      <input
        type="text"
        ref={inputRef}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && addTodo()}
        placeholder="Enter todo..."
        className="border rounded-lg px-3 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        onClick={addTodo}
        className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
      >
        Add
      </button>
    </div>
  );
}

export default TodoInput