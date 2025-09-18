import { TodoProvider } from "./context/TodoContext";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import React from 'react'

function App() {
  return (
    <TodoProvider>
      <div style={{ padding: "2rem" }}>
        <h1>Todo App (Context API)</h1>
        <TodoForm />
        <TodoList />
      </div>
    </TodoProvider>
  );
}

export default App;
