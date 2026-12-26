[← Все задачи](../README.md) · Часть 2. Задачи в формате собеседования

# Задача 9. Чек корзины ★★

Даны каталог товаров и корзина, где у каждой позиции есть только `productId` и количество. Напишите функцию `cartSummary`, которая возвращает строки чека (название, количество, сумма по строке) и общую сумму. Если товар из корзины не найден в каталоге, выбросьте ошибку `Товар <id> не найден`.

```js
const products = [
  { id: 1, title: "Кофе", price: 450 },
  { id: 2, title: "Кружка", price: 900 },
];
const cart = [
  { productId: 1, qty: 2 },
  { productId: 2, qty: 1 },
];

function cartSummary(products, cart) {
  // your code
}

cartSummary(products, cart);
// {
//   lines: [
//     { title: "Кофе", qty: 2, sum: 900 },
//     { title: "Кружка", qty: 1, sum: 900 },
//   ],
//   total: 1800,
// }
```

**TypeScript:** сначала опишите интерфейсы `Product`, `CartItem`, `CartLine`, затем сигнатуру:

```ts
function cartSummary(
  products: readonly Product[],
  cart: readonly CartItem[],
): { lines: CartLine[]; total: number } {
  // your code
}
```

<details>
<summary>Подсказка</summary>

`map` по корзине с `find` по каталогу, затем `reduce` по строкам. В TS-версии попробуйте сначала обойтись без проверки результата `find` и посмотрите, что скажет компилятор.

</details>

<details>
<summary>Решение</summary>

```ts
interface Product { id: number; title: string; price: number; }
interface CartItem { productId: number; qty: number; }
interface CartLine { title: string; qty: number; sum: number; }

function cartSummary(
  products: readonly Product[],
  cart: readonly CartItem[],
): { lines: CartLine[]; total: number } {
  const lines = cart.map((item) => {
    const product = products.find((p) => p.id === item.productId);
    if (!product) throw new Error(`Товар ${item.productId} не найден`);
    return { title: product.title, qty: item.qty, sum: product.price * item.qty };
  });
  const total = lines.reduce((sum, line) => sum + line.sum, 0);
  return { lines, total };
}
```

После `if (!product) throw ...` TypeScript сужает тип `product` с `Product | undefined` до `Product`.

</details>
