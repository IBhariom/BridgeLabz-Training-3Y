$(document).ready(function () {

    const API = "http://localhost:3000/tasks";

    // GET all tasks
    function loadTasks() {

        let value = $("#sort").val();

        let params = {};

        if (value === "low" || value === "medium" || value === "high") {
            params.priority = value;
        }
        else if (value === "completed") {
            params.completed = true;
        }

        $.ajax({

            url: API,

            type: "GET",

            data: params,

            success: function (tasks) {

                $("#taskList").html("");

                if (tasks.length === 0) {
                    $("#taskList").html("<p>No tasks found!</p>");
                    return;
                }

                $.each(tasks, function (index, task) {

                    let completedClass = task.completed ? "completed" : "";

                    let html = `
                        <div class="task">

                            <span class="${completedClass}">
                                ${task.title}
                                (${task.priority})
                            </span>

                            <input type="checkbox"
                                class="taskCheck"
                                data-id="${task.id}"
                                ${task.completed ? "checked" : ""}>

                        </div>
                    `;

                    $("#taskList").append(html);

                });

            },

            error: function () {
                $("#taskList").html("<p>Error loading tasks!</p>");
            }

        });

    }

    // Reload list when dropdown changes
    $("#sort").on("change", function () {
        loadTasks();
    });

    // PATCH request to toggle completed
    $("#taskList").on("change", ".taskCheck", function () {

        let id = $(this).data("id");

        let completed = $(this).prop("checked");

        $.ajax({

            url: API + "/" + id,

            type: "PATCH",

            contentType: "application/json",

            data: JSON.stringify({
                completed: completed
            }),

            success: function () {
                loadTasks();
            },

            error: function () {
                alert("Unable to update task!");
                loadTasks();
            }

        });

    });

    // Initial loading
    loadTasks();

});