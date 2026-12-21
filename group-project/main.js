let products = [
    {
        name: "Headphones",
        category: "Gaming",
        price: 30,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
    },
    {
        name: "Gaming Mouse",
        category: "Gaming",
        price: 20,
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400"
    },
    {
        name: "Smart Watch",
        category: "Electronics",
        price: 60,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
    },
    {
        name: "Keyboard",
        category: "Gaming",
        price: 40,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400"
    }
];

let cart = [];

function showProducts(list) {
    let area = document.getElementById("products");

    if (!area) return;

    area.innerHTML = "";

    list.forEach(function(product) {
        area.innerHTML += `
            <div class="product">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>€${product.price}</p>
                <button onclick="addCart(${products.indexOf(product)})">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

function filterProducts(category) {
    let result;

    if (category === "All") {
        result = products;
    } else {
        result = products.filter(function(product) {
            return product.category === category;
        });
    }

    showProducts(result);
}

let search = document.getElementById("search");

if (search) {
    search.addEventListener("input", function() {
        let word = search.value.toLowerCase();

        let result = products.filter(function(product) {
            return product.name.toLowerCase().includes(word);
        });

        showProducts(result);
    });
}

function addCart(index) {
    cart.push(products[index]);
    showCart();
}

function showCart() {
    let area = document.getElementById("cart");
    let total = document.getElementById("total");

    if (!area || !total) return;

    area.innerHTML = "";
    let sum = 0;

    cart.forEach(function(product, index) {
        sum += product.price;

        area.innerHTML += `
            <p>
                ${product.name} - €${product.price}
                <button onclick="removeCart(${index})">Remove</button>
            </p>
        `;
    });

    if (cart.length === 0) {
        area.innerHTML = "Cart is empty.";
    }

    total.textContent = sum;
}

function removeCart(index) {
    cart.splice(index, 1);
    showCart();
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Thank you for shopping at NovaStore!");
        cart = [];
        showCart();
    }
}

let form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let message = document.getElementById("message").value.trim();

        let result = document.getElementById("result");

        if (name === "" || email === "" || message === "") {
            result.textContent = "Please fill in all fields!";
            result.style.color = "red";
        } else {
            result.textContent = "Message sent successfully!";
            result.style.color = "green";
            form.reset();
        }
    });
}

showProducts(products);
showCart();