export {};
type Interval = [number, number];

function mergeIntervals(
    intervals: readonly Interval[]
): Interval[] {
    const sorted = [...intervals].sort(
        (a, b) => a[0] - b[0]
    );

    const result: Interval[] = [];

    for (const [start, end] of sorted) {
        const last = result[result.length - 1];

        if (last && start <= last[1]) {
            last[1] = Math.max(last[1], end);
        } else {
            result.push([start, end]);
        }
    }

    return result;
}

// Test
const intervals: Interval[] = [
    [10, 12],
    [1, 3],
    [2, 6],
    [8, 10],
    [15, 18]
];

console.log(mergeIntervals(intervals));

// Check original array
console.log(intervals);