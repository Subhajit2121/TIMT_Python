let students = [
    { name: "Rahul", marks: [80, 75, 90] },
    { name: "Ananya", marks: [95, 88, 92] },
    { name: "Amit", marks: [60, 55, 70] }
];

students.forEach(s => {
    let total = s.marks.reduce((a, b) => a + b, 0);
    let avg = total / s.marks.length;
    let grade = avg >= 80 ? "A" : avg >= 60 ? "B" : avg >= 50 ? "C" : avg >= 40 ? "D" : "F";

    console.log(s.name, total, avg, grade);
});