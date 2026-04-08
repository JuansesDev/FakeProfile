import React, { useState, useRef } from 'react';
import { toPng } from 'html-to-image';
import {
  Search, Home, Users, Briefcase, MessageSquare, Bell,
  Grid, Pencil, Plus, ExternalLink, MoreHorizontal, X,
  CheckCircle2, ChevronRight, Eye, GraduationCap, FolderGit2
} from 'lucide-react';

const nombresMasculinos = [
  "Juan", "Sebastián", "Carlos", "Diego", "Pedro", "Felipe", "Mateo", "Alex", "David",
  "Nicolás", "Andrés", "Gabriel", "Santiago", "Leonardo", "Maximiliano", "Hugo", "Ricardo",
  "Joaquín", "Tomás", "Emiliano", "Bruno", "Lucas", "Iván", "Rodrigo", "Esteban", "Cristian",
  "Javier", "Manuel", "Pablo", "Jorge", "Alejandro", "Fernando", "Óscar", "Raúl", "Vicente",
  "Octavio", "Damián", "Benjamín", "Marcos", "Adrián", "Ismael", "Fabián", "Renato", "Eduardo",
  "Saúl", "Tadeo", "Patricio", "Iker", "Thiago", "Dante"
];
const nombresFemeninos = [
  "Ana", "Sofía", "Valentina", "Laura", "Camila", "Valeria", "Isabella", "Daniela", "Mariana",
  "Andrea", "Carolina", "Natalia", "Victoria", "Emma", "Martina", "Lucía", "Elena",
  "Renata", "Catalina", "Florencia", "Gabriela", "Paula", "Antonia", "Constanza", "Julieta",
  "Agustina", "Romina", "Pilar", "Ximena", "Beatriz", "Alma", "Mía", "Regina", "Bárbara",
  "Aitana", "Olivia", "Manuela", "Clara", "Esther", "Magdalena", "Inés", "Adriana", "Vanessa",
  "Salomé", "Amaranta", "Luna", "Carmen", "Rocío", "Estela", "Nora"
];
const apellidos = [
  "Vargas", "Pérez", "Gómez", "Rodríguez", "Silva", "López", "Martínez", "García", "Fernández",
  "González", "Ruiz", "Díaz", "Hernández", "Torres", "Ramírez", "Molina", "Castro",
  "Mendoza", "Ortega", "Romero", "Suárez", "Navarro", "Vega", "Aguilar", "Reyes", "Cruz",
  "Cabrera", "Rojas", "Espinoza", "Cárdenas", "Acosta", "Quintero", "Méndez", "Salazar",
  "Pacheco", "Beltrán", "Iglesias", "Soto", "Morales", "Jiménez", "Bravo", "Chávez",
  "Ortiz", "Fuentes", "Cortés", "Velázquez", "Carrasco", "Maldonado", "Linares", "Bermúdez"
];

const roles = [
  "Fractional", "Principal", "Chief", "Staff", "Global", "VP of", "Senior", "Lead",
  "Head of", "Director of", "Group", "Distinguished", "Executive", "Regional",
  "Strategic", "Senior Director of", "Co-Founder &", "Founding", "Interim",
  "Associate", "Junior", "Hyper-Senior", "Stealth", "Multi-Cloud", "Polyglot",
  "Independent", "Freelance", "Boutique", "Adjunct", "Acting", "Senior Lead",
  "Group Head of", "International"
];
const tecnologias = [
  "Web3", "AI/ML", "Serverless", "Generative AI", "Blockchain", "Cloud-Native", "DeFi",
  "B2B SaaS", "B2C", "Agile", "Zero-Trust", "Edge Computing", "MLOps", "DevSecOps",
  "Quantum Computing", "Vector DBs", "RAG Pipelines", "LLM Ops", "Data Mesh", "Data Fabric",
  "Headless Commerce", "Composable Architecture", "Event-Driven", "Microfrontends",
  "Low-Code", "No-Code", "Sustainability Tech", "Climate Tech", "FinTech", "InsurTech",
  "RegTech", "HealthTech", "EdTech", "PropTech", "Industry 4.0", "Digital Twin",
  "5G", "IoT", "Smart Cities", "RPA", "Customer Data Platforms", "Privacy Tech",
  "Cybersecurity", "AR/VR", "Spatial Computing"
];
const titulos = [
  "Architect", "Evangelist", "Strategist", "Visionary", "Coach", "Founder", "Advocate",
  "Catalyst", "Specialist", "Officer", "Practitioner", "Manager", "Operator",
  "Consultant", "Mentor", "Advisor", "Partner", "Director", "Engineer", "Lead",
  "Innovator", "Pioneer", "Investor", "Operator", "Storyteller", "Builder", "Thinker",
  "Connector", "Expert", "Authority", "Speaker", "Author", "Researcher", "Analyst",
  "Facilitator", "Designer", "Steward", "Champion", "Influencer"
];

const lemas = [
  "Disruptive Thinker",
  "10x Developer",
  "Mentalidad de Tiburón 🦈",
  "CEO de mi vida",
  "Hustle culture 24/7",
  "Future Forbes 30 under 30",
  "Padre, esposo y disruptor",
  "Builder at heart",
  "Growth obsessed",
  "Ex-Google. Ex-Apple. Ex-everything.",
  "Servant Leader 🙌",
  "Speaker | Author | Founder",
  "Visionary leader & mentor",
  "Investor | Advisor | Operator",
  "Mission-driven entrepreneur",
  "Talks about #leadership #ai #innovation",
  "Helping humans thrive in the AI era",
  "Award-winning thought leader",
  "Trusted by Fortune 500s",
  "Lifelong learner ⚡",
  "Building the future of work",
  "Coach. Mentor. Storyteller.",
  "Always shipping, never sleeping",
  "Day 1 mentality",
  "Empowering teams through synergy",
  "Polymath in the making",
  "Connecting dots that matter",
  "Data-driven, intuition-led",
  "Helping companies scale 10x",
  "Obsessed with customer success",
  "Fueled by coffee and conviction",
  "Open to opportunities",
  "Turning ideas into impact",
  "Networking > Netflix",
  "Sleep is overrated",
  "Always be closing"
];

