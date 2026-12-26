export {};
interface Counter {
    increment(): number;
    decrement(): number;
    reset(): void;
    getValue(): number;
}

function createCounter(start: number = 0): Counter {
    let value = start;

    return {
        increment() {
            value += 1;
            return value;
        },

        decrement() {
            value -= 1;
            return value;
        },

        reset() {
            value = start;
        },

        getValue() {
            return value;
        }
    };
}

function makeIdGenerator(prefix: string): () => string {
    let id = 0;

    return () => {
        id += 1;
        return `${prefix}-${id}`;
    };
}

// Tests
const counter = createCounter(10);

console.log(counter.increment());
console.log(counter.increment());
console.log(counter.decrement());
console.log(counter.getValue());

counter.reset();
console.log(counter.getValue());

const other = createCounter();
console.log(other.increment());

const nextOrderId = makeIdGenerator("order");

console.log(nextOrderId());
console.log(nextOrderId());