// Dummy array for testing
let arr = [12, 7, 25, 18, 9, 42, 33];

// Arrow Function-Find Maximum
const findMax = (array) => Math.max(...array);

// Anonymous Function- Calculate Sum
let sumArray = function(array) {
    return array.reduce((acc, val) => acc + val, 0);
};

// Normal Function-Count Odd Numbers
function countOdd(array) {
    let count = 0;
    for (let num of array) {
        if (num % 2 !== 0) {
            count++;
        }
    }
    return count;
}


function countEven(array) {
    let count = 0;
    for (let num of array) {
        if (num % 2 == 0) {
            count++;
        }
    }
    return count;
}


// Function to run all operations and display results
function runOperations() {
    let maxVal = findMax(arr);
    let sumVal = sumArray(arr);
    let oddCount = countOdd(arr);
    let evencount = countEven(arr);


    // Console output
    console.log("Array:", arr);
    console.log("Maximum Value:", maxVal);
    console.log("Sum of Elements:", sumVal);
    console.log("Number of Odd Elements:", oddCount);
    console.log("Number of Even Elements:", evencount);


    // Display on webpage
    document.getElementById("output").innerHTML = `
        <strong>Array:</strong> [${arr.join(", ")}] <br>
        <strong>Maximum Value:</strong> ${maxVal} <br>
        <strong>Sum of Elements:</strong> ${sumVal} <br>
        <strong>Number of Odd Elements:</strong> ${oddCount}<br>

           <strong>Number of Even Elements:</strong> ${evencount}
    `;
}
