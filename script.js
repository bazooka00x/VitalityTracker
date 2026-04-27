let waterGlasses = 0;

function drinkWater() {
  waterGlasses++; 
  
  document.getElementById("water-count").innerText = waterGlasses;
  
  if (waterGlasses === 8) {
    alert("Awesome job! You hit your daily water goal!");
  }
}

// Variable to store total steps
let totalSteps = 0;

// Function to log steps
function logSteps() {
  // Grab the HTML element where the user types the number
  let stepInput = document.getElementById("step-input");
  
  // Convert what they typed into an actual number
  let newSteps = parseInt(stepInput.value);

  // Make sure they actually typed a valid number greater than 0
  if (newSteps > 0) {
      totalSteps += newSteps; // Add to the total
      document.getElementById("step-count").innerText = totalSteps; // Update the screen
      stepInput.value = ""; // Clear the input box for next time
  }
}