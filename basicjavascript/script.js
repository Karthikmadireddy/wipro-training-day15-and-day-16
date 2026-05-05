function calculate() {

    let empName = document.getElementById("employeeName").value;
    let basicSalary = Number(document.getElementById("basicsalary").value);
    let workingDays = Number(document.getElementById("workingdays").value);
    let bonus = Number(document.getElementById("bonus").value);

    let totalDays = 30;
    let grossSalary, tax, netSalary;

    function calculateGrossSalary() {
        let perDaySalary = basicSalary / totalDays;
        let earnedSalary = perDaySalary * workingDays;
        grossSalary = earnedSalary + bonus;
    }

    function calculateTax() {
        if (grossSalary <= 25000) {
            tax = grossSalary * 0.05;
        } else {
            tax = grossSalary * 0.10;
        }
    }

    function calculateNetSalary() {
        netSalary = grossSalary - tax;
    }

    calculateGrossSalary();
    calculateTax();
    calculateNetSalary();

    document.getElementById("result").innerHTML =
        "Employee Name: " + empName + "<br>" +
        "Gross Salary: ₹" + grossSalary + "<br>" +
        "Tax Deduction: ₹" + tax + "<br>" +
        "Net Salary: ₹" + netSalary;
}