function calculateBMI() {

  var height = document.getElementById("Height").value;
  var weight = document.getElementById("Weight").value;

  if (height === "" || weight === "" || height <= 0 || weight <= 0) {
  document.getElementById("result").innerText = "Please enter valid values";
  return;
}
  var h = height / 100;

  var bmi = weight / (h * h);

  var category = "";

  if (bmi < 18.5) {
    category = "Underweight";
  } else if (bmi < 25) {
    category = "Normal";
  } else if (bmi < 30) {
    category = "Overweight";
  } else {
    category = "Obese";
  }


  document.getElementById("result").innerText =
    "BMI: " + bmi.toFixed(1) + " (" + category + ")";
}