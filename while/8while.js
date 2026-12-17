let teks = "   hello world   ";
let langkah = 0;
// Tulis kode while loop di sini untuk menghapus spasi awal

while (teks[0] == ' ') {
    langkah++
    teks = teks.replace(' ', '')
    console.log(`langkah ${langkah}: '${teks}'`)
}

console.log("Hasil akhir: '" + teks + "'");
console.log("Total spasi yang dihapus: " + langkah);