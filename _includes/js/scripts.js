document.querySelectorAll('.bibtex-toggle').forEach(function (button) {
  const citation = document.getElementById(button.getAttribute('aria-controls'));
  button.addEventListener('click', function () {
    citation.hidden = !citation.hidden;
    button.setAttribute('aria-expanded', String(!citation.hidden));
  });
});
