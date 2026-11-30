const API = "http://localhost:3000";

// Fetch data from API
function getData(endpoint) {

    return fetch(`${API}/${endpoint}`)
        .then(response => {

            if (!response.ok) {
                throw new Error("API Error");
            }

            return response.json();

        });

}

// Load all dashboard data simultaneously
Promise.all([
    getData("users"),
    getData("orders"),
    getData("products")
])

.then(function (data) {

    const [users, orders, products] = data;

    // Display total counts
    document.getElementById("users").innerText = users.length;

    document.getElementById("orders").innerText = orders.length;

    document.getElementById("products").innerText = products.length;

    // Remove skeleton styling
    document.getElementById("users").className = "";
    document.getElementById("orders").className = "";
    document.getElementById("products").className = "";

})

.catch(function (error) {

    // Show warning if ANY API fails
    document.getElementById("warning").innerText =
        "Some data could not be loaded.";

    console.log(error);

    // Show unavailable data
    ["users", "orders", "products"].forEach(function (id) {

        document.getElementById(id).innerText = "N/A";
        document.getElementById(id).className = "";

    });

});