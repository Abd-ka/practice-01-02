[← Все задачи](../README.md) · Часть 2. Задачи в формате собеседования

# Задача 1. Точный тип значения ★

`typeof` иногда говорит неправду: `typeof null === "object"`, `typeof [] === "object"`, а `typeof NaN === "number"`. Напишите функцию `getType`, которая возвращает «честный» тип значения: `"null"` для `null`, `"array"` для массивов, `"nan"` для `NaN`, а во всех остальных случаях — результат `typeof`.

```js
function getType(value) {
  // your code
}

getType(null);        // "null"
getType([1, 2]);      // "array"
getType(NaN);         // "nan"
getType(42);          // "number"
getType({});          // "object"
getType(undefined);   // "undefined"
getType(() => {});    // "function"
```

**TypeScript:** `function getType(value: unknown): string`. Здесь `unknown` означает «значение любого типа, которое нельзя использовать без проверки». Подробно `unknown` разберём на уроке 5.

<details>
<summary>Подсказка</summary>

Порядок проверок важен: сначала `null` и массивы, потом `NaN`, и только в конце — `typeof`. Для `NaN` нельзя использовать `value === NaN` (см. урок 1).

</details>

<details>
<summary>Решение</summary>

```ts
function getType(value: unknown): string {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  if (typeof value === "number" && Number.isNaN(value)) return "nan";
  return typeof value;
}
```

`NaN` не равен даже самому себе, поэтому проверяем его через `Number.isNaN`. Глобальный `isNaN("abc")` вернул бы `true`, потому что сначала приводит строку к числу.

</details>
