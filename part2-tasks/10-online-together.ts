export {};
type Interval = [number, number];

function onlineTogether(
    user1: readonly Interval[],
    user2: readonly Interval[]
): Interval[] {
    const result: Interval[] = [];

    for (const [start1, end1] of user1) {
        for (const [start2, end2] of user2) {
            const start = Math.max(start1, start2);
            const end = Math.min(end1, end2);

            if (start < end) {
                result.push([start, end]);
            }
        }
    }

    return result;
}

// Test
const user1: Interval[] = [[8, 12], [14, 22]];
const user2: Interval[] = [[9, 11], [13, 15], [20, 23]];

console.log(onlineTogether(user1, user2));
