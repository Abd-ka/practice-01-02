[← Все задачи](../README.md) · Часть 2. Задачи в формате собеседования

# Задача 13. Глубокое сравнение ★★★

`{ a: 1 } === { a: 1 }` — это `false`: сравниваются ссылки, а не содержимое (урок 1). Напишите функцию `isEqual`, которая сравнивает значения по содержимому, включая вложенные объекты и массивы. Порядок ключей в объектах не важен, типы значений — важны.

```js
function isEqual(a, b) {
  // your code
}

isEqual({ a: 1, b: [1, 2, { c: 3 }] }, { b: [1, 2, { c: 3 }], a: 1 }); // true
isEqual({ a: 1 }, { a: "1" });                  // false — разные типы
isEqual([1, 2], { 0: 1, 1: 2 });                // false — массив ≠ объект
isEqual({ a: undefined }, { b: undefined });    // false — разные ключи
```

**TypeScript:** `function isEqual(a: unknown, b: unknown): boolean`

<details>
<summary>Подсказка</summary>

1. Если `a === b`, значения равны (примитивы и одинаковые ссылки).
2. Если хоть одно из значений не объект или `null`, значения не равны.
3. Массив и не-массив не равны.
4. Сравните количество ключей, затем каждый ключ рекурсивно, то есть вызовом `isEqual` для вложенных значений. Последний пример показывает, почему наличие ключа нужно проверять через `Object.hasOwn`, а не сравнением с `undefined` (урок 2, раздел 3).

</details>

<details>
<summary>Решение</summary>

```ts
function isEqual(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (typeof a !== "object" || typeof b !== "object" || a === null || b === null) {
    return false;
  }
  if (Array.isArray(a) !== Array.isArray(b)) return false;

  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;

  return keysA.every(
    (key) => Object.hasOwn(b, key) && isEqual((a as any)[key], (b as any)[key]),
  );
}
```

*Для обсуждения:* как поведёт себя функция на `NaN` (`NaN === NaN` — `false`), на датах (`Object.keys(new Date())` — пустой массив) и на объектах с циклическими ссылками? Как это исправить?

</details>
