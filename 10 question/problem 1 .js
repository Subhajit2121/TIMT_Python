let name = "Subhajit";
let basic = 30000;
let hra = basic * 0.20;
let da = basic * 0.10;
let gross = basic + hra + da;
let tax = gross * 0.05;
let finalSalary = gross - tax;

console.log("Final Salary:", finalSalary);

