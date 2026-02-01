const dobInput = document.getElementById("dob");
const result = document.getElementById("result");
const calcBtn = document.getElementById("calcBtn");

calcBtn.addEventListener("click", () => {
  if (!dobInput.value) {
    result.textContent = "Please select your date of birth.";
    return;
  }

  const dob = new Date(dobInput.value);
  const today = new Date();

  let years = today.getFullYear() - dob.getFullYear();
  let months = today.getMonth() - dob.getMonth();
  let days = today.getDate() - dob.getDate();

  // Adjust days and months if negative
  if (days < 0) {
    months--;
    const previousMonthDays = new Date(
      today.getFullYear(),
      today.getMonth(),
      0
    ).getDate();
    days += previousMonthDays;
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  result.textContent = 
    `Your Age: ${years} years, ${months} months, ${days} days`;
});
