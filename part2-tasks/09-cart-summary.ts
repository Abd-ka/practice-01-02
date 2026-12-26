export {};
interface Product {
    id: number;
    title: string;
    price: number;
}

interface CartItem {
    productId: number;
    qty: number;
}

interface CartLine {
    title: string;
    qty: number;
    sum: number;
}

function cartSummary(
    products: readonly Product[],
    cart: readonly CartItem[]
): { lines: CartLine[]; total: number } {

    const lines = cart.map((item) => {
        const product = products.find(
            (p) => p.id === item.productId
        );

        if (!product) {
            throw new Error(
                `Товар ${item.productId} не найден`
            );
        }

        return {
            title: product.title,
            qty: item.qty,
            sum: product.price * item.qty
        };
    });

    const total = lines.reduce(
        (sum, line) => sum + line.sum,
        0
    );

    return { lines, total };
}

// Tests
const products: Product[] = [
    { id: 1, title: "Кофе", price: 450 },
    { id: 2, title: "Кружка", price: 900 }
];

const cart: CartItem[] = [
    { productId: 1, qty: 2 },
    { productId: 2, qty: 1 }
];

console.log(cartSummary(products, cart));