(() => {
  const gif = document.getElementById('valentine-gif');
  const yesBtn = document.getElementById('yes');
  const noBtn = document.getElementById('no');

  if (!(gif instanceof HTMLImageElement)) return;
  if (!(yesBtn instanceof HTMLButtonElement)) return;
  if (!(noBtn instanceof HTMLButtonElement)) return;

  let yesScale = 1;
  let noMoves = 0;

  const setYesScale = (scale) => {
    yesScale = Math.max(1, Math.min(scale, 6));
    yesBtn.style.setProperty('--yes-scale', String(yesScale));
  };

  const moveNoSomewhereElse = () => {
    // Increase Yes size gradually.
    setYesScale(yesScale + 0.12);
    noMoves += 1;

    // Position No randomly within the viewport with padding.
    const padding = 12;
    const rect = noBtn.getBoundingClientRect();
    const maxLeft = Math.max(padding, window.innerWidth - rect.width - padding);
    const maxTop = Math.max(padding, window.innerHeight - rect.height - padding);

    const left = padding + Math.random() * (maxLeft - padding);
    const top = padding + Math.random() * (maxTop - padding);

    noBtn.style.left = `${left}px`;
    noBtn.style.top = `${top}px`;
    noBtn.style.transform = 'translate(0, 0)';
  };

  // “Attempt to click No” should immediately evade.
  const evade = (event) => {
    if (event) event.preventDefault();
    moveNoSomewhereElse();
  };

  // Desktop + mobile.
  noBtn.addEventListener('mouseenter', evade, { passive: false });
  noBtn.addEventListener('mousedown', evade, { passive: false });
  noBtn.addEventListener('touchstart', evade, { passive: false });
  noBtn.addEventListener('click', evade, { passive: false });

  // Clicking Yes swaps the GIF.
  yesBtn.addEventListener('click', () => {
    gif.src = '2.gif';
  });

  // Ensure No stays within bounds after resize.
  window.addEventListener('resize', () => {
    // If No is still at its default centered position, keep it.
    if (!noBtn.style.left && !noBtn.style.top) return;
    moveNoSomewhereElse();
  });
})();
