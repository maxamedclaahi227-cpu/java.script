const chaptersBtn = document.getElementById("chapters-btn");
const assignmentsBtn = document.getElementById("assignments-btn");
const aboutBtn = document.getElementById("about-btn");

const chaptersSection = document.getElementById("chapters");
const assignmentsSection = document.getElementById("assignments");
const aboutSection = document.getElementById("about");

const chaptersContainer = document.getElementById("chapters-container");
const assignmentsContainer = document.getElementById("assignments-container");

function showSection(section) {
  document.querySelectorAll(".content-section").forEach(sec => sec.style.display = "none");
  section.style.display = "block";
}
showSection(chaptersSection);

chaptersBtn.addEventListener("click", () => showSection(chaptersSection));
assignmentsBtn.addEventListener("click", () => showSection(assignmentsSection));
aboutBtn.addEventListener("click", () => showSection(aboutSection));

function createExample(title, code) {
  const div = document.createElement("div");
  div.classList.add("example-block");
  div.innerHTML = `
    <h3>${title}</h3>
    <pre><code>${code.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</code></pre>
    <button class="run-btn">▶ Run Example</button>
    <button class="clear-btn">🧹 Clear Output</button>
    <div class="output-box" style="display:none;"></div>
  `;

  const runBtn = div.querySelector(".run-btn");
  const clearBtn = div.querySelector(".clear-btn");
  const outputBox = div.querySelector(".output-box");

  runBtn.addEventListener("click", () => {
    outputBox.style.display = "block";
    try {
      let capturedLog = "";
      const oldLog = console.log;
      console.log = (...args) => {
        capturedLog += args.join(" ") + "\n";
        oldLog(...args);
      };
      let result = eval(code);
      console.log = oldLog;

      outputBox.textContent = capturedLog || (result !== undefined ? result : "✅ No output");
    } catch (err) {
      outputBox.textContent = "❌ Error: " + err.message;
    }
  });

  clearBtn.addEventListener("click", () => {
    outputBox.textContent = "";
    outputBox.style.display = "none";
  });

  return div;
}

/* 🟦 Chapters Section */

// ✅ Chapter 1: Introduction to JavaScript
const chapter1 = [
  {
    title: "chapter 1: Example 1 introduction to js",
    code: `
console.log("Hello, World! Welcome to JavaScript Programming.");
alert("Hello, World!");
`
  },
  {
    title: "Example 2: Input → Process → Output",
    code: `
let a = Number(prompt("Enter first number:"));
let b = Number(prompt("Enter second number:"));
let sum = a + b;
console.log("The sum of " + a + " and " + b + " is: " + sum);
alert("Result = " + sum);
`
  },
  {
    title: "Example 3: Simple Calculator",
    code: `
let num1 = Number(prompt("Enter first number:"));
let operator = prompt("Enter operator (+, -, *, /):");
let num2 = Number(prompt("Enter second number:"));
let result;

switch (operator) {
  case '+': result = num1 + num2; break;
  case '-': result = num1 - num2; break;
  case '*': result = num1 * num2; break;
  case '/': 
    result = num2 !== 0 ? num1 / num2 : "Error: Divide by zero";
    break;
  default:
    result = "Invalid operator!";
}
console.log(\`\${num1} \${operator} \${num2} = \${result}\`);
alert(\`\${num1} \${operator} \${num2} = \${result}\`);
`
  },
  {
    title: "Example 4: User Information",
    code: `
let name = prompt("Enter your name:");
let age = prompt("Enter your age:");
let country = prompt("Enter your country:");

let message = \`Hello \${name}! You are \${age} years old and live in \${country}.\`;
console.log(message);
alert(message);
`
  }
];

// ✅ Chapter 2: Variables and Operators
const chapter2 = [
  {
    title: "chapter 2: Example 1: Variable Declarations",
    code: `
let name = "Ali";
const age = 25;
var city = "Mogadishu";
console.log(name, age, city);
`
  },
  {
    title: "Example 2: Modulus Operator",
    code: `
let x = 10, y = 3;
console.log(x % y); // 1
`
  },
  {
    title: "Example 3: Comparison Operators",
    code: `
console.log(5 === "5"); // false
console.log(5 == "5");  // true
`
  },
  {
    title: "Example 4: Ternary Operator",
    code: `
let score = 80;
let result = (score >= 50) ? "Pass" : "Fail";
console.log(result);
`
  }
];

