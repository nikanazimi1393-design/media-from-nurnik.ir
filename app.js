const dialog = document.getElementById('accountDialog');
document.getElementById('loginBtn').addEventListener('click', () => {
  document.getElementById('dialogTitle').textContent = 'ورود به حساب';
  dialog.showModal();
});
document.getElementById('signupBtn').addEventListener('click', () => {
  document.getElementById('dialogTitle').textContent = 'ساخت حساب کاربری';
  dialog.showModal();
});
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
