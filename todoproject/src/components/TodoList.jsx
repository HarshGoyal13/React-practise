import React ,{ useContext } from "react";
import { TodoContext } from "../context/TodoContext";

export default function TodoList() {
  const { todos, toggleTodo, deleteTodo } = useContext(TodoContext);

  if (todos.length === 0) return <p>No todos yet!</p>;

  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {todos.map((todo) => (
        <li
          key={todo.id}
          style={{
            marginBottom: "0.5rem",
            textDecoration: todo.completed ? "line-through" : "none",
          }}
        >
          <span onClick={() => toggleTodo(todo.id)} style={{ cursor: "pointer" }}>
            {todo.text}
          </span>
          <button
            onClick={() => deleteTodo(todo.id)}
            style={{ marginLeft: "1rem" }}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}
