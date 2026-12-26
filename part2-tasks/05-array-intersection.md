[← Все задачи](../README.md) · Часть 2. Задачи в формате собеседования

# Задача 5. Пересечение массивов ★★

*Вариант задачи про `intersection` для множеств, только на массивах.*

Напишите функцию `intersection`, которая возвращает массив элементов, встречающихся в обоих массивах, без повторов и в порядке первого массива. Если общих элементов нет, выбросьте ошибку `"There is no intersection"`.

```js
function intersection(arr1, arr2) {
  // your code
}

intersection([1, 2, 3, 4, 4], [3, 4, 5, 6, 4]); // [3, 4]
intersection([1, 2], [3]);                      // Error: There is no intersection
```

**TypeScript:** `function intersection(arr1: readonly number[], arr2: readonly number[]): number[]`

<details>
<summary>Подсказка</summary>

`filter` + `includes` находит общие элементы. Чтобы убрать повторы, оставьте только первое вхождение элемента: его индекс совпадает с `arr1.indexOf(x)`.

</details>

<details>
<summary>Решение</summary>

```ts
function intersection(arr1: readonly number[], arr2: readonly number[]): number[] {
  const result = arr1.filter((x, i) => arr2.includes(x) && arr1.indexOf(x) === i);
  if (result.length === 0) throw new Error("There is no intersection");
  return result;
}
```

Проверяем `result.length === 0`, а не `!result`: пустой массив истинен (урок 1). `readonly` в сигнатуре обещает вызывающему, что его массивы не изменятся.

</details>
