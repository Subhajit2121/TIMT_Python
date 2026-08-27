let employees = [
    { name: "Rahul", salary: 50000 },
    { name: "Ananya", salary: 75000 },
    { name: "Priya", salary: 65000 },
    { name: "Amit", salary: 90000 }
];

let highest = employees[0];

for (let employee of employees) {
    if (employee.salary > highest.salary) {
        highest = employee;
    }
}

console.log(highest);