// Leave the mailto link to the browser. There is no reliable signal that a
// mail app opened, so offer alternatives without launching a second draft.
const hello = document.getElementById('say-hello');
const options = document.getElementById('email-options');
const copyEmail = options.querySelector('button');
hello.setAttribute('aria-expanded', 'false');
hello.addEventListener('click', () => {
  options.hidden = false;
  hello.setAttribute('aria-expanded', 'true');
  copyEmail.textContent = 'Copy email';
});

copyEmail.addEventListener('click', async () => {
  const address = options.querySelector('span');
  try {
    await navigator.clipboard.writeText(address.textContent);
    copyEmail.textContent = 'Copied!';
  } catch {
    window.getSelection().selectAllChildren(address);
    copyEmail.textContent = 'Email selected';
  }
});
