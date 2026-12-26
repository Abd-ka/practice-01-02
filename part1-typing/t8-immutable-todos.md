[← Все задачи](../README.md) · Часть 1. Разминка на типизацию

# Т8. Список дел без мутаций ★★

Опишите интерфейс `Todo` (`id` нельзя менять после создания, плюс `title` и `done`). Напишите две функции, которые **не меняют** переданный массив, а возвращают новый:

- `addTodo(todos, title)` — добавляет задачу с `id` на единицу больше максимального (или `1`, если список пуст) и `done: false`;
- `toggleTodo(todos, id)` — переключает `done` у задачи с указанным `id`.

```ts
let todos: Todo[] = [];
todos = addTodo(todos, "Выучить map");
todos = addTodo(todos, "Выучить reduce");
todos = toggleTodo(todos, 1);
// [
//   { id: 1, title: "Выучить map", done: true },
//   { id: 2, title: "Выучить reduce", done: false },
// ]
```

Параметр `todos` сделайте типа `readonly Todo[]` и попробуйте внутри функции вызвать `todos.push(...)`. Что скажет компилятор?

<details>
<summary>Решение</summary>

```ts
interface Todo {
  readonly id: number;
  title: string;
  done: boolean;
}

function addTodo(todos: readonly Todo[], title: string): Todo[] {
  const id = todos.length > 0 ? Math.max(...todos.map((t) => t.id)) + 1 : 1;
  return [...todos, { id, title, done: false }];
}

function toggleTodo(todos: readonly Todo[], id: number): Todo[] {
  return todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
}
```

`todos.push(...)` внутри функции даст ошибку `Property 'push' does not exist on type 'readonly Todo[]'`. Рецепты «добавить — spread, изменить — `map`» из урока 2 (раздел 9) здесь работают ровно так, как в React-приложениях.

</details>
