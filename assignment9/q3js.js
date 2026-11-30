const questions = document.querySelectorAll(".question");

// 1. Click question to toggle answer
questions.forEach(function(question) {

    question.addEventListener("click", function() {

        const answer = question.querySelector(".answer");

        if (answer.style.display === "block") {
            answer.style.display = "none";
        } else {
            answer.style.display = "block";
        }

    });

    // 2. Hover to change question color
    question.addEventListener("mouseover", function() {
        question.style.color = "blue";
    });

    question.addEventListener("mouseout", function() {
        question.style.color = "black";
    });

    // 3. Double-click to collapse all answers
    question.addEventListener("dblclick", function(event) {

        event.stopPropagation();

        questions.forEach(function(q) {
            q.querySelector(".answer").style.display = "none";
        });

    });

    // 4. Focus on input to highlight parent question
    const input = question.querySelector("input");

    input.addEventListener("focus", function() {
        question.style.backgroundColor = "lightyellow";
    });

    // 5. Blur input to reset background
    input.addEventListener("blur", function() {
        question.style.backgroundColor = "";
    });

});