import {useRef, useContext, useCallback, useImperativeHandle, forwardRef, useId } from 'react'
import { TodoContext } from '../App'

const TodoInput = forwardRef((props, ref) => {
  const { dispatch, input, setInput } = useContext(TodoContext);
  const inputRef = useRef(null);
  const inputId = useId();

  useImperativeHandle(ref, () => ({
    focusInput: () => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    },
    clearInput: () => {
      setInput("");
    }
  }));

  const addTodo = useCallback(() => {
    if (input.trim() === "") return;
    dispatch({ type: "ADD", payload: input });
    setInput("");
    inputRef.current.focus();
  }, [dispatch, input, setInput]);

  return (
    <div className="flex flex-col gap-2 mb-6">
       <label htmlFor={inputId} className="text-gray-700 font-medium">
        Add a new task:
      </label>
      <div className="flex gap-2">
        <input
          id={inputId}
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
    </div>
  );
});

export default TodoInput