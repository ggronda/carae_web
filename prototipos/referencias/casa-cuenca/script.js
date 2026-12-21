const choices = document.querySelectorAll('input[name="variant"]');

for (const choice of choices) {
  choice.addEventListener('change', () => {
    if (choice.checked) document.body.dataset.variant = choice.value;
  });
}
