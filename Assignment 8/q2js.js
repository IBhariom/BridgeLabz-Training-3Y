const menu = [
    { name: "Pizza", price: 250 },
    { name: "Burger", price: 120 },
    { name: "Pasta", price: 180 },
    { name: "Sandwich", price: 100 },
    { name: "Coffee", price: 80 }
];

function calculateBill(orderItems) {

    let prices = orderItems.map(item => {

        let food = menu.find(m => m.name === item);

        if (!food) {
            throw new Error(item + " is not available in the menu!");
        }

        return food.price;
    });

    let total = prices.reduce((sum, price) => sum + price, 0);

    return total;
}

try {
    let order1 = ["Pizza", "Burger", "Coffee"];

    let bill = calculateBill(order1);

    console.log("Order:", order1);
    console.log("Total Bill: ₹" + bill);

} catch (error) {
    console.log("Error:", error.message);
}

try {
    let order2 = ["Pizza", "Burger", "Ice Cream"];

    let bill = calculateBill(order2);

    console.log("Total Bill: ₹" + bill);

} catch (error) {
    console.log("Order Failed:", error.message);
}