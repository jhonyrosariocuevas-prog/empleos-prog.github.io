/**
 * SCRIPT PRINCIPAL - Modal y funcionalidades de menú
 */

document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("menuModal");
    const openBtn = document.getElementById("openMenuMgmt");
    const closeBtn = document.getElementById("closeModal");

    // ===== GESTIÓN DE MODAL =====
    
    /**
     * Abrir modal
     */
    openBtn.addEventListener("click", () => {
        modal.classList.add("show");
    });

    /**
     * Cerrar modal
     */
    closeBtn.addEventListener("click", () => {
        modal.classList.remove("show");
    });

    /**
     * Cerrar modal al hacer click fuera
     */
    window.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.classList.remove("show");
        }
    });

    /**
     * Manejo de tabs
     */
    const tabBtns = document.querySelectorAll(".tab-btn");
    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const tabName = btn.getAttribute("data-tab");

            // Remover clase active de todos los botones
            tabBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            // Remover clase active de todos los contenidos
            document.querySelectorAll(".tab-content").forEach(content => {
                content.classList.remove("active");
            });

            // Mostrar el contenido activo
            const tabContent = document.getElementById(tabName);
            if (tabContent) {
                tabContent.classList.add("active");

                // Si es la pestaña de editar, actualizar lista
                if (tabName === "editar" && menuManager) {
                    menuManager.actualizarListaEdicion();
                }

                // Si es la pestaña de vista previa, actualizar vista
                if (tabName === "vista" && menuManager) {
                    menuManager.actualizarVistaPrevia();
                }
            }
        });
    });

    /**
     * Verificar si hay datos guardados en localStorage y cargar
     */
    if (localStorage.getItem("menuData")) {
        console.log("📦 Cargando menú desde localStorage");
        const savedData = JSON.parse(localStorage.getItem("menuData"));
        // El menuManager lo hará automáticamente
    }
});

