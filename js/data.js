/* ============================================================
   AgromecSalina SIEM — Data Layer
   Todos los datos estáticos de la empresa, activos y escenarios
   ============================================================ */

const EMPRESA = {
  nombre:     "AgromecSalina S.A.S.",
  nit:        "900.456.789-2",
  fundacion:  "2020",
  empleados:  12,
  sector:     "Mecánica Agrícola · Automatización de Riego",
  ubicacion:  "Carrera 5 # 4-20, La Salina, Casanare",
  lat:        6.0014,   // coordenadas La Salina
  lng:        72.3065,
  infraestructura: {
    oficina: "3 PCs (Win 10/11) + 1 portátil gerente",
    taller:  "2 portátiles diagnóstico + 2 tabletas Android",
    server:  "Windows Server 2019 Essentials",
    red:     "Red plana · Wi-Fi WPA2 débil · Switch 16p no administrable",
    backup:  "2 discos USB sin cifrar"
  },
  servicios: [
    "Mantenimiento correctivo y preventivo de maquinaria agrícola",
    "Diagnóstico electrónico con escáner de centralitas",
    "Diseño e instalación de sistemas de riego automatizado",
    "Venta e instalación de GPS de seguimiento",
    "Venta de repuestos y sensores"
  ]
};

/* ── 6 Activos seleccionados ─────────────────────────────── */
const ACTIVOS = [
  {
    id:       "wifi",
    icono:    "📡",
    nombre:   "Router Wi-Fi",
    tipo:     "Red",
    color:    "red",
    pc:       "var(--red)",
    modelo:   "TP-Link TL-WR840N",
    ip:       "192.168.1.1",
    os:       "Firmware 3.16",
    ubicacion:"Oficina principal",
    vuln:     "Contraseña WPA2 débil: \"agromec2020\"",
    impacto:  "Acceso total a la red interna desde el exterior",
    iso:      "A.8.1 — Gestión de activos de red",
    riesgo:   "Alto",
    escenario: 1,
    detalles: [
      "Sin rotación de contraseña desde la fundación (2020)",
      "Sin filtrado por dirección MAC",
      "Sin VLAN de separación oficina/taller",
      "Firmware desactualizado — sin parches de seguridad"
    ]
  },
  {
    id:       "iot",
    icono:    "💧",
    nombre:   "Controlador IoT Riego",
    tipo:     "IoT",
    color:    "blue",
    pc:       "var(--blue)",
    modelo:   "ESP32 + relé 4 canales",
    ip:       "192.168.1.87",
    os:       "FreeRTOS 10.4",
    ubicacion:"Taller de campo",
    vuln:     "Sin autenticación en API REST local (HTTP plano)",
    impacto:  "Control remoto no autorizado de sistemas de riego de clientes",
    iso:      "A.8.9 — Gestión de configuración",
    riesgo:   "Medio",
    escenario: 2,
    detalles: [
      "API HTTP en puerto 80 sin token de autenticación",
      "Credenciales admin/admin por defecto sin cambiar",
      "Comunicación sin cifrado entre dispositivo y servidor",
      "Logs de acceso no almacenados"
    ]
  },
  {
    id:       "server",
    icono:    "🖥️",
    nombre:   "Servidor Principal",
    tipo:     "Servidor",
    color:    "violet",
    pc:       "var(--violet)",
    modelo:   "HP ProLiant MicroServer",
    ip:       "192.168.1.10",
    os:       "Windows Server 2019 Essentials",
    ubicacion:"Oficina — armario sin llave",
    vuln:     "Red plana: accesible desde taller sin segmentación",
    impacto:  "Exposición de facturación, inventario y datos de clientes",
    iso:      "A.8.22 — Segregación de redes",
    riesgo:   "Alto",
    escenario: 2,
    detalles: [
      "Mismo dominio de broadcast oficina y taller",
      "Carpetas compartidas con permisos 'Todos: Control total'",
      "Sin antivirus empresarial — solo Windows Defender",
      "Sin backup automatizado — manual por USB"
    ]
  },
  {
    id:       "usb",
    icono:    "🔌",
    nombre:   "Discos USB Backup",
    tipo:     "Almacenamiento",
    color:    "gold",
    pc:       "var(--gold)",
    modelo:   "Seagate Backup Plus 1TB",
    ip:       "N/A",
    os:       "NTFS sin cifrado",
    ubicacion:"Cajón de escritorio sin llave",
    vuln:     "Sin cifrado, sin control de acceso físico",
    impacto:  "Robo/pérdida con acceso directo a todos los datos de la empresa",
    iso:      "A.7.10 — Medios de almacenamiento",
    riesgo:   "Medio",
    escenario: 2,
    detalles: [
      "2 discos sin cifrar BitLocker ni equivalente",
      "Sin registro de quién usa los discos o cuándo",
      "Almacenados en cajón accesible por cualquier empleado",
      "Sin política de retención o destrucción segura"
    ]
  },
  {
    id:       "tablet",
    icono:    "📱",
    nombre:   "Tabletas Android Taller",
    tipo:     "Móvil",
    color:    "teal",
    pc:       "var(--teal)",
    modelo:   "Samsung Galaxy Tab A (2021)",
    ip:       "192.168.1.45",
    os:       "Android 11 — sin parches",
    ubicacion:"Taller (técnicos de campo)",
    vuln:     "Sin MDM — instalación libre de apps + USB debugging activo",
    impacto:  "Vector de entrada de malware al interior de la red",
    iso:      "A.8.1 — Inventario de activos",
    riesgo:   "Medio",
    escenario: 2,
    detalles: [
      "USB debugging activado (acceso root desde cable)",
      "Sin solución MDM para gestión de dispositivos",
      "Apps de terceros instaladas sin revisión",
      "Sin PIN de pantalla de bloqueo en al menos 1 dispositivo"
    ]
  },
  {
    id:       "teamviewer",
    icono:    "🔐",
    nombre:   "TeamViewer Proveedor",
    tipo:     "Acceso Remoto",
    color:    "orange",
    pc:       "var(--orange)",
    modelo:   "TeamViewer 15",
    ip:       "Dinámica",
    os:       "Windows 10 (equipo proveedor)",
    ubicacion:"Cuenta personal del dueño",
    vuln:     "Sin 2FA, contraseña estática, sin control de horario",
    impacto:  "Acceso total sin restricción al servidor desde cualquier lugar del mundo",
    iso:      "A.8.18 — Uso de programas de utilidad con privilegios",
    riesgo:   "Alto",
    escenario: 3,
    detalles: [
      "Contraseña estática compartida con proveedor de mantenimiento",
      "Sin autenticación multifactor (MFA) habilitada",
      "Sin restricción horaria (24/7 sin alerta)",
      "Sin registro de sesiones o grabación de pantalla"
    ]
  }
];

