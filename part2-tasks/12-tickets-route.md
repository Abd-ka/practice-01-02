[← Все задачи](../README.md) · Часть 2. Задачи в формате собеседования

# Задача 12. Маршрут по билетам ★★★

Дан набор билетов. Из них можно построить единственный неразрывный маршрут, петель и повторов нет. Верните эти же объекты билетов в порядке следования по маршруту. Начало маршрута известно. Если маршрут не проходит через все билеты, выбросьте ошибку.

```js
const tickets = [
  { from: "London", to: "Moscow" },
  { from: "NY", to: "London" },
  { from: "Moscow", to: "SPb" },
];

function getRoute(tickets = [], start) {
  // your code
}

getRoute(tickets, "NY");
// [
//   { from: "NY", to: "London" },
//   { from: "London", to: "Moscow" },
//   { from: "Moscow", to: "SPb" },
// ]
```

**TypeScript:**

```ts
interface Ticket {
  from: string;
  to: string;
}

function getRoute(tickets: readonly Ticket[], start: string): Ticket[] {
  // your code
}
```

<details>
<summary>Подсказка</summary>

Решение «в лоб» на каждом шаге ищет следующий билет через `find`, и это n² операций. Быстрее один раз построить словарь «город отправления → билет» через `Object.fromEntries` (урок 2, раздел 4) и идти по нему.

</details>

<details>
<summary>Решение</summary>

```ts
function getRoute(tickets: readonly Ticket[], start: string): Ticket[] {
  const byFrom = Object.fromEntries(tickets.map((t) => [t.from, t]));
  const route: Ticket[] = [];
  let current = byFrom[start];
  while (current) {
    route.push(current);
    current = byFrom[current.to];
  }
  if (route.length !== tickets.length) throw new Error("Маршрут не удалось построить");
  return route;
}
```

Возвращаем те же объекты билетов, а не копии: условие требует «эти же объекты». Цикл заканчивается, когда `byFrom[current.to]` даёт `undefined`, то есть из последнего города билетов нет. Обратите внимание: TypeScript считает `byFrom[...]` типом `Ticket`, хотя на деле там может быть `undefined` (урок 2, раздел 13, про `noUncheckedIndexedAccess`).

</details>
