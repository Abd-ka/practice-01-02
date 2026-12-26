export {};
function get(
    obj: unknown,
    path: string,
    defaultValue?: unknown
): unknown {
    let current: any = obj;

    for (const key of path.split(".")) {
        current = current?.[key];

        if (current === undefined) {
            return defaultValue;
        }
    }

    return current;
}

// Tests
const order = {
    id: 1,
    customer: {
        name: "Иван",
        address: {
            city: "Казань"
        }
    },
    items: [
        { title: "Кофе" }
    ]
};

console.log(get(order, "customer.address.city"));
console.log(get(order, "customer.phone", "нет"));
console.log(get(order, "items.0.title"));
console.log(get(order, "a.b.c", null));