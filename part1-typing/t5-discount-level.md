[← Все задачи](../README.md) · Часть 1. Разминка на типизацию

# Т5. Скидка по уровню ★

У покупателя есть уровень программы лояльности: `"bronze"`, `"silver"` или `"gold"`. Напишите функцию `getDiscount(level)`, которая возвращает скидку в процентах: 5, 10 и 20 соответственно. Опишите тип уровня так, чтобы вызов `getDiscount("platinum")` не компилировался.

```ts
type Level = ...;

function getDiscount(level: Level): number {
  // your code
}

getDiscount("gold");      // 20
getDiscount("platinum");  // ошибка компиляции
```

*Усложнение:* добавьте в `switch` ветку `default`, которая не даст забыть новый уровень, если его когда-нибудь добавят в `Level`.

<details>
<summary>Решение</summary>

```ts
type Level = "bronze" | "silver" | "gold";

function getDiscount(level: Level): number {
  switch (level) {
    case "bronze": return 5;
    case "silver": return 10;
    case "gold": return 20;
    default: {
      const unexpected: never = level;
      throw new Error(`Неизвестный уровень: ${unexpected}`);
    }
  }
}
```

В ветке `default` все три варианта уже разобраны, поэтому TypeScript сужает `level` до `never` — «значения быть не может». Если добавить в `Level` вариант `"platinum"` и забыть про него в `switch`, строка `const unexpected: never = level` перестанет компилироваться: `Type '"platinum"' is not assignable to type 'never'`. Компилятор сам покажет место, которое нужно обновить.

</details>
