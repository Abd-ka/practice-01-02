[← Все задачи](../README.md) · Часть 2. Задачи в формате собеседования

# Задача 6. Частота слов ★★

Напишите функцию `countWords`, которая возвращает объект: ключ — слово в нижнем регистре, значение — сколько раз оно встретилось. Знаки препинания не считаются частью слова.

```js
function countWords(text) {
  // your code
}

countWords("Мама мыла раму, а папа мыл... раму!");
// { мама: 1, мыла: 1, раму: 2, а: 1, папа: 1, мыл: 1 }
```

**TypeScript:** `function countWords(text: string): Record<string, number>`

<details>
<summary>Подсказка</summary>

Разбейте текст на слова. `split` с регулярным выражением `/[^a-zа-яё]+/` режет строку по любым не-буквам. Пустые строки уберите через `filter(Boolean)`. Дальше — `reduce` с объектом-аккумулятором, как в примере `countByStatus` из урока 2.

</details>

<details>
<summary>Решение</summary>

```ts
function countWords(text: string): Record<string, number> {
  const words = text.toLowerCase().split(/[^a-zа-яё]+/).filter(Boolean);
  return words.reduce<Record<string, number>>((acc, word) => {
    acc[word] = (acc[word] ?? 0) + 1;
    return acc;
  }, {});
}
```

Без `<Record<string, number>>` TypeScript посчитает `{}` «объектом без полей» и не даст записать в него `acc[word]` (урок 2, раздел 14).

</details>
