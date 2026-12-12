// Update the footer year automatically.
document.getElementById('year').textContent = new Date().getFullYear();

// Close the mobile navigation after a section link is selected.
document.querySelectorAll('#navbarContent .nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    const menu = document.getElementById('navbarContent');
    if (menu.classList.contains('show') && window.bootstrap) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});
