/**
 * SCRIPT DE NAVEGACIÓN Y FUNCIONALIDADES PRINCIPALES
 */

document.addEventListener("DOMContentLoaded", () => {
    // ===== NAVEGACIÓN SUAVE =====
    
    // Datos cacheados de empleos para búsquedas
    let allJobs = [];
    /**
     * Scroll suave a una sección
     */
    window.scrollToSection = function(sectionId) {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    /**
     * Interceptar clics en links del menú
     */
    const dynamicMenu = document.getElementById("dynamicMenu");
    if (dynamicMenu) {
        dynamicMenu.addEventListener("click", (e) => {
            const link = e.target.closest("a");
            if (link && link.href.includes("#")) {
                e.preventDefault();
                const sectionId = link.href.split("#")[1];
                    loadSectionInWorkspace(sectionId);
                // Cerrar menú si está en móvil
                closeMenuIfOpen();
            }
        });
    }

    // ===== CARGAR EMPLEOS =====
    const jobsContainer = document.getElementById("jobsContainer");
    if (jobsContainer) {
        fetch("data.json")
            .then(response => response.json())
            .then(data => {
                allJobs = Array.isArray(data.empleos) ? data.empleos : [];
                mostrarEmpleos(allJobs);
            })
            .catch(error => console.error("Error al cargar empleos:", error));
    }

    /**
     * Mostrar empleos con tarjetas
     */
    function mostrarEmpleos(empleos) {
        jobsContainer.innerHTML = "";

        const empleosUnicos = [];
        const categoriasSeen = new Set();

        empleos.forEach(empleo => {
            if (!categoriasSeen.has(empleo.categoria)) {
                empleosUnicos.push(empleo);
                categoriasSeen.add(empleo.categoria);
            }
        });

        empleosUnicos.forEach(empleo => {
            const jobCard = document.createElement("div");
            jobCard.classList.add("job-card");

            const company = empleo.empresa ? `<div class="company">${empleo.empresa}</div>` : '';
            const location = empleo.ubicacion ? `<div class="location">${empleo.ubicacion}</div>` : '';

            jobCard.innerHTML = `
                <div class="job-card-image">${empleo.icon || '<i class="fas fa-briefcase"></i>'}</div>
                <div class="job-card-content">
                    <h3>${empleo.categoria}</h3>
                    <p>${empleo.descripcion || ''}</p>
                    <div class="meta">
                        <div class="company">${empleo.empresa || ''}</div>
                        <div class="location">${empleo.ubicacion || ''}</div>
                    </div>
                </div>
                <div class="job-card-footer">
                    <span class="job-count">${empleo.cantidad || 0} ofertas</span>
                    <span class="job-arrow">→</span>
                </div>
            `;

            jobCard.addEventListener("click", () => {
                buscarEmpleoPor(empleo.categoria);
            });
            jobsContainer.appendChild(jobCard);
        });
    }

    /**
     * Realiza una búsqueda sobre el conjunto de empleos cargados
     * y actualiza la vista de empleos con los resultados.
     */
    function performSearch(termino) {
        const t = (termino || '').trim().toLowerCase();
        if (!t) {
            // si término vacío, mostrar todo
            mostrarEmpleos(allJobs);
            // ocultar header de resultados si estaba visible
            const header = document.getElementById('searchResultsHeader');
            if (header) header.style.display = 'none';
            scrollToSection('empleos');
            return;
        }

        // Intentar búsqueda en servidor (search.php) primero; si falla, fallback al cliente
        showSearchSpinner(true);
        const endpoint = `search.php?q=${encodeURIComponent(termino)}`;
        fetch(endpoint)
            .then(resp => {
                if (!resp.ok) throw new Error('server');
                return resp.json();
            })
            .then(json => {
                const resultados = Array.isArray(json.empleos) ? json.empleos : [];
                updateResultsHeader(termino, resultados.length);
                if (resultados.length === 0) {
                    jobsContainer.innerHTML = `<p class="no-results">No se encontraron empleos para "${termino}".</p>`;
                } else {
                    mostrarEmpleos(resultados);
                }
                scrollToSection('empleos');
                showSearchSpinner(false);
            })
            .catch(() => {
                // Fallback: búsqueda cliente
                const resultados = allJobs.filter(e => {
                    const hay = `${(e.categoria||'')} ${(e.descripcion||'')} ${(e.empresa||'')}`.toLowerCase();
                    return hay.includes(t);
                });

                updateResultsHeader(termino, resultados.length);
                if (resultados.length === 0) {
                    jobsContainer.innerHTML = `<p class="no-results">No se encontraron empleos para "${termino}".</p>`;
                } else {
                    mostrarEmpleos(resultados);
                }
                scrollToSection('empleos');
                showSearchSpinner(false);
            });
    }

    // Mostrar/ocultar spinner
    function showSearchSpinner(show) {
        const spinner = document.getElementById('searchSpinner');
        if (!spinner) return;
        spinner.setAttribute('aria-hidden', show ? 'false' : 'true');
    }

    // Actualiza el header de resultados (texto y visibilidad)
    function updateResultsHeader(term, count) {
        const header = document.getElementById('searchResultsHeader');
        const text = document.getElementById('searchResultText');
        if (!header || !text) return;
        text.textContent = `Resultados para: "${term}" — ${count} ${count === 1 ? 'resultado' : 'resultados'}`;
        header.style.display = 'flex';
    }

    // Botón limpiar búsqueda
    const clearBtn = document.getElementById('clearSearch');
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            const input = document.getElementById('searchInput');
            if (input) input.value = '';
            mostrarEmpleos(allJobs);
            const header = document.getElementById('searchResultsHeader');
            if (header) header.style.display = 'none';
        });
    }

    // ===== BÚSQUEDA =====
    const searchInput = document.getElementById("searchInput");
    const searchBtn = document.getElementById("searchBtn");

    function buscarEmpleoPor(termino) {
        performSearch(termino);
    }

    if (searchBtn) {
        searchBtn.addEventListener("click", () => {
            const termino = searchInput.value.trim();
            performSearch(termino);
        });

        searchInput.addEventListener("keypress", (e) => {
            if (e.key === "Enter") {
                const termino = searchInput.value.trim();
                performSearch(termino);
            }
        });
    }

    // ===== BOTÓN CTA =====
    const ctaBtn = document.querySelector(".cta-button");
    if (ctaBtn) {
        ctaBtn.addEventListener("click", () => {
            scrollToSection("empleos");
        });
    }

    // ===== FORMULARIOS =====

    /**
     * Formulario: Publicar Oferta
     */
    const formOferta = document.getElementById("formPublicarOferta");
    if (formOferta) {
        formOferta.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const puesto = document.getElementById("puesto").value;
            const empresa = document.getElementById("empresa").value;
            const ubicacion = document.getElementById("ubicacion").value;
            const salario = document.getElementById("salario").value;
            const descripcion = document.getElementById("descripcion").value;

            const mensaje = `
✅ Oferta Publicada Correctamente

📌 Puesto: ${puesto}
🏢 Empresa: ${empresa}
📍 Ubicación: ${ubicacion}
💰 Salario: RD$ ${salario}

La oferta estará visible en el portal en las próximas 24 horas.
            `;

            alert(mensaje);
            formOferta.reset();
        });
    }

    /**
     * Función: Contactar Candidato
     */
    window.contactarCandidato = function(nombre) {
        alert(`📧 Se enviará un correo a ${nombre}\n\nEsta funcionalidad se integrará con tu sistema de mensajería.`);
    };

    /**
     * Formulario: Contacto
     */
    const formContacto = document.getElementById("formContacto");
    if (formContacto) {
        formContacto.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const nombre = document.getElementById("nombre-contacto").value;
            const email = document.getElementById("email-contacto").value;
            const asunto = document.getElementById("asunto").value;
            const mensaje = document.getElementById("mensaje").value;

            const respuesta = `
✅ Mensaje Enviado Correctamente

Gracias ${nombre}, tu mensaje ha sido enviado.
Nos pondremos en contacto a través de: ${email}

Pronto recibirás una respuesta sobre: "${asunto}"
            `;

            alert(respuesta);
            formContacto.reset();
        });
    }

    // ===== CERRAR MENÚ EN MÓVIL =====
    function closeMenuIfOpen() {
        // Placeholder para cerrar menú si está abierto en móvil
        const navbar = document.querySelector(".navbar");
        if (navbar && window.innerWidth < 768) {
            // Aquí va la lógica si tienes un menú hamburguesa
        }
    }

    // ===== SCROLL SPY (Actualizar menú activo al scrollear) =====
    window.addEventListener("scroll", () => {
        updateActiveMenuLink();
    });

        /* WORKSPACE: Abrir/Cerrar panel que muestra la sección solicitada */
        const workspaceOverlay = document.getElementById('workspaceOverlay');
        const workspaceContent = document.getElementById('workspaceContent');
        const closeWorkspaceBtn = document.getElementById('closeWorkspace');

        function openWorkspace() {
            if (workspaceOverlay) {
                workspaceOverlay.classList.add('active');
                workspaceOverlay.setAttribute('aria-hidden', 'false');
                // lock background scroll
                document.body.style.overflow = 'hidden';
            }
        }

        function closeWorkspace() {
            if (workspaceOverlay) {
                workspaceOverlay.classList.remove('active');
                workspaceOverlay.setAttribute('aria-hidden', 'true');
                if (workspaceContent) workspaceContent.innerHTML = '';
                document.body.style.overflow = '';
            }
        }

        if (closeWorkspaceBtn) {
            closeWorkspaceBtn.addEventListener('click', () => closeWorkspace());
        }

        if (workspaceOverlay) {
            workspaceOverlay.addEventListener('click', (e) => {
                if (e.target === workspaceOverlay) closeWorkspace();
            });
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') closeWorkspace();
            });
        }

        /**
         * Carga una sección (por id) dentro del workspace overlay.
         * Clona el nodo de la sección para mantener la página principal intacta,
         * y vuelve a atar los handlers necesarios dentro del workspace.
         */
        function loadSectionInWorkspace(sectionId) {
            const section = document.getElementById(sectionId);
            if (!section || !workspaceContent) return;

            // Clonar sección y limpiar ids conflictivos dentro del clone
            const clone = section.cloneNode(true);

            workspaceContent.innerHTML = '';
            workspaceContent.appendChild(clone);
            openWorkspace();

            // Re-attach handlers para formularios y botones dentro del workspace
            attachWorkspaceHandlers(clone);
        }

        function attachWorkspaceHandlers(container) {
            // Publicar oferta (si existe dentro del container)
            const formOfertaInner = container.querySelector('#formPublicarOferta');
            if (formOfertaInner) {
                formOfertaInner.addEventListener('submit', (e) => {
                    e.preventDefault();
                    const puesto = formOfertaInner.querySelector('#puesto')?.value || '';
                    const empresa = formOfertaInner.querySelector('#empresa')?.value || '';
                    const ubicacion = formOfertaInner.querySelector('#ubicacion')?.value || '';
                    const salario = formOfertaInner.querySelector('#salario')?.value || '';
                    const descripcion = formOfertaInner.querySelector('#descripcion')?.value || '';

                    alert(`✅ Oferta Publicada Correctamente\n\n📌 Puesto: ${puesto}\n🏢 Empresa: ${empresa}\n📍 Ubicación: ${ubicacion}\n💰 Salario: RD$ ${salario}\n\nLa oferta estará visible en el portal en las próximas 24 horas.`);
                    formOfertaInner.reset();
                });
            }

            // Contacto (si existe dentro del container)
            const formContactoInner = container.querySelector('#formContacto');
            if (formContactoInner) {
                formContactoInner.addEventListener('submit', (e) => {
                    e.preventDefault();
                    const nombre = formContactoInner.querySelector('#nombre-contacto')?.value || '';
                    const email = formContactoInner.querySelector('#email-contacto')?.value || '';
                    const asunto = formContactoInner.querySelector('#asunto')?.value || '';

                    alert(`✅ Mensaje Enviado Correctamente\n\nGracias ${nombre}, tu mensaje ha sido enviado.\nNos pondremos en contacto a través de: ${email}\n\nPronto recibirás una respuesta sobre: "${asunto}"`);
                    formContactoInner.reset();
                });
            }

            // Botones de contactar candidato dentro el container
            const contactarBtns = container.querySelectorAll('.btn-contact');
            contactarBtns.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const nombre = btn.dataset.nombre || btn.getAttribute('data-nombre') || 'Candidato';
                    window.contactarCandidato(nombre);
                });
            });
        }

    function updateActiveMenuLink() {
        const sections = document.querySelectorAll(".content-section");
        const menuLinks = document.querySelectorAll(".menu-link");

        sections.forEach(section => {
            const top = section.offsetTop - 150;
            const bottom = top + section.offsetHeight;
            const currentScroll = window.scrollY;

            if (currentScroll >= top && currentScroll <= bottom) {
                menuLinks.forEach(link => {
                    link.parentElement.classList.remove("active");
                    if (link.href.includes(section.id)) {
                        link.parentElement.classList.add("active");
                    }
                });
            }
        });
    }
});
