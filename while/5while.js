const prompt = require('prompt-sync')()

let angka = 100;
let langkah = 0;
// Tulis kode while loop di sini untuk pembagian berulang

while (angka > 1) {
    langkah++;
    let result = angka / 2
    console.log(`langkah ${langkah} : ${angka} / 2 = ${result}`)
    angka = result;
}

console.log("Proses selesai setelah " + langkah + " langkah");