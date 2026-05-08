function saveData(event) {
  event.preventDefault();

  const foodItem = document.querySelector('input[name="food-item"]').value;
  const calories = document.querySelector('input[name="calories"]').value;

  const mealTime = document.querySelector('input[name="meal-time"]:checked').nextElementSibling.getAttribute('data-txt');

  const foodData = {
    foodItem: foodItem,
    calories: calories,
    mealTime: mealTime,
    date: new Date().toLocaleString()
  };

  let progressData = JSON.parse(localStorage.getItem('progressData')) || [];

  progressData.push(foodData);

  localStorage.setItem('progressData', JSON.stringify(progressData));

  const notification = document.getElementById('notification');
  notification.style.display = 'block';

  setTimeout(function() {
    notification.style.display = 'none';
  }, 3000);

  document.querySelector('.tracker-form').reset();
}
