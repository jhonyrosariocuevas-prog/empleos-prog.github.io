/**
 * GESTOR DE MENÚ DINÁMICO
 * Maneja carga, validación, actualización del menú desde JSON
 */

class MenuManager {
    constructor() {
        this.menuData = [];
        this.nextId = 1;
        this.init();
    }

    async init() {
        await this.cargarMenu();
        this.renderizarMenu();
        this.setupEventListeners();
    }

    /**
     * Cargar menú desde archivo JSON
     */
    async cargarMenu() {
        try {
            const response = await fetch('menu.json');
            if (!response.ok) throw new Error('Error al cargar menu.json');
            
            const data = await response.json();
            this.menuData = data.menu || [];
            
            // Calcular el siguiente ID disponible
            this.nextId = Math.max(...this.menuData.map(m => {
                const ids = [m.id];
                if (m.submenu) {
                    ids.push(...m.submenu.map(s => s.id));
                }
                return Math.max(...ids);
            }), 0) + 1;
            
            console.log('✅ Menú cargado correctamente:', this.menuData);
        } catch (error) {
            console.error('❌ Error cargando menú:', error);
            this.menuData = [];
        }
    }

    /**
     * Renderizar menú dinámicamente en el DOM
     */
    renderizarMenu() {
        const menuContainer = document.getElementById('dynamicMenu');
        if (!menuContainer) return;

        menuContainer.innerHTML = '';

        const ul = document.createElement('ul');
        ul.className = 'menu-list';

        this.menuData.forEach(item => {
            if (item.activo !== false) {
                const li = this.crearItemMenu(item);
                ul.appendChild(li);
            }
        });

        menuContainer.appendChild(ul);
    }

    /**
     * Crear elemento de menú
     */
    crearItemMenu(item) {
        const li = document.createElement('li');
        li.className = 'menu-item';

        const a = document.createElement('a');
        a.href = item.enlace || '#';
        a.className = 'menu-link';

        if (item.icon) {
            const i = document.createElement('i');
            i.className = item.icon;
            a.appendChild(i);
        }

        const span = document.createElement('span');
        span.textContent = item.nombre;
        a.appendChild(span);

        li.appendChild(a);

        // Agregar submenú si existe
        if (item.submenu && item.submenu.length > 0) {
            const submenu = document.createElement('ul');
            submenu.className = 'submenu';

            item.submenu.forEach(subitem => {
                const subli = document.createElement('li');
                subli.className = 'sub-item';

                const suba = document.createElement('a');
                suba.href = subitem.enlace || '#';

                if (subitem.icon) {
                    const si = document.createElement('i');
                    si.className = subitem.icon;
                    suba.appendChild(si);
                }

                const sspan = document.createElement('span');
                sspan.textContent = subitem.nombre;
                suba.appendChild(sspan);

                subli.appendChild(suba);
                submenu.appendChild(subli);
            });

            li.appendChild(submenu);
        }

        return li;
    }

    /**
     * Validar entrada
     */
    validarOpcion(nombre, enlace, icon, esSubmenu = false) {
        const errores = [];

        if (!nombre || nombre.trim() === '') {
            errores.push('El nombre es obligatorio');
        }

        if (!enlace || enlace.trim() === '') {
            errores.push('El enlace es obligatorio');
        } else if (!this.validarEnlace(enlace)) {
            errores.push('El enlace debe comenzar con # o http');
        }

        if (!icon || icon.trim() === '') {
            errores.push('El icono es obligatorio');
        } else if (!this.validarIcon(icon)) {
            errores.push('Formato de icono inválido (ej: fas fa-home)');
        }

        // Verificar duplicados solo en menú principal
        if (!esSubmenu && this.menuData.some(m => m.nombre.toLowerCase() === nombre.toLowerCase())) {
            errores.push('Ya existe una opción con ese nombre');
        }

        return errores;
    }

