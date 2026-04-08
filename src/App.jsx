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
  "Especialista en Customer Success con 15 años de experiencia gestionando clientes que no usan el producto. Mi métrica favorita es el NPS, especialmente porque excluye a los detractores tras una segmentación creativa de la base.",
  "Junior Full Stack Developer con más de 20 años de experiencia comprobable en React, Vue, Angular, Svelte, Solid, Qwik, Astro, Next, Nuxt, Remix y otros 30 frameworks que aún no han salido al público. Disponible para trabajar gratis en grandes empresas a cambio de exposición y aprendizaje continuo.",
  "Recién egresado con dominio nativo de 47 tecnologías, certificado en cinco clouds simultáneamente y autor de tres libros de arquitectura distribuida. Busco mi primera oportunidad laboral por un salario simbólico para demostrar pasión y compromiso real con el ecosistema tech.",
  "Self-taught developer con 8 años de experiencia en producción habiendo cumplido recientemente los 22. Domino el stack completo de moda y los tres anteriores. Entrego features los sábados a las 3 AM porque es cuando rinde mi creatividad.",
  "Senior Software Engineer con 12 años usando frameworks que tienen 4 años de existencia. Me especializo en migrar proyectos estables hacia arquitecturas experimentales para mantenerme alineado con las últimas tendencias del Hacker News frontpage.",
  "Backend Engineer especializado en sistemas de baja latencia. He optimizado el tiempo de respuesta de un endpoint interno de 200ms a 198ms tras seis meses de refactoring, cuatro reescrituras totales y dos cambios de lenguaje de programación.",
  "Frontend Engineer obsesionado con la pixel perfection. Implementé un sistema de design tokens propietario con 1.200 variables CSS para una página de aterrizaje con tres botones. La migración del equipo aún no ha sido completada.",
  "DevOps Engineer responsable de la pipeline de CI/CD corporativa. Cada deploy a producción requiere actualmente la aprobación manual de seis personas, tres scripts personalizados, dos integraciones de terceros y un ritual con velas aromáticas los viernes por la tarde.",
  "Cloud Architect Certified Professional. Diseñé una arquitectura multi-cloud activa-activa con failover automático entre cinco regiones para alojar la página de contacto de la empresa. La factura mensual cubre cómodamente mi salario y el del equipo de FinOps que la audita.",
  "Mobile Developer especializado en React Native, Flutter, Kotlin Multiplatform, Swift, Java nativo y Cordova. Reescribí la misma app de calculadora interna seis veces en cuatro años para evaluar cuál tecnología ofrecía mejor developer experience. Ninguna llegó a producción.",
  "Data Scientist con maestría en Machine Learning aplicado. Mantengo en producción 14 modelos predictivos cuyos resultados son revisados por el equipo de negocio antes de tomar decisiones basadas en intuición. La precisión del modelo es del 94%, la del intuición del 51%.",
  "QA Engineer con foco en calidad end-to-end. Documenté 3.400 bugs en el último año, de los cuales 12 fueron priorizados por el Product Owner y 2 llegaron a corregirse antes del cierre del sprint. Mi tasa de descubrimiento se mantiene constante.",
  "Product Manager senior con experiencia liderando squads multidisciplinarios. Mi rutina diaria consiste en 14 reuniones de 30 minutos donde los equipos me explican el contexto técnico que olvido al entrar a la siguiente reunión. Soy un puente humano entre desconocidos.",
  "UX Designer con foco en design systems escalables. Diseñé 17 variantes del mismo botón primario en Figma, todas aprobadas por el comité de diseño y ninguna implementada en producción. Mi portfolio de Dribbble está actualizado, mi código no.",
  "Growth Hacker con experiencia en B2B SaaS. He generado pipeline cualificado mediante una combinación de cold outreach, ABM, content marketing y compra masiva de seguidores en LinkedIn. El CAC es alto pero las métricas del dashboard ejecutivo se ven impecables.",
  "SEO Specialist con dominio de Google Search Console, Ahrefs y SEMrush. Mi enfoque consiste en publicar 40 artículos mensuales generados por IA, cada uno optimizado para una long-tail keyword distinta. El tráfico orgánico ha crecido un 800% en sesiones de 3 segundos.",
  "Solutions Architect con experiencia integrando sistemas legacy con APIs modernas. Mi mayor logro fue conectar un AS/400 de 1996 con una arquitectura serverless a través de siete capas de middleware, dos service buses y un archivo CSV intermedio que se actualiza por FTP cada hora.",
  "Cybersecurity Specialist certificado en CISSP, CEH, OSCP y otras 12 siglas que el equipo de RRHH no entiende pero pondera positivamente. Mi recomendación principal de seguridad sigue siendo cambiar la contraseña del admin, ignorada por la dirección desde 2021.",
  "Site Reliability Engineer responsable del 99.99% de uptime. Logré la métrica redefiniendo 'downtime' como cualquier interrupción superior a 60 minutos consecutivos. Los incidentes de menor duración se clasifican internamente como 'comportamiento esperado del sistema'.",
  "Tech Lead de un equipo de 12 ingenieros. Dedico el 80% de mi tiempo a reuniones de alineación, el 15% a revisar PRs sin contexto y el 5% restante a explicar a stakeholders por qué nada está terminado. Ya no recuerdo cómo se escribe código.",
  "Engineering Manager reconvertido a partir de un perfil técnico hace 6 meses. Mi nueva responsabilidad es proteger al equipo de las distracciones organizacionales, lo que cumplo participando personalmente en todas las distracciones organizacionales para informarles después.",
  "Blockchain Developer con experiencia desde 2017. He desplegado smart contracts en 14 blockchains distintas, todas elegidas durante el ciclo de hype correspondiente. Mi cartera personal es prueba viviente de la volatilidad del mercado y de mi capacidad analítica.",
  "AI Engineer con foco en LLMs. Mi día a día consiste en probar prompts en distintos modelos generativos para encontrar el que produzca el output deseado, copiarlo a un archivo de configuración y presentarlo en el siguiente all-hands como innovación propietaria.",
  "Database Administrator de un cluster PostgreSQL crítico. Llevo 11 años postergando la migración a la versión más reciente porque cada upgrade rompe alguna funcionalidad indocumentada que solo yo conozco. Mi indispensabilidad es mi mejor estrategia de retención.",
  "Junior Developer con tres años de experiencia laboral, ocho años en proyectos personales, doce años haciendo tutoriales y desde siempre apasionado del código. Busco posición Senior con salario de Junior porque entiendo que el aprendizaje es la verdadera compensación a largo plazo.",
  "Open Source Contributor con commits en más de 200 repositorios. La mayoría son correcciones de typos en READMEs, pero figuran en mi GitHub como aportes a proyectos relevantes del ecosistema. Recientemente actualicé la versión de Lodash en seis librerías abandonadas."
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

