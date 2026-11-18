// Week 3 Portfolio Task

const os = require('os');

// Student details
const studentName = "Chibuike Success Obijuru";
const studentID = "1029001";
const labGroup = "Lab Group 4";

// Current date and time
const currentDateTime = new Date();

// Arrow function to generate a verification number
const verificationNumber = () => {
    return Math.floor(Math.random() * 10000);
};

console.log("----- CN5006 Week 3 Portfolio Task -----");
console.log("Student Name:", studentName);
console.log("Student ID:", studentID);
console.log("Lab Group:", labGroup);
console.log("Date and Time:", currentDateTime);
console.log("Operating System:", os.platform());
console.log("Verification Number:", verificationNumber());