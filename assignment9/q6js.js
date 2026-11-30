$(document).ready(function() {

    // 1. Search courses in real-time using keyup()
    $("#search").keyup(function() {

        let searchText = $(this).val().toLowerCase();

        let matchedCount = 0;

        // 2. Highlight matched text using css()
        $(".course").each(function() {

            let course = $(this);
            let courseText = course.text().toLowerCase();

            // 3. Show matching courses and hide others
            if (courseText.includes(searchText)) {

                course.show();
                matchedCount++;

                if (searchText !== "") {
                    course.find("h3").css({
                        "color": "red",
                        "background-color": "yellow"
                    });
                } else {
                    course.find("h3").css({
                        "color": "black",
                        "background-color": "transparent"
                    });
                }

            } else {

                course.hide();

            }

        });

        // 4. Dynamically update matched course count
        $("#count").text("Matched Courses: " + matchedCount);

    });

    // 5. Clear search and show all courses
    $("#search").on("input", function() {

        if ($(this).val() === "") {

            $(".course").show();

            $(".course h3").css({
                "color": "black",
                "background-color": "transparent"
            });

            $("#count").text("Total Courses: " + $(".course").length);

        }

    });

});