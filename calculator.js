// 1️⃣ Select DOM elements
const billInput = document.getElementById('bill');
const tipInput = document.getElementById('tip');
const peopleInput = document.getElementById('people');
const calculateBtn = document.getElementById('calculateBtn');
const tipPerPerson = document.getElementById('tipPerPerson');
const totalPerPerson = document.getElementById('totalPerPerson');

// 2️⃣ Function to calculate tip
function calculateTip() {
  const bill = parseFloat(billInput.value);
  const tipPercent = parseFloat(tipInput.value);
  const people = parseInt(peopleInput.value);

  // Validate input
  if (isNaN(bill) || bill <= 0 || isNaN(tipPercent) || tipPercent < 0 || isNaN(people) || people <= 0) {
    alert("Please enter valid numbers!");
    return;
  }

  // Calculate tip per person
  const totalTip = (bill * tipPercent) / 100;
  const tipEach = totalTip / people;

  // Calculate total per person (bill + tip)
  const totalEach = (bill + totalTip) / people;

  // Update DOM
  tipPerPerson.textContent = `Tip per person: $${tipEach.toFixed(2)}`;
  totalPerPerson.textContent = `Total per person: $${totalEach.toFixed(2)}`;
}

// 3️⃣ Add click event
calculateBtn.addEventListener('click', calculateTip);
