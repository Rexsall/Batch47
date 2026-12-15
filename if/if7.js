let skor = 85;
let Grade;

if (skor >= 90) {
    Grade = "A"
} else if (skor >= 80) {
    Grade = "B"
} else if (skor >= 70) {
    Grade = "C"
} else if (skor >= 60) {
    Grade = "D"
} else {
    Grade = "E"
}

console.log(`skor: ${skor}
    Grade: ${Grade}`);