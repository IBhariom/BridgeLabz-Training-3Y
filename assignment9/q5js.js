$(document).ready(function() {

    let subscribed = false;

    // Show success message dynamically
    function showMessage(message) {
        $("#message").html("<p>" + message + "</p>");
    }

    // 1. Subscribe - enable notifications
    $("#subscribe").click(function() {

        subscribed = true;
        showMessage("Successfully subscribed! Notifications enabled.");

    });

    // 2. Unsubscribe - disable notifications
    $("#unsubscribe").click(function() {

        subscribed = false;
        showMessage("Successfully unsubscribed! Notifications disabled.");

    });

    // Function to handle topic click events
    function topicClick() {

        if (subscribed) {
            alert("Notification enabled for: " + $(this).text());
        } else {
            alert("Please subscribe first!");
        }

    }

    // 3. Attach click events using .on()
    $("#topics").on("click", ".topic", topicClick);

    // Add new subscription topic dynamically
    $("#addTopic").click(function() {

        let topicName = $("#topicInput").val().trim();

        if (topicName === "") {
            alert("Please enter a topic name.");
            return;
        }

        let newTopic = $("<div class='topic'></div>");

        newTopic.html(
            "<span>" + $("<div>").text(topicName).html() + "</span> " +
            "<button class='remove'>Remove</button>"
        );

        $("#topics").append(newTopic);

        $("#topicInput").val("");

        showMessage("New topic added successfully!");

    });

    // 4. Remove specific subscription and detach event using .off()
    $("#topics").on("click", ".remove", function(event) {

        event.stopPropagation();

        let topic = $(this).parent();

        topic.off("click", topicClick);

        topic.remove();

        showMessage("Subscription topic removed successfully!");

    });

});