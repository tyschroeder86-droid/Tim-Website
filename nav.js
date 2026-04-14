// Open/close blog dropdown on click
document.querySelectorAll('.dropdown-toggle').forEach(function(toggle) {
  toggle.addEventListener('click', function(e) {
    e.preventDefault();
    e.stopPropagation();
    var dropdown = this.closest('.dropdown');
    var isOpen = dropdown.classList.contains('open');
    // Close all dropdowns first
    document.querySelectorAll('.dropdown').forEach(function(d) {
      d.classList.remove('open');
    });
    // Toggle this one
    if (!isOpen) {
      dropdown.classList.add('open');
    }
  });
});

// Close dropdown when a menu item is clicked (before navigation)
document.querySelectorAll('.dropdown-menu a').forEach(function(link) {
  link.addEventListener('click', function() {
    document.querySelectorAll('.dropdown').forEach(function(d) {
      d.classList.remove('open');
    });
  });
});

// Close dropdown when clicking anywhere outside
document.addEventListener('click', function(e) {
  if (!e.target.closest('.dropdown')) {
    document.querySelectorAll('.dropdown').forEach(function(d) {
      d.classList.remove('open');
    });
  }
});

// Close dropdown on Escape key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    document.querySelectorAll('.dropdown').forEach(function(d) {
      d.classList.remove('open');
    });
  }
});
