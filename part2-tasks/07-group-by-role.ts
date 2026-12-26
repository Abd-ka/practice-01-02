export {};
interface User {
    name: string;
    role: "admin" | "user" | "guest";
}

function groupByRole(
    users: readonly User[]
): Record<string, User[]> {
    return users.reduce<Record<string, User[]>>(
        (acc, user) => {
            acc[user.role] = [
                ...(acc[user.role] ?? []),
                user
            ];

            return acc;
        },
        {}
    );
}

// Tests
const users: User[] = [
    { name: "Аня", role: "admin" },
    { name: "Борис", role: "user" },
    { name: "Вера", role: "user" },
];

console.log(groupByRole(users));

// Check original array
console.log(users.length);