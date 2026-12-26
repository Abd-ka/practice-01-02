[← Все задачи](../README.md) · Часть 2. Задачи в формате собеседования

# Задача 4. Палиндром ★

Напишите функцию `isPalindrome`, которая проверяет, читается ли строка одинаково в обе стороны. Регистр, пробелы и знаки препинания не учитываются.

```js
function isPalindrome(text) {
  // your code
}

isPalindrome("А роза упала на лапу Азора"); // true
isPalindrome("Never odd or even");          // true
isPalindrome("TypeScript");                 // false
```

**TypeScript:** `function isPalindrome(text: string): boolean`

<details>
<summary>Подсказка</summary>

Сначала «очистите» строку: нижний регистр, только буквы и цифры. Затем сравните её с перевёрнутой. У строк нет `reverse`, но строку можно превратить в массив символов через `split("")`.

</details>

<details>
<summary>Решение</summary>

```ts
function isPalindrome(text: string): boolean {
  const clean = text.toLowerCase().replace(/[^a-zа-яё0-9]/g, "");
  return clean === clean.split("").reverse().join("");
}
```

`reverse` мутирует массив, но здесь это безопасно: массив из `split` — временная копия, больше никто на него не ссылается (урок 2, раздел 8).

</details>
