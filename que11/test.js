const readline = require("readline");
const emi = require("./index");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter Loan Amount: ", (principal) => {

    rl.question("Enter Interest Rate: ", (rate) => {

        rl.question("Enter Loan Tenure (Years): ", (years) => {

            const result = emi.calculateEMI(
                Number(principal),
                Number(rate),
                Number(years)
            );

            console.log(result);

            rl.close();
        });

    });

});