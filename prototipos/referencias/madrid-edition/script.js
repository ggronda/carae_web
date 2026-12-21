const variantInputs = document.querySelectorAll('input[name="variant"]');

variantInputs.forEach((input) => {
  input.addEventListener('change', () => {
    if (input.checked) document.body.dataset.variant = input.value;
  });
});
