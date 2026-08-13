
// 1. Our order data
const orders = [
  {
    id: 1,
    customer: "John",
    items: [
      { name: "Laptop", price: 500 },
      { name: "Mouse", price: 50 }
    ]
  },
  {
    id: 2,
    customer: "Sara",
    items: [
      { name: "Keyboard", price: 100 },
      { name: "Mouse", price: 50 }
    ]
  },
  {
    id: 3,
    customer: "Mike",
    items: [
      { name: "Monitor", price: 300 }
    ]
  }
];

// 2. Calculate the total price of one order
const getOrderTotal = (order) => {
  const { items } = order;

  return items.reduce((total, item) => {
    return total + item.price;
  }, 0);
};

// 3. Add total price to every order
const ordersWithTotal = orders.map((order) => {
  return {
    ...order,
    total: getOrderTotal(order)
  };
});

// 4. Calculate total revenue
const revenue = ordersWithTotal.reduce((total, order) => {
  return total + order.total;
}, 0);

// 5. Get customer names
const customers = ordersWithTotal.map((order) => {
  return order.customer;
});

// 6. Safely get first customer
const firstCustomer = ordersWithTotal[0]?.customer ?? "Unknown";

// 7. Print the report
console.log("===== REVENUE REPORT =====");
console.log("Total Orders:", ordersWithTotal.length);
console.log("Total Revenue: $", revenue);
console.log("Customers:", customers.join(", "));
console.log("First Customer:", firstCustomer);

console.log("\n===== ORDER DETAILS =====");

ordersWithTotal.forEach((order) => {
  console.log(
    `Order #${order.id} - ${order.customer} - $${order.total}`
  );
});