/**
 * External JS: while / for / do-while, event handlers & listeners (course reference).
 */
(function () {
  let i = 0;
  while (i < 2) {
    i += 1;
  }

  for (let j = 0; j < 2; j += 1) {
    // loop body
  }

  let k = 0;
  do {
    k += 1;
  } while (k < 2);

  const cycleBtn = document.getElementById('cycleZ');
  const layers = [
    document.getElementById('a'),
    document.getElementById('b'),
    document.getElementById('c')
  ];

  function cycleZIndex() {
    const zs = layers.map((el) => parseInt(window.getComputedStyle(el).zIndex, 10) || 0);
    const max = Math.max(...zs);
    layers.forEach((el) => {
      const z = parseInt(window.getComputedStyle(el).zIndex, 10) || 0;
      el.style.zIndex = z === max ? 1 : z + 1;
    });
  }

  cycleBtn.addEventListener('click', cycleZIndex);

  const canvas = document.getElementById('cv');
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, 240, 80);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(10, 20, 60, 40);
    ctx.strokeStyle = '#f472b6';
    ctx.beginPath();
    ctx.arc(180, 40, 24, 0, Math.PI * 2);
    ctx.stroke();
  }
})();
