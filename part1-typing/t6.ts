export {};
type NumberTransform = (n: number) => number;

function applyToAll(
    numbers: readonly number[],
    fn: NumberTransform
): number[] {
    return numbers.map(fn);
}

const double: NumberTransform = (n) => n * 2;

// Tests
console.log(applyToAll([1, 2, 3], double));

console.log(applyToAll([1, 2, 3], (n) => n ** 2));

// This should produce a TypeScript error:
// applyToAll([1, 2, 3], (n) => `${n}`);