const ubicaciones = [
  "San Francisco Bay Area",
  "Miami, Florida (Remote)",
  "Austin, Texas Metropolitan Area",
  "Dubai, United Arab Emirates",
  "New York, NY",
  "Digital Nomad | Global",
  "Bogotá D.C., Colombia",
  "Greater London Area, United Kingdom",
  "Bali, Indonesia (Visa Nómada)",
  "Lisboa, Portugal (Visa D7)",
  "Medellín, El Poblado",
  "CDMX, Roma Norte",
  "Buenos Aires, Palermo Hollywood",
  "Tulum, México",
  "Berlín, Kreuzberg",
  "Singapore, Marina Bay",
  "Estambul, Turquía",
  "Tel Aviv, Israel",
  "Barcelona, España",
  "Ciudad de Panamá",
  "Santiago, Chile (Las Condes)",
  "São Paulo, Brasil",
  "Lima, Perú (Miraflores)",
  "Toronto, Ontario, Canada",
  "Tallin, Estonia (e-Residency)",
  "Andorra (motivos personales)",
  "Zúrich, Suiza",
  "Hong Kong SAR",
  "Seúl, Corea del Sur",
  "Ámsterdam, Países Bajos",
  "Estocolmo, Suecia",
  "Riad, Arabia Saudita",
  "Greater Los Angeles Area",
  "Boston Metropolitan Area",
  "Madrid, Comunidad de Madrid",
  "Múnich, Alemania",
  "Río de Janeiro, Brasil",
  "Copenhague, Dinamarca",
  "Doha, Qatar"
];

const descripciones = [
  "Apasionado por desbloquear sinergias de hipercrecimiento apalancando arquitecturas serverless y microservicios escalables. 10x mindset en ecosistemas B2B SaaS orientados a la transformación cultural del talento humano.",
  "Liderando la revolución de la Web3 mediante la orquestación de smart contracts descentralizados. Obsesionado con el ecosistema crypto y la escalabilidad asíncrona orientada a eventos.",
  "Fractional CTO especializado en transformación digital disruptiva. Ayudo a startups en fase seed a pivotar hacia arquitecturas event-driven usando Rust y clusters de Kubernetes con presupuestos que no contemplan ingeniería.",
  "Transformo la cultura organizacional poniendo mesas de ping pong y quitando los bonos de fin de año. Fomento un ecosistema de toxicidad positiva donde cada empleado se siente parte del problema.",
  "Mi superpoder es entrar a reuniones de tres horas, no decir nada y soltar un 'estoy totalmente alineado con esto' al final. Ascendido tres veces este año por pura sinergia interdepartamental.",
  "Creo deuda técnica a una velocidad vertiginosa para asegurar mi puesto en la empresa por los próximos 10 años. Si yo me voy, el servidor de producción también.",
  "Diseño arquitecturas cloud-native tan complejas que ningún ingeniero del equipo las entiende del todo. Si la factura mensual de AWS no tiene cinco ceros, no estoy haciendo bien mi trabajo de optimización.",
  "Lidero un equipo distribuido de 47 personas en 12 zonas horarias. Hemos eliminado completamente la documentación interna: ahora todo el conocimiento crítico vive exclusivamente en mi cabeza, garantizando una propiedad intelectual blindada.",
  "Pioneer del Continuous Performance Review: evaluamos a los empleados cada dos horas para maximizar el feedback loop. La rotación trimestral del equipo es del 80%, lo que mantiene la cultura constantemente fresca y la documentación constantemente desactualizada.",
  "Mi mayor logro fue convencer al CFO de que migrar a microservicios reduciría costos. Tres años después tenemos 480 servicios para una landing page estática y un equipo de SRE dedicado a tiempo completo.",
  "Lidero la iniciativa de Wellness Corporativo: implementamos meditación obligatoria los lunes a las 6 AM y eliminamos las pausas de café para fomentar la concentración profunda. El NPS interno bajó 40 puntos pero el OKR del bienestar quedó cumplido.",
  "Especialista en holacracy. Eliminamos los cargos jerárquicos y ahora todos somos 'líderes de impacto'. La consecuencia inesperada: nadie sabe quién aprueba las vacaciones y ningún proceso avanza sin un workshop previo de tres días.",
  "Después de ocho años en consultoría estratégica, lancé mi propia firma boutique especializada en pivotes radicales. Ayudo a CEOs a abandonar modelos de negocio rentables para perseguir oportunidades emergentes en mercados sin demanda probada.",
  "OKRs son mi religión. Trimestre tras trimestre fijamos métricas tan ambiciosas que cumplir el 10% se considera un éxito rotundo. Esto nos permite celebrar la mediocridad como innovación disruptiva.",
  "Implementé el primer sistema de gamificación corporativa basado en puntos canjeables por elogios públicos en el canal #wins de Slack. Los empleados están más motivados que nunca, especialmente desde que eliminamos los aumentos por desempeño.",
  "Speaker internacional en transformación cultural. He compartido escenario con C-Levels de Fortune 500 y mi keynote 'Liderazgo Resiliente en Tiempos Líquidos' lleva 14 idiomas. Ninguno de los frameworks es replicable fuera de la sala de conferencias.",
  "Mi mayor satisfacción profesional es haber automatizado por completo el equipo de soporte al cliente: ahora un único bot responde a todos los tickets con frases empáticas pre-aprobadas. Las quejas se acumulan, pero la métrica de tiempo medio de respuesta nunca ha sido mejor.",
  "Coach ejecutivo certificado por mi propio programa. Ayudo a líderes a encontrar su propósito a través de un framework propietario de siete pasos que promete claridad mental tras 12 meses de sesiones quincenales facturadas en euros.",
  "Diseñé el primer framework propietario de gestión de talento basado en astrología corporativa. Las decisiones de promoción ahora dependen del retorno de Mercurio cruzado con la cuota anual de revenue por unidad de negocio.",
  "Lidero el área de innovación abierta. Mi rol consiste en organizar hackathons internos cuyas ideas ganadoras nunca llegan a producción, pero generan el contenido perfecto para la sección 'cultura' del LinkedIn corporativo.",
  "Después de una década en banca tradicional, di el salto al fintech disruptivo. Hoy lidero un equipo que reinventa los mismos productos bancarios, pero con app móvil, paleta morada y términos en inglés.",
  "Senior Engineering Manager con foco en delivery. He implementado tres metodologías ágiles distintas en el último año, todas presentadas como 'definitivas'. El equipo ya no recuerda cómo era trabajar sin reorganizaciones trimestrales.",
  "Mi enfoque combina design thinking, growth hacking y madrugones a las 6 AM. Creo profundamente en el concepto de extreme ownership: cuando algo sale bien, fui yo; cuando algo sale mal, fue el contexto del mercado.",
  "VP of People obsesionado con la retención del talento. Implementé un programa de fidelización basado en charlas inspiracionales del CEO en lugar de incrementos salariales. La retención mejoró en LinkedIn, no en la nómina.",
  "Lidero la estrategia data-driven de la compañía. Tomamos decisiones rigurosamente basadas en datos, siempre y cuando esos datos respalden la intuición previa del comité ejecutivo.",
  "Pivoté de la ingeniería al producto, del producto a estrategia, y de estrategia a liderazgo de personas. En ningún momento adquirí experiencia formal en ninguna de las disciplinas, pero mi título actual contiene las cuatro palabras.",
  "Construyo equipos de alto rendimiento eliminando perfiles que cuestionan decisiones. Mi modelo de liderazgo 'high-trust' funciona perfectamente cuando todos los integrantes están alineados con mis ideas previas.",
  "He llevado a tres compañías a través de procesos de turnaround exitosos. Definimos 'éxito' como cualquier resultado posterior al despido del 30% de la plantilla, independientemente del comportamiento del revenue.",
  "Mi propósito profesional es democratizar el acceso a [insertar industria]. Lo hago vendiendo una suscripción premium con paywall en todas las funcionalidades útiles y un free tier limitado a la pantalla de bienvenida.",
  "Especialista en Customer Success con 15 años de experiencia gestionando clientes que no usan el producto. Mi métrica favorita es el NPS, especialmente porque excluye a los detractores tras una segmentación creativa de la base."
];

