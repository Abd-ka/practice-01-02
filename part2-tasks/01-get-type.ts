export {};
function getType(value: unknown): string {
    if (value === null) return "null";

    if (Array.isArray(value)) return "array";

    if (typeof value === "number" && Number.isNaN(value)) {
        return "nan";
    }

    return typeof value;
}

// Tests
console.log(getType(null));
console.log(getType([1, 2]));
console.log(getType(NaN));
console.log(getType(42));
console.log(getType({}));
console.log(getType(undefined));
console.log(getType(() => {}));