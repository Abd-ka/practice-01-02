[← Все задачи](../README.md) · Часть 1. Разминка на типизацию

# Т4. Интерфейс по объекту ★

Вот пример поста из блога, как он приходит с сервера. Опишите интерфейсы `Author`, `PostComment` и `Post`. У автора может не быть аватарки, у поста может не быть даты публикации (черновик).

```js
const post = {
  id: 7,
  title: "TypeScript за 10 минут",
  tags: ["ts", "js"],
  publishedAt: "2026-09-20",
  author: { id: 1, name: "Аня", avatarUrl: "anya.png" },
  comments: [
    { author: { id: 2, name: "Борис" }, text: "Круто!", likes: 3 },
  ],
};
```

<details>
<summary>Решение</summary>

```ts
interface Author {
  id: number;
  name: string;
  avatarUrl?: string;
}

interface PostComment {
  author: Author;
  text: string;
  likes: number;
}

interface Post {
  id: number;
  title: string;
  tags: string[];
  publishedAt?: string;
  author: Author;
  comments: PostComment[];
}
```

`Author` используется дважды: у поста и у комментария. Поэтому он описан отдельным интерфейсом, а не встроенным типом (урок 2, раздел 11).

*Почему не `Comment`?* В браузерном окружении уже есть глобальный тип `Comment` (узел комментария в HTML). В файле без `import`/`export` ваш `interface Comment` **сольётся** с ним (слияние объявлений, урок 2, раздел 12). Тогда TypeScript начнёт требовать от комментария поля `data`, `length`, `ownerDocument` и ещё 59 свойств. Проверьте сами — хорошая иллюстрация того, почему случайное слияние опасно.

</details>
