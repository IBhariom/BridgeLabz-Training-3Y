class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }

    work() {
        console.log(this.name + " is working in " + this.department + " department.");
    }
}

class Manager extends Employee {

    constructor(name, department) {
        super(name, department);
    }

    work() {
        console.log(this.name + " is managing the " + this.department + " department.");
    }
}

let emp1 = new Employee("Rahul", "IT");
let emp2 = new Employee("Aman", "HR");
let manager1 = new Manager("Rohit", "Finance");

emp1.work();
emp2.work();
manager1.work();

let employees = [emp1, emp2, manager1];

console.log("---- Runtime Polymorphism ----");

employees.forEach(employee => {
    employee.work();
});