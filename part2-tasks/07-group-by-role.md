[← Все задачи](../README.md) · Часть 2. Задачи в формате собеседования

# Задача 7. Группировка по полю ★★

Дан массив пользователей. Напишите функцию `groupByRole`, которая возвращает объект: ключ — роль, значение — массив пользователей с этой ролью. Исходный массив не должен меняться.

```js
const users = [
  { name: "Аня", role: "admin" },
  { name: "Борис", role: "user" },
  { name: "Вера", role: "user" },
];

function groupByRole(users) {
  // your code
}

groupByRole(users);
// {
//   admin: [{ name: "Аня", role: "admin" }],
//   user:  [{ name: "Борис", role: "user" }, { name: "Вера", role: "user" }],
// }
```

**TypeScript:**

```ts
interface User {
  name: string;
  role: "admin" | "user" | "guest";
}

function groupByRole(users: readonly User[]): Record<string, User[]> {
  // your code
}
```

*Усложнение:* сделайте тип результата `Partial<Record<User["role"], User[]>>`. Утилитарные типы разберём на уроке 5.

<details>
<summary>Подсказка</summary>

`reduce` с объектом-аккумулятором. Если группы ещё нет, начните с пустого массива: `acc[role] ?? []`.

</details>

<details>
<summary>Решение</summary>

```ts
function groupByRole(users: readonly User[]): Record<string, User[]> {
  return users.reduce<Record<string, User[]>>((acc, user) => {
    acc[user.role] = [...(acc[user.role] ?? []), user];
    return acc;
  }, {});
}
```

Здесь можно было бы писать `acc[role].push(user)`. Аккумулятор создан внутри `reduce`, и мутировать его безопасно. Вариант со spread показывает приём иммутабельного добавления из урока 2.

</details>
