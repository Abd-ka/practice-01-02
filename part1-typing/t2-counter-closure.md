[← Все задачи](../README.md) · Часть 1. Разминка на типизацию

# Т2. Функция-счётчик (замыкание) ★

**Замыкание** — это функция, которая «помнит» переменные из места, где её создали, даже после того, как внешняя функция завершилась. Напишите функцию `createCounter(start)`, которая возвращает объект с методами `increment`, `decrement`, `reset` и `getValue`. Само значение счётчика хранится в переменной внутри `createCounter`, и снаружи его нельзя изменить напрямую. Каждый вызов `createCounter` создаёт независимый счётчик.

```js
function createCounter(start = 0) {
  // your code
}

const counter = createCounter(10);
counter.increment();   // 11
counter.increment();   // 12
counter.decrement();   // 11
counter.getValue();    // 11
counter.reset();
counter.getValue();    // 10

const other = createCounter();
other.increment();     // 1 — у каждого счётчика своё значение
```

**TypeScript:** опишите `interface Counter` с четырьмя методами и укажите его как тип возвращаемого значения: `function createCounter(start: number = 0): Counter`.

**Вторая часть.** Напишите `makeIdGenerator(prefix)`, которая возвращает *функцию*. Каждый вызов этой функции выдаёт следующий id: `"order-1"`, `"order-2"`, …. Какой тип возврата у `makeIdGenerator`?

<details>
<summary>Подсказка</summary>

Заведите `let value = start` внутри `createCounter` и верните объект, методы которого читают и меняют эту переменную. Тип «функция без аргументов, возвращающая строку» записывается как `() => string` (урок 2, раздел 11).

</details>

<details>
<summary>Решение</summary>

```ts
interface Counter {
  increment(): number;
  decrement(): number;
  reset(): void;
  getValue(): number;
}

function createCounter(start: number = 0): Counter {
  let value = start;
  return {
    increment() { value += 1; return value; },
    decrement() { value -= 1; return value; },
    reset() { value = start; },
    getValue() { return value; },
  };
}

function makeIdGenerator(prefix: string): () => string {
  let id = 0;
  return () => {
    id += 1;
    return `${prefix}-${id}`;
  };
}

const nextOrderId = makeIdGenerator("order");
nextOrderId(); // "order-1"
nextOrderId(); // "order-2"
```

Методам в объекте не нужны аннотации: их типы TypeScript берёт из интерфейса `Counter` (контекстная типизация). Попробуйте написать `counter.value = 100`. Будет ошибка `Property 'value' does not exist on type 'Counter'`: значение спрятано в замыкании, и интерфейс это подтверждает.

</details>