const experienciasDB = [
  "Liderando la transición de arquitecturas monolíticas hacia ecosistemas serverless orientados a eventos. Redujimos la latencia del TTI en un 0.4% utilizando Rust y WebAssembly en el edge, generando un impacto transversal en los KPIs del Q3.",
  "Responsable de la estrategia de innovación corporativa. Coordino comités multidisciplinarios para identificar oportunidades emergentes en mercados sin demanda probada y archivar las conclusiones en un repositorio compartido al que nadie tiene acceso de lectura.",
  "Lidero un equipo distribuido de 32 personas en seis zonas horarias. Mi enfoque consiste en mantener reuniones simultáneas en tres husos horarios para asegurar que ningún colaborador descanse el mismo día que el resto del equipo.",
  "A cargo de la transformación cultural de la organización. Implementé un nuevo set de valores corporativos formulados en inglés, una guía de comportamiento esperado de 142 páginas y mesas de ping-pong en cada planta del edificio.",
  "Diseño e implementación de la estrategia data-driven de la unidad. Tomamos decisiones rigurosamente basadas en datos siempre que esos datos respalden la intuición previa del comité ejecutivo. Caso de éxito reconocido en la newsletter interna.",
  "Liderazgo del programa de Continuous Performance Feedback. Reemplazamos las evaluaciones anuales por revisiones semanales documentadas en una plantilla propietaria de 27 campos obligatorios. La productividad operativa se ajustó proporcionalmente.",
  "Responsable de la migración estratégica a una arquitectura cloud-native multi-region en AWS, Azure y GCP simultáneamente. Triplicamos la factura mensual de infraestructura para alojar una landing page de tres secciones, alineada con la visión long-term de la compañía.",
  "Lidero la iniciativa de Wellness Corporativo. Implementé sesiones obligatorias de meditación los lunes a las 6:30 AM y eliminé las pausas de café para optimizar la concentración profunda. El NPS interno descendió pero el OKR de bienestar quedó cumplido.",
  "Owner del programa de adopción de IA generativa en la organización. Tras 14 meses, el principal entregable es un chatbot interno que reformula los emails en tono más positivo antes de enviarlos al destinatario.",
  "A cargo de la gobernanza de microservicios. Diseñé un modelo de ownership descentralizado donde cada equipo es responsable de sus servicios, sus dependencias y de averiguar quién mantiene los servicios que dejaron de tener equipo.",
  "Lidero el área de Customer Centricity. Mi mayor logro ha sido incorporar la palabra 'cliente' en los mission statements de los 47 equipos internos. La satisfacción del cliente real no se ha medido para no desviar el enfoque.",
  "Responsable de la estrategia de Hybrid Work. Diseñé el modelo oficial: tres días presenciales obligatorios, dos remotos sujetos a aprobación del manager y una reunión semanal de oficina obligatoria los viernes a las 5 PM.",
  "Lidero la transformación del área de People Operations. Implementé encuestas de pulso semanales cuyos resultados se discuten trimestralmente en comité ejecutivo y se archivan sin acciones derivadas. El engagement con la encuesta cayó del 80% al 12%.",
  "Diseño y ejecución del roadmap estratégico a cinco años. El documento final tiene 84 páginas, fue revisado dos veces y archivado tras el siguiente cambio de CEO. Mi rol fue posteriormente expandido para liderar el siguiente roadmap.",
  "Responsable de la operación global de un portfolio de productos B2B SaaS. Consolidé 14 herramientas de comunicación interna en una única solución basada en Notion, Slack, Teams, Confluence y SharePoint integradas vía Zapier.",
  "Liderazgo end-to-end de la estrategia ESG corporativa. Redefinimos 'oficina verde' como reducir el papel reciclable a la mitad y compensamos las emisiones con certificados de árboles plantados en jurisdicciones no verificables externamente.",
  "Responsable del rediseño completo del proceso de onboarding. Estructuré un programa de seis semanas con 142 módulos obligatorios y un examen final certificable. La tasa de finalización antes de la primera renuncia es del 41%.",
  "Owner del Centro de Excelencia en Inteligencia Artificial de la compañía. Lidero un equipo dedicado a explorar casos de uso, evaluar proveedores, asistir a conferencias del sector y producir informes que ningún C-Level ha terminado de leer.",
  "Lidero la estrategia de Digital Transformation. Mi enfoque combina design thinking, growth hacking y reuniones a las 7 AM. Convencí al board de invertir en blockchain en 2021, en NFTs en 2022 y en IA generativa en 2023, en orden cronológico.",
  "A cargo de la implementación del marco SAFe a escala organizacional. Generamos 14 nuevos roles de coordinación y redujimos la velocity del equipo en un 60%, todo según el plan original presentado al comité de dirección."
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

const anunciosTitulo = [
  "Escala tu startup al siguiente nivel de funding.",
  "Lleva tu liderazgo a la próxima dimensión ejecutiva.",
  "Descubre el playbook secreto del hipercrecimiento.",
  "Conecta con los founders más influyentes del ecosistema.",
  "Domina la nueva era del management aumentado por IA.",
  "Transforma tu carrera con metodologías Fortune 500.",
  "Únete al círculo privado de los top performers globales.",
  "Aprende a vender humo como los grandes consultores."
];

const anunciosCuerpo = [
  "descubre cómo liderar la tracción B2B con nuestra masterclass en Growth Loops.",
  "accede al programa exclusivo de mentoring con ex-VPs de Fortune 500.",
  "aprende a estructurar tu Series A en menos de 6 meses con nuestro framework propietario.",
  "domina el arte del Executive Storytelling con nuestro bootcamp intensivo de fin de semana.",
  "potencia tu personal brand con nuestra metodología de Thought Leadership al estilo Silicon Valley.",
  "conviértete en un Fractional CXO certificado en menos de 90 días.",
  "transforma tu LinkedIn en una máquina de generar inbound deals con nuestro programa premium.",
  "descubre cómo aplicar OKRs y design thinking en tu próxima reorganización trimestral."
];

const sufijosUrl = [
  "visionary", "leader", "founder", "mba", "strategist", "executive",
  "advisor", "global", "official", "pro", "expert", "innovator", "ceo"
];

const meses = ["Ene.", "Feb.", "Mar.", "Abr.", "May.", "Jun.", "Jul.", "Ago.", "Sep.", "Oct.", "Nov.", "Dic."];

const random = (arr) => arr[Math.floor(Math.random() * arr.length)];

const generarRangoExperiencia = () => {
  const añosAtras = Math.floor(Math.random() * 7) + 1;
  const mesAtras = Math.floor(Math.random() * 12);
  const ahora = new Date();
  const inicio = new Date(ahora.getFullYear() - añosAtras, mesAtras, 1);
  const totalMeses = (ahora.getFullYear() - inicio.getFullYear()) * 12 + (ahora.getMonth() - inicio.getMonth());
  const años = Math.floor(totalMeses / 12);
  const mesesRest = totalMeses % 12;
  const partes = [];
  if (años > 0) partes.push(`${años} año${años !== 1 ? "s" : ""}`);
  if (mesesRest > 0) partes.push(`${mesesRest} mes${mesesRest !== 1 ? "es" : ""}`);
  const duracion = partes.join(" ") || "1 mes";
  return `${meses[inicio.getMonth()]} ${inicio.getFullYear()} - Actualidad · ${duracion}`;
};

const generarRangoEducacion = () => {
  const fin = 2008 + Math.floor(Math.random() * 15);
  const inicio = fin - (Math.floor(Math.random() * 4) + 2);
  return `${inicio} - ${fin}`;
};

const generarFechaProyecto = () => {
  const añosAtras = Math.floor(Math.random() * 4) + 1;
  const mesAtras = Math.floor(Math.random() * 12);
  const ahora = new Date();
  const inicio = new Date(ahora.getFullYear() - añosAtras, mesAtras, 1);
  return `${meses[inicio.getMonth()]} ${inicio.getFullYear()} - Actualidad`;
};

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
    const experiencia = experienciasDB[Math.floor(Math.random() * experienciasDB.length)];
    const fechasExperiencia = generarRangoExperiencia();
    const fechasEducacion = generarRangoEducacion();
    const fechaProyecto = generarFechaProyecto();
    const adTitulo = random(anunciosTitulo);
    const adCuerpo = random(anunciosCuerpo);
    const sufijoUrl = random(sufijosUrl);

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
      educacion: { univ, carrera, fechas: fechasEducacion },
      proyecto: { ...proyecto, fecha: fechaProyecto },
      experiencia,
      fechasExperiencia,
      ad: { titulo: adTitulo, cuerpo: adCuerpo },
      sufijoUrl
    });
    setIsLoading(false);
  };

  const descargarImagen = async () => {
    if (!profileRef.current) return;
    setLoadingMsg(random(mensajesGuardar));
    setIsCapturing(true);
    await new Promise((r) => setTimeout(r, 100));

    try {
      const node = profileRef.current;
      const width = node.scrollWidth;
      const height = node.scrollHeight;
      const dataUrl = await toPng(node, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: '#000000',
        width,
        height,
        canvasWidth: width,
        canvasHeight: height,
        style: {
          transform: 'none',
          margin: '0',
          maxWidth: 'none',
        },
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
      <div className="min-h-screen bg-[#000000] text-[#e9eaec] font-sans flex flex-col">
        <header className="border-b border-[#38434f]">
          <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-[#0a66c2] text-white font-bold text-base rounded w-8 h-8 flex items-center justify-center tracking-tighter">
                in
              </div>
              <span className="font-semibold">FakeProfile</span>
            </div>
            <nav className="flex items-center gap-1">
              <a
                href="https://github.com/JuansesDev/FakeProfile"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center px-4 h-9 text-sm text-[#8c969e] hover:text-white hover:bg-[#1d2226] rounded-full transition-colors"
              >
                GitHub
              </a>
              <button
                onClick={generarPerfil}
                className="px-5 h-9 text-sm font-semibold text-[#71b7fb] border border-[#71b7fb] rounded-full hover:bg-[#71b7fb]/10 transition-colors"
              >
                Empezar
              </button>
            </nav>
          </div>
        </header>

        <main className="flex-1 flex items-center">
          <div className="max-w-6xl mx-auto px-6 py-12 md:py-20 grid md:grid-cols-5 gap-10 md:gap-12 items-center w-full">
            <div className="md:col-span-3">
              <h1 className="text-4xl md:text-5xl lg:text-[56px] text-[#dcc28c] font-light leading-[1.1] mb-8 max-w-xl">
                Te damos la bienvenida a tu próximo perfil corporativo.
              </h1>
              <p className="text-[#8c969e] text-base md:text-lg leading-relaxed max-w-md mb-8">
                Generador de perfiles parodia de LinkedIn. Cargos absurdos,
                lemas motivacionales y proyectos que suenan reales hasta que
                los lees con atención.
              </p>
              <button
                onClick={generarPerfil}
                className="bg-[#0a66c2] hover:bg-[#0a66c2]/90 text-white font-semibold px-8 h-12 rounded-full text-base transition-colors"
              >
                Generar perfil
              </button>
              <p className="text-[#8c969e] text-sm mt-6 max-w-md">
                Todos los perfiles son inventados. Si quieres aportar nuevas
                descripciones o proyectos, los PRs son bienvenidos en{" "}
                <a
                  href="https://github.com/JuansesDev/FakeProfile"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#71b7fb] hover:underline"
                >
                  el repo
                </a>
                .
              </p>
            </div>

            <div className="md:col-span-2 hidden md:block">
              <div className="bg-[#1d2226] border border-[#38434f] rounded-lg overflow-hidden shadow-2xl">
                <div className="h-20 bg-gradient-to-br from-[#0a66c2] via-[#38434f] to-[#1d2226]"></div>
                <div className="px-5 pb-5">
                  <div className="w-20 h-20 rounded-full bg-[#38434f] border-4 border-[#1d2226] -mt-10 mb-3 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-[#1d2226]"></div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-3 bg-[#38434f] rounded w-2/3"></div>
                    <div className="h-2 bg-[#38434f] rounded w-full"></div>
                    <div className="h-2 bg-[#38434f] rounded w-5/6"></div>
                  </div>
                  <div className="flex items-center gap-2 mt-3 text-[10px] text-[#8c969e]">
                    <span>500+ contactos</span>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <div className="h-7 px-3 bg-[#71b7fb]/20 border border-[#71b7fb]/40 rounded-full flex items-center">
                      <div className="h-2 w-12 bg-[#71b7fb]/60 rounded"></div>
                    </div>
                    <div className="h-7 px-3 bg-[#38434f] rounded-full flex items-center">
                      <div className="h-2 w-10 bg-[#8c969e] rounded"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        <footer className="border-t border-[#38434f] py-5 px-6">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#8c969e]">
            <p>Sátira al ecosistema corporativo de LinkedIn.</p>
            <p>
              Hecho por{" "}
              <a
                href="https://github.com/JuansesDev"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#71b7fb] hover:underline"
              >
                @JuansesDev
              </a>
            </p>
          </div>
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
                <p className="text-sm text-[#8c969e] mt-1">{perfil.fechasExperiencia}</p>
                <p className="text-sm text-[#8c969e]">{perfil.ubicacion}</p>
                <p className="text-[15px] mt-3 leading-relaxed">
                  {perfil.experiencia}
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
                <p className="text-sm text-[#8c969e] mt-1">{perfil.educacion.fechas}</p>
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
                <p className="text-sm text-[#8c969e] mt-1">{perfil.proyecto.fecha}</p>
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
            <p className="text-sm text-[#8c969e] break-all">www.linkedin.com/in/{perfil.nombre.toLowerCase().replace(' ', '')}-{perfil.sufijoUrl}</p>
          </div>

          <div className="bg-[#1d2226] rounded-lg border border-[#38434f] p-4 text-center sticky top-20">
            <p className="text-xs text-[#8c969e] text-right mb-2">Promocionado · · ·</p>
            <p className="text-sm text-[#8c969e] mb-3">{perfil.ad.titulo}</p>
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
              {perfil.nombre.split(' ')[0]}, {perfil.ad.cuerpo}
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
