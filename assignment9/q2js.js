const products = document.querySelectorAll(".product");

// 1. Click product to highlight
products.forEach(function(product) {

    product.addEventListener("click", function() {
        product.classList.toggle("active");

        // 5. Check product stock
        if (product.dataset.stock === "out") {
            alert("Sorry! This product is out of stock.");
        }
    });

    // 3. Favorite button toggle
    const favoriteBtn = product.querySelector(".favorite");

    favoriteBtn.addEventListener("click", function(event) {

        event.stopPropagation();

        favoriteBtn.classList.toggle("selected");

        if (favoriteBtn.classList.contains("selected")) {
            favoriteBtn.innerHTML = "♥ Favorite";
        } else {
            favoriteBtn.innerHTML = "♡ Favorite";
        }

    });

});