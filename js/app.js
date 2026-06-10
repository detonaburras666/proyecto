// Moved and extended frontend JS for tarea.html

function api(path, body = {}, token) {
  return fetch(path, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': 'Bearer ' + token } : {})
    },
    body: JSON.stringify(body)
  }).then(res => res.json());
}

function showMessage(text, type = 'info') {
  const messageBox = document.getElementById('message-box');
  if (!messageBox) return;
  messageBox.textContent = text;
  messageBox.style.color = type === 'error' ? '#ff0055' : '#a1ff7a';
}

function getStoredToken() {
  return localStorage.getItem('token');
}

async function saveInitialEntry(token) {
  await api('/api/data/save', {
    title: document.title,
    content: { savedAt: new Date(), message: 'Guardado automático desde la app' }
  }, token);
}

// RSVP / actions handler
async function handleAction(event) {
  const btn = event.target.closest('.action-btn');
  if (!btn) return;
  const act = btn.classList.contains('rsvp') ? 'confirmar' : btn.classList.contains('attend') ? 'participar' : 'ver';
  const ev = btn.getAttribute('data-event');

  const token = getStoredToken();
  if (!token) {
    showMessage('Debes iniciar sesión para realizar esta acción', 'error');
    return;
  }

  try {
    const res = await api('/api/data/save', {
      title: 'RSVP',
      content: { action: act, event: ev, at: new Date() }
    }, token);

    if (res && res.ok) {
      showMessage('Acción registrada: ' + act + ' → ' + ev, 'info');
      return;
    }

    showMessage(res.msg || 'No se pudo registrar la acción', 'error');
  } catch (err) {
    console.error(err);
    showMessage('Error de conexión al registrar acción', 'error');
  }
}

function setRegisterMode(on) {
  const registerFields = document.getElementById('register-fields');
  const btnSubmit = document.getElementById('btn-submit');
  const btnToggleRegister = document.getElementById('btn-toggle-register');
  const loginNote = document.getElementById('login-note');
  const username = document.getElementById('username');
  if (!registerFields || !btnSubmit || !btnToggleRegister || !loginNote) return;
  isRegisterMode = on;
  registerFields.style.display = isRegisterMode ? 'block' : 'none';
  btnSubmit.textContent = isRegisterMode ? 'CREAR CUENTA' : 'INICIAR SESIÓN';
  btnToggleRegister.textContent = isRegisterMode ? 'USAR LOGIN' : 'REGISTRARSE';
  loginNote.textContent = isRegisterMode ? 'Completa tus datos y presiona CREAR CUENTA.' : 'Ingresa con tu correo y contraseña. Si no tienes cuenta, presiona REGISTRARSE.';
  if (username) username.required = isRegisterMode;
}

let isRegisterMode = false;

async function handleSubmit(event) {
  event.preventDefault();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();
  const username = document.getElementById('username').value.trim();

  if (!email || !password) {
    return showMessage('Por favor completa todos los campos.', 'error');
  }

  try {
    const path = isRegisterMode ? '/api/auth/register' : '/api/auth/login';
    const body = isRegisterMode ? { username, email, password } : { email, password };
    const data = await api(path, body);

    if (isRegisterMode) {
      if (data.msg) {
        showMessage(data.msg, data.msg.includes('Usuario ya existe') ? 'error' : 'info');
        if (data.msg.includes('Cuenta creada')) {
          setRegisterMode(false);
          document.getElementById('username').value = '';
          showMessage('Cuenta creada. Ahora inicia sesión con el mismo correo y contraseña.', 'info');
        }
      } else {
        showMessage('Error en registro', 'error');
      }
      return;
    }

    if (data.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      showMain();
      await saveInitialEntry(data.token);
    } else {
      showMessage(data.msg || 'Error en login', 'error');
    }
  } catch (err) {
    console.error(err);
    showMessage('Error de conexión', 'error');
  }
}

function showMain() {
  const loginScreen = document.getElementById('login-screen');
  const mainContent = document.getElementById('main-content');
  if (!loginScreen || !mainContent) return;
  loginScreen.style.opacity = '0';
  loginScreen.style.visibility = 'hidden';
  mainContent.style.display = 'block';
  window.scrollTo(0, 0);
}

function showLogin() {
  const loginScreen = document.getElementById('login-screen');
  const mainContent = document.getElementById('main-content');
  if (!loginScreen || !mainContent) return;
  loginScreen.style.opacity = '1';
  loginScreen.style.visibility = 'visible';
  mainContent.style.display = 'none';
  setRegisterMode(false);
}

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  showLogin();
  showMessage('Sesión cerrada. Ingresa con tu usuario.', 'info');
}

document.addEventListener('click', function(e){
  if (e.target.closest('.action-btn')) handleAction(e);
});

document.addEventListener('DOMContentLoaded', () => {
  const token = getStoredToken();
  if (token) {
    showMain();
  } else {
    showLogin();
  }

  document.getElementById('btn-toggle-register').addEventListener('click', () => setRegisterMode(!isRegisterMode));
  document.getElementById('formulario-login').addEventListener('submit', handleSubmit);
  document.getElementById('btn-logout').addEventListener('click', logout);
});