const empresas = [
  "Stealth Startup", "Y Combinator Alumni", "QuantumAI", "Synergy Tech B2B", "Vanguard Web3",
  "Pied Piper", "Initech", "Globocorp", "Vandelay Industries", "Hooli", "Raviga Capital",
  "Sterling Cooper Digital", "Acme Corp", "Cyberdyne Systems", "Umbrella Health",
  "Weyland Industries", "Massive Dynamic", "Nakatomi Trading Co.",
  "Northwind Holdings", "Helix Ventures", "Apex Capital", "Meridian Group", "Lumen Labs",
  "Catalyst Partners", "Ironclad Solutions", "Bluepeak Industries", "Nexora",
  "Veritas Strategy Group", "Solstice Digital", "Atlas Innovation Hub", "Sentinel Networks",
  "Cobalt Ventures", "Beacon Health Tech", "Vertex Studios", "Helios Energy", "Onyx Security",
  "Zenith Bioworks", "Pinnacle Logistics", "Echelon Capital Partners", "Polaris Robotics",
  "Quanta Solutions", "Stratosphere Cloud", "Forge Technologies", "Lighthouse Analytics"
];

const universidades = [
  "Stanford University", "Harvard Business School", "Massachusetts Institute of Technology",
  "University of Cambridge", "INSEAD", "London Business School", "Wharton School",
  "Universidad de los Andes", "Tecnológico de Monterrey", "Universidad de Buenos Aires",
  "Pontificia Universidad Católica de Chile", "IE Business School", "ESADE Business School",
  "IESE Business School", "Yale School of Management", "Columbia Business School",
  "Berkeley Haas", "Northwestern Kellogg", "University of Oxford", "ETH Zürich",
  "Y Combinator (Alumni)", "Singularity University", "Universidad Adolfo Ibáñez",
  "Universidad Torcuato Di Tella", "Universidad de Navarra", "Universidad de São Paulo",
  "Stanford Online", "MIT Executive Education", "Harvard Online"
];

const carreras = [
  "Master in Business Administration", "Bachelor of Science in Computer Science",
  "Ph.D in Organizational Behavior", "Executive MBA",
  "Master in Digital Transformation", "Master in Strategic Leadership",
  "B.S. in Industrial Engineering", "Master in International Business",
  "Master in Innovation Management", "Master in Data Science",
  "Master in Product Management", "Master in Growth Marketing",
  "Master in Behavioral Economics", "B.A. in Communications",
  "Bachelor in International Relations", "Master in Public Policy",
  "Master in Entrepreneurship", "Diplomado en Liderazgo Consciente",
  "Certificación en Agile Leadership", "Programa Ejecutivo en Transformación Cultural",
  "Master in Cloud Computing", "Master in Cybersecurity Strategy",
  "Master in Sustainable Business", "Master in Design Thinking",
  "Master in Corporate Finance", "B.S. in Information Systems",
  "Master in Human Capital Strategy", "Programa de Alta Dirección",
  "Bachelor of Engineering in Software", "Master in Customer Experience"
];

