[← Все задачи](../README.md) · Часть 2. Задачи в формате собеседования

# Задача 11. Слияние интервалов ★★★

Дан массив интервалов в произвольном порядке. Объедините все пересекающиеся и соприкасающиеся интервалы и верните результат, отсортированный по началу. Исходный массив не должен меняться.

```js
function mergeIntervals(intervals) {
  // your code
}

mergeIntervals([[10, 12], [1, 3], [2, 6], [8, 10], [15, 18]]);
// [[1, 6], [8, 12], [15, 18]]
```

**TypeScript:** `function mergeIntervals(intervals: readonly Interval[]): Interval[]`

<details>
<summary>Подсказка</summary>

Сначала отсортируйте интервалы по началу, без мутации и с функцией сравнения (урок 2, раздел 8). Затем идите по ним: если текущий интервал начинается не позже конца последнего в результате, расширьте последний, иначе добавьте новый.

</details>

<details>
<summary>Решение</summary>

```ts
function mergeIntervals(intervals: readonly Interval[]): Interval[] {
  const sorted = intervals.toSorted((a, b) => a[0] - b[0]);
  const result: Interval[] = [];
  for (const [start, end] of sorted) {
    const last = result.at(-1);
    if (last && start <= last[1]) {
      last[1] = Math.max(last[1], end);
    } else {
      result.push([start, end]);
    }
  }
  return result;
}
```

Две ловушки урока 2. `sort()` без функции отсортировал бы `[10, 12]` раньше `[2, 6]`: сравнение идёт как строк. А `sort` вместо `toSorted` изменил бы массив вызывающего кода. `last` может быть `undefined` на первой итерации, и TypeScript требует это проверить.

</details>
