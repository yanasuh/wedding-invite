// ========== ТАЙМЕР ОБРАТНОГО ОТСЧЕТА ==========
function updateTimer() {
  const weddingDate = new Date(2026, 6, 10, 12, 0, 0).getTime();
  const now = new Date().getTime();
  const distance = weddingDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  const daysElem = document.getElementById('days');
  const hoursElem = document.getElementById('hours');
  const minutesElem = document.getElementById('minutes');
  const secondsElem = document.getElementById('seconds');
  
  if (daysElem) daysElem.textContent = days < 10 ? '0' + days : days;
  if (hoursElem) hoursElem.textContent = hours < 10 ? '0' + hours : hours;
  if (minutesElem) minutesElem.textContent = minutes < 10 ? '0' + minutes : minutes;
  if (secondsElem) secondsElem.textContent = seconds < 10 ? '0' + seconds : seconds;

  if (distance < 0) {
    clearInterval(timerInterval);
    const timerDiv = document.getElementById('timer');
    if (timerDiv) timerDiv.innerHTML = '<div style="text-align:center"><h3>Сегодня наш большой день! 🎉</h3></div>';
  }
}

const timerInterval = setInterval(updateTimer, 1000);
updateTimer();

// ========== КАРТЫ ==========
document.querySelectorAll('.map-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    const address = this.getAttribute('data-address');
    if (address) {
      window.open(`https://maps.google.com/?q=${encodeURIComponent(address)}`, '_blank');
    }
  });
});

// ========== ЗАМЕНА ФОТО ПО КЛИКУ ==========
document.querySelectorAll('.polaroid-img').forEach(img => {
  img.addEventListener('click', function() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = function(e) {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function(ev) {
          img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  });
});

console.log('✅ Сайт готов!');