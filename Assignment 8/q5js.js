class User {
    constructor(name, rating) {
        this.name = name;
        this.rating = rating;
    }
}

class Driver extends User {
    constructor(name, rating, vehicle, vehicleNumber) {
        super(name, rating);
        this.vehicle = vehicle;
        this.vehicleNumber = vehicleNumber;
    }
}

class Trip {
    constructor(fromLocation, toLocation, distance) {
        this.fromLocation = fromLocation;
        this.toLocation = toLocation;
        this.distance = distance;
    }

    calculateFare() {

        if (this.distance === undefined || this.distance === null) {
            throw new Error("Distance is not provided!");
        }

        if (this.distance < 0) {
            throw new Error("Distance cannot be negative!");
        }

        let fare = this.distance * 10;

        return fare;
    }
}

let user1 = new User("Rahul", 4.5);

let driver1 = new Driver("Aman", 4.8, "Swift Dzire", "UP85AB1234");

console.log("User Name:", user1.name);
console.log("User Rating:", user1.rating);

console.log("Driver Name:", driver1.name);
console.log("Driver Rating:", driver1.rating);
console.log("Vehicle:", driver1.vehicle);
console.log("Vehicle Number:", driver1.vehicleNumber);

try {
    let trip1 = new Trip("Mathura", "Agra", 60);

    console.log("From:", trip1.fromLocation);
    console.log("To:", trip1.toLocation);
    console.log("Distance:", trip1.distance, "km");
    console.log("Total Fare: ₹" + trip1.calculateFare());

} catch (error) {
    console.log("Trip Error:", error.message);
}

try {
    let trip2 = new Trip("Delhi", "Noida", -20);

    console.log("Total Fare: ₹" + trip2.calculateFare());

} catch (error) {
    console.log("Trip Error:", error.message);
}

// Missing Distance
try {
    let trip3 = new Trip("Mathura", "Delhi");

    console.log("Total Fare: ₹" + trip3.calculateFare());

} catch (error) {
    console.log("Trip Error:", error.message);
}