// Таймер акції
export function startTimer(endDate, elementId) {
  const element = document.getElementById(elementId);

  function updateTimer() {
    const now = new Date();

    if (now >= endDate) {
      element.textContent = "Акцію завершено!";
      clearInterval(interval);
      return;
    }

    const diff = new Date(endDate - now);
    const days = diff.getUTCDate() - 1;
    const hours = diff.getUTCHours();
    const minutes = diff.getUTCMinutes();
    const seconds = diff.getUTCSeconds();

    element.textContent = `${days} дн. ${hours} год. ${minutes} хв. ${seconds} сек.`;
  }

  updateTimer();
  const interval = setInterval(updateTimer, 1000);
}
