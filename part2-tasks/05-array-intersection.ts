export {};
function intersection(
    arr1: readonly number[],
    arr2: readonly number[]
): number[] {
    const result = arr1.filter(
        (x, i) => arr2.includes(x) && arr1.indexOf(x) === i
    );

    if (result.length === 0) {
        throw new Error("There is no intersection");
    }

    return result;
}

// Tests
console.log(intersection(
    [1, 2, 3, 4, 4],
    [3, 4, 5, 6, 4]
));

try {
    console.log(intersection([1, 2], [3]));
} catch (error) {
    console.log((error as Error).message);
}
