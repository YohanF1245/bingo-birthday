const container = document.querySelector('.container');
const joursChoisis = [];

while (joursChoisis.length < 25) {
  const randomDay = Math.floor(Math.random() * 30) + 1;
  if (!joursChoisis.includes(randomDay)) {
    joursChoisis.push(randomDay);
  }
}

joursChoisis.forEach(num => {
  const day = document.createElement('div');
  day.classList.add('day');
  day.textContent = num;
  day.id = `day-${num}`;

  day.addEventListener('click', () => {
    day.classList.toggle('selected');
  });

  container.appendChild(day);
});