// ✅ Chapter 3: Conditions (If, Else, Switch)
const chapter3 = [
  {
    title: "chapter 3: Example 1: Temperature Check",
    code: `
let temp = Number(prompt("Temperature?"));
if (temp < 32) {
  console.log("It may snow today!");
} else {
  console.log("No snow expected.");
}
`
  },
  {
    title: "Example 2: Odd or Even",
    code: `
let num = 5;
if (num % 2 === 0)
  console.log("Even");
else
  console.log("Odd");
`
  },
  {
    title: "Example 3: Grade Check",
    code: `
let rate = 8;
if (rate == 10)
  console.log("A");
else if (rate >= 7)
  console.log("B");
else
  console.log("C");
`
  },
  {
    title: "Example 4: Days Switch",
    code: `
let day = 3;
switch (day) {
  case 1: console.log("Monday"); break;
  case 2: console.log("Tuesday"); break;
  case 3: console.log("Wednesday"); break;
  default: console.log("Invalid");
}
`
  }
];

// ✅ Chapter 4: Loops
const chapter4 = [
  {
    title: "chapter 4: Example 1: For Loop",
    code: `
for (let i = 1; i <= 5; i++) {
  console.log("Iteration " + i);
}
`
  },
  {
    title: "Example 2: While Loop",
    code: `
let i = 1;
while (i <= 5) {
  console.log(i);
  i++;
}
`
  },
  {
    title: "Example 3: Do While Loop",
    code: `
let i = 1;
do {
  console.log(i);
  i++;
} while (i <= 5);
`
  },
  {
    title: "Example 4: Nested Loop Table",
    code: `
for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    console.log(\`\${i} x \${j} = \${i * j}\`);
  }
}
`
  }
];

// 🧩 Add all chapters
const allChapters = [...chapter1, ...chapter2, ...chapter3, ...chapter4];
allChapters.forEach(ch => chaptersContainer.appendChild(createExample(ch.title, ch.code)));


