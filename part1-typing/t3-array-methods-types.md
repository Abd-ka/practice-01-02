[← Все задачи](../README.md) · Часть 1. Разминка на типизацию

# Т3. Типы в `map` / `filter` / `reduce` ★

Дан типизированный массив пользователей. Для каждой строки ниже напишите выражение и **до запуска** предскажите, какой тип выведет TypeScript. Затем проверьте себя, наведя курсор на переменную в VS Code.

```ts
interface User {
  id: number;
  name: string;
  age: number;
  isActive: boolean;
}

const users: User[] = [
  { id: 1, name: "Аня", age: 20, isActive: true },
  { id: 2, name: "Борис", age: 17, isActive: false },
  { id: 3, name: "Вера", age: 34, isActive: true },
];

const names = ...;        // ["Аня", "Борис", "Вера"]
const activeUsers = ...;  // только активные
const totalAge = ...;     // 71 — через reduce
const hasMinor = ...;     // true — есть ли кто-то младше 18
const labels = ...;       // ["Аня (20)", "Борис (17)", "Вера (34)"]
const namesById = ...;    // { 1: "Аня", 2: "Борис", 3: "Вера" } — через reduce
```

<details>
<summary>Подсказка</summary>

В первых пяти выражениях аннотации не нужны: всё выводится из типа `users`. В последнем пустой объект `{}` в качестве начального значения `reduce` не даст записать в аккумулятор поля. Укажите тип аккумулятора в угловых скобках (урок 2, раздел 14).

</details>

<details>
<summary>Решение</summary>

```ts
const names = users.map((u) => u.name);                     // string[]
const activeUsers = users.filter((u) => u.isActive);         // User[]
const totalAge = users.reduce((sum, u) => sum + u.age, 0);   // number
const hasMinor = users.some((u) => u.age < 18);              // boolean
const labels = users.map((u) => `${u.name} (${u.age})`);     // string[]

const namesById = users.reduce<Record<number, string>>((acc, u) => {
  acc[u.id] = u.name;
  return acc;
}, {});                                                      // Record<number, string>
```

Ключевая мысль: типы пишем для данных (`User[]`), а в колбэках они выводятся сами. Попробуйте заменить начальное значение `0` в `totalAge` на `"0"`. Какой тип получится и почему?

</details>