const proyectosDB = [
  { nombre: "Programa de Transformación Cultural Q3", desc: "Lideré la iniciativa interna para redefinir los valores corporativos. Tras seis meses de talleres, la empresa adoptó cinco nuevos principios estratégicos, idénticos en esencia a los anteriores pero formulados con verbos en infinitivo y acompañados de un manifiesto en formato slide deck." },
  { nombre: "Migración Estratégica a Microservicios", desc: "Coordiné la descomposición de un monolito interno en 240 servicios independientes. La latencia aumentó un 700% y los costos de infraestructura se triplicaron, pero la arquitectura quedó preparada para el crecimiento exponencial que aún no hemos experimentado." },
  { nombre: "Plataforma Interna de Colaboración 360°", desc: "Reemplazo de las 14 herramientas de comunicación existentes por una única solución basada en Notion, Slack, Teams, Confluence y SharePoint, todas integradas vía Zapier. Ningún equipo recuerda dónde guardar nada, pero el ROI proyectado en el slide deck es del 340%." },
  { nombre: "Dashboard Ejecutivo de KPIs Críticos", desc: "Diseñé un panel de control consolidado con 287 indicadores en tiempo real. Lo presentamos en cada board meeting durante 45 segundos y procedemos a tomar decisiones basadas en intuición. Premio interno a la mejor iniciativa data-driven." },
  { nombre: "Implementación de OKRs a Nivel Compañía", desc: "Lideré la adopción del marco OKR. Definimos objetivos trimestrales tan ambiciosos que cumplir el 15% se considera un éxito celebrable en el town hall. El sistema permite reformular el fracaso como aprendizaje orgánico." },
  { nombre: "Programa de Innovación Abierta", desc: "Organicé tres hackathons internos con la participación de más de 200 colaboradores. Las 47 ideas ganadoras fueron archivadas en un repositorio compartido al que nadie tiene acceso desde el mes siguiente al evento." },
  { nombre: "Iniciativa de People Analytics", desc: "Implementé un sistema de monitoreo continuo del engagement basado en métricas de actividad en Slack, calendario y correo. La privacidad fue redefinida internamente como 'transparencia operativa'." },
  { nombre: "Centralización del Knowledge Management", desc: "Tres años consolidando toda la documentación corporativa en un único hub interno. Hoy contamos con 18.000 artículos, ninguno actualizado desde su creación, y los empleados siguen prefiriendo preguntar por DM." },
  { nombre: "Rediseño del Proceso de Onboarding", desc: "Estructuré un programa de incorporación de seis semanas con 142 módulos obligatorios, 38 reuniones uno-a-uno y un examen final certificable. La tasa de finalización antes de la renuncia es del 41%." },
  { nombre: "Transformación Ágil del Equipo de Producto", desc: "Migración de Waterfall a Scrum, posteriormente a SAFe, después a Spotify Model y finalmente a un híbrido propietario llamado 'FlowOps'. El equipo lleva 14 meses sin entregar funcionalidad nueva, pero los ceremoniales son impecables." },
  { nombre: "Estrategia Cloud-First Multi-Region", desc: "Migración de la infraestructura on-premise a AWS, Azure y GCP simultáneamente para evitar vendor lock-in. Resultado: triple lock-in y un equipo de FinOps dedicado a tiempo completo a justificar facturas." },
  { nombre: "Programa de Wellness Corporativo", desc: "Implementación de meditación guiada los lunes a las 6:30 AM, yoga virtual obligatorio y sesiones grupales de gratitud. Las pausas de café fueron eliminadas para optimizar la concentración del talento." },
  { nombre: "Reorganización Estratégica del Talento", desc: "Lideré la reestructuración trimestral del organigrama. Cada empleado cambió de manager tres veces en seis meses para fomentar la adaptabilidad y el cross-functional learning. La rotación voluntaria pasó del 12% al 47%." },
  { nombre: "Iniciativa de Sostenibilidad Corporativa", desc: "Diseñé el primer reporte ESG de la compañía. Para alcanzar las metas, redefinimos 'oficina verde' como 'reducir el papel reciclable a la mitad' y compensamos las emisiones con certificados de árboles plantados en jurisdicciones no verificables." },
  { nombre: "Lanzamiento del Programa de Embajadores Internos", desc: "Cada empleado fue invitado a publicar contenido corporativo en LinkedIn como parte de su evaluación de desempeño trimestral. Los KPIs personales ahora incluyen métricas de engagement individual." },
  { nombre: "Iniciativa de Hybrid Work Excellence", desc: "Diseñé el modelo de trabajo híbrido oficial: tres días de oficina obligatoria, dos días remotos sujetos a aprobación del manager, una reunión semanal presencial obligatoria, dos retrospectivas mensuales presenciales y revisión trimestral del modelo." },
  { nombre: "Programa de Liderazgo Consciente", desc: "Diseñé una academia interna de seis meses donde los managers aprenden a delegar, escuchar activamente y dar feedback empático. Al graduarse reciben un pin y vuelven a su rutina habitual sin cambios observables." },
  { nombre: "Centro de Excelencia en Inteligencia Artificial", desc: "Lideré la creación de un equipo dedicado a explorar casos de uso de IA generativa. Tras 18 meses, el principal logro es un chatbot interno que reformula los emails en tono más positivo antes de enviarlos." },
  { nombre: "Plataforma de Voice of the Employee", desc: "Implementé encuestas anónimas de pulso semanales para escuchar al equipo. Los resultados se discuten trimestralmente en el comité ejecutivo y se archivan sin acciones derivadas. El engagement con la encuesta cayó del 80% al 12% en un año." },
  { nombre: "Iniciativa de Customer Centricity", desc: "Lideré el rediseño completo de la experiencia del cliente, comenzando por colocar la palabra 'cliente' en todos los mission statements de los equipos internos. La satisfacción del cliente real no se midió porque desviaría el enfoque." },
  { nombre: "Programa de Movilidad Interna", desc: "Diseñé un sistema para que los empleados pudieran cambiar de área cada seis meses. La consecuencia inesperada: nadie acumuló suficiente conocimiento como para liderar nada, lo que abrió oportunidades para contratar consultoras externas." },
  { nombre: "Roadmap Estratégico a 5 Años", desc: "Lideré un workshop ejecutivo de tres días para definir la visión a largo plazo. El documento final tiene 84 páginas, fue revisado dos veces y archivado tras el siguiente cambio de CEO seis meses después." },
  { nombre: "Estrategia de Diversidad e Inclusión", desc: "Implementé un comité de D&I compuesto por seis personas similares en background, edad y orientación. Publicamos un reporte anual con cifras agregadas que omiten cuidadosamente las áreas más sensibles del organigrama." },
  { nombre: "Programa de Mentoring Cruzado", desc: "Establecí un programa donde los seniors mentorean a los juniors, los juniors mentorean inversamente a los seniors en herramientas digitales y los managers mentorean a todos. Nadie dispone de tiempo, pero la iniciativa figura en el reporte anual." },
  { nombre: "Iniciativa de Performance Continuous Feedback", desc: "Reemplazo de las evaluaciones anuales por feedback semanal, quincenal y mensual simultáneamente. Los managers dedican el 60% de su tiempo a documentar conversaciones que antes ocupaban una hora al año." },
  { nombre: "Migración Estratégica a Dark Mode", desc: "Lideré el rediseño completo de la interfaz interna para soportar dark mode. El proyecto tomó 14 meses, involucró a 22 ingenieros y fue reportado como un éxito de transformación digital en la newsletter corporativa." },
  { nombre: "Programa de Voluntariado Corporativo", desc: "Diseñé una plataforma interna donde los empleados pueden registrar horas de voluntariado fuera del horario laboral. Las horas se publican en un ranking mensual usado durante las evaluaciones de promoción." },
  { nombre: "Plataforma Interna de Gamificación", desc: "Implementé un sistema de puntos, badges y leaderboards para tareas operativas. Los empleados ahora compiten por completar formularios administrativos. Los aumentos salariales fueron reemplazados por badges digitales canjeables por descuentos en cafetería." },
  { nombre: "Iniciativa de Continuous Learning", desc: "Asigné a cada empleado dos horas semanales obligatorias para autoestudio en plataformas online. Las horas son monitoreadas, reportadas y discutidas en las evaluaciones, aunque nunca se reduce la carga operativa para acomodarlas." },
  { nombre: "Centro de Innovación Corporativa", desc: "Construí un espacio físico con sofás de colores, pizarras de vidrio, máquinas de café especiales y mesas de ping-pong. Las reuniones que antes duraban 30 minutos ahora duran dos horas, pero el espacio aparece en todas las fotos institucionales." }
];

