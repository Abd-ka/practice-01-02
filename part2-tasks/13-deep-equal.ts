export {};
function isEqual(a: unknown, b: unknown): boolean {
    // Same value or same reference
    if (a === b) return true;

    // Check null and primitive values
    if (
        typeof a !== "object" ||
        typeof b !== "object" ||
        a === null ||
        b === null
    ) {
        return false;
    }

    // Array must be compared with array
    if (Array.isArray(a) !== Array.isArray(b)) {
        return false;
    }

    const objectA = a as Record<string, unknown>;
    const objectB = b as Record<string, unknown>;

    const keysA = Object.keys(objectA);
    const keysB = Object.keys(objectB);

    if (keysA.length !== keysB.length) {
        return false;
    }

    return keysA.every((key) =>
        Object.prototype.hasOwnProperty.call(objectB, key) &&
        isEqual(objectA[key], objectB[key])
    );
}

// Tests
console.log(
    isEqual(
        { a: 1, b: [1, 2, { c: 3 }] },
        { b: [1, 2, { c: 3 }], a: 1 }
    )
);

console.log(isEqual({ a: 1 }, { a: "1" }));

console.log(isEqual([1, 2], { 0: 1, 1: 2 }));

console.log(
    isEqual(
        { a: undefined },
        { b: undefined }
    )
);