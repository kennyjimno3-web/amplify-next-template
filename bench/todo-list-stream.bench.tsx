import { PassThrough } from "node:stream";
import { renderToPipeableStream } from "react-dom/server";
import { bench, describe } from "vitest";
import TodoList, { type TodoItem } from "../app/TodoList";

function makeTodos(count: number): Array<TodoItem> {
  return Array.from({ length: count }, (_, index) => ({
    id: `todo-${index}`,
    content: `Todo item number ${index}`,
  }));
}

function renderStream(todos: Array<TodoItem>): Promise<void> {
  return new Promise((resolve, reject) => {
    const sink = new PassThrough();
    sink.resume();
    sink.on("end", () => resolve());
    sink.on("error", reject);

    const { pipe } = renderToPipeableStream(<TodoList todos={todos} />, {
      onError: reject,
      onAllReady() {
        pipe(sink);
      },
    });
  });
}

describe("TodoList streaming server rendering", () => {
  for (const count of [100, 1000]) {
    const todos = makeTodos(count);

    bench(`renderToPipeableStream - ${count} todos`, async () => {
      await renderStream(todos);
    });
  }
});