const mensajesGenerar = [
  "Pivotando hacia el éxito...",
  "Sincronizando con el ecosistema...",
  "Optimizando KPIs accionables...",
  "Disrupting industries...",
  "Calibrando el mindset emprendedor...",
  "Negociando con el board...",
  "Levantando ronda Serie A...",
  "Acuñando NFTs sin sentido...",
  "Desplegando microservicios en paint...",
  "Inyectando café al CEO...",
  "Buscando product-market fit..."
];

const mensajesGuardar = [
  "Imprimiendo certificado de visionario...",
  "Subiendo a la nube (literalmente)...",
  "Convirtiendo humo en píxeles...",
  "Renderizando tu legacy corporativo...",
  "Empaquetando tu personal branding..."
];

const random = (arr) => arr[Math.floor(Math.random() * arr.length)];

export default function App() {
  const [perfil, setPerfil] = useState(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState("");
  const profileRef = useRef(null);

  const preloadImage = (src) => new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = resolve;
    img.onerror = resolve;
    img.src = src;
  });

  const generarPerfil = async () => {
    setLoadingMsg(random(mensajesGenerar));
    setIsLoading(true);

    const isMasculino = Math.random() > 0.5;
    const nombres = isMasculino ? nombresMasculinos : nombresFemeninos;
    const generoImg = isMasculino ? 'men' : 'women';
    const numImg = Math.floor(Math.random() * 99) + 1;

    const nombreCompleto = `${nombres[Math.floor(Math.random() * nombres.length)]} ${apellidos[Math.floor(Math.random() * apellidos.length)]}`;
    const cargoHumo = `${roles[Math.floor(Math.random() * roles.length)]} ${tecnologias[Math.floor(Math.random() * tecnologias.length)]} ${titulos[Math.floor(Math.random() * titulos.length)]}`;
    const ubicacion = ubicaciones[Math.floor(Math.random() * ubicaciones.length)];
    const resumen = descripciones[Math.floor(Math.random() * descripciones.length)];
    const empresaActual = empresas[Math.floor(Math.random() * empresas.length)];
    const lemaRandom = lemas[Math.floor(Math.random() * lemas.length)];

    const univ = universidades[Math.floor(Math.random() * universidades.length)];
    const carrera = carreras[Math.floor(Math.random() * carreras.length)];
    const proyecto = proyectosDB[Math.floor(Math.random() * proyectosDB.length)];

    const avatar = `https://images.weserv.nl/?url=randomuser.me/api/portraits/${generoImg}/${numImg}.jpg`;
    const cover = `https://images.weserv.nl/?url=picsum.photos/seed/${Math.floor(Math.random() * 1000)}/800/200`;

    await Promise.all([preloadImage(avatar), preloadImage(cover)]);

    setPerfil({
      nombre: nombreCompleto,
      headline: `${cargoHumo} @ ${empresaActual} | ${lemaRandom} | 🚀`,
      ubicacion: ubicacion,
      contactos: Math.floor(Math.random() * 900) + 100,
      avatar,
      cover,
      resumen: resumen,
      empresa: empresaActual,
      educacion: { univ, carrera },
      proyecto: proyecto
    });
    setIsLoading(false);
  };

  const descargarImagen = async () => {
    if (!profileRef.current) return;
    setLoadingMsg(random(mensajesGuardar));
    setIsCapturing(true);
    await new Promise((r) => setTimeout(r, 100));

    try {
      const dataUrl = await toPng(profileRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: '#000000',
      });
      const link = document.createElement('a');
      link.download = `LinkedIn_${perfil.nombre.replace(/\s+/g, '_')}_Humo.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Error al capturar imagen:", err);
    } finally {
      setIsCapturing(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#000000] text-white flex flex-col items-center justify-center gap-6">
        <div className="w-16 h-16 border-4 border-[#38434f] border-t-[#0a66c2] rounded-full animate-spin"></div>
        <p className="text-[#8c969e] text-sm tracking-wide">{loadingMsg}</p>
      </div>
    );
  }

  if (!perfil) {
    return (
      <div className="relative min-h-screen bg-[#000000] text-[#e9eaec] font-sans overflow-hidden flex flex-col">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(#71b7fb 1px, transparent 1px), linear-gradient(90deg, #71b7fb 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#0a66c2] rounded-full blur-[180px] opacity-20 pointer-events-none" />

        <header className="relative z-10 flex items-center justify-between px-6 md:px-12 py-6">
          <div className="flex items-center gap-3">
            <div className="bg-[#0a66c2] text-white font-bold text-xl rounded shadow-lg shadow-[#0a66c2]/30 w-10 h-10 flex items-center justify-center tracking-tighter">
              in
            </div>
            <span className="font-semibold text-lg tracking-tight">FakeProfile</span>
          </div>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#8c969e] hover:text-white text-sm transition-colors hidden sm:block"
          >
            GitHub →
          </a>
        </header>

        <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 h-8 rounded-full bg-[#0a66c2]/10 border border-[#0a66c2]/30 text-[#71b7fb] text-xs font-semibold mb-8 tracking-wide uppercase">
            <span className="w-1.5 h-1.5 bg-[#71b7fb] rounded-full animate-pulse"></span>
            Powered by humo corporativo
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-[1.05] tracking-tight max-w-4xl">
            Tu próximo{" "}
            <span className="bg-gradient-to-r from-[#71b7fb] to-[#0a66c2] bg-clip-text text-transparent">
              CEO visionario
            </span>
            <br />
            está a un click.
          </h1>

          <p className="text-[#8c969e] max-w-2xl mb-10 text-lg md:text-xl leading-relaxed">
            Genera perfiles imposibles de LinkedIn con cargos inflados, lemas
            motivacionales y proyectos que jamás pasarían un code review.
            Comparte el resultado y deja que tus contactos adivinen si es real.
          </p>

          <button
            onClick={generarPerfil}
            className="group relative bg-[#0a66c2] hover:bg-[#0a66c2]/90 text-white font-semibold px-10 h-14 rounded-full transition-all text-lg shadow-[0_0_60px_rgba(10,102,194,0.5)] hover:shadow-[0_0_80px_rgba(10,102,194,0.8)] hover:scale-[1.03]"
          >
            <span className="inline-flex items-center gap-2">
              Generar mi perfil
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </span>
          </button>

          <div className="grid grid-cols-3 gap-8 md:gap-16 mt-16 max-w-2xl w-full">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white">3.2B+</div>
              <div className="text-xs md:text-sm text-[#8c969e] mt-1">Combinaciones únicas</div>
            </div>
            <div className="text-center border-x border-[#38434f]">
              <div className="text-3xl md:text-4xl font-bold text-white">0%</div>
              <div className="text-xs md:text-sm text-[#8c969e] mt-1">Perfiles reales</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white">100%</div>
              <div className="text-xs md:text-sm text-[#8c969e] mt-1">Sinergias activadas</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-12 max-w-2xl">
            {["Cargos absurdos", "Lemas motivacionales", "Proyectos imposibles", "Universidades top", "Avatares random", "Descarga PNG"].map((f) => (
              <span key={f} className="px-3 h-7 inline-flex items-center rounded-full bg-[#1d2226] border border-[#38434f] text-xs text-[#8c969e]">
                {f}
              </span>
            ))}
          </div>
        </main>

        <footer className="relative z-10 text-center text-[#8c969e] text-xs py-6 px-6">
          Hecho con <span className="text-[#71b7fb]">café</span> y demasiadas reuniones que pudieron ser un email.
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#000000] text-[#e9eaec] font-sans pb-10">
      {isCapturing && (
        <div className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex flex-col items-center justify-center gap-6 pointer-events-none">
          <div className="w-16 h-16 border-4 border-[#38434f] border-t-[#0a66c2] rounded-full animate-spin"></div>
          <p className="text-[#e9eaec] text-base tracking-wide">{loadingMsg}</p>
        </div>
      )}

      <nav className="sticky top-0 z-50 bg-[#1d2226] border-b border-[#38434f] px-4 md:px-8 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-[#0a66c2] text-white font-bold text-2xl p-0.5 rounded shadow-sm w-9 h-9 flex items-center justify-center tracking-tighter">
            in
          </div>
          <div className="relative hidden md:block ml-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#e9eaec] w-4 h-4" />
            <input
              type="text"
              placeholder="Buscar"
              className="bg-[#38434f] text-[#e9eaec] placeholder-[#e9eaec]/70 text-sm rounded-md pl-10 pr-4 py-1.5 focus:outline-none focus:w-64 transition-all w-56"
            />
          </div>
        </div>

        <div className="flex items-center gap-6 text-[#8c969e]">
          <NavItem icon={<Home className="w-6 h-6" />} text="Inicio" active />
          <NavItem icon={<Users className="w-6 h-6" />} text="Mi red" badge="1" />
          <NavItem icon={<Briefcase className="w-6 h-6" />} text="Empleos" />
          <NavItem icon={<MessageSquare className="w-6 h-6" />} text="Mensajes" />
          <NavItem icon={<Bell className="w-6 h-6" />} text="Notificaciones" />
          <div className="hidden md:flex flex-col items-center cursor-pointer border-l border-[#38434f] pl-6 ml-2">
            <Grid className="w-6 h-6" />
            <span className="text-[10px] mt-1 flex items-center">Para negocios</span>
          </div>
        </div>
      </nav>

      <main ref={profileRef} className="max-w-[1128px] mx-auto mt-6 px-0 md:px-4 grid grid-cols-1 md:grid-cols-4 gap-6 pb-10">

        <div className="md:col-span-3 space-y-4">

          <div className="bg-[#1d2226] rounded-lg border border-[#38434f] overflow-hidden relative">

            <div className="h-48 w-full bg-[#38434f] relative">
              <img src={perfil.cover} crossOrigin="anonymous" alt="Cover" className="w-full h-full object-cover" />
              <button className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 p-2 rounded-full backdrop-blur-sm transition-colors">
                <Pencil className="w-5 h-5 text-white" />
              </button>
            </div>

            <div className="px-6 pb-6 relative">
              <div className="absolute -top-24 left-6">
                <img
                  src={perfil.avatar}
                  crossOrigin="anonymous"
                  alt={perfil.nombre}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(perfil.nombre)}&backgroundType=gradientLinear`;
                  }}
                  className="w-40 h-40 rounded-full border-4 border-[#1d2226] object-cover bg-[#1d2226]"
                />
              </div>

              <div className="flex justify-end pt-4">
                <button className="p-2 hover:bg-[#38434f] rounded-full transition-colors text-[#8c969e] hover:text-[#e9eaec]">
                  <Pencil className="w-6 h-6" />
                </button>
              </div>

              <div className="mt-2">
                <h1 className="text-2xl font-semibold flex items-center gap-2">
                  {perfil.nombre}
                  <span className="text-[#8c969e]"><CheckCircle2 className="w-5 h-5" /></span>
                </h1>
                <p className="text-[17px] mt-1 w-3/4 leading-snug">
                  {perfil.headline}
                </p>

                <div className="text-sm text-[#8c969e] mt-2 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                  <span>{perfil.ubicacion}</span>
                  <span className="hidden sm:inline">·</span>
                  <a href="#" className="text-[#71b7fb] hover:underline font-semibold font-sans">Información de contacto</a>
                </div>

                <div className="mt-2">
                  <a href="#" className="text-[#71b7fb] hover:underline text-sm font-semibold flex items-center gap-1">
                    My website <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="mt-2">
                  <a href="#" className="text-[#71b7fb] hover:underline text-sm font-semibold">
                    {perfil.contactos}+ contactos
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-2 mt-4">
                  <div className="bg-[#71b7fb] text-[#1d2226] font-semibold px-4 h-8 rounded-full hover:bg-[#8ec7fb] transition-colors inline-flex items-center justify-center cursor-pointer">
                    Tengo interés en...
                  </div>
                  <div className="border border-[#71b7fb] text-[#71b7fb] font-semibold px-4 h-8 rounded-full hover:bg-[#71b7fb]/10 transition-colors inline-flex items-center justify-center cursor-pointer">
                    Añadir sección
                  </div>

                  {!isCapturing && (
                    <>
                      <button
                        onClick={generarPerfil}
                        className="border border-[#e9eaec] text-[#e9eaec] font-semibold px-4 h-8 rounded-full hover:bg-[#e9eaec]/10 transition-colors flex items-center gap-2 shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:border-[2px] hover:py-[5px] hover:px-[15px]"
                      >
                        Generar Humo 💨
                      </button>
                      <button
                        onClick={descargarImagen}
                        className="border border-[#e9eaec] text-[#e9eaec] font-semibold px-4 h-8 rounded-full hover:bg-[#e9eaec]/10 transition-colors hover:border-[2px] hover:py-[5px] hover:px-[15px]"
                      >
                        Guardar 📸
                      </button>
                    </>
                  )}

                  <button className="border border-[#8c969e] text-[#e9eaec] p-1.5 rounded-full hover:bg-[#38434f] transition-colors hover:border-[2px] hover:p-[5px]">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-6">
                <div className="border border-[#38434f] rounded-lg p-3 relative bg-[#1d2226] hover:bg-[#38434f]/50 cursor-pointer transition-colors">
                  <button className="absolute top-2 right-2 text-[#8c969e] hover:text-[#e9eaec]"><X className="w-4 h-4" /></button>
                  <p className="text-sm font-semibold mb-1 w-[90%]">Muestra a los técnicos de selección que estás buscando empleo y controla quién puede verlo.</p>
                  <a href="#" className="text-[#71b7fb] hover:underline text-sm font-semibold">Comenzar</a>
                </div>
                <div className="border border-[#38434f] rounded-lg p-3 relative bg-[#1d2226] hover:bg-[#38434f]/50 cursor-pointer transition-colors">
                  <button className="absolute top-2 right-2 text-[#8c969e] hover:text-[#e9eaec]"><X className="w-4 h-4" /></button>
                  <p className="text-sm font-semibold mb-1 w-[90%]">Comparte que estás buscando personal y atrae a candidatos cualificados.</p>
                  <a href="#" className="text-[#71b7fb] hover:underline text-sm font-semibold">Comenzar</a>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#1d2226] rounded-lg border border-[#38434f] p-6">
            <h2 className="text-xl font-semibold">Sugerencias para ti</h2>
            <p className="text-[#8c969e] text-sm flex items-center gap-1 mt-1"><Eye className="w-4 h-4" /> Solo para ti</p>

            <div className="mt-4 border border-[#38434f] rounded-lg p-4 relative bg-[#1d2226]">
              <button className="absolute top-3 right-3 text-[#8c969e] hover:text-[#e9eaec]"><X className="w-5 h-5" /></button>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#71b7fb] to-[#0a66c2] rounded-md shrink-0 opacity-80 flex items-center justify-center">
                  <Grid className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-[17px]">Añade proyectos que validen tu seniority</h3>
                  <p className="text-sm text-[#8c969e] mt-1 leading-snug">
                    Muestra a los técnicos de selección cómo has orquestado soluciones cloud-native. Destaca tu impacto métrico en el ecosistema.
                  </p>
                  <div className="mt-3 border border-[#e9eaec] text-[#e9eaec] font-semibold px-4 h-8 rounded-full hover:bg-[#38434f] transition-colors text-sm inline-flex items-center justify-center cursor-pointer">
                    Añadir proyectos
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#1d2226] rounded-lg border border-[#38434f] p-6 relative">
            <h2 className="text-xl font-semibold mb-3">Acerca de</h2>
            <button className="absolute top-5 right-5 hover:bg-[#38434f] p-2 rounded-full transition-colors text-[#8c969e] hover:text-[#e9eaec]">
              <Pencil className="w-6 h-6" />
            </button>
            <p className="text-[15px] leading-relaxed text-[#e9eaec]">
              {perfil.resumen}
            </p>
          </div>

          <div className="bg-[#1d2226] rounded-lg border border-[#38434f] p-6 relative">
            <h2 className="text-xl font-semibold mb-4">Experiencia</h2>
            <div className="absolute top-4 right-4 flex gap-2">
              <button className="hover:bg-[#38434f] p-2 rounded-full transition-colors text-[#8c969e] hover:text-[#e9eaec]">
                <Plus className="w-6 h-6" />
              </button>
              <button className="hover:bg-[#38434f] p-2 rounded-full transition-colors text-[#8c969e] hover:text-[#e9eaec]">
                <Pencil className="w-6 h-6" />
              </button>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-[#38434f] rounded-sm shrink-0 flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-[#8c969e]" />
              </div>
              <div className="pb-4 border-b border-[#38434f] w-full border-none">
                <h3 className="font-semibold text-[17px]">{perfil.headline.split(' @ ')[0]}</h3>
                <p className="text-[15px]">{perfil.empresa} · Jornada completa</p>
                <p className="text-sm text-[#8c969e] mt-1">Ene. 2021 - Actualidad · 3 años 4 meses</p>
                <p className="text-sm text-[#8c969e]">{perfil.ubicacion}</p>
                <p className="text-[15px] mt-3 leading-relaxed">
                  Liderando la transición de arquitecturas monolíticas hacia ecosistemas serverless orientados a eventos. Redujimos la latencia del TTI en un 0.4% utilizando Rust y WebAssembly en el edge, generando un impacto transversal en los KPIs del Q3.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#1d2226] rounded-lg border border-[#38434f] p-6 relative">
            <h2 className="text-xl font-semibold mb-4">Educación</h2>
            <div className="absolute top-4 right-4 flex gap-2">
              <button className="hover:bg-[#38434f] p-2 rounded-full transition-colors text-[#8c969e] hover:text-[#e9eaec]">
                <Plus className="w-6 h-6" />
              </button>
              <button className="hover:bg-[#38434f] p-2 rounded-full transition-colors text-[#8c969e] hover:text-[#e9eaec]">
                <Pencil className="w-6 h-6" />
              </button>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-[#38434f] rounded-sm shrink-0 flex items-center justify-center">
                <GraduationCap className="w-7 h-7 text-[#8c969e]" />
              </div>
              <div className="w-full">
                <h3 className="font-semibold text-[17px]">{perfil.educacion.univ}</h3>
                <p className="text-[15px]">{perfil.educacion.carrera}</p>
                <p className="text-sm text-[#8c969e] mt-1">2018 - 2020</p>
              </div>
            </div>
          </div>

          <div className="bg-[#1d2226] rounded-lg border border-[#38434f] p-6 relative">
            <h2 className="text-xl font-semibold mb-4">Proyectos</h2>
            <div className="absolute top-4 right-4 flex gap-2">
              <button className="hover:bg-[#38434f] p-2 rounded-full transition-colors text-[#8c969e] hover:text-[#e9eaec]">
                <Plus className="w-6 h-6" />
              </button>
              <button className="hover:bg-[#38434f] p-2 rounded-full transition-colors text-[#8c969e] hover:text-[#e9eaec]">
                <Pencil className="w-6 h-6" />
              </button>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-[#38434f] rounded-sm shrink-0 flex items-center justify-center">
                <FolderGit2 className="w-6 h-6 text-[#8c969e]" />
              </div>
              <div className="w-full">
                <h3 className="font-semibold text-[17px]">{perfil.proyecto.nombre}</h3>
                <p className="text-sm text-[#8c969e] mt-1">Ene. 2022 - Actualidad</p>
                <p className="text-[15px] mt-3 leading-relaxed">
                  {perfil.proyecto.desc}
                </p>
                <div className="mt-4 border border-[#8c969e] text-[#e9eaec] font-semibold px-4 h-8 rounded-full hover:bg-[#38434f] transition-colors text-sm inline-flex items-center justify-center cursor-pointer">
                  Mostrar credencial
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="hidden md:block col-span-1 space-y-4">
          <div className="bg-[#1d2226] rounded-lg border border-[#38434f] p-4">
            <div className="flex justify-between items-center mb-3">
              <h2 className="font-semibold text-[15px]">Idioma del perfil</h2>
              <button className="text-[#8c969e] hover:bg-[#38434f] p-1.5 rounded-full"><Pencil className="w-5 h-5" /></button>
            </div>
            <p className="text-sm text-[#8c969e]">Español</p>
            <hr className="border-[#38434f] my-4" />
            <div className="flex justify-between items-center mb-3">
              <h2 className="font-semibold text-[15px]">URL pública y perfil</h2>
              <button className="text-[#8c969e] hover:bg-[#38434f] p-1.5 rounded-full"><Pencil className="w-5 h-5" /></button>
            </div>
            <p className="text-sm text-[#8c969e] break-all">www.linkedin.com/in/{perfil.nombre.toLowerCase().replace(' ', '')}-visionary</p>
          </div>

          <div className="bg-[#1d2226] rounded-lg border border-[#38434f] p-4 text-center sticky top-20">
            <p className="text-xs text-[#8c969e] text-right mb-2">Promocionado · · ·</p>
            <p className="text-sm text-[#8c969e] mb-3">Escala tu startup al siguiente nivel de funding.</p>
            <div className="flex justify-center items-center gap-3 mb-4">
              <img
                src={perfil.avatar}
                crossOrigin="anonymous"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(perfil.nombre)}&backgroundType=gradientLinear`;
                }}
                className="w-12 h-12 rounded-full border border-[#38434f]"
                alt="You"
              />
              <div className="w-12 h-12 bg-[#0a66c2] text-white font-bold flex items-center justify-center rounded-sm">VC</div>
            </div>
            <p className="text-[15px] leading-snug">
              {perfil.nombre.split(' ')[0]}, descubre cómo liderar la tracción B2B con nuestra masterclass en Growth Loops.
            </p>
            <div className="mt-4 border border-[#71b7fb] text-[#71b7fb] font-semibold px-4 h-8 rounded-full w-full hover:bg-[#71b7fb]/10 transition-colors text-sm inline-flex items-center justify-center cursor-pointer">
              Saber más
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}

function NavItem({ icon, text, active, badge }) {
  return (
    <div className={`flex flex-col items-center cursor-pointer min-w-[60px] relative ${active ? 'text-[#e9eaec]' : 'hover:text-[#e9eaec]'}`}>
      <div className="relative">
        {icon}
        {badge && (
          <span className="absolute -top-1 -right-1 bg-[#cc1016] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-[#1d2226]">
            {badge}
          </span>
        )}
      </div>
      <span className="text-[12px] mt-1 hidden md:block">{text}</span>
      {active && <div className="absolute -bottom-[17px] left-0 w-full h-[2px] bg-[#e9eaec]"></div>}
    </div>
  );
}
