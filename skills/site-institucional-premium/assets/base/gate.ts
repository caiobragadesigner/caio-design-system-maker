
// Opcional: montar aqui a ilustração da tela de acesso.

const form = document.querySelector<HTMLFormElement>('[data-gate-form]')!;
const password = form.querySelector<HTMLInputElement>('[data-gate-password]')!;
const toggle = form.querySelector<HTMLButtonElement>('[data-gate-toggle]')!;
const error = form.querySelector<HTMLElement>('[data-gate-error]')!;
const submit = form.querySelector<HTMLButtonElement>('[data-gate-submit]')!;
const submitLabel = form.querySelector<HTMLElement>('[data-gate-submit-label]')!;
const params = new URLSearchParams(location.search);

form.querySelector<HTMLInputElement>('[data-gate-next]')!.value = params.get('next') || '/';

const showError = (message: string) => {
  error.textContent = message;
  password.setAttribute('aria-invalid', 'true');
  password.focus();
};

if (params.has('erro')) showError('Senha incorreta. Confira e tente de novo.');

toggle.addEventListener('click', () => {
  const visible = password.type === 'text';
  password.type = visible ? 'password' : 'text';
  toggle.textContent = visible ? 'Mostrar' : 'Ocultar';
  toggle.setAttribute('aria-pressed', String(!visible));
  password.focus();
});

password.addEventListener('input', () => {
  error.textContent = '';
  password.removeAttribute('aria-invalid');
});

form.addEventListener('submit', event => {
  if (!password.value) {
    event.preventDefault();
    showError('Digite a senha de acesso.');
    return;
  }
  form.classList.add('is-sending');
  submit.disabled = true;
  submitLabel.textContent = 'Entrando';
});

// Returning with the back button should not leave the form stuck.
addEventListener('pageshow', () => {
  form.classList.remove('is-sending');
  submit.disabled = false;
  submitLabel.textContent = 'Entrar';
});
