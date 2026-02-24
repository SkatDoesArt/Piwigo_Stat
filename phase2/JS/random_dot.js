window.addEventListener('DOMContentLoaded', () => {
  const points = document.querySelectorAll('.dot');
  points.forEach((dot) => {
    const random = Math.floor(Math.random() * 100);
    dot.style.width = random + 'px';
    dot.style.height = random + 'px';
    if (random <= 30) {
      dot.style.backgroundColor = '#F1ECFD';
    } else if (random <= 60) {
      dot.style.backgroundColor = '#FFB868';
    } else {
      dot.style.backgroundColor = '#FF9333';
    }
  });
});