// ===============================
// PAY FROM + LEAVE DAYS
// ===============================

document.getElementById("pay_from")
.addEventListener("change", calculatePayDays);

document.getElementById("leave_days")
.addEventListener("input", function () {

    decimalOnly(this);

    calculatePayDays();

    calculatePayslip();

});

function calculatePayDays(){

    let payFrom =
    document.getElementById("pay_from").value;

    if(payFrom === "") return;

    let fromDate = new Date(payFrom);

    let year = fromDate.getFullYear();

    let month = fromDate.getMonth();

    // LAST DATE OF MONTH
    let lastDate =
    new Date(year, month + 1, 0);

    // SET PAY TO
    let yyyy = lastDate.getFullYear();

    let mm =
    String(lastDate.getMonth() + 1).padStart(2, '0');

    let dd =
    String(lastDate.getDate()).padStart(2, '0');

    document.getElementById("pay_to").value =
    `${yyyy}-${mm}-${dd}`;

    // TOTAL DAYS
    let totalDays =
    lastDate.getDate() -
    fromDate.getDate() + 1;

    // LEAVE DAYS
    let leaveDays =
    parseFloat(
        document.getElementById("leave_days").value
    ) || 0;

    // PAID DAYS
    let paidDays =
    totalDays - leaveDays;

    if(paidDays < 0){
        paidDays = 0;
    }

    document.getElementById("paid_days").value =
    paidDays.toFixed(2);

    // HEADER MONTH
    const monthNames = [
        "January","February","March",
        "April","May","June",
        "July","August","September",
        "October","November","December"
    ];

    document.getElementById("header_month").innerText =
    "For the Month of " +
    monthNames[month] +
    " / " +
    year;

    calculatePayslip();
}


// ===============================
// INPUT VALIDATIONS
// ===============================

// Only Letters
function onlyLetters(input) {

    input.value =
    input.value.replace(/[^A-Za-z\s]/g, '');

}

// Alpha Numeric
function alphaNumeric(input) {

    input.value =
    input.value.replace(/[^A-Za-z0-9]/g, '');

}

// Alpha Numeric + Special
function alphaNumericSpecial(input) {

    input.value =
    input.value.replace(/[^A-Za-z0-9\-\/]/g, '');

}

// Numbers Only
function numbersOnly(input) {

    input.value =
    input.value.replace(/[^0-9]/g, '');

}
// Decimal 2 Digits

function decimalOnly(input) {

    let value = input.value;

    // REMOVE INVALID CHARACTERS
    value = value.replace(/[^0-9.]/g, '');

    // ALLOW ONLY ONE DOT
    let parts = value.split('.');

    if(parts.length > 2){

        value =
        parts[0] + '.' + parts[1];
    }

    // LIMIT 2 DECIMAL DIGITS
    if(parts[1] !== undefined){

        parts[1] =
        parts[1].substring(0,2);

        value =
        parts[0] + '.' + parts[1];
    }

    input.value = value;
}

// ===============================
// APPLY VALIDATIONS
// ===============================

// NAME ONLY LETTERS
document.getElementById("name")
.addEventListener("input", function () {

    onlyLetters(this);

});

// DESIGNATION
document.getElementById("designation")
.addEventListener("input", function () {

    onlyLetters(this);

});

// DEPARTMENT
document.getElementById("department")
.addEventListener("input", function () {

    onlyLetters(this);

});

// PERSON NUMBER
document.getElementById("pers_no")
.addEventListener("input", function () {

    alphaNumeric(this);

});

// PAN
document.getElementById("pan")
.addEventListener("input", function () {

    alphaNumeric(this);

});

// PF NO
document.getElementById("pf_no")
.addEventListener("input", function () {

    alphaNumericSpecial(this);

});

// UAN
document.getElementById("uan")
.addEventListener("input", function () {

    alphaNumeric(this);

});

// BANK ACCOUNT
document.getElementById("bank_account")
.addEventListener("input", function () {

    numbersOnly(this);

});

// DECIMAL FIELDS

document.getElementById("basic_pay")
.addEventListener("input", function () {

    decimalOnly(this);

    calculatePayslip();

});

document.getElementById("meal_coupon")
.addEventListener("input", function () {

    decimalOnly(this);

    calculatePayslip();

});

document.getElementById("transport_allowance")
.addEventListener("input", function () {

    decimalOnly(this);

    calculatePayslip();

});

document.getElementById("prof_tax")
.addEventListener("input", function () {

    decimalOnly(this);

    calculatePayslip();

});

document.getElementById("medical_insurance")
.addEventListener("input", function () {

    decimalOnly(this);

    calculatePayslip();

});

document.getElementById("sodexo_deduction")
.addEventListener("input", function () {

    decimalOnly(this);

    calculatePayslip();

});


// ===============================
// CALCULATIONS
// ===============================

