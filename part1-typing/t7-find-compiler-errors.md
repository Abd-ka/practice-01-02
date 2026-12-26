[← Все задачи](../README.md) · Часть 1. Разминка на типизацию

# Т7. Найдите ошибки компилятора ★

Не запуская компилятор, найдите в этом коде все места, где TypeScript покажет ошибку. Для каждого места сформулируйте своими словами, что не так. Затем проверьте себя через `tsc`.

```ts
interface Product {
  id: number;
  title: string;
  price: number;
  tags: string[];
}

const products: Product[] = [
  { id: 1, title: "Кофе", price: 450, tags: ["напитки"] },
  { id: 2, title: "Кружка", price: "900", tags: [] },
];

function findProduct(id: number): Product | undefined {
  return products.find((p) => p.id === id);
}

const coffee = findProduct(1);
console.log(coffee.title);

const total: number = products.reduce((sum, p) => sum + p.price, "0");

products[0].tags.push(42);

const titles = products.map((p) => p.tittle);
```

<details>
<summary>Ответ (5 ошибок)</summary>

| Строка | Сообщение `tsc` | Суть |
|---|---|---|
| `price: "900"` | `Type 'string' is not assignable to type 'number'.` | Цена строкой — классический баг из урока 1 |
| `coffee.title` | `'coffee' is possibly 'undefined'.` | `find` может ничего не найти — нужна проверка или `?.` |
| `const total: number = ...` | `Type 'string' is not assignable to type 'number'.` | Начальное значение `"0"` — строка, поэтому и результат `reduce` — строка (`"0450900"` в JS!) |
| `tags.push(42)` | `Argument of type 'number' is not assignable to parameter of type 'string'.` | В `string[]` нельзя положить число |
| `p.tittle` | `Property 'tittle' does not exist on type 'Product'. Did you mean 'title'?` | Опечатка в имени поля |

</details>
