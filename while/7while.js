let waktu = 10;
let tombolDitekan = true;
// Simulasi: tombol akan ditekan pada detik ke-7

while (waktu >= 0) {
  console.log(`countdown : ${waktu}`)
  if (tombolDitekan && waktu == 7) {
    break;
  }
  waktu--
}

if (tombolDitekan) {
  console.log("Timer dihentikan oleh user pada detik ke-" + waktu);
} else {
  console.log("Countdown selesai!");
}