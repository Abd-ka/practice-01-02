export {};
interface User {
    id: number;
    name: string;
    age: number;
    isActive: boolean;
}

const users: User[] = [
    { id: 1, name: "Аня", age: 20, isActive: true },
    { id: 2, name: "Борис", age: 17, isActive: false },
    { id: 3, name: "Вера", age: 34, isActive: true },
];

// 1. map
const names = users.map((u) => u.name);

// 2. filter
const activeUsers = users.filter((u) => u.isActive);

// 3. reduce
const totalAge = users.reduce((sum, u) => sum + u.age, 0);

// 4. some
const hasMinor = users.some((u) => u.age < 18);

// 5. map
const labels = users.map((u) => `${u.name} (${u.age})`);

// 6. reduce with Record
const namesById = users.reduce<Record<number, string>>((acc, u) => {
    acc[u.id] = u.name;
    return acc;
}, {});

// Tests
console.log(names);
console.log(activeUsers);
console.log(totalAge);
console.log(hasMinor);
console.log(labels);
console.log(namesById);