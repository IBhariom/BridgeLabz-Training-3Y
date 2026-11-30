$(document).ready(function() {

    // 1. Hide specific banner
    $(".banner").click(function() {
        $(this).hide();
    });

    $("#hide").click(function() {
        $(".banner:first").hide();
    });

    // 2. Show hidden banners
    $("#show").click(function() {
        $(".banner").show();
    });

    // 3. Slide Up
    $("#slideUp").click(function() {
        $(".banner").slideUp(500);
    });

    // Slide Down
    $("#slideDown").click(function() {
        $(".banner").slideDown(500);
    });

    // 4. Fade In
    $("#fadeIn").click(function() {
        $(".banner").fadeIn(1000);
    });

    // Fade Out
    $("#fadeOut").click(function() {
        $(".banner").fadeOut(1000);
    });

    // 5. Automatically rotate banners every 5 seconds
    let currentBanner = 0;

    $(".banner").hide();
    $(".banner").eq(currentBanner).fadeIn(1000);

    setInterval(function() {

        $(".banner").eq(currentBanner).fadeOut(1000);

        currentBanner++;

        if (currentBanner >= $(".banner").length) {
            currentBanner = 0;
        }

        $(".banner").eq(currentBanner).fadeIn(1000);

    }, 5000);

});