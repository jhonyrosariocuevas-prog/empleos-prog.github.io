# Empleos RC - Portal de Empleos en República Dominicana

Una plataforma profesional y moderna para la búsqueda y publicación de empleos en República Dominicana, desarrollada con HTML5, CSS3, JavaScript vanilla y PHP.

## 📋 Características

- ✨ **Menú Dinámico**: Menú gestionable desde una modal, con soporte para submenús
- 🔍 **Búsqueda Avanzada**: Búsqueda en tiempo real con fallback cliente/servidor (PHP)
- 💼 **Gestión de Empleos**: Visualización de ofertas en tarjetas profesionales
- 📱 **Responsive Design**: Compatible con dispositivos móviles y desktop
- 🎯 **Workspace Overlay**: Panel moderno para visualizar secciones sin recargar la página
- 📊 **Administración**: Modal para agregar, editar y eliminar opciones de menú
- 🎨 **Diseño Profesional**: Colores degradados, animaciones suaves y sombras modernas

## 🚀 Tecnologías Utilizadas

- **Frontend**: HTML5, CSS3 (Responsive), JavaScript (Vanilla)
- **Backend**: PHP (Endpoint de búsqueda)
- **Servidor**: Apache (XAMPP)
- **Data Format**: JSON
- **Icons**: Font Awesome 6.4.0
- **Font**: Segoe UI

## 📁 Estructura del Proyecto

```
empleo-rc/
├── index.html              # Página principal
├── style.css              # Estilos profesionales
├── script.js              # Lógica modal y tabs
├── navigation.js          # Navegación, búsqueda y workspace
├── menu-manager.js        # Gestor dinámico de menú
├── search.php             # Endpoint para búsqueda (servidor)
├── menu.json              # Datos del menú
├── data.json              # Datos de empleos
├── README.md              # Este archivo
└── .gitignore             # Archivo para Git
```

## 🛠️ Instalación y Configuración

### Requisitos Previos

- **XAMPP** (Apache + PHP) instalado en tu sistema
- **Git** (para versión control)
- Un navegador moderno (Chrome, Firefox, Edge, Safari)

### Pasos de Instalación

1. **Clonar o descargar el repositorio**:
   ```bash
   git clone https://github.com/tu-usuario/empleo-rc.git
   cd empleo-rc
   ```

2. **Ubicar la carpeta en XAMPP**:
   - Asegúrate de que la carpeta esté en `C:\xampp\htdocs\empleo-rc` (Windows)
   - O en `/Applications/XAMPP/htdocs/empleo-rc` (macOS)
   - O en `/opt/lampp/htdocs/empleo-rc` (Linux)

3. **Iniciar Apache en XAMPP**:
   - Abre el Panel de Control de XAMPP
   - Inicia el servicio de Apache
   - Verifica que esté escuchando en puerto 80 u 8080

4. **Abrir en el navegador**:
   - Si Apache está en puerto 80:
     ```
     http://localhost/empleo-rc/index.html
     ```
   - Si Apache está en puerto 8080:
     ```
     http://localhost:8080/empleo-rc/index.html
     ```

## 📝 Cómo Usar

### 1. Navegar por la Plataforma
- Usa el **menú dinámico** en la parte superior para navegar entre secciones
- Haz clic en cualquier enlace para abrir la sección en un **workspace overlay** moderno

### 2. Buscar Empleos
- Escribe un término en la barra de búsqueda (categoría, puesto, ubicación)
- Presiona **Enter** o haz clic en el botón **Buscar**
- Los resultados se actualizarán en tiempo real
- Usa **Limpiar** para restablecer la búsqueda

