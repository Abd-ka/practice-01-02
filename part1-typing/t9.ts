export {};
function minMax(numbers: readonly number[]): [number, number] {
    if (numbers.length === 0) {
        throw new Error("Пустой массив");
    }

    return [
        Math.min(...numbers),
        Math.max(...numbers)
    ];
}

// Tests
const [min, max] = minMax([5, 1, 9, 3]);

console.log(min);
console.log(max);

try {
    minMax([]);
} catch (error) {
    console.log((error as Error).message);
}
