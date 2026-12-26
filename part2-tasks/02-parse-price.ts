export {};
function parsePrice(input: string): number {
    const normalized = input
        .replace(/[^\d,.-]/g, "")
        .replace(",", ".");

    const price = Number(normalized);

    if (normalized === "" || Number.isNaN(price)) {
        throw new Error(
            `Не удалось разобрать цену: "${input}"`
        );
    }

    return price;
}

// Tests
console.log(parsePrice("1 299,50 ₽"));
console.log(parsePrice("$12.5"));
console.log(parsePrice("0"));

try {
    console.log(parsePrice("бесплатно"));
} catch (error) {
    console.log((error as Error).message);
}