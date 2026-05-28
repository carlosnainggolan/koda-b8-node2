const readline = require("node:readline");
const { stdin: input, stdout: output } = require("node:process");
const rl = readline.createInterface({ input, output });

function convertDate(date) {
  if (date.indexOf("-") === -1) {
    console.log("Format tanggal salah, pastikan menggunakan format DD-MM-YYYY");
    return;
  } else {
    let newDate = date.split("-").reverse().join("-");
    let day = new Date(newDate).getDate();
    let month = new Date(newDate).getMonth() + 1;
    let year = new Date(newDate).getFullYear();
    if (day < 10) {
      day = `0${day}`;
    }
    if (month < 10) {
      month = `0${month}`;
    }
    let format = `${day}/${month}/${year}`;
    console.log(`Konversi tanggal (DD/MM/YYYY): ${format}`);
  }
}
module.exports = convertDate;

rl.question("Masukkan Tanggal (DD-MM-YYYY): ", (date) => {
  convertDate(date);
  rl.close();
});