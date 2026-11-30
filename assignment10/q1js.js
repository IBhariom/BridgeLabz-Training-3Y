$(document).ready(function () {

    $("#search").on("keyup", function () {

        let value = $(this).val().trim();

        if (value === "") {
            $("#results").html("");
            $("#loading").hide();
            return;
        }

        // Show loading indicator
        $("#loading").show();

        // AJAX GET Request
        $.ajax({

            url: "http://localhost:3000/products",

            type: "GET",

            data: {
                q: value
            },

            success: function (products) {

                $("#results").html("");

                if (products.length === 0) {

                    $("#results").html("<h3>No products found</h3>");

                } else {

                    $.each(products, function (index, product) {

                        $("#results").append(`
                            <div class="product">
                                <img src="${product.image}" width="100">
                                <h3>${product.name}</h3>
                                <p>Price: ₹${product.price}</p>
                            </div>
                        `);

                    });

                }
            },

            error: function () {
                $("#results").html("<p>Error loading products!</p>");
            },

            complete: function () {
                $("#loading").hide();
            }

        });

    });

});