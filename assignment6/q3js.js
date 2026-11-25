function getBugs() {

    return new Promise((resolve, reject) => {

        console.log("Fetching bugs from server...");

        setTimeout(() => {

            // Simulating random API success/failure
            let isSuccess = Math.random() > 0.5;

            if (isSuccess) {

                let bugs = [
                    "UI glitch",
                    "API timeout",
                    "Login failure"
                ];

                resolve(bugs);

            } else {

                reject("API Error: Unable to fetch bugs!");

            }

        }, 1000);

    });
}

getBugs()

    .then((bugs) => {

        console.log("Bugs fetched successfully!");

        console.table(bugs);

    })

    .catch((error) => {

        console.log(error);

    });