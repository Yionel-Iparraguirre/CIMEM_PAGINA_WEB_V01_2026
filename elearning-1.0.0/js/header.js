document.addEventListener("DOMContentLoaded", function() {
    // Cierra menú móvil al hacer clic
    const navLinks = document.querySelectorAll('.cimem-main-nav .nav-link');
    const menuToggle = document.getElementById('cimemMenu');
    
    navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            if (menuToggle.classList.contains('show')) {
                var bsCollapse = new bootstrap.Collapse(menuToggle, { toggle: false });
                bsCollapse.hide();
            }
        });
    });
});