[← Все задачи](../README.md) · Часть 1. Разминка на типизацию

# Т1. Типы для готовых функций ★

Добавьте типы параметров и возвращаемых значений к трём JavaScript-функциям. У параметра `greeting` значение может отсутствовать. Затем вызовите `formatPrice("99.5")`: что произойдёт в JavaScript, а что скажет TypeScript?

```js
function formatPrice(price, currency = "₽") {
  return `${price.toFixed(2)} ${currency}`;
}

function isAdult(age) {
  return age >= 18;
}

function greet(name, greeting) {
  return `${greeting ?? "Привет"}, ${name}!`;
}

formatPrice(99.5);           // "99.50 ₽"
greet("Аня");                // "Привет, Аня!"
greet("Борис", "Здравствуйте"); // "Здравствуйте, Борис!"
```

<details>
<summary>Решение</summary>

```ts
function formatPrice(price: number, currency: string = "₽"): string {
  return `${price.toFixed(2)} ${currency}`;
}

function isAdult(age: number): boolean {
  return age >= 18;
}

function greet(name: string, greeting?: string): string {
  return `${greeting ?? "Привет"}, ${name}!`;
}
```

- У `currency` есть значение по умолчанию, поэтому тип `string` можно не писать: TypeScript выведет его сам.
- `greeting?: string` — необязательный параметр. Внутри функции его тип `string | undefined`, поэтому `??` здесь уместен.
- `formatPrice("99.5")` в JavaScript падает в рантайме с `TypeError: price.toFixed is not a function`: у строк нет метода `toFixed`. TypeScript не даст скомпилировать такой вызов: `Argument of type 'string' is not assignable to parameter of type 'number'`.

</details>
