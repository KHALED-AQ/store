const products = [
    {
        id: 1,
        name: "smartphone",
        price: 20000,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400"
    },
    {
        id: 2,
        name: "headphones",
        price: 15000,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
    },
    {
        id: 3,
        name: "shoes",
        price: 10000,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
    }
];

let cart = [];

function displayProducts() {
    const container = document.getElementById("productContainer");

    products.forEach(product => {
        const card = document.createElement("div");

        card.className = "product";

        card.innerHTML = `
            <img src="${product.image}">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        `;

        container.appendChild(card);
    });
}

function addToCart(id) {
    const product = products.find(product => product.id === id);

    cart.push(product);

    document.getElementById("cartcount").innerText = cart.length;

    alert(product.name + " added to cart!");
}

displayProducts();