/* ── KPI inicial ─────────────────────────────────────────── */
const KPI_INIT = {
  mttd:   0,    // segundos hasta detección
  mttr:   0,    // segundos hasta resolución
  block:  0,    // tasa de bloqueo %
  vulns:  6,    // vulnerabilidades detectadas
  patched: 0    // vulnerabilidades parcheadas
};

/* ── 3 Escenarios de ataque ──────────────────────────────── */
const ESCENARIOS = [
  {
    id:        1,
    titulo:    "Fuerza Bruta al Wi-Fi",
    icono:     "📡",
    color:     "red",
    pc:        "var(--red)",
    activo:    "wifi",
    tecnica:   "Brute Force / WPA2 Cracking",
    origen:    { ciudad: "Bogotá, Colombia", lat: 4.7110, lng: 74.0721, pais: "CO", fuera: false },
    descripcion: "Atacante externo lanza diccionario contra la red Wi-Fi usando la contraseña predecible 'agromec2020'. El SIEM detecta el patrón de autenticaciones fallidas y bloquea la IP antes de que se establezca conexión.",
    fases: ["Detección", "Confirmación", "Contención", "Resolución"],
    eventos: [
      { t:0,    sev:2, msg:"Inicio de monitoreo de red Wi-Fi activo",                           ip:"192.168.1.1",       estado:"MONITOR",   accion: null },
      { t:4000, sev:3, msg:"47 intentos de autenticación fallidos en 90 s — posible ataque",    ip:"201.244.32.89",     estado:"ALERTA",    accion: "confirm" },
      { t:8000, sev:4, msg:"Patrón de diccionario WPA2 confirmado — IP 201.244.32.89 (Bogotá)", ip:"201.244.32.89",     estado:"CRÍTICO",   accion: "block" },
      { t:13000,sev:5, msg:"IP 201.244.32.89 bloqueada en firewall — ataque contenido",          ip:"201.244.32.89",     estado:"BLOQUEADO", accion: null },
      { t:17000,sev:2, msg:"Incidente cerrado — se recomienda rotar contraseña Wi-Fi",           ip:"192.168.1.1",       estado:"RESUELTO",  accion: null }
    ],
    respuestaUsuario: {
      pregunta: "El SIEM detectó un patrón de fuerza bruta. ¿Qué acción tomas?",
      opciones: [
        { texto: "Bloquear IP inmediatamente en firewall", correcta: true,  retroalimentacion: "✅ Correcto. Bloquear la IP detiene el ataque y compra tiempo para fortalecer la contraseña." },
        { texto: "Ignorar — puede ser un error de sistema",  correcta: false, retroalimentacion: "❌ Incorrecto. 47 intentos en 90 s es un ataque confirmado, no un error." },
        { texto: "Apagar el router Wi-Fi",                   correcta: false, retroalimentacion: "⚠️ Funcional pero excesivo — genera indisponibilidad para todos los empleados." }
      ]
    },
    kpiFinal: { mttd: 90, mttr: 420, block: 100, patched: 1 },
    iso: [
      { control: "A.8.22", nombre: "Segregación de redes", estado: "Aplicar VLAN" },
      { control: "A.8.5",  nombre: "Autenticación segura", estado: "Rotar contraseña + WPA3" }
    ]
  },
  {
    id:        2,
    titulo:    "Malware por USB / Red Plana",
    icono:     "🔌",
    color:     "gold",
    pc:        "var(--gold)",
    activo:    "tablet",
    tecnica:   "USB Drop / Lateral Movement",
    origen:    { ciudad: "La Salina (interno)", lat: 6.0014, lng: 72.3065, pais: "CO", fuera: false },
    descripcion: "Técnico del taller conecta un USB no autorizado a su tableta. El malware se propaga por la red plana hasta el servidor de facturación. El SIEM correlaciona eventos en dispositivos distintos para identificar el mismo origen.",
    fases: ["Detección", "Confirmación", "Contención", "Resolución"],
    eventos: [
      { t:0,    sev:2, msg:"USB no autorizado conectado a Tableta-Taller-02",                   ip:"192.168.1.45",  estado:"ALERTA",    accion: null },
      { t:5000, sev:3, msg:"Actividad inusual detectada en Controlador-Riego-01 (IoT)",         ip:"192.168.1.87",  estado:"SOSPECHOSO",accion: "confirm" },
      { t:9000, sev:4, msg:"Correlación: mismo hash de proceso en Servidor-Principal",           ip:"192.168.1.10",  estado:"CRÍTICO",   accion: "isolate" },
      { t:14000,sev:5, msg:"Red plana explotada — propagación lateral confirmada",               ip:"192.168.1.10",  estado:"CRÍTICO",   accion: null },
      { t:18000,sev:3, msg:"Proceso malicioso terminado — dispositivos en cuarentena",           ip:"192.168.1.45",  estado:"CONTENIDO", accion: null },
      { t:22000,sev:2, msg:"Análisis forense completado — red plana como vector principal",      ip:"192.168.1.10",  estado:"RESUELTO",  accion: null }
    ],
    respuestaUsuario: {
      pregunta: "El SIEM detectó correlación entre tableta y servidor. ¿Cuál es la acción prioritaria?",
      opciones: [
        { texto: "Aislar los dispositivos afectados de la red",  correcta: true,  retroalimentacion: "✅ Correcto. Aislar primero detiene la propagación lateral antes de iniciar análisis forense." },
        { texto: "Reiniciar el servidor para 'limpiar' el proceso", correcta: false, retroalimentacion: "❌ Incorrecto. Reiniciar destruye evidencia forense y puede activar mecanismos de persistencia." },
        { texto: "Formatear el USB y continuar trabajando",      correcta: false, retroalimentacion: "❌ Incorrecto. El malware ya se propagó a la red. El USB es solo el vector inicial." }
      ]
    },
    kpiFinal: { mttd: 300, mttr: 780, block: 85, patched: 2 },
    iso: [
      { control: "A.8.22", nombre: "Segregación de redes",    estado: "Implementar VLAN" },
      { control: "A.8.12", nombre: "Prevención fuga de datos", estado: "Bloquear puertos USB" },
      { control: "A.8.7",  nombre: "Protección contra malware", estado: "Desplegar EDR" }
    ]
  },
  {
    id:        3,
    titulo:    "Sesión Remota Sospechosa",
    icono:     "🔐",
    color:     "violet",
    pc:        "var(--violet)",
    activo:    "teamviewer",
    tecnica:   "Unauthorized Remote Access / No MFA",
    origen:    { ciudad: "Miami, EE.UU.", lat: 25.7617, lng: 80.1918, pais: "US", fuera: true },
    descripcion: "Sesión TeamViewer iniciada a las 10:47 PM desde una IP en Miami, EE.UU., fuera del horario habitual (8am-6pm). La cuenta no tiene 2FA. El SIEM combina anomalía geográfica + anomalía temporal para generar alerta crítica.",
    fases: ["Detección", "Confirmación", "Contención", "Resolución"],
    eventos: [
      { t:0,    sev:2, msg:"Sesión TeamViewer iniciada fuera de horario (22:47 h)",              ip:"45.33.32.156",  estado:"ALERTA",    accion: null },
      { t:5000, sev:3, msg:"IP origen: Miami, EE.UU. — fuera del patrón geográfico habitual",   ip:"45.33.32.156",  estado:"SOSPECHOSO",accion: "confirm" },
      { t:9000, sev:4, msg:"Cuenta sin 2FA — acceso con contraseña estática del dueño",         ip:"45.33.32.156",  estado:"CRÍTICO",   accion: "terminate" },
      { t:14000,sev:5, msg:"Sesión terminada forzosamente — acceso revocado en tiempo real",     ip:"45.33.32.156",  estado:"BLOQUEADO", accion: null },
      { t:18000,sev:2, msg:"Incidente cerrado — se recomienda habilitar 2FA en TeamViewer",     ip:"45.33.32.156",  estado:"RESUELTO",  accion: null }
    ],
    respuestaUsuario: {
      pregunta: "Sesión remota desde EE.UU. a las 10 PM sin 2FA. ¿Cuál es tu respuesta?",
      opciones: [
        { texto: "Terminar la sesión de inmediato y revocar credenciales", correcta: true,  retroalimentacion: "✅ Correcto. Terminar la sesión activa y revocar credenciales elimina el acceso sin tiempo para que el atacante extraiga datos." },
        { texto: "Esperar a que el proveedor confirme si es él",           correcta: false, retroalimentacion: "❌ Incorrecto. Cada segundo de espera es tiempo de exfiltración de datos. Actúa primero, confirma después." },
        { texto: "Cambiar la contraseña del servidor",                     correcta: false, retroalimentacion: "⚠️ Necesario después, pero no detiene la sesión activa en este momento." }
      ]
    },
    kpiFinal: { mttd: 180, mttr: 540, block: 100, patched: 1 },
    iso: [
      { control: "A.8.18", nombre: "Programas de utilidad privilegiados", estado: "Restringir TeamViewer" },
      { control: "A.8.5",  nombre: "Autenticación segura",                estado: "Activar 2FA obligatorio" },
      { control: "A.6.7",  nombre: "Trabajo remoto",                      estado: "Definir horarios acceso" }
    ]
  }
];

