function serverA() {
    return new Promise((resolve, reject) => {

        console.log("Server A deployment started...");

        setTimeout(() => {

            if (Math.random() > 0.2) {
                resolve("Server A deployment successful!");
            } else {
                reject("Server A deployment failed!");
            }

        }, 2000);
    });
}

function serverB() {
    return new Promise((resolve, reject) => {

        console.log("Server B deployment started...");

        setTimeout(() => {

            if (Math.random() > 0.2) {
                resolve("Server B deployment successful!");
            } else {
                reject("Server B deployment failed!");
            }

        }, 3000);
    });
}

Promise.all([serverA(), serverB()])

    .then((results) => {
        console.log(results);
        console.log("Deployment completed for all servers");
    })

    .catch((error) => {
        console.log("Deployment Error:", error);
    });

Promise.race([serverA(), serverB()])

    .then((result) => {
        console.log("Fastest response:", result);
    })

    .catch((error) => {
        console.log("Race Error:", error);
    });