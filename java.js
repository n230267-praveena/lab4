let cart = {};

const foodItems = {
    "Veg Fried Rice": 80,
    "Chicken Biryani": 150,
    "Masala Dosa": 60,
    "Sandwich": 50,
    "Fresh Juice": 40
};

function addToCart(foodName) {
    if (cart[foodName]) {
        cart[foodName]++;
    } else {
        cart[foodName] = 1;
    }

    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    let subtotal = 0;

    for (let foodName in cart) {
        let quantity = cart[foodName];
        let price = foodItems[foodName];
        let itemTotal = price * quantity;

        subtotal += itemTotal;

        const item = document.createElement("div");
        item.className = "cart-item";

        const name = document.createElement("h3");
        name.textContent = foodName;

        const priceText = document.createElement("span");
        priceText.textContent = "₹" + price;

        const decreaseButton = document.createElement("button");
        decreaseButton.textContent = "-";
        decreaseButton.onclick = () => decreaseQuantity(foodName);

        const quantityText = document.createElement("span");
        quantityText.textContent = quantity;

        const increaseButton = document.createElement("button");
        increaseButton.textContent = "+";
        increaseButton.onclick = () => increaseQuantity(foodName);

        const amount = document.createElement("span");
        amount.textContent = "₹" + itemTotal;

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.className = "remove-btn";
        removeButton.onclick = () => removeItem(foodName);

        item.append(
            name,
            priceText,
            decreaseButton,
            quantityText,
            increaseButton,
            amount,
            removeButton
        );

        cartItems.appendChild(item);
    }

    if (Object.keys(cart).length === 0) {
        cartItems.innerHTML = '<p class="empty-message">Your cart is empty.</p>';
    }

    let gst = subtotal * 0.05;
    let discount = subtotal * 0.10;
    let total = subtotal + gst - discount;

    document.getElementById("subtotal").textContent = subtotal.toFixed(2);
    document.getElementById("gst").textContent = gst.toFixed(2);
    document.getElementById("discount").textContent = discount.toFixed(2);
    document.getElementById("total").textContent = total.toFixed(2);
}

function increaseQuantity(foodName) {
    cart[foodName]++;
    updateCart();
}

function decreaseQuantity(foodName) {
    cart[foodName]--;

    if (cart[foodName] <= 0) {
        delete cart[foodName];
    }

    updateCart();
}

function removeItem(foodName) {
    delete cart[foodName];
    updateCart();
}

function placeOrder() {
    if (Object.keys(cart).length === 0) {
        alert("Your cart is empty. Please add some food first.");
        return;
    }

    const total = document.getElementById("total").textContent;

    const confirmOrder = confirm(
        "Your total bill is ₹" + total + ". Do you want to place your order?"
    );

    if (confirmOrder) {
        alert("Your order has been placed successfully!");

        cart = {};
        updateCart();
    }
}

document.getElementById("searchInput").addEventListener("input", function () {
    const searchValue = this.value.toLowerCase();
    const foodCards = document.querySelectorAll(".food-card");
    let visibleCount = 0;

    foodCards.forEach(function (card) {
        const foodName = card.querySelector("h2").textContent.toLowerCase();

        if (foodName.includes(searchValue)) {
            card.style.display = "";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    document.getElementById("searchMessage").textContent =
        visibleCount === 0 ? "No food items found." : "";
});

document.addEventListener("DOMContentLoaded", function () {
    updateCart();

    if (typeof Typewriter !== "undefined") {
        new Typewriter("#typing-text", {
            strings: [
                "Your favourite food is waiting!",
                "Fresh food, happy moments!",
                "Order your meal today!"
            ],
            autoStart: true,
            loop: true,
            delay: 50,
            deleteSpeed: 30
        });
    }

    if (typeof particlesJS !== "undefined") {
        particlesJS("particles-js", {
            particles: {
                number: {
                    value: 35
                },
                color: {
                    value: "#245c3b"
                },
                shape: {
                    type: "circle"
                },
                opacity: {
                    value: 0.3
                },
                size: {
                    value: 3
                },
                line_linked: {
                    enable: true,
                    distance: 120,
                    color: "#245c3b",
                    opacity: 0.15,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 1
                }
            },
            interactivity: {
                detect_on: "canvas",
                events: {
                    onhover: {
                        enable: true,
                        mode: "grab"
                    },
                    onclick: {
                        enable: true,
                        mode: "push"
                    }
                },
                modes: {
                    grab: {
                        distance: 120
                    },
                    push: {
                        particles_nb: 2
                    }
                }
            },
            retina_detect: true
        });
    }

    if (typeof VanillaTilt !== "undefined") {
        VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
            max: 5,
            speed: 400,
            glare: true,
            "max-glare": 0.1
        });
    }
});