function calculatePayslip() {

    let basicPay =
    parseFloat(document.getElementById("basic_pay").value) || 0;

    let mealCoupon =
    parseFloat(document.getElementById("meal_coupon").value) || 0;

    let transport =
    parseFloat(document.getElementById("transport_allowance").value) || 0;

    let profTax =
    parseFloat(document.getElementById("prof_tax").value) || 0;

    let medicalInsurance =
    parseFloat(document.getElementById("medical_insurance").value) || 0;

    let sodexoDeduction =
    parseFloat(document.getElementById("sodexo_deduction").value) || 0;

    let leaveDays =
    parseFloat(document.getElementById("leave_days").value) || 0;

    let paidDays =
    parseFloat(document.getElementById("paid_days").value) || 0;


    // HRA
    let hra =
    basicPay * 0.50;

    document.getElementById("hra").innerText =
    hra.toFixed(2);

    document.getElementById("hra_year").innerText =
    (hra * 12).toFixed(2);


    // TOTAL EARNINGS
    let totalEarnings =
    basicPay + hra + mealCoupon + transport;

    document.getElementById("total_earnings").innerText =
    totalEarnings.toFixed(2);

    document.getElementById("total_earnings_year").innerText =
    (totalEarnings * 12).toFixed(2);


    // INCOME TAX
    let incomeTax =
    totalEarnings * 0.10;

    document.getElementById("income_tax").innerText =
    incomeTax.toFixed(2);

    document.getElementById("income_tax_year").innerText =
    (incomeTax * 12).toFixed(2);


    // PF
    let pfContribution =
    basicPay * 0.12;

    document.getElementById("pf_contribution").innerText =
    pfContribution.toFixed(2);

    document.getElementById("pf_year").innerText =
    (pfContribution * 12).toFixed(2);


    // LEAVE DEDUCTION
    let totalMonthDays =
    paidDays + leaveDays;

    let perDaySalary = 0;

    if(totalMonthDays > 0){

        perDaySalary =
        basicPay / totalMonthDays;
    }

    let leaveDeduction =
    perDaySalary * leaveDays;

    document.getElementById("leave_deduction").value =
    leaveDeduction.toFixed(2);

    document.getElementById("leave_deduction_year").innerText =
    (leaveDeduction * 12).toFixed(2);


    // TOTAL DEDUCTIONS
    let totalDeductions =
    pfContribution +
    profTax +
    medicalInsurance +
    sodexoDeduction +
    leaveDeduction;

    document.getElementById("total_deductions").innerText =
    totalDeductions.toFixed(2);

    document.getElementById("total_deductions_year").innerText =
    (totalDeductions * 12).toFixed(2);


    // NET PAY
    let netPay =
    totalEarnings -
    (incomeTax + totalDeductions);

    document.getElementById("net_pay").value =
    netPay.toFixed(2);


    // FORMULA
    document.getElementById("formula_text").innerText =
    `${totalEarnings.toFixed(2)} - (${incomeTax.toFixed(2)} + ${totalDeductions.toFixed(2)}) = ${netPay.toFixed(2)}`;


    // YEAR VALUES
    document.getElementById("basic_year").innerText =
    (basicPay * 12).toFixed(2);

    document.getElementById("meal_year").innerText =
    (mealCoupon * 12).toFixed(2);

    document.getElementById("transport_year").innerText =
    (transport * 12).toFixed(2);

    document.getElementById("prof_tax_year").innerText =
    (profTax * 12).toFixed(2);

    document.getElementById("medical_year").innerText =
    (medicalInsurance * 12).toFixed(2);

    document.getElementById("sodexo_year").innerText =
    (sodexoDeduction * 12).toFixed(2);

}


// ===============================
// SAVE PAYSLIP
// ===============================

async function savePayslip() {

    let data = {

        name:
        document.getElementById("name").value,

        pers_no:
        document.getElementById("pers_no").value,

        designation:
        document.getElementById("designation").value,

        pan:
        document.getElementById("pan").value,

        department:
        document.getElementById("department").value,

        doj:
        document.getElementById("doj").value,

        pay_from:
        document.getElementById("pay_from").value,

        pay_to:
        document.getElementById("pay_to").value,

        paid_days:
        document.getElementById("paid_days").value,

        pf_no:
        document.getElementById("pf_no").value,

        uan:
        document.getElementById("uan").value,

        basic_pay:
        document.getElementById("basic_pay").value,

        hra:
        document.getElementById("hra").innerText,

        meal_coupon:
        document.getElementById("meal_coupon").value,

        total_earnings:
        document.getElementById("total_earnings").innerText,

        income_tax:
        document.getElementById("income_tax").innerText,

        pf_contribution:
        document.getElementById("pf_contribution").innerText,

        prof_tax:
        document.getElementById("prof_tax").value,

        medical_insurance:
        document.getElementById("medical_insurance").value,

        sodexo_deduction:
        document.getElementById("sodexo_deduction").value,

        total_deductions:
        document.getElementById("total_deductions").innerText,

        net_pay:
        document.getElementById("net_pay").value,

        bank_name:
        document.getElementById("bank_name").value,

        bank_account:
        document.getElementById("bank_account").value

    };

    let response = await fetch("/savePayslip", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(data)

    });

    let result = await response.text();

    alert(result);

}


// ===============================
// DATE FORMAT DD/MM/YYYY
// ===============================

function formatDateDDMMYYYY(dateString){

    if(!dateString) return "";

    let date = new Date(dateString);

    let day =
    String(date.getDate()).padStart(2, '0');

    let month =
    String(date.getMonth() + 1).padStart(2, '0');

    let year =
    date.getFullYear();

    return `${day}/${month}/${year}`;
}