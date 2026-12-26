[← Все задачи](../README.md) · Часть 2. Задачи в формате собеседования

# Задача 8. Значение по пути ★★

Напишите функцию `get(obj, path, defaultValue)`. Она достаёт значение по пути вида `"customer.address.city"` и возвращает `defaultValue`, если на каком-то шаге значения нет. Функция не должна падать с `TypeError`.

```js
const order = {
  id: 1,
  customer: { name: "Иван", address: { city: "Казань" } },
  items: [{ title: "Кофе" }],
};

function get(obj, path, defaultValue) {
  // your code
}

get(order, "customer.address.city");       // "Казань"
get(order, "customer.phone", "нет");        // "нет"
get(order, "items.0.title");                // "Кофе" — индексы массивов тоже работают
get(order, "a.b.c", null);                  // null — без TypeError
```

**TypeScript:** `function get(obj: unknown, path: string, defaultValue?: unknown): unknown`. Точная типизация такой функции требует дженериков, поэтому здесь достаточно JS-решения с этой сигнатурой.

<details>
<summary>Подсказка</summary>

`path.split(".")` даёт массив ключей. Идите по ним циклом, на каждом шаге читая `current?.[key]`: скобки нужны, потому что ключ хранится в переменной (урок 2, раздел 2).

</details>

<details>
<summary>Решение</summary>

```ts
function get(obj: unknown, path: string, defaultValue?: unknown): unknown {
  let current: any = obj;
  for (const key of path.split(".")) {
    current = current?.[key];
    if (current === undefined) return defaultValue;
  }
  return current;
}
```

`?.` останавливает цепочку на `null`/`undefined`, и `TypeError` не возникает. `any` здесь — сознательный компромисс: мы заранее не знаем форму объекта.

</details>
