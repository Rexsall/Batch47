const prompt = require('prompt-sync')()

let password;
let percobaan = 0;
let maxPercobaan = 3;
let berhasil = false;
// Tulis kode while loop di sini untuk validasi password
while (percobaan < maxPercobaan && !berhasil) {
  password = prompt('masukan password!')
  percobaan++;

  if (password === 'admin123') {
    berhasil = true;
  } else {
    console.log('passwoPassword salah. Sisa percobaan: ' + (maxPercobaan - percobaan));
  }
}
if (berhasil) {
  console.log("Login berhasil!");
} else {
  console.log("Akses ditolak. Terlalu banyak percobaan gagal.");
}

