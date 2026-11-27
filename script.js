// PRODUCT LIST

const products = [

{
name:"Kitchenware",
price:15,
img:"https://images.unsplash.com/photo-1556911220-bff31c812dba?w=500"
},

{
name:"Cookware",
price:25,
img:"https://images.unsplash.com/photo-1584990347449-a7e5a5c9e8b7?w=500"
},

{
name:"Dinnerware",
price:20,
img:"https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=500"
},

{
name:"Tea Sets",
price:18,
img:"https://images.unsplash.com/photo-1576021182211-9ea8dced3690?w=500"
},

{
name:"Cleaning Tools",
price:12,
img:"https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500"
},

{
name:"Home Decoration",
price:30,
img:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=500"
},

{
name:"Cooking Pots",
price:35,
img:"https://images.unsplash.com/photo-1556911220-bff31c812dba?w=500"
},

{
name:"Frying Pans",
price:22,
img:"https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=500"
},

{
name:"Blender",
price:40,
img:"https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=500"
},

{
name:"Electric Kettle",
price:25,
img:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500"
},

{
name:"Kitchen Storage",
price:15,
img:"https://images.unsplash.com/photo-1589365278144-c9e705f843ba?w=500"
},

{
name:"Water Bottles",
price:10,
img:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500"
},

{
name:"Sofa",
price:250,
img:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500"
},

{
name:"Home Furniture",
price:120,
img:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=500"
},

{
name:"Bed Sheets",
price:35,
img:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500"
},

{
name:"Home Curtains",
price:28,
img:"https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=500"
},

{
name:"Carpets & Rugs",
price:45,
img:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=500"
},

{
name:"Home Lighting",
price:32,
img:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500"
}

];

// DISPLAY PRODUCTS

function displayProducts(list) {

    const container = document.getElementById("product-list");

    container.innerHTML = "";

    if(list.length === 0) {

        container.innerHTML = "<p>No products found.</p>";

        return;

    }

    list.forEach((product) => {

        container.innerHTML += `

        <div class="product">

            <img src="${product.img}" alt="${product.name}">

            <h3>${product.name}</h3>

            <p>Quality ${product.name} For Your Home</p>

            <h4>$${product.price}</h4>

            <button onclick="addToCart('${product.name}',${product.price})">
                Add to Cart
            </button>

        </div>

        `;

    });

}

// SEARCH PRODUCTS

document.getElementById("search").addEventListener("input", function() {

    let search = this.value.toLowerCase();

    let filtered = products.filter(product =>
        product.name.toLowerCase().includes(search)
    );

    displayProducts(filtered);

});

// SHOPPING CART

let cart = [];

function addToCart(name, price) {

    let existing = cart.find(item => item.name === name);

    if(existing) {

        existing.quantity++;

    } else {

        cart.push({

            name:name,
            price:price,
            quantity:1

        });

    }

    updateCart();

}

// REMOVE PRODUCT

function removeFromCart(name) {

    cart = cart.filter(item => item.name !== name);

    updateCart();

}

// UPDATE CART

function updateCart() {

    let cartItems = document.getElementById("cart-items");

    let count = 0;

    let total = 0;

    cartItems.innerHTML = "";

    if(cart.length === 0) {

        cartItems.innerHTML = "Your cart is empty.";

    }

    cart.forEach(item => {

        count += item.quantity;

        total += item.price * item.quantity;

        cartItems.innerHTML += `

        <div class="cart-row">

            <span>${item.name} x ${item.quantity}</span>

            <span>$${(item.price * item.quantity).toFixed(2)}</span>

            <button class="remove-btn"
            onclick="removeFromCart('${item.name}')">
                Remove
            </button>

        </div>

        `;

    });

    document.getElementById("cart-count").innerText = count;

    document.getElementById("total").innerText = total.toFixed(2);

}

// WHATSAPP ORDER

function checkout() {

    if(cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    let message = "Hello GUULANE HOME STORE! I want to order:\n\n";

    let total = 0;

    cart.forEach(item => {

        message += item.name + " x " + item.quantity +
        " = $" + (item.price * item.quantity) + "\n";

        total += item.price * item.quantity;

    });

    message += "\nTotal: $" + total.toFixed(2);

    let phone = "252614495294";

    let url = "https://wa.me/" + phone +
    "?text=" + encodeURIComponent(message);

    window.open(url, "_blank");

}

// SHOW PRODUCTS

displayProducts(products);