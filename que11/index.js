function calculateEMI(principal, annualRate, years) {

    const monthlyRate = annualRate / 12 / 100;

    const months = years * 12;

    const emi =
        (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);

    const totalPayment = emi * months;

    const totalInterest = totalPayment - principal;

    return {
        principal,
        annualRate,
        years,
        monthlyEMI: Number(emi.toFixed(2)),
        totalInterest: Number(totalInterest.toFixed(2)),
        totalPayment: Number(totalPayment.toFixed(2))
    };
}

module.exports = {
    calculateEMI
};