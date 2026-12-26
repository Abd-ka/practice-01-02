[← Все задачи](../README.md) · Часть 1. Разминка на типизацию

# Т6. Функция как параметр ★

Напишите функцию `applyToAll(numbers, fn)`, которая применяет функцию `fn` к каждому числу и возвращает новый массив. Опишите тип функции-параметра отдельным псевдонимом `NumberTransform`.

```ts
type NumberTransform = ...;

function applyToAll(numbers: readonly number[], fn: NumberTransform): number[] {
  // your code
}

const double: NumberTransform = (n) => n * 2;

applyToAll([1, 2, 3], double);          // [2, 4, 6]
applyToAll([1, 2, 3], (n) => n ** 2);   // [1, 4, 9]
applyToAll([1, 2, 3], (n) => `${n}`);   // ошибка компиляции — почему?
```

<details>
<summary>Решение</summary>

```ts
type NumberTransform = (n: number) => number;

function applyToAll(numbers: readonly number[], fn: NumberTransform): number[] {
  return numbers.map(fn);
}
```

Колбэки `(n) => n * 2` и `(n) => n ** 2` не имеют аннотаций, но `n` — это `number`: тип взят из `NumberTransform`. Последний вызов не компилируется, потому что колбэк возвращает строку, а тип требует `number`: `Type 'string' is not assignable to type 'number'`.

</details>
