let jenisKendaraan = "mobil";
let durasi = 3; // jam
let tarif

if (jenisKendaraan == "motor") {
    tarif = 2000;
} else if (jenisKendaraan == "mobil") {
    tarif = 5000;
} else if (jenisKendaraan == "truk") {
    tarif = 10000;
}

if(tarif == undefined){
    console.log("Jenis kendaraan tidak terdaftar");
} else {
    console.log(`Jenis kendaraan: ${jenisKendaraan}
Durasi parkir: ${durasi} jam
Tarif per jam: ${tarif}
Total bayar: Rp ${durasi * tarif}`)
}
