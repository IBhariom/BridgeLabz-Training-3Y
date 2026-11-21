class Student {
    constructor(name, marks) {
        this.name = name;
        this.marks = marks;
    }

    calculateAverage() {
        let total = this.marks.reduce((sum, mark) => sum + mark, 0);
        return total / this.marks.length;
    }

    getGrade() {
        let avg = this.calculateAverage();

        if (avg >= 80) {
            return "A";
        } else if (avg >= 60) {
            return "B";
        } else if (avg >= 40) {
            return "C";
        } else {
            return "F";
        }
    }
}

let student1 = new Student("Rahul", [85, 90, 78, 88, 92]);
let student2 = new Student("Aman", [65, 70, 55, 60, 75]);
let student3 = new Student("Rohit", [30, 35, 25, 40, 20]);

let students = [student1, student2, student3];

students.forEach(student => {
    console.log("Name:", student.name);
    console.log("Marks:", student.marks);
    console.log("Average:", student.calculateAverage());
    console.log("Grade:", student.getGrade());
    console.log("--------------------");
});