    /**
     * Validar formato de enlace
     */
    validarEnlace(enlace) {
        const patron = /^(#|http:\/\/|https:\/\/|\/)/;
        return patron.test(enlace);
    }

    /**
     * Validar formato de icono
     */
    validarIcon(icon) {
        const patron = /^(fas|far|fal|fab)\s+fa-[\w-]+$/;
        return patron.test(icon);
    }

    /**
     * Agregar nueva opción al menú
     */
    agregarOpcion(nombre, enlace, icon, parentId = null) {
        const errores = this.validarOpcion(nombre, enlace, icon, parentId !== null);

        if (errores.length > 0) {
            return { exito: false, errores };
        }

        if (parentId === null) {
            // Agregar como opción principal
            const newItem = {
                id: this.nextId++,
                nombre,
                enlace,
                icon,
                activo: true,
                submenu: []
            };

            this.menuData.push(newItem);
            console.log('✅ Opción agregada:', newItem);
        } else {
            // Agregar como submenú
            const parent = this.menuData.find(m => m.id === parentId);
            if (parent) {
                const newSub = {
                    id: parentId + (parent.submenu.length + 1) / 10,
                    nombre,
                    enlace,
                    icon
                };

                parent.submenu.push(newSub);
                console.log('✅ Submenú agregado:', newSub);
            }
        }

        this.guardarMenu();
        return { exito: true };
    }

    /**
     * Eliminar opción del menú
     */
    eliminarOpcion(id) {
        const index = this.menuData.findIndex(m => m.id === id);

        if (index !== -1) {
            this.menuData.splice(index, 1);
            console.log('✅ Opción eliminada');
            this.guardarMenu();
            return true;
        }

        return false;
    }

    /**
     * Editar opción del menú
     */
    editarOpcion(id, nombre, enlace, icon) {
        const item = this.menuData.find(m => m.id === id);

        if (item) {
            item.nombre = nombre;
            item.enlace = enlace;
            item.icon = icon;
            console.log('✅ Opción editada');
            this.guardarMenu();
            return true;
        }

        return false;
    }

    /**
     * Guardar menú (simulado - en producción se enviaría al servidor)
     */
    guardarMenu() {
        // Guardar en localStorage
        localStorage.setItem('menuData', JSON.stringify(this.menuData));
        
        // Renderizar cambios
        this.renderizarMenu();
        this.actualizarListaEdicion();
        this.actualizarVistaPrevia();
        
        console.log('💾 Menú guardado en localStorage');
    }

    /**
     * Actualizar lista de edición
     */
    actualizarListaEdicion() {
        const container = document.getElementById('menuList');
        if (!container) return;

        container.innerHTML = '';

        if (this.menuData.length === 0) {
            container.innerHTML = '<p style="color: #999;">No hay opciones para editar</p>';
            return;
        }

        const table = document.createElement('table');
        table.className = 'menu-table';
        table.innerHTML = `
            <thead>
                <tr>
                    <th>Nombre</th>
                    <th>Enlace</th>
                    <th>Icono</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody></tbody>
        `;

        const tbody = table.querySelector('tbody');

        this.menuData.forEach(item => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${item.nombre}</td>
                <td><code>${item.enlace}</code></td>
                <td><code>${item.icon}</code></td>
                <td>
                    <button class="btn-edit" onclick="menuManager.abrirEdicion(${item.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-delete" onclick="menuManager.confirmarEliminar(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            `;
            tbody.appendChild(tr);

            // Agregar filas para submenús
            if (item.submenu && item.submenu.length > 0) {
                item.submenu.forEach(sub => {
                    const subtr = document.createElement('tr');
                    subtr.className = 'submenu-row';
                    subtr.innerHTML = `
                        <td style="padding-left: 30px;">└─ ${sub.nombre}</td>
                        <td><code>${sub.enlace}</code></td>
                        <td><code>${sub.icon}</code></td>
                        <td>
                            <button class="btn-delete" onclick="menuManager.eliminarSubmenu(${item.id}, '${sub.id}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </td>
                    `;
                    tbody.appendChild(subtr);
                });
            }
        });

        container.appendChild(table);
    }

    /**
     * Eliminar submenú
     */
    eliminarSubmenu(parentId, subId) {
        const parent = this.menuData.find(m => m.id === parentId);
        if (parent && parent.submenu) {
            parent.submenu = parent.submenu.filter(s => s.id !== subId);
            this.guardarMenu();
        }
    }

    /**
     * Confirmación para eliminar
     */
    confirmarEliminar(id) {
        const item = this.menuData.find(m => m.id === id);
        if (item && confirm(`¿Eliminar "${item.nombre}"?`)) {
            this.eliminarOpcion(id);
        }
    }

    /**
     * Abrir formulario de edición
     */
    abrirEdicion(id) {
        const item = this.menuData.find(m => m.id === id);
        if (item) {
            document.getElementById('nombre').value = item.nombre;
            document.getElementById('enlace').value = item.enlace;
            document.getElementById('icon').value = item.icon;

            const form = document.getElementById('formAgregar');
            const submitBtn = form.querySelector('button[type="submit"]');
            submitBtn.textContent = 'Actualizar Opción';

            form.dataset.editId = id;
        }
    }

    /**
     * Actualizar vista previa
     */
    actualizarVistaPrevia() {
        const preview = document.getElementById('previewMenu');
        if (!preview) return;

        const ul = document.createElement('ul');
        ul.className = 'menu-list-preview';

        this.menuData.forEach(item => {
            const li = this.crearItemMenu(item);
            ul.appendChild(li);
        });

        preview.innerHTML = '';
        preview.appendChild(ul);
    }

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        const form = document.getElementById('formAgregar');
        const esSubmenuCheckbox = document.getElementById('esSubmenu');
        const parentSelect = document.getElementById('parentSelect');

        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const nombre = document.getElementById('nombre').value;
                const enlace = document.getElementById('enlace').value;
                const icon = document.getElementById('icon').value;
                const parentId = document.getElementById('esSubmenu').checked ? 
                    parseInt(document.getElementById('parentSelect').value) : null;

                const editId = form.dataset.editId;

                if (editId) {
                    // Modo edición
                    this.editarOpcion(parseInt(editId), nombre, enlace, icon);
                    delete form.dataset.editId;
                    form.querySelector('button[type="submit"]').textContent = 'Agregar Opción';
                } else {
                    // Nuevo
                    const result = this.agregarOpcion(nombre, enlace, icon, parentId);
                    if (!result.exito) {
                        alert('Errores:\n' + result.errores.join('\n'));
                        return;
                    }
                }

                form.reset();
                parentSelect.disabled = true;
                parentSelect.style.display = 'none';
                alert('✅ Operación realizada correctamente');
            });
        }

        if (esSubmenuCheckbox) {
            esSubmenuCheckbox.addEventListener('change', () => {
                parentSelect.disabled = !esSubmenuCheckbox.checked;
                parentSelect.style.display = esSubmenuCheckbox.checked ? 'block' : 'none';

                // Llenar select con opciones principales
                if (esSubmenuCheckbox.checked) {
                    parentSelect.innerHTML = '<option value="">Seleccionar padre</option>';
                    this.menuData.forEach(item => {
                        const option = document.createElement('option');
                        option.value = item.id;
                        option.textContent = item.nombre;
                        parentSelect.appendChild(option);
                    });
                }
            });
        }
    }
}

// Crear instancia global
let menuManager;

document.addEventListener('DOMContentLoaded', () => {
    menuManager = new MenuManager();
});
