document.addEventListener('DOMContentLoaded', function() {
  const equipoInput = document.getElementById('equipo');
  const descTextarea = document.getElementById('descripcion');
  const sugerenciasContainer = document.getElementById('sugerencias-container');
  const caracteresInfo = document.getElementById('caracteres-info');

  // Mapa de sugerencias adaptado para TOROGOZ (hardware + software)
  const mapaSugerencias = {
    "IMPRESORA": ["Sin tinta o tóner", "Atasco de papel", "No imprime", "Problema de red/driver"],
    "LAPTOP": ["No enciende", "Pantalla azul / fallo SO", "Batería no carga", "Wi-Fi no conecta"],
    "MONITOR": ["Pantalla negra", "Sin señal", "Flickering / parpadeo", "Colores distorsionados"],
    "CPU": ["No arranca", "Ruido ventilador", "Sobrecalentamiento", "Perdida de datos"],
    "TECLADO": ["Teclas no responden", "Conexión suelta", "Teclas pegadas"],
    "MOUSE": ["No mueve cursor", "Botón atascado", "Sensor sucio"],
    "ESCÁNER DE DOCUMENTOS": ["Atasco de hojas", "Escaneo incompleto", "Sin conexión al equipo", "Driver falla"],
    "CAJERO AUTOMÁTICO (ATM)": ["Error en dispensador de billetes", "Pantalla congelada", "Fuera de servicio", "Lector de tarjetas no lee"],
    "CONTADORA DE BILLETES": ["Cuenta errónea", "Atasco interno", "No enciende"],
    "LECTOR DE TARJETAS": ["No reconoce tarjeta", "Fallo de lectura chip/magnético", "Conexión caida"],
    "ROUTER": ["Sin internet", "Intermitente", "Ping alto / latencia"],
    "SERVIDOR": ["Caída de servicio", "Alto uso de CPU/memoria", "Errores en logs", "Reinicio inesperado"],
    "SISTEMA DE CÁMARAS CCTV": ["Cámara offline", "Grabación intermitente", "Pérdida de imagen"],
    "SISTEMA CORE BANCARIO": ["Error en autenticación", "Transacción no procesada", "Lentitud / timeout"],
    "SISTEMA DE CAJA": ["No registra transacción", "Falla en cierre de caja", "Error impresión"],
    "SISTEMA DE CRÉDITOS": ["Error cálculo cuotas", "No guarda solicitud", "No carga historial"],
    "SISTEMA DE CLIENTES (CRM)": ["No muestra información", "Error al guardar cliente", "Sin sincronización"],
    "SISTEMA DE PLANILLAS": ["Cálculos incorrectos", "No exporta reporte", "Problemas con plantillas"],
    "SISTEMA DE TRANSACCIONES INTERNAS": ["Transacción pendiente", "Falla conciliación", "Errores de integridad"],
    "CORREO CORPORATIVO": ["No enviar/recibir", "Buzón lleno", "Problemas de autenticación"],
    "OFFICE 365": ["Problemas de login", "No abre aplicaciones", "Error de licencia"],
    "ANTIVIRUS CORPORATIVO": ["No actualiza definiciones", "Licencia vencida", "Falso positivo"],
    "VPN INSTITUCIONAL": ["No conecta", "Desconexiones frecuentes", "Credenciales inválidas"],
    "FIRMAS DIGITALES": ["Certificado no reconocido", "Error al firmar", "Certificado expirado"]
  };

  function limpiarSugerencias() {
    sugerenciasContainer.innerHTML = '';
  }

  function crearBotonSugerencia(texto) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = texto;
    btn.className = 'sugerencia-btn';
    btn.style.marginRight = '6px';
    btn.style.marginBottom = '6px';
    btn.addEventListener('click', () => {
      // añade la sugerencia al textarea respetando el maxlength (200)
      let nueva = descTextarea.value.trim();
      nueva = nueva ? nueva + ' — ' + texto : texto;
      if (nueva.length > 200) nueva = nueva.substring(0, 200);
      descTextarea.value = nueva;
      actualizarContador();
      descTextarea.focus();
    });
    return btn;
  }

  function mostrarSugerenciasPara(equipoValor) {
    limpiarSugerencias();
    if (!equipoValor) return;
    const key = equipoValor.trim().toUpperCase();
    const lista = mapaSugerencias[key];
    if (!lista || lista.length === 0) return;

    const label = document.createElement('div');
    label.style.marginBottom = '6px';
    label.textContent = 'Sugerencias relacionadas:';
    sugerenciasContainer.appendChild(label);

    lista.forEach(p => {
      sugerenciasContainer.appendChild(crearBotonSugerencia(p));
    });
  }

  function actualizarContador() {
    caracteresInfo.textContent = `${descTextarea.value.length}/200`;
  }

  // eventos
  equipoInput.addEventListener('input', () => {
    mostrarSugerenciasPara(equipoInput.value);
  });

  descTextarea.addEventListener('input', actualizarContador);

  // inicial
  actualizarContador();
});