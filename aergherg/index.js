/**
 * ============================================================
 * INCAP EXPRESS — Controlador SPA Principal
 * index.js
 *
 * Responsabilidades:
 *  1. Navegación dinámica entre secciones
 *  2. Inyección de datos corporativos en el DOM
 *  3. Lógica del carrito de servicios
 *  4. Manejo de formularios (Login y Contacto)
 *  5. Chatbot flotante con respuestas automáticas
 * ============================================================
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

  // ──────────────────────────────────────────────────────────
  // 1. DATOS CORPORATIVOS
  // ──────────────────────────────────────────────────────────

  /** Textos institucionales */
  const CORPORATIVO = {
    mision: `Ofrecer soluciones de mensajería rápida y transporte de carga masiva con un enfoque
             social, integrando talento joven y facilitando el acceso a la educación mediante
             convenios de transporte de material académico.`,
    vision: `Consolidarnos como la empresa líder de logística con impacto social en Colombia,
             expandiendo nuestra red de aliados académicos e industriales para los próximos
             5 años, conectando destinos nacionales e internacionales con velocidad, seguridad
             y responsabilidad.`,
    aliados: ['SENA', 'Librería Lerner'],
    publicoObjetivo: ['Grandes corporaciones industriales', 'PYMES (logística B2B)', 'Sector Académico'],
  };

  /** KPIs operativos reales */
  const METRICAS = {
    volumenKgMes:   34850,
    guiasProcesadas: 10239,
    clientesActivos:   492,
  };

  /** Catálogo de servicios */
  const SERVICIOS = [
    {
      id: 'SVC-001',
      icono: '🎓',
      titulo: 'Mensajería Estudiantil SENA',
      descripcion: 'Transporte especializado de material académico para estudiantes y centros SENA aliados. Prioridad y seguimiento garantizado.',
      precio: 85000,
      precioDisplay: '$85,000 COP',
      categoria: 'Académico',
    },
    {
      id: 'SVC-002',
      icono: '🏭',
      titulo: 'Carga Masiva Nacional',
      descripcion: 'Solución integral para corporaciones industriales que requieren transporte de grandes volúmenes a cualquier destino de Colombia.',
      precio: 2500000,
      precioDisplay: '$2,500,000 COP',
      categoria: 'Corporativo',
    },
    {
      id: 'SVC-003',
      icono: '✈️',
      titulo: 'Courier Internacional',
      descripcion: 'Envíos express a destinos internacionales prioritarios (México DF, Madrid y más). Documentación aduanera incluida.',
      precio: 1200000,
      precioDisplay: '$1,200,000 COP',
      categoria: 'Internacional',
    },
    {
      id: 'SVC-004',
      icono: '📚',
      titulo: 'Paquete Seguro Librería Lerner',
      descripcion: 'Distribución segura de libros y material editorial para Librería Lerner y librerías aliadas. Embalaje certificado.',
      precio: 65000,
      precioDisplay: '$65,000 COP',
      categoria: 'Aliado',
    },
  ];

  /** Historial de guías críticas (muestra) */
  const GUIAS = [
    { id: 'GUIA-10001', cliente: 'Empresa Servi70',   destino: 'México DF',    valor: 2650300,  estado: 'Entregado'  },
    { id: 'GUIA-10002', cliente: 'Cliente Ind. 181',  destino: 'Bucaramanga', valor:  632145,  estado: 'En Tránsito' },
    { id: 'GUIA-10003', cliente: 'Cliente Ind. 495',  destino: 'Manizales',   valor:  149048,  estado: 'En Tránsito' },
    { id: 'GUIA-10004', cliente: 'Empresa Solu95',    destino: 'Madrid',      valor: 2791740,  estado: 'Despachado'  },
    { id: 'GUIA-10005', cliente: 'Cliente Ind. 199',  destino: 'Cartagena',   valor:   32640,  estado: 'Entregado'  },
  ];

  // ──────────────────────────────────────────────────────────
  // 2. ESTADO DE LA APLICACIÓN
  // ──────────────────────────────────────────────────────────

  /** Estado del carrito: array de objetos { servicio, cantidad } */
  let carrito = [];

  /** Sección actualmente visible */
  let seccionActual = 'inicio';

  /** Estado del chatbot */
  let chatbotAbierto = false;

  // ──────────────────────────────────────────────────────────
  // 3. NAVEGACIÓN DINÁMICA
  // ──────────────────────────────────────────────────────────

  /**
   * showSection — Oculta todas las secciones y muestra la indicada.
   * Expuesto globalmente para que los onclick del HTML puedan llamarlo.
   * @param {string} nombre - Nombre de la sección ('inicio', 'servicios', etc.)
   */
  window.showSection = function (nombre) {
    // IDs de todas las secciones conocidas
    const secciones = ['inicio', 'servicios', 'dashboard', 'carrito', 'login', 'contacto'];

    secciones.forEach(sec => {
      const el = document.getElementById(`section-${sec}`);
      if (el) el.classList.remove('active');
    });

    const target = document.getElementById(`section-${nombre}`);
    if (target) {
      target.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Actualizar estado activo en la barra de navegación
    ['inicio', 'servicios', 'dashboard', 'contacto'].forEach(sec => {
      const navEl = document.getElementById(`nav-${sec}`);
      if (navEl) {
        navEl.classList.toggle('active', sec === nombre);
      }
    });

    seccionActual = nombre;
  };

  // ──────────────────────────────────────────────────────────
  // 4. INYECCIÓN DE DATOS CORPORATIVOS
  // ──────────────────────────────────────────────────────────

  /** Inyecta misión y visión en la sección Inicio */
  const inyectarMisionVision = () => {
    const elMision = document.getElementById('mision-text');
    const elVision = document.getElementById('vision-text');
    if (elMision) elMision.textContent = CORPORATIVO.mision;
    if (elVision) elVision.textContent = CORPORATIVO.vision;
  };

  /** Renderiza las tarjetas de servicios en el grid */
  const renderizarServicios = () => {
    const grid = document.getElementById('services-grid');
    if (!grid) return;

    grid.innerHTML = SERVICIOS.map(svc => `
      <div class="service-card">
        <div class="service-icon">${svc.icono}</div>
        <div class="service-title">${svc.titulo}</div>
        <span style="display:inline-block;background:rgba(13,43,85,0.07);color:var(--azul-mid);font-size:0.7rem;font-weight:700;letter-spacing:0.06em;padding:2px 8px;border-radius:4px;margin-bottom:10px;text-transform:uppercase;">${svc.categoria}</span>
        <p class="service-desc">${svc.descripcion}</p>
        <div class="service-price">${svc.precioDisplay}</div>
        <button class="btn-add" onclick="agregarAlCarrito('${svc.id}')">
          🛒 Añadir a Despacho
        </button>
      </div>
    `).join('');
  };

  /** Renderiza la tabla de guías en el dashboard */
  const renderizarGuias = () => {
    const tbody = document.getElementById('guias-tbody');
    if (!tbody) return;

    const estadoColor = {
      'Entregado':    '#16a34a',
      'En Tránsito':  '#d97706',
      'Despachado':   '#2460b2',
    };

    tbody.innerHTML = GUIAS.map(g => `
      <tr>
        <td><span class="badge-guia">${g.id}</span></td>
        <td style="font-weight:500;">${g.cliente}</td>
        <td style="color:var(--gris-text);">📍 ${g.destino}</td>
        <td><span class="badge-valor">$${g.valor.toLocaleString('es-CO')} COP</span></td>
        <td>
          <span style="display:inline-block;padding:3px 10px;border-radius:20px;font-size:0.72rem;font-weight:700;background:${estadoColor[g.estado] || '#888'}22;color:${estadoColor[g.estado] || '#888'};">
            ${g.estado}
          </span>
        </td>
      </tr>
    `).join('');
  };

  /** Actualiza el KPI de servicios en catálogo */
  const actualizarKpiServicios = () => {
    const el = document.getElementById('kpi-servicios');
    if (el) el.textContent = SERVICIOS.length;
  };

  // ──────────────────────────────────────────────────────────
  // 5. LÓGICA DEL CARRITO
  // ──────────────────────────────────────────────────────────

  /**
   * agregarAlCarrito — Añade un servicio al carrito por su ID.
   * Si ya existe, aumenta su cantidad.
   * @param {string} svcId - ID del servicio
   */
  window.agregarAlCarrito = function (svcId) {
    const servicio = SERVICIOS.find(s => s.id === svcId);
    if (!servicio) return;

    const existente = carrito.find(item => item.servicio.id === svcId);
    if (existente) {
      existente.cantidad += 1;
    } else {
      carrito.push({ servicio, cantidad: 1 });
    }

    actualizarContadorCarrito();
    mostrarNotificacion(`✅ "${servicio.titulo}" añadido al despacho`);
  };

  /**
   * eliminarDelCarrito — Elimina un ítem del carrito por el ID del servicio.
   * @param {string} svcId
   */
  window.eliminarDelCarrito = function (svcId) {
    carrito = carrito.filter(item => item.servicio.id !== svcId);
    actualizarContadorCarrito();
    renderizarCarrito();
  };

  /**
   * vaciarCarrito — Limpia todos los ítems del carrito.
   */
  window.vaciarCarrito = function () {
    if (!confirm('¿Seguro que deseas vaciar el despacho?')) return;
    carrito = [];
    actualizarContadorCarrito();
    renderizarCarrito();
  };

  /**
   * actualizarContadorCarrito — Actualiza el badge del carrito en el navbar.
   */
  const actualizarContadorCarrito = () => {
    const total = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    const badge = document.getElementById('cart-count');
    if (badge) badge.textContent = total;
  };

  /**
   * calcularTotal — Suma el valor total de todos los ítems del carrito.
   * @returns {number}
   */
  const calcularTotal = () =>
    carrito.reduce((acc, item) => acc + item.servicio.precio * item.cantidad, 0);

  /**
   * renderizarCarrito — Actualiza el DOM de la sección carrito.
   */
  const renderizarCarrito = () => {
    const cartEmpty   = document.getElementById('cart-empty');
    const cartContent = document.getElementById('cart-content');
    const cartList    = document.getElementById('cart-items-list');
    const cartTotal   = document.getElementById('cart-total-display');

    if (!cartEmpty || !cartContent || !cartList || !cartTotal) return;

    if (carrito.length === 0) {
      cartEmpty.style.display   = 'block';
      cartContent.style.display = 'none';
      return;
    }

    cartEmpty.style.display   = 'none';
    cartContent.style.display = 'block';

    cartList.innerHTML = carrito.map(item => `
      <div class="cart-item">
        <div>
          <div style="font-size:1.4rem;margin-bottom:4px;">${item.servicio.icono}</div>
          <div class="cart-item-name">${item.servicio.titulo}</div>
          <div style="font-size:0.77rem;color:var(--gris-text);margin-top:2px;">
            Cantidad: <strong style="color:var(--azul);">${item.cantidad}</strong>
          </div>
        </div>
        <div style="text-align:right;display:flex;flex-direction:column;align-items:flex-end;gap:8px;">
          <div class="cart-item-price">
            $${(item.servicio.precio * item.cantidad).toLocaleString('es-CO')} COP
          </div>
          <button class="btn-remove" onclick="eliminarDelCarrito('${item.servicio.id}')">
            🗑️ Quitar
          </button>
        </div>
      </div>
    `).join('');

    const total = calcularTotal();
    cartTotal.textContent = `$${total.toLocaleString('es-CO')} COP`;
  };

  /**
   * procesarOrden — Simula el procesamiento de la orden.
   */
  window.procesarOrden = function () {
    const total = calcularTotal();
    const items = carrito.map(i => `• ${i.servicio.titulo} x${i.cantidad}`).join('\n');

    const msg = `🚚 ¡ORDEN PROCESADA EXITOSAMENTE!\n\n` +
                `Servicios solicitados:\n${items}\n\n` +
                `TOTAL: $${total.toLocaleString('es-CO')} COP\n\n` +
                `Un asesor de INCAP EXPRESS se comunicará contigo en las próximas 2 horas hábiles para confirmar tu despacho.\n\n` +
                `¡Gracias por confiar en nosotros!`;

    alert(msg);
    carrito = [];
    actualizarContadorCarrito();
    renderizarCarrito();
    showSection('inicio');
  };

  // ──────────────────────────────────────────────────────────
  // 6. FORMULARIOS
  // ──────────────────────────────────────────────────────────

  /**
   * handleLogin — Valida y simula el inicio de sesión.
   */
  window.handleLogin = function () {
    const email = (document.getElementById('login-email')?.value || '').trim();
    const pass  = (document.getElementById('login-pass')?.value  || '').trim();

    if (!email || !pass) {
      alert('⚠️ Por favor, completa todos los campos para ingresar.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('⚠️ Ingresa un correo electrónico válido.');
      return;
    }

    alert(
      `✅ ACCESO AUTORIZADO\n\n` +
      `Bienvenido/a al sistema corporativo de INCAP EXPRESS.\n` +
      `Usuario: ${email}\n\n` +
      `(Módulo de autenticación real en desarrollo)`
    );

    document.getElementById('login-email').value = '';
    document.getElementById('login-pass').value  = '';
    showSection('dashboard');
  };

  /**
   * handleContacto — Valida y simula el envío del formulario de contacto.
   */
  window.handleContacto = function () {
    const nombre  = (document.getElementById('contact-nombre')?.value  || '').trim();
    const email   = (document.getElementById('contact-email')?.value   || '').trim();
    const asunto  = (document.getElementById('contact-asunto')?.value  || '').trim();
    const mensaje = (document.getElementById('contact-msg')?.value     || '').trim();

    if (!nombre || !email || !asunto || !mensaje) {
      alert('⚠️ Por favor, completa todos los campos antes de enviar.');
      return;
    }

    alert(
      `📨 MENSAJE RECIBIDO CORRECTAMENTE\n\n` +
      `Nombre:  ${nombre}\n` +
      `Correo:  ${email}\n` +
      `Asunto:  ${asunto}\n\n` +
      `Nuestro equipo responderá en un máximo de 24 horas hábiles.\n\n` +
      `¡Gracias por contactar a INCAP EXPRESS!`
    );

    ['contact-nombre', 'contact-email', 'contact-asunto', 'contact-msg'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
  };

  // ──────────────────────────────────────────────────────────
  // 7. CHATBOT FLOTANTE
  // ──────────────────────────────────────────────────────────

  /** Base de conocimiento del chatbot */
  const CHATBOT_RESPUESTAS = [
    {
      keywords: ['misión', 'mision', 'propósito', 'proposito', 'qué hacen', 'que hacen'],
      respuesta: `🎯 Nuestra misión es: "${CORPORATIVO.mision}" Somos logística con propósito social.`,
    },
    {
      keywords: ['visión', 'vision', 'futuro', 'meta', 'objetivo'],
      respuesta: `🔭 Nuestra visión: "${CORPORATIVO.vision}"`,
    },
    {
      keywords: ['convenio', 'aliado', 'alianza', 'sena', 'lerner', 'librería', 'libreria'],
      respuesta: `🤝 Nuestros aliados estratégicos son el **SENA** (transporte de material académico) y la **Librería Lerner** (distribución editorial segura). ¡Formamos una red de impacto educativo!`,
    },
    {
      keywords: ['datos', 'excel', 'estadísticas', 'estadisticas', 'métricas', 'metricas', 'kpi', 'números', 'numeros', 'operaciones'],
      respuesta: `📊 Datos operativos reales:\n• 📦 Volumen: ${METRICAS.volumenKgMes.toLocaleString('es-CO')} kg/mes\n• 📋 Guías: ${METRICAS.guiasProcesadas.toLocaleString('es-CO')} procesadas\n• 🏢 Clientes activos: ${METRICAS.clientesActivos}`,
    },
    {
      keywords: ['servicio', 'servicios', 'portafolio', 'qué ofrecen', 'que ofrecen', 'precio', 'costo', 'tarifa'],
      respuesta: `📦 Ofrecemos ${SERVICIOS.length} servicios:\n${SERVICIOS.map(s => `• ${s.icono} ${s.titulo} — ${s.precioDisplay}`).join('\n')}\n\n¡Ve a la sección Servicios para agregar al despacho!`,
    },
    {
      keywords: ['cliente', 'clientes', 'público', 'publico', 'empresas', 'pyme', 'pymes', 'corporacion'],
      respuesta: `🏢 Atendemos tres segmentos:\n• Grandes corporaciones industriales (carga masiva)\n• PYMES (logística B2B)\n• Sector académico (estudiantes y librerías)\n\n¡Tenemos la solución para cada necesidad!`,
    },
    {
      keywords: ['contacto', 'teléfono', 'telefono', 'dirección', 'direccion', 'ubicación', 'ubicacion', 'donde', 'dónde'],
      respuesta: `📍 Estamos en Medellín, Colombia. Puedes escribirnos desde la sección **Contáctanos** de este portal y te respondemos en máx. 24 horas hábiles.`,
    },
    {
      keywords: ['hola', 'buenos días', 'buenas', 'hey', 'hi', 'saludos'],
      respuesta: `👋 ¡Hola! Soy el asistente virtual de **INCAP EXPRESS**. Puedo ayudarte con información sobre:\n• Misión / Visión\n• Convenios y aliados\n• Datos operativos\n• Servicios y precios\n\n¿Qué necesitas saber?`,
    },
    {
      keywords: ['gracias', 'thank', 'perfecto', 'listo', 'ok', 'excelente'],
      respuesta: `😊 ¡Con gusto! Recuerda que en **INCAP EXPRESS** somos logística con propósito. ¿Hay algo más en lo que pueda ayudarte?`,
    },
  ];

  /**
   * generarRespuestaBot — Busca la respuesta más adecuada según las palabras clave.
   * @param {string} texto - Mensaje del usuario
   * @returns {string} - Respuesta del bot
   */
  const generarRespuestaBot = (texto) => {
    const textoBajo = texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

    for (const entrada of CHATBOT_RESPUESTAS) {
      const coincide = entrada.keywords.some(kw => {
        const kwNorm = kw.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        return textoBajo.includes(kwNorm);
      });
      if (coincide) return entrada.respuesta;
    }

    return `🤖 No encontré información específica sobre eso. Puedo ayudarte con:\n"misión", "visión", "convenio", "datos", "servicios", "clientes" o "contacto". ¡Inténtalo!`;
  };

  /**
   * agregarMensajeChat — Añade un mensaje visual al chat.
   * @param {string} texto
   * @param {'bot'|'user'} tipo
   */
  const agregarMensajeChat = (texto, tipo) => {
    const container = document.getElementById('chat-messages');
    if (!container) return;

    const el = document.createElement('div');
    el.className = `chat-msg ${tipo}`;
    el.style.whiteSpace = 'pre-line';
    el.textContent = texto;
    container.appendChild(el);
    container.scrollTop = container.scrollHeight;
  };

  /**
   * sendChatMessage — Lee el input, añade mensaje de usuario y responde.
   */
  window.sendChatMessage = function () {
    const input = document.getElementById('chat-input');
    if (!input) return;

    const texto = input.value.trim();
    if (!texto) return;

    agregarMensajeChat(texto, 'user');
    input.value = '';

    // Simular pequeño delay de "escritura"
    setTimeout(() => {
      const respuesta = generarRespuestaBot(texto);
      agregarMensajeChat(respuesta, 'bot');
    }, 380);
  };

  /**
   * toggleChatbot — Abre/cierra la ventana del chatbot.
   */
  window.toggleChatbot = function () {
    chatbotAbierto = !chatbotAbierto;
    const ventana = document.getElementById('chatbot-window');
    const boton   = document.getElementById('chatbot-toggle');

    if (ventana) {
      if (chatbotAbierto) {
        ventana.classList.add('open');
        if (boton) boton.textContent = '✕';
      } else {
        ventana.classList.remove('open');
        if (boton) boton.textContent = '💬';
      }
    }
  };

  // ──────────────────────────────────────────────────────────
  // 8. NOTIFICACIONES TOAST
  // ──────────────────────────────────────────────────────────

  /**
   * mostrarNotificacion — Muestra un toast temporal en pantalla.
   * @param {string} mensaje
   */
  const mostrarNotificacion = (mensaje) => {
    let toast = document.getElementById('incap-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'incap-toast';
      Object.assign(toast.style, {
        position:     'fixed',
        bottom:       '100px',
        left:         '50%',
        transform:    'translateX(-50%) translateY(20px)',
        background:   'var(--azul)',
        color:        '#fff',
        padding:      '12px 24px',
        borderRadius: '10px',
        fontSize:     '0.85rem',
        fontWeight:   '600',
        boxShadow:    '0 8px 32px rgba(13,43,85,0.3)',
        zIndex:       '99999',
        opacity:      '0',
        transition:   'all 0.3s ease',
        whiteSpace:   'nowrap',
        borderLeft:   '4px solid var(--naranja)',
      });
      document.body.appendChild(toast);
    }

    toast.textContent = mensaje;
    requestAnimationFrame(() => {
      toast.style.opacity   = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    });

    setTimeout(() => {
      toast.style.opacity   = '0';
      toast.style.transform = 'translateX(-50%) translateY(20px)';
    }, 2800);
  };

  // ──────────────────────────────────────────────────────────
  // 9. INICIALIZACIÓN — Se ejecuta al cargar el DOM
  // ──────────────────────────────────────────────────────────

  /**
   * init — Orquesta la carga inicial de todos los módulos.
   */
  const init = () => {
    // Inyectar contenido corporativo
    inyectarMisionVision();
    renderizarServicios();
    renderizarGuias();
    actualizarKpiServicios();
    actualizarContadorCarrito();

    // Mensaje de bienvenida del chatbot
    agregarMensajeChat(
      `¡Hola! 👋 Soy el asistente de INCAP EXPRESS.\n\nEscríbeme palabras como:\n"misión", "datos", "convenio", "servicios"\n\n¡Estoy aquí para ayudarte!`,
      'bot'
    );

    // Sincronizar renderizado del carrito al entrar a esa sección
    document.getElementById('nav-inicio')?.addEventListener('click', () => {});

    // Parche: actualizar carrito siempre que se muestre esa sección
    const originalShow = window.showSection;
    window.showSection = function (nombre) {
      originalShow(nombre);
      if (nombre === 'carrito') renderizarCarrito();
    };

    console.log('%c INCAP EXPRESS SPA Cargada ✅', 'color:#FF6B1A;font-weight:bold;font-size:14px;');
    console.log('%c Datos corporativos inyectados correctamente.', 'color:#0D2B55;');
  };

  // Arranque
  init();

}); // END DOMContentLoaded
