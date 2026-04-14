// Toggle dropdown on click for mobile friendliness
document.querySelectorAll('.dropdown-toggle').forEach(function(toggle) {
  toggle.addEventListener('click', function(e) {
    e.preventDefault();
    var dropdown = this.closest('.dropdown');
    dropdown.classList.toggle('open');
  });
});

// Close dropdown when clicking outside
document.addEventListener('click', function(e) {
  if (!e.target.closest('.dropdown')) {
    document.querySelectorAll('.dropdown').forEach(function(d) {
      d.classList.remove('open');
    });
  }
});
