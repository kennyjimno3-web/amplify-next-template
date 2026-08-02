"use client";

import type { Schema } from "@/amplify/data/resource";

export type TodoItem = Pick<Schema["Todo"]["type"], "id" | "content">;

export default function TodoList({ todos }: { todos: Array<TodoItem> }) {
  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>{todo.content}</li>
      ))}
    </ul>
  );
}
