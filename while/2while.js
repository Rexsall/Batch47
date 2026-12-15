const prompt = require('prompt-sync')()

let angkaRahasia = 7;
let tebakan;
let percobaan = 0;
// Tulis kode while loop di sini untuk game tebak angka

while (tebakan != angkaRahasia) {
    if (tebakan > angkaRahasia) {
        console.log(`Terlalu besar! Coba lagi.`)
    } else if (tebakan < angkaRahasia) {
        console.log(`Terlalu kecil! Coba lagi.`)
    }
    tebakan = prompt('input : ');
    percobaan++
}
console.log("Selamat! Anda berhasil menebak dalam " + percobaan + " percobaan");