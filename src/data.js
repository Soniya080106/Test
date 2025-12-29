export const restaurants = [
    {
        id: 1,
        name: "Burger & Co.",
        rating: 4.8,
        time: "25-35 min",
        tags: ["American", "Burgers", "Fast Food"],
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
        menu: [
            { id: 101, name: "Classic Cheeseburger", price: 12.99, desc: "Angus beef, cheddar, lettuce, tomato, special sauce" },
            { id: 102, name: "Truffle Fries", price: 8.50, desc: "Crispy fries with parmesan and truffle oil" },
            { id: 103, name: "Vanilla Shake", price: 6.00, desc: "Hand-spun with real vanilla bean" }
        ]
    },
    {
        id: 2,
        name: "Sushi Master",
        rating: 4.9,
        time: "40-50 min",
        tags: ["Japanese", "Sushi", "Healthy"],
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80",
        menu: [
            { id: 201, name: "Dragon Roll", price: 16.50, desc: "Eel, avocado, cucumber topped with spicy tuna" },
            { id: 202, name: "Salmon Nigiri", price: 8.00, desc: "2 pieces of fresh Atlantic salmon" },
            { id: 203, name: "Miso Soup", price: 4.50, desc: "Traditional soybean soup with tofu" }
        ]
    },
    {
        id: 3,
        name: "Pizza Paradiso",
        rating: 4.6,
        tags: ["Italian", "Pizza", "Comfort Food"],
        time: "30-45 min",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80",
        menu: [
            { id: 301, name: "Margherita", price: 14.00, desc: "San Marzano tomato sauce, fresh mozzarella, basil" },
            { id: 302, name: "Pepperoni Feast", price: 16.50, desc: "Double pepperoni with extra cheese" }
        ]
    },
    {
        id: 4,
        name: "Green Bowl",
        rating: 4.7,
        tags: ["Healthy", "Salads", "Vegan"],
        time: "15-25 min",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
        menu: [
            { id: 401, name: "Quinoa Power Bowl", price: 13.50, desc: "Quinoa, avocado, kale, chickpeas, lemon dressing" },
            { id: 402, name: "Green Smoothie", price: 7.50, desc: "Spinach, apple, banana, ginger" }
        ]
    }
];
