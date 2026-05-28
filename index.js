const readline = require("node:readline");
const { stdin: input, stdout: output } = require("node:process");
const rl = readline.createInterface({ input, output });

/**
 * Inisialisasi variabel untuk menyimpan tanggal baru, hari, bulan, dan tahun
 * newDate: variabel untuk menyimpan tanggal yang sudah diubah formatnya
 * day: variabel untuk menyimpan hari
 * month: variabel untuk menyimpan bulan
 * year: variabel untuk menyimpan tahun
 */
let newDate = "";
let day = "";
let month = "";
let year = "";

/**
 * Fungsi untuk mengkonversi tanggal dari format DD-MM-YYYY ke DD/MM/YYYY
 * @param {string} date - Tanggal dalam format DD-MM-YYYY
 * @returns {void}
 * Jika format tanggal salah, fungsi akan menampilkan pesan error
 * Jika format tanggal benar, fungsi akan mengubah format tanggal dan menampilkannya
 */

function convertDate(date) {
  if (date.indexOf("-") === -1) {
    console.log("Format tanggal salah, pastikan menggunakan format DD-MM-YYYY");
    return;
  } else {
    newDate = date.split("-").reverse().join("-");
    day = new Date(newDate).getDate();
    month = new Date(newDate).getMonth() + 1;
    year = new Date(newDate).getFullYear();
    if (day < 10) {
      day = `0${day}`;
    }
    if (month < 10) {
      month = `0${month}`;
    }
    let format = `${day}/${month}/${year}`;
    console.log(`Konversi tanggal (DD/MM/YYYY): ${format}`);
  }
  return;
}
module.exports = convertDate;

rl.question("Masukkan Tanggal (DD-MM-YYYY): ", (date) => {
  convertDate(date);
  rl.close();
});