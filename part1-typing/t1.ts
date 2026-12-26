export {};
function formatPrice(
    price: number,
    currency: string = "₽"
): string {
    return `${price.toFixed(2)} ${currency}`;
}

function isAdult(age: number): boolean {
    return age >= 18;
}

function greet(
    name: string,
    greeting?: string
): string {
    return `${greeting ?? "Привет"}, ${name}!`;
}

// Tests
console.log(formatPrice(99.5));
console.log(isAdult(20));
console.log(greet("Аня"));
console.log(greet("Борис", "Здравствуйте"));