/* eslint-disable no-unused-vars */

const TODO_KEY = "todos";

let current = (() => {
  try {
    const saved = localStorage.getItem(TODO_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (err) {
    console.error("todoStore init error:", err);
    return [];
  }
})();

const listeners = new Set();

function getSnapshot() {
  return current;
}

function notifyAll() {
  listeners.forEach((l) => {
    try {
      l();
    } catch (e) {
      // ignore listener errors
    }
  });
}

function storageHandler(e) {
  if (e.key !== TODO_KEY) return;
  try {
    const next = e.newValue ? JSON.parse(e.newValue) : [];
    if (JSON.stringify(next) !== JSON.stringify(current)) {
      current = next;
      notifyAll();
    }
  } catch (err) {
    // ignore parse errors
  }
}

function subscribe(listener) {
  listeners.add(listener);

  if (listeners.size === 1) {
    window.addEventListener("storage", storageHandler);
  }

  // return unsubscribe
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      window.removeEventListener("storage", storageHandler);
    }
  };
}

function set(newTodos) {
  try {
    const serialized = JSON.stringify(newTodos);
    if (serialized === JSON.stringify(current)) return;

    localStorage.setItem(TODO_KEY, serialized);
    current = newTodos;
    notifyAll();
  } catch (err) {
    console.error("todoStore.set error:", err);
  }
}

export default {
  getSnapshot,
  subscribe,
  set,
};
