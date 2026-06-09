document.addEventListener('DOMContentLoaded', () => {
  const isLoggedIn = localStorage.getItem('isLoggedIn');
  const loginBtn = document.querySelector('.btn-getstarted');
  const logoutBtn = document.querySelector('.btn-logout');

  if (isLoggedIn === 'true') {
    if (loginBtn) loginBtn.style.display = 'none';
    if (logoutBtn) logoutBtn.style.display = 'inline-block';

    if (logoutBtn) {
      logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem('isLoggedIn');
        window.location.reload();
      });
    }
  }
});