const API_URL = "http://localhost:3000/employees";

const container = document.getElementById("employees");
const error = document.getElementById("error");

// Fetch all employees using XMLHttpRequest
function loadEmployees() {

    const xhr = new XMLHttpRequest();

    xhr.open("GET", API_URL, true);

    xhr.onload = function () {

        if (xhr.status === 200) {

            const employees = JSON.parse(xhr.responseText);

            container.innerHTML = "";

            employees.forEach(employee => {

                displayEmployee(employee);

            });

        } else {
            error.innerText = "Failed to load employees!";
        }
    };

    xhr.onerror = function () {
        error.innerText = "Network error!";
    };

    xhr.send();
}

// Display employee
function displayEmployee(employee) {

    const row = document.createElement("div");

    row.className = "employee";
    row.id = "employee-" + employee.id;

    row.innerHTML = `
        <div>
            <h3>${employee.name}</h3>
            <p class="${employee.status}">
                Status: ${employee.status}
            </p>
        </div>

        <button>
            ${employee.status === "active" ? "Deactivate" : "Activate"}
        </button>
    `;

    row.querySelector("button").addEventListener("click", function () {
        toggleStatus(employee);
    });

    container.appendChild(row);
}

// Toggle employee status
function toggleStatus(employee) {

    const oldStatus = employee.status;

    const newStatus =
        oldStatus === "active" ? "inactive" : "active";

    // Immediately update UI
    employee.status = newStatus;

    updateEmployeeUI(employee);

    // PATCH request using XMLHttpRequest
    const xhr = new XMLHttpRequest();

    xhr.open("PATCH", `${API_URL}/${employee.id}`, true);

    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onload = function () {

        if (xhr.status >= 200 && xhr.status < 300) {

            error.innerText = "";

        } else {

            // Revert UI if request fails
            employee.status = oldStatus;

            updateEmployeeUI(employee);

            error.innerText = "Failed to update employee status!";
        }
    };

    xhr.onerror = function () {

        // Revert UI
        employee.status = oldStatus;

        updateEmployeeUI(employee);

        error.innerText = "Network error! Please try again.";
    };

    xhr.send(JSON.stringify({
        status: newStatus
    }));
}

// Update employee UI
function updateEmployeeUI(employee) {

    const row = document.getElementById(
        "employee-" + employee.id
    );

    row.querySelector("p").innerText =
        "Status: " + employee.status;

    row.querySelector("p").className = employee.status;

    row.querySelector("button").innerText =
        employee.status === "active" ? "Deactivate" : "Activate";
}

// Initial load
loadEmployees();