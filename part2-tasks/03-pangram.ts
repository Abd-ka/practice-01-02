export {};
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

function pangram(text: string): boolean {
    const upper = text.toUpperCase();

    return LETTERS.every((letter) =>
        upper.includes(letter)
    );
}

// Tests
console.log(
    pangram("The quick brown fox jumps over the lazy dog")
);

console.log(pangram("Hello world"));