const moment = require("moment");
const readline = require("node:readline");
const { stdin: input, stdout: output } = require("node:process");

const rl = readline.createInterface({ input, output });

rl.question("Tanggal ", (day) => {
  let a = moment(day, "DD-MM-YYYY", true).format("DD/MM/YYYY");
  console.log("hasil: ", a);
});
