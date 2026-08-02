// script.js (Adapted for QGIS SIGETUX Training)

document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        root: null,
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // 2. Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
    // 3. Attendance Form Submission
    const API_BASE_URL = 'https://sigetux.tuxtla.gob.mx/api';
    const asistenciaForm = document.getElementById('asistenciaForm');
    const asistenciaStatus = document.getElementById('asistenciaStatus');

    if (asistenciaForm) {
        asistenciaForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const formData = {
                dia: document.getElementById('diaAsistencia').value,
                nombre: document.getElementById('nombreAsistencia').value,
                email: document.getElementById('emailAsistencia').value,
                telefono: document.getElementById('telefonoAsistencia').value,
                profesion: document.getElementById('profesionAsistencia').value
            };

            const submitBtn = asistenciaForm.querySelector('button[type="submit"]');
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="bi bi-hourglass-split me-2"></i> ENVIANDO...';

            try {
                // Example endpoint integration
                const response = await fetch(`${API_BASE_URL}/curso/registrar`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });

                if (!response.ok) {
                    throw new Error('Error en el registro');
                }

                asistenciaStatus.className = 'alert alert-success rounded-0 border-0 font-mono small animate-fade-in mt-3';
                asistenciaStatus.innerHTML = '<i class="bi bi-check-circle-fill me-2"></i> Asistencia registrada correctamente.';

                setTimeout(() => {
                    const modalEl = document.getElementById('asistenciaModal');
                    const modal = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);
                    modal.hide();
                    asistenciaStatus.classList.add('d-none');
                    asistenciaForm.reset();
                }, 1500);
            } catch (error) {
                asistenciaStatus.className = 'alert alert-danger rounded-0 border-0 font-mono small animate-fade-in mt-3';
                asistenciaStatus.innerHTML = '<i class="bi bi-exclamation-triangle-fill me-2"></i> Error al registrar. Intenta de nuevo.';
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="bi bi-check-circle me-2"></i> REGISTRAR ASISTENCIA';

                setTimeout(() => {
                    asistenciaStatus.classList.add('d-none');
                }, 5000);
            }
        });
    }
});