/* ── Tabla completa ISO 27001 ────────────────────────────── */
const ISO_TABLA = [
  {
    activo: "Router Wi-Fi",
    vulnerabilidad: "Contraseña WPA2 débil (agromec2020)",
    control: "A.8.22",
    nombre_control: "Segregación de redes",
    accion: "Implementar VLAN oficina/taller + cambiar a WPA3 + rotación contraseña 90 días",
    prioridad: "Alta",
    estado: "Pendiente",
    escenario: 1
  },
  {
    activo: "Controlador IoT Riego",
    vulnerabilidad: "API REST sin autenticación (HTTP plano)",
    control: "A.8.9",
    nombre_control: "Gestión de configuración",
    accion: "Implementar token API + HTTPS + credenciales seguras en todos los dispositivos IoT",
    prioridad: "Media",
    estado: "Pendiente",
    escenario: 2
  },
  {
    activo: "Servidor Principal",
    vulnerabilidad: "Red plana — accesible desde taller sin segmentación",
    control: "A.8.22",
    nombre_control: "Segregación de redes",
    accion: "Switch administrable + VLANs + firewall entre segmentos",
    prioridad: "Alta",
    estado: "Pendiente",
    escenario: 2
  },
  {
    activo: "Discos USB Backup",
    vulnerabilidad: "Sin cifrado, sin control de acceso físico",
    control: "A.7.10",
    nombre_control: "Medios de almacenamiento",
    accion: "Cifrar con BitLocker + armario con llave + registro de uso",
    prioridad: "Media",
    estado: "Pendiente",
    escenario: 2
  },
  {
    activo: "Tabletas Android Taller",
    vulnerabilidad: "USB debugging activo, sin MDM, apps no verificadas",
    control: "A.8.1",
    nombre_control: "Inventario y gestión de activos",
    accion: "Implementar MDM (Intune/SOTI) + deshabilitar USB debugging + PIN obligatorio",
    prioridad: "Media",
    estado: "Pendiente",
    escenario: 2
  },
  {
    activo: "TeamViewer Proveedor",
    vulnerabilidad: "Sin 2FA, contraseña estática, sin control horario",
    control: "A.8.18",
    nombre_control: "Uso de programas con privilegios",
    accion: "Habilitar 2FA + contraseñas de sesión OTP + restricción horaria (L-V 8-18h)",
    prioridad: "Alta",
    estado: "Pendiente",
    escenario: 3
  }
];

/* ── Helpers de acceso ───────────────────────────────────── */
function getActivo(id)   { return ACTIVOS.find(a => a.id === id) }
function getEscenario(n) { return ESCENARIOS.find(e => e.id === n) }
