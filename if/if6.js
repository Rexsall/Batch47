let totalBelanja = 350000;
let diskon = 0;

if (totalBelanja >= 500000) {
    diskon = 20;
} else if (totalBelanja >= 200000) {
    diskon = 10;
} else if (totalBelanja >= 100000) {
    diskon = 5;
}

let potongan = totalBelanja * diskon / 100;
let totalbayar = totalBelanja - potongan;

console.log(`totalBelanja: Rp ${totalBelanja}
diskon: % ${diskon};
totalbayar: Rp ${totalbayar}`);