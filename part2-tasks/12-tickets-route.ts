export {};
interface Ticket {
    from: string;
    to: string;
}

function getRoute(
    tickets: readonly Ticket[],
    start: string
): Ticket[] {
    const byFrom = Object.fromEntries(
        tickets.map(ticket => [ticket.from, ticket])
    ) as Partial<Record<string, Ticket>>;

    const route: Ticket[] = [];
    let current = byFrom[start];

    while (current) {
        route.push(current);
        current = byFrom[current.to];
    }

    if (route.length !== tickets.length) {
        throw new Error("Маршрут не удалось построить");
    }

    return route;
}

// Tests
const tickets: Ticket[] = [
    { from: "London", to: "Moscow" },
    { from: "NY", to: "London" },
    { from: "Moscow", to: "SPb" }
];

console.log(getRoute(tickets, "NY"));