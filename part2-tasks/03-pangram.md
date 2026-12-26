[← Все задачи](../README.md) · Часть 2. Задачи в формате собеседования

# Задача 3. Панграмма ★

Определите, является ли строка панграммой, то есть содержит ли она все буквы английского алфавита. Регистр не важен.

```js
const LETTERS = ["A", "B", "C", /* ... */ "Z"];

function pangram(text) {
  // your code
}

pangram("The quick brown fox jumps over the lazy dog"); // true
pangram("Hello world");                                 // false
```

**TypeScript:** `function pangram(text: string): boolean`

<details>
<summary>Подсказка</summary>

Вопрос «все ли буквы есть в строке?» решает метод `every` (урок 2). Чтобы не зависеть от регистра, один раз приведите текст к верхнему регистру.

</details>

<details>
<summary>Решение</summary>

```ts
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

function pangram(text: string): boolean {
  const upper = text.toUpperCase();
  return LETTERS.every((letter) => upper.includes(letter));
}
```

`every` останавливается на первой отсутствующей букве, поэтому лишней работы не делает.

</details>
