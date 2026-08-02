import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { bench, describe } from "vitest";
import TodoList, { type TodoItem } from "../app/TodoList";

function makeTodos(count: number): Array<TodoItem> {
  return Array.from({ length: count }, (_, index) => ({
    id: `todo-${index}`,
    content: `Todo item number ${index}`,
  }));
}

const todoCounts = [10, 100, 1000];

describe("TodoList server rendering", () => {
  for (const count of todoCounts) {
    const todos = makeTodos(count);

    bench(`renderToString - ${count} todos`, () => {
      renderToString(<TodoList todos={todos} />);
    });
  }
});

describe("TodoList static markup", () => {
  const todos = makeTodos(1000);

  bench("renderToStaticMarkup - 1000 todos", () => {
    renderToStaticMarkup(<TodoList todos={todos} />);
  });
});
