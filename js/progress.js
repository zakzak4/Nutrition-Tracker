function getProgressData() {
  return JSON.parse(localStorage.getItem('progressData')) || [];
}

const progressContainer = document.getElementById('progress-data');
const resetButton = document.getElementById('reset-button');

function displayProgress() {
  const progressData = getProgressData();
  progressContainer.innerHTML = '';

  if (progressData.length === 0) {
    progressContainer.innerHTML = '<p>No data available, add food to track it</p>';
  } else {
    progressData.forEach(item => {
      const foodDiv = document.createElement('div');
      foodDiv.classList.add('food-entry');

      foodDiv.innerHTML = `
        <div class="food__content">
          <h3>${item.foodItem}</h3>
          <p>Calories: ${item.calories}</p>
          <p>Meal Time: ${item.mealTime}</p>
          <p>Logged on: ${item.date}</p>
        </div>
      `;

      progressContainer.appendChild(foodDiv);
    });
  }
}

displayProgress();

resetButton.addEventListener('click', function() {
  localStorage.removeItem('progressData');
  displayProgress();
});
