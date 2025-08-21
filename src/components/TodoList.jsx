import {
  useContext,
  useMemo,
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  useDeferredValue,
  useDebugValue
} from 'react';

import { TodoContext } from '../App';

function useFilteredTodos(todos, deferredSearch) {
  const filteredWithIndex = useMemo(() => {
    const q = (deferredSearch || "").trim().toLowerCase();
    if (!q) {
      return todos.map((todo, idx) => ({ todo, idx }));
    }
    return todos
      .map((todo, idx) => ({ todo, idx }))
      .filter(({ todo }) => todo.text.toLowerCase().includes(q));
  }, [todos, deferredSearch]);

  // Friendly debug label and formatter for React DevTools
  useDebugValue(
    { shown: filteredWithIndex.length, total: todos.length, query: deferredSearch || "" },
    (val) => `shown: ${val.shown}/${val.total} — "${val.query}"`
  );

  return filteredWithIndex;
}

function TodoList() {
  const { todos, dispatch } = useContext(TodoContext);

  const [search, setSearch] = useState('');
  const deferredSearch = useDeferredValue(search);

  const listRef = useRef(null);

  const toggleTodo = useCallback(
    (index) => {
      dispatch({ type: 'TOGGLE', payload: index });
    },
    [dispatch]
  );

  const removeTodo = useCallback(
    (index) => {
      dispatch({ type: 'REMOVE', payload: index });
    },
    [dispatch]
  );

  const filteredWithIndex = useFilteredTodos(todos, deferredSearch);
  
  const shownCount = filteredWithIndex.length;
  const shownCompletedCount = useMemo(
    () => filteredWithIndex.filter(({ todo }) => todo.completed).length,
    [filteredWithIndex]
  );

  useLayoutEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [todos]);

  const isFiltering = deferredSearch !== search;

  return (
    <div className="w-full max-w-md">
      <div className="mb-3 flex items-center gap-3">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search todos..."
          className="border rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {isFiltering && (
          <span className="text-sm text-gray-500">Updating results…</span>
        )}
      </div>

      <p className="mb-3 text-gray-600">
        ✅ Showing: {shownCompletedCount} completed / {shownCount} shown (Total:{' '}
        {todos.length})
      </p>
      <ul
        ref={listRef}
        className="space-y-3 max-h-64 overflow-y-auto border border-gray-100 rounded-lg p-2 bg-gray-50"
      >
        {todos.map((todo, index) => (
          <li
            key={index}
            className="flex justify-between items-center bg-white p-3 rounded-lg shadow"
          >
            <span
              onClick={() => toggleTodo(index)}
              className={`cursor-pointer ${
                todo.completed ? 'line-through text-gray-400' : 'text-gray-800'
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

export default TodoList;