### 3. Administrar el Menú
- Haz clic en **"Administrar Menú"** en la esquina superior derecha
- **Tab "Agregar Opción"**: Añade nuevas opciones de menú
  - Nombre: Texto visible en el menú
  - Enlace: URL o ancla (#id)
  - Icono: Clase de Font Awesome (ej: `fas fa-briefcase`)
  - Marcar "Es submenú de" para crear submenús
- **Tab "Editar/Eliminar"**: Modifica o elimina opciones existentes
- **Tab "Vista Previa"**: Visualiza cómo quedará el menú

### 4. Publicar Ofertas (Empresas)
- Navega a **"Empresas"** → **"Publicar Nueva Oferta"**
- Completa el formulario con:
  - Puesto
  - Empresa
  - Ubicación
  - Salario
  - Descripción
- Haz clic en **"Publicar Oferta"**

### 5. Ver Candidatos
- Navega a **"Empresas"** → **"Directorio de Candidatos"**
- Visualiza los candidatos disponibles
- Haz clic en **"Contactar"** para enviar un mensaje

### 6. Contactarse
- Ve a la sección **"Contacto"**
- Completa el formulario con tu información
- Haz clic en **"Enviar Mensaje"**

## 🔧 Personalización

### Cambiar Datos de Empleos
Edita el archivo `data.json`:
```json
{
  "empleos": [
    {
      "id": 1,
      "categoria": "Desarrollo Web",
      "descripcion": "Programadores Full Stack",
      "cantidad": 15,
      "icon": "💻",
      "empresa": "Tech Company",
      "ubicacion": "Santo Domingo"
    }
  ]
}
```

### Cambiar Menú
Edita el archivo `menu.json` o usa la modal de administración dentro de la app.

### Personalizar Estilos
- Los colores principales están definidos en `style.css`
- Colores de marca: `#004aad` (azul) y `#ff6b6b` (rojo)
- Modifica gradientes, tamaños de fuente y espaciados según necesites

## 🌐 Despliegue en GitHub

### Crear un Repositorio en GitHub

1. **Ir a GitHub** y crear un repositorio nuevo:
   - Ve a https://github.com/new
   - Nombre: `empleo-rc`
   - Descripción: "Portal de Empleos en República Dominicana"
   - Selecciona "Public" para compartir
   - No inicialices con README (ya tenemos uno)

2. **Configurar Git localmente**:
   ```bash
   cd c:\xampp\htdocs\empleo-rc
   git init
   git config user.name "Tu Nombre"
   git config user.email "tu@email.com"
   ```

3. **Agregar archivos y hacer commit**:
   ```bash
   git add .
   git commit -m "Commit inicial: Portal de Empleos RC con búsqueda, menú dinámico y workspace"
   ```

4. **Conectar con GitHub y hacer push**:
   ```bash
   git remote add origin https://github.com/tu-usuario/empleo-rc.git
   git branch -M main
   git push -u origin main
   ```

### Compartir el Repositorio
- Tu repositorio estará en: `https://github.com/tu-usuario/empleo-rc`
- Puedes compartir el enlace directamente
- Otros pueden hacer fork o clonar: `git clone https://github.com/tu-usuario/empleo-rc.git`

## 📋 Archivos Clave

| Archivo | Propósito |
|---------|-----------|
| `index.html` | Estructura HTML y markup de secciones |
| `style.css` | Estilos responsivos y animaciones |
| `script.js` | Modal de menú y gestión de tabs |
| `navigation.js` | Búsqueda, scroll suave, workspace, handlers |
| `menu-manager.js` | Clase `MenuManager` para CRUD de menú |
| `search.php` | Endpoint servidor para filtrar empleos |
| `data.json` | Datos de empleos (categoría, descripción, etc.) |
| `menu.json` | Datos del menú (nombre, enlace, icono, submenús) |

## 🐛 Solución de Problemas

### La página no carga
- Verifica que Apache esté corriendo en XAMPP
- Comprueba el puerto (80 u 8080)
- Revisa la consola del navegador (F12) para errores

### El buscador no funciona
- Si usas `file://`, el buscador fallará (necesita servidor HTTP)
- Si `search.php` no responde, el cliente filtra automáticamente desde `data.json`
- Abre la pestaña "Network" en DevTools para ver peticiones a `search.php`

### El menú dinámico no se carga
- Verifica que `menu.json` esté en la misma carpeta
- Revisa la consola para errores de fetch

### Formularios no envían (normales)
- Los formularios muestran alertas como demostración
- En producción, conecta un backend para procesar datos

## 📞 Contacto y Soporte

- **Email**: info@empleosrc.com
- **Teléfono**: +1 (809) 000-0000
- **Ubicación**: Santo Domingo, República Dominicana

## 📄 Licencia

Este proyecto es de **código abierto**. Siéntete libre de usarlo, modificarlo y compartirlo.

## 🎯 Roadmap Futuro

- [ ] Autenticación de usuarios
- [ ] Base de datos MySQL
- [ ] Sistema de notificaciones por email
- [ ] Filtros avanzados (salario, experiencia, ubicación)
- [ ] Paginación de resultados
- [ ] Perfil de usuario y CV
- [ ] Sistema de suscripciones
- [ ] Dashboard de empresas
- [ ] Aplicaciones en línea

---

**Versión**: 1.0.0  
**Última actualización**: Noviembre 2025  
**Autor**: Tu Nombre

¡Esperamos que disfrutes usando Empleos RC! 🚀
