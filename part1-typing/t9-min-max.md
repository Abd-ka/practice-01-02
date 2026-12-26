[← Все задачи](../README.md) · Часть 1. Разминка на типизацию

# Т9. Минимум и максимум ★

Напишите функцию `minMax(numbers)`, которая возвращает кортеж `[min, max]`. На пустом массиве выбросьте ошибку `"Пустой массив"`. Вызовите её с деструктуризацией.

```ts
function minMax(numbers: readonly number[]): [number, number] {
  // your code
}

const [min, max] = minMax([5, 1, 9, 3]);  // min = 1, max = 9
minMax([]);                               // Error: Пустой массив
```

<details>
<summary>Решение</summary>

```ts
function minMax(numbers: readonly number[]): [number, number] {
  if (numbers.length === 0) throw new Error("Пустой массив");
  return [Math.min(...numbers), Math.max(...numbers)];
}
```

Без проверки на пустой массив `Math.min()` вернул бы `Infinity`, а `Math.max()` — `-Infinity`: неочевидный результат вместо понятной ошибки. Если вместо `[number, number]` написать `number[]`, деструктуризация по-прежнему будет работать. Но TypeScript уже не будет знать, что элементов ровно два.

</details>
