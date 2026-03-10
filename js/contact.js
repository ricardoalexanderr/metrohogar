import { qs } from './utils/helpers.js';

const MAX_CV_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_TYPES = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];

export function initContact() {
  const form = qs('#jobForm');
  if (!form) return;

  const name = qs('#app-name');
  const email = qs('#app-email');
  const phone = qs('#app-phone');
  const msg = qs('#app-msg');
  const cvInput = qs('#cvInput');
  const cvName = qs('#cv-name');
  const errorBox = qs('#form-error');
  const status = qs('#form-message');
  const submitBtn = qs('#submitBtn');

  function showError(text) {
    if (errorBox) {
      errorBox.textContent = text;
      errorBox.classList.remove('hidden');
    }
  }
  function clearError() {
    if (errorBox) {
      errorBox.textContent = '';
      errorBox.classList.add('hidden');
    }
  }

  function showStatus(text, success = true) {
    if (status) {
      status.classList.remove('sr-only');
      status.textContent = text;
      // quick toast as well
      showToast(text, success);
    }
  }

  function showToast(text, success = true) {
    const t = document.createElement('div');
    t.className = 'toast fixed bottom-6 right-6 z-50 p-3 rounded-md text-sm ' + (success ? 'bg-green-600 text-white' : 'bg-red-600 text-white');
    t.textContent = text;
    document.body.appendChild(t);
    setTimeout(() => { t.classList.add('toast--visible'); }, 10);
    setTimeout(() => { t.classList.remove('toast--visible'); setTimeout(() => t.remove(), 400); }, 3200);
  }

  if (cvInput) {
    cvInput.addEventListener('change', () => {
      clearError();
      const f = cvInput.files && cvInput.files[0];
      if (!f) {
        if (cvName) cvName.textContent = 'No hay archivo seleccionado';
        return;
      }
      if (f.size > MAX_CV_BYTES) {
        showError('El archivo excede el tamaño máximo de 5 MB.');
        cvInput.value = '';
        if (cvName) cvName.textContent = 'No hay archivo seleccionado';
        return;
      }
      if (!ALLOWED_TYPES.includes(f.type)) {
        showError('Formato no permitido. Usa PDF o Word.');
        cvInput.value = '';
        if (cvName) cvName.textContent = 'No hay archivo seleccionado';
        return;
      }
      if (cvName) cvName.textContent = f.name;
    });
  }

  function validEmail(e) {
    return /\S+@\S+\.\S+/.test(e);
  }

form.addEventListener('submit', (ev) => {
  ev.preventDefault();
  clearError();

  // honeypot
  const hp = form.querySelector('input[name="website"]');
  if (hp && hp.value) return; // spam

  if (!name || !name.value.trim()) return showError('Por favor ingresa tu nombre.');
  if (!email || !validEmail(email.value.trim())) return showError('Por favor ingresa un email válido.');

  // disable submit while sending
  submitBtn.disabled = true;
  submitBtn.classList.add('opacity-60', 'cursor-not-allowed');

  // Envío con EmailJS
  emailjs.sendForm('service_rxb0e97', 'TU_TEMPLATE_ID', form)
    .then(() => {
      submitBtn.disabled = false;
      submitBtn.classList.remove('opacity-60', 'cursor-not-allowed');
      showStatus('Postulación enviada. Gracias — en breve nos comunicaremos.');
      form.reset();
      if (cvName) cvName.textContent = 'No hay archivo seleccionado';
    }, (error) => {
      submitBtn.disabled = false;
      submitBtn.classList.remove('opacity-60', 'cursor-not-allowed');
      showError('Ocurrió un error al enviar el formulario. Intenta nuevamente.');
      console.error('EmailJS error:', error);
    });
});

}
