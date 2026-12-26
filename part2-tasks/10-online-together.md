[← Все задачи](../README.md) · Часть 2. Задачи в формате собеседования

# Задача 10. Когда оба пользователя были в сети ★★

Даны два массива с интервалами `[начало, конец]` (в часах), когда пользователи были в сети в течение дня. Определите, в какие промежутки оба пользователя были в сети одновременно.

```js
const user1 = [[8, 12], [14, 22]];
const user2 = [[9, 11], [13, 15], [20, 23]];

function onlineTogether(user1, user2) {
  // your code
}

onlineTogether(user1, user2); // [[9, 11], [14, 15], [20, 22]]
```

**TypeScript:**

```ts
type Interval = [number, number];

function onlineTogether(user1: readonly Interval[], user2: readonly Interval[]): Interval[] {
  // your code
}
```

<details>
<summary>Подсказка</summary>

Два интервала пересекаются по отрезку `[max(начал), min(концов)]`, если начало этого отрезка меньше конца. Переберите все пары интервалов. Концы интервала удобно доставать деструктуризацией: `for (const [start, end] of user1)`.

</details>

<details>
<summary>Решение</summary>

```ts
type Interval = [number, number];

function onlineTogether(user1: readonly Interval[], user2: readonly Interval[]): Interval[] {
  const result: Interval[] = [];
  for (const [start1, end1] of user1) {
    for (const [start2, end2] of user2) {
      const start = Math.max(start1, start2);
      const end = Math.min(end1, end2);
      if (start < end) result.push([start, end]);
    }
  }
  return result;
}
```

Кортеж `[number, number]` (урок 1) точнее, чем `number[][]`: TypeScript знает, что у интервала ровно два элемента.

*Для обсуждения:* решение перебирает все пары, то есть делает n·m шагов. Если интервалы отсортированы, хватит одного прохода двумя указателями.

</details>
