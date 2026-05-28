const { describe, it } = require("test");
const assert = require("assert");
const convertDate = require("./index");

describe("convertDate", function (date) {
    it("should convert date from DD-MM-YYYY to DD/MM/YYYY", function () {
        const input = "25-12-2020";
        const expectedOutput = "Konversi tanggal (DD/MM/YYYY): 25/12/2020";
        const consoleLog = console.log;
        let output = "";
        console.log = (message) => {
            output = message;
        };
        convertDate(input);
        console.log = consoleLog;
        assert.strictEqual(output, expectedOutput);
    });

    it("should return error message for wrong format", function () {    
         const input = "2020-12-25";
        const expectedOutput = "Format tanggal salah, pastikan menggunakan format DD-MM-YYYY";
        const consoleLog = console.log;
        let output = "";
        console.log = (message) => {
            output = message;
        };
        convertDate(input);
        console.log = consoleLog;
        assert.strictEqual(output, expectedOutput);
    });
});