document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  if (!form) { console.error('loginForm not found'); return; }
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value.toLowerCase().trim();
    const password = document.getElementById('password').value;
    if (!email || !password) { alert('Enter email & password'); return; }
    const users = readUsers();
    const hashed = await sha256Hex(password);
    const user = users.find(u => u.email === email && u.passwordHash === hashed);
    if (!user) { alert('Invalid email or password'); return; }
    localStorage.setItem('library_logged_in_user', JSON.stringify(user));
    window.location.href = 'home.html';
  });
});