/* 🟢 Assignments Section */
const assignments = [
  {
    title: "1. Subject Marks Average and Pass Check",
    code: `
console.log("example1");
let computer_hardware = 78;
let multimedia = 87;
let java_script = 79;
let computer_network = 69;
let english = 90;

// Arithmetic operator (+, /)
let average = (computer_hardware + multimedia + java_script + computer_network + english) / 5;

// Relational operator (>=)
let passedHardware = computer_hardware >= 50;
let passedMultimedia = multimedia >= 50;
let passedJavaScript = java_script >= 50;
let passedNetwork = computer_network >= 50;
let passedEnglish = english >= 50;

// Logical operator (&&)
let overallPass = passedHardware && passedMultimedia && passedJavaScript && passedNetwork && passedEnglish;

console.log("Average Marks:", average);
console.log("Passed All Subjects?", overallPass);
`
  },

  {
    title: "2. Shopping Budget Checker",
    code: `
console.log("example2");
let itemPrice = 70;
let quantity = 5;
let budget = 400;

// Arithmetic
let totalCost = itemPrice * quantity;
let moneyLeft = budget - totalCost;

// Relational
let canAfford = totalCost <= budget;

// Logical
let discountApplied = (quantity >= 5) && (totalCost > 300);

console.log("Total cost: $" + totalCost);
console.log("Money left: $" + moneyLeft);
console.log("Can afford?", canAfford);
console.log("Discount applied?", discountApplied);
`
  },

  {
    title: "3. Bus Ticket Checker",
    code: `
console.log("example3");
let ticketPrice = 20;
let money = 15;

// Arithmetic
let shortage = ticketPrice - money;

// Relational
let enoughMoney = money >= ticketPrice;

// Logical
let canTravel = enoughMoney || (money >= 15);

console.log("Ticket price:", ticketPrice);
console.log("Money:", money);
console.log("Enough money?", enoughMoney);
console.log("Can travel?", canTravel);
`
  },

  {
    title: "4. Age Check for Gmail Account",
    code: `
console.log("example4");
let age = 18;

// Arithmetic
let yearsTo20 = 20 - age;

// Relational
let oldEnough = age >= 20;

// Logical
let allowGmail = oldEnough || (age >= 18 && age < 20);

console.log("Age:", age);
console.log("Old enough?", oldEnough);
console.log("Gmail allowed?", allowGmail);
`
  },

  {
    title: "5. Food Price Checker",
    code: `
console.log("example5");
let foodPrice = 25;
let money = 20;

// Arithmetic
let short = foodPrice - money;

// Relational
let enough = money >= foodPrice;

// Logical
let canBuy = enough || (money >= 15);

console.log("Food price: $" + foodPrice);
console.log("Money: $" + money);
console.log("Short: $" + short);
console.log("Enough money?", enough);
console.log("Can buy food?", canBuy);
`
  },

  {
    title: "6. Simple If Statement Example",
    code: `
console.log("example6");
let marks = 75;
if (marks >= 50) {
  console.log("Imtixaanka waa bastay");
} else {
  console.log("Waa dhacday");
}
`
  },

  {
    title: "7. Age Comparison Example",
    code: `
console.log("example7");
let age = 20;
if (age <= 20) {
  console.log("Waa yartahay");
} else {
  console.log("Waa qof weyn");
}
`
  },

  {
    title: "8. Gmail Eligibility Check",
    code: `
console.log("example8");
let age = 20;
if (age >= 19) {
  console.log("Waad samaysan kartaa Gmail");
} else {
  console.log("Weli waad yartahay, sug da'daada");
}
`
  },

  {
    title: "9. Temperature Condition Example",
    code: `
console.log("example9");
let temperature = 33;
if (temperature >= 26) {
  console.log("Cimilada maanta waa kuleyl");
} else {
  console.log("Cimiladu waa qabow, jakad qaado");
}
`
  },

{
    title: "10. Grade Evaluation System",
    code: `
console.log("example10");
let score = parseInt(prompt("Dhibcahaaga geli (0-100):"));

if (isNaN(score)) {
  console.log("Fadlan geli nambar sax ah");
} else if (score >= 90) {
  console.log("Waxaad heshay A");
} else if (score >= 75) {
  console.log("Waxaad heshay B");
} else if (score >= 60) {
  console.log("Waxaad heshay C");
} else if (score >= 50) {
  console.log("Waxaad heshay D — waa baastay");
} else {
  console.log("F — Waa dhacday");
}
`
  },
  // examples while loop
  {
    title: "While Loop 1: Counting 1 to 5",
    code: `
let i = 1;
while (i <= 5) {
  console.log("Count: " + i);
  i++;
}
`
  },
  {
    title: "While Loop 2: Even Numbers 2 to 10",
    code: `
let n = 2;
while (n <= 10) {
  console.log("Even: " + n);
  n += 2;
}
`
  },
  {
    title: "While Loop 3: Multiples of 3",
    code: `
let m = 3;
while (m <= 15) {
  console.log("Multiple of 3: " + m);
  m += 3;
}
`
  },
  {
    title: "While Loop 4: Countdown 5 to 1",
    code: `
let c = 5;
while (c > 0) {
  console.log("Countdown: " + c);
  c--;
}
`
  },
  {
    title: "While Loop 5: Sum of first 5 numbers",
    code: `
let sum = 0;
let x = 1;
while (x <= 5) {
  sum += x;
  x++;
}
console.log("Sum of 1 to 5: " + sum);
`
  },

// Examples for loop
  {
    title: "For Loop 1: Counting 1 to 5",
    code: `
for (let i = 1; i <= 5; i++) {
  console.log("Count: " + i);
}
`
  },
  {
    title: "For Loop 2: Even Numbers 2 to 10",
    code: `
for (let n = 2; n <= 10; n += 2) {
  console.log("Even: " + n);
}
`
  },
  {
    title: "For Loop 3: Multiples of 3",
    code: `
for (let m = 3; m <= 15; m += 3) {
  console.log("Multiple of 3: " + m);
}
`
  },
  {
    title: "For Loop 4: Countdown 5 to 1",
    code: `
for (let c = 5; c > 0; c--) {
  console.log("Countdown: " + c);
}
`
  },
  {
    title: "For Loop 5: Sum of first 5 numbers",
    code: `
let sum = 0;
for (let i = 1; i <= 5; i++) {
  sum += i;
}
console.log("Sum of 1 to 5: " + sum);
`
  },
 {
    title: "1. Shopping Discount Calculator",
    code: `
let itemPrice = 50;
let quantity = 3;
let budget = 200;

let totalCost = itemPrice * quantity;
let moneyLeft = budget - totalCost;
let canAfford = totalCost <= budget;
let discountApplied = (quantity >= 3) && (totalCost > 100);

console.log("Total cost: $" + totalCost);
console.log("Money left after purchase: $" + moneyLeft);
console.log("Can the buyer afford? " + canAfford);
console.log("Discount applied? " + discountApplied);
`
  },
  {
    title: "2. Student Pass Check",
    code: `
let math = 40;
let english = 55;
let average = (math + english) / 2;
let passedMath = math >= 40;
let passedEnglish = english >= 40;
let overallPass = passedMath && passedEnglish;

console.log("Math marks: " + math);
console.log("English marks: " + english);
console.log("Average: " + average);
console.log("Passed Math? " + passedMath);
console.log("Passed English? " + passedEnglish);
console.log("Overall Pass? " + overallPass);
`
  },
  {
    title: "3. Age Check for Movie Ticket",
    code: `
let age = 17;
let yearsTo18 = 18 - age;
let oldEnough = age >= 18;
let allowEntry = oldEnough || (age >= 16 && age < 18);

console.log("Age: " + age);
console.log("Old Enough? " + oldEnough);
console.log("Entry Allowed? " + allowEntry);
`
  },
  {
    title: "4. Temperature Check (Weather App)",
    code: `
let temperature = 30;
let doubleTemp = temperature * 2;
let isHot = temperature > 25;
let isCold = temperature < 15;
let normalWeather = !isHot && !isCold;

console.log("Temperature: " + temperature + "°C");
console.log("Is Hot? " + isHot);
console.log("Is Cold? " + isCold);
console.log("Normal Weather? " + normalWeather);
`
  },
  {
    title: "5. Traffic Light Example",
    code: `
let redLight = false;
let greenLight = true;
let timeWaited = 30 + 10;
let tooLong = timeWaited > 40;
let canCross = greenLight && !redLight;

console.log("Time Waited: " + timeWaited + "s");
console.log("Too Long Waiting? " + tooLong);
console.log("Can Cross? " + canCross);
`
  },
  {
    title: "6. Bus Fare Check",
    code: `
let fare = 15;
let money = 20;
let balance = money - fare;
let enoughMoney = money >= fare;
let canTravel = enoughMoney && fare > 0;

console.log("Fare: $" + fare);
console.log("Money: $" + money);
console.log("Balance after paying: $" + balance);
console.log("Can Travel? " + canTravel);
`
  },
  {
    title: "7. Water Drinking Goal",
    code: `
let glassesDrank = 6;
let goal = 8;
let remaining = goal - glassesDrank;
let goalReached = glassesDrank >= goal;
let healthyDay = goalReached || (glassesDrank >= 6);

console.log("Glasses Drank: " + glassesDrank);
console.log("Remaining: " + remaining);
console.log("Goal Reached? " + goalReached);
console.log("Healthy Day? " + healthyDay);
`
  },
  {
    title: "8. Library Book Borrowing",
    code: `
let borrowed = 2;
let limit = 5;
let remaining = limit - borrowed;
let notExceeded = borrowed <= limit;
let canBorrow = notExceeded && (remaining > 0);

console.log("Borrowed Books: " + borrowed);
console.log("Remaining Quota: " + remaining);
console.log("Can Borrow More? " + canBorrow);
`
  },
  {
    title: "9. Gym Attendance Reward",
    code: `
let visits = 10;
let required = 12;
let missing = required - visits;
let enoughVisits = visits >= required;
let eligibleForReward = enoughVisits || visits >= (required - 2);

console.log("Gym Visits: " + visits);
console.log("Visits Missing: " + missing);
console.log("Eligible for Reward? " + eligibleForReward);
`
  },
  {
    title: "10. Phone Battery Check",
    code: `
let battery = 25;
let afterOneHour = battery - 10;
let lowBattery = battery < 20;
let needsCharging = lowBattery || afterOneHour < 10;

console.log("Battery: " + battery + "%");
console.log("After 1 hour: " + afterOneHour + "%");
console.log("Low Battery? " + lowBattery);
console.log("Needs Charging? " + needsCharging);
`
  },
];




assignments.forEach(a => assignmentsContainer.appendChild(createExample(a.title, a.code)));
