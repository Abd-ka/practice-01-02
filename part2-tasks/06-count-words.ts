export {};
function countWords(text: string): Record<string, number> {
    const words = text
        .toLowerCase()
        .split(/[^a-zа-яё]+/)
        .filter(Boolean);

    return words.reduce<Record<string, number>>((acc, word) => {
        acc[word] = (acc[word] ?? 0) + 1;
        return acc;
    }, {});
}

// Test
console.log(
    countWords("Мама мыла раму, а папа мыл... раму!")
);