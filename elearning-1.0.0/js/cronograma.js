document.addEventListener('DOMContentLoaded', () => {
    
    const tabs = document.querySelectorAll('.month-tab-btn');
    const sections = document.querySelectorAll('.month-section');
    const container = document.getElementById('eventsContainer');
    const scrollContainer = document.getElementById('monthTabs');

    // 1. Lógica de Pestañas y Filtro de Eventos
    if (tabs.length > 0) {
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                
                // Efecto visual de botón activo
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');

                // Filtrado de eventos
                const month = tab.dataset.month;
                if (month === 'all') {
                    container.classList.add('show-all');
                    sections.forEach(s => s.classList.remove('active'));
                } else {
                    container.classList.remove('show-all');
                    sections.forEach(s => s.classList.remove('active'));
                    const target = document.getElementById('section-' + month);
                    if (target) target.classList.add('active');
                }

                // Centrar el botón clickeado en la barra (UX moderno)
                if (scrollContainer) {
                    const scrollLeft = tab.offsetLeft - (scrollContainer.clientWidth / 2) + (tab.clientWidth / 2);
                    scrollContainer.scrollTo({ left: scrollLeft, behavior: 'smooth' });
                }
            });
        });

        // Auto-seleccionar el mes actual al cargar la página
        const months = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
        const cur = months[new Date().getMonth()];
        const curTab = document.querySelector(`[data-month="${cur}"]`);
        
        if (curTab) {
            // Simula un clic para activar el mes y centrarlo
            curTab.click(); 
        }
    }

    // 2. Lógica de Flechas de Desplazamiento (PC)
    const scrollLeftBtn = document.getElementById('scrollLeftBtn');
    const scrollRightBtn = document.getElementById('scrollRightBtn');

    if(scrollLeftBtn && scrollRightBtn && scrollContainer) {
        // Desplazar a la izquierda
        scrollLeftBtn.addEventListener('click', () => {
            scrollContainer.scrollBy({ left: -200, behavior: 'smooth' });
        });

        // Desplazar a la derecha
        scrollRightBtn.addEventListener('click', () => {
            scrollContainer.scrollBy({ left: 200, behavior: 'smooth' });
        });
    }

});