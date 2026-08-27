function grade(m1, m2, m3, m4, m5) {
    let avg = (m1 + m2 + m3 + m4 + m5) / 5;
    return avg >= 80 ? "A" : avg >= 60 ? "B" : avg >= 50 ? "C" : avg >= 40 ? "D" : "F";
}

console.log(grade(75, 80, 65, 70, 85));