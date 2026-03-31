const steps = Array.from(document.querySelectorAll('.step'));

function setState(activeIndex) {
  steps.forEach((step, index) => {
    const isCompleted = step.dataset.completed === 'true';
    step.classList.remove('step--active', 'step--collapsed', 'step--completed');

    if (isCompleted) step.classList.add('step--completed');

    if (index === activeIndex) {
      step.classList.add('step--active');
    } else {
      step.classList.add('step--collapsed');
    }
  });
}

steps.forEach((step, index) => {
  const header = step.querySelector('.step__header');
  const confirm = step.querySelector('.js-confirm');
  const edit = step.querySelector('.step__edit');

  header.addEventListener('click', () => {
    if (step.dataset.completed === 'true') {
      setState(index);
    }
  });

  confirm.addEventListener('click', () => {
    step.dataset.completed = 'true';
    const next = Math.min(index + 1, steps.length - 1);
    setState(next);
  });

  edit.addEventListener('click', () => {
    setState(index);
  });
});

setState(0);
