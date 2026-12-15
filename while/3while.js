const prompt = require('prompt-sync')()

let pilihan;
// Tulis kode while loop di sini untuk sistem menu

while (pilihan != 4) {
    (`=== MENU KALKULATOR ===`)
    console.log(`1. Tambah`)
    console.log(`2. kurang`)
    console.log(`3. kali`)
    console.log(`4. keluar`)

    pilihan = (prompt(`Pilih menu (1-4): `))
    switch (pilihan) {
        case '1':
            console.log("Anda memilih Tambah")
            break;
        case '2':
            console.log("Anda memilih Kurang")
            break;
        case '3':
            console.log("Anda memilih Kali")
            break;
        default:
            console.log("Input tidak valid")
            break;
    }

}
console.log("Terima kasih telah menggunakan program!");