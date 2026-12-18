export const DEMO_AUTH_CREDENTIALS = {
  username: '22120666',
  password: 'Luis123++88',
} as const;

export const STUDENT_PROFILE = {
  controlNumber: '22120666',
  firstName: 'LUIS HAFID',
  lastNamePaternal: 'HERNANDEZ',
  lastNameMaternal: 'BAUTISTA',
  curp: 'HEBL030818HMNRTSA1',
  birthState: 'MICHOACÁN',
  birthDate: '2003-08-18',
  personalEmail: 'lhhb03@gmail.com',
  institutionalEmail: 'l22120666@morelia.tecnm.mx',
  phone: '4431205091',
  gender: 'M' as const,
  semester: 10,
  status: 'Activo irregular' as const,
  programCode: 'ISIC-2010-224',
  programName: 'INGENIERÍA EN SISTEMAS COMPUTACIONALES',
  planYear: '2017',
  modality: 'ESCOLARIZADA' as const,
  specialtyCode: 'ISIE-SIS-2026-01',
  specialtyName: 'SEGURIDAD EN INFRAESTRUCTURA Y SERVICIOS',
  certifiedAverage: 81.05,
  arithmeticAverage: 64.12,
  lastPeriodAverage: 85.83,
  approvedCredits: 207,
  attemptedCredits: 262,
  loadedCredits: 29,
  totalProgramCredits: 260,
  imssService: 'IMSS',
  imssUnit: '000',
  imssKey: '02220363150',
  admissionPeriod: 'ENERO-JUNIO/2022',
  admissionType: 'EXAMEN DE INGRESO',
};

export interface ScheduleSlot {
  day: 'Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes';
  startTime: string;
  endTime: string;
  room: string;
}

export interface SyllabusInfo {
  objetivo: string;
  aportacion: string;
  relacion: string;
  temario: string[];
  unidades: number;
  estrategias: string;
}

export interface CurrentSubject {
  id: string;
  code: string;
  shortName: string;
  name: string;
  group: string;
  teacher: string;
  credits: number;
  finalGrade: number;
  evaluationType: string;
  courseType: 'CURSO ORDINARIO' | 'CURSO DE REPETICIÓN' | 'CURSO ESPECIAL';
  conformitySigned: boolean;
  syllabusSignedDate: string | null;
  isSpecialty?: boolean;
  schedule: ScheduleSlot[];
  syllabus: SyllabusInfo;
}

export const CURRENT_SEMESTER_SUBJECTS: CurrentSubject[] = [
  {
    id: 'sub-scd-1004',
    code: 'SCD-1004',
    shortName: 'CONM Y ENRU EN REDES DATOS',
    name: 'CONMUTACION Y ENRUTAMIENTO EN REDES DE DATOS',
    group: 'C',
    teacher: 'ALDO ALEXANDER BURGOS HERNANDEZ',
    credits: 5,
    finalGrade: 72,
    evaluationType: 'EVALUACIÓN DE PRIMERA OPORTUNIDAD',
    courseType: 'CURSO ORDINARIO',
    conformitySigned: true,
    syllabusSignedDate: '2026-12-11',
    schedule: [
      { day: 'Martes', startTime: '16:00', endTime: '17:00', room: 'K3' },
      { day: 'Miércoles', startTime: '16:00', endTime: '17:00', room: 'LRD' },
      { day: 'Viernes', startTime: '15:00', endTime: '17:00', room: 'LRD' },
    ],
    syllabus: {
      objetivo:
        'Configurar dispositivos de conmutación y enrutamiento para redes empresariales convergentes aplicando estándares vigentes.',
      aportacion:
        'Aporta al perfil del egresado la capacidad de diseñar, implementar y administrar infraestructura de red escalable y segura.',
      relacion:
        'Se relaciona con Fundamentos de Telecomunicaciones, Redes de Computadoras y Administración de Redes.',
      temario: [
        '1. Configuración de dispositivos de red y VLANs',
        '2. Enrutamiento estático y dinámico (RIPv2, OSPF, EIGRP)',
        '3. Listas de control de acceso (ACL) y NAT',
        '4. Redundancia y Spanning Tree Protocol (STP)',
        '5. Conectividad WAN y monitoreo de enlaces',
      ],
      unidades: 5,
      estrategias:
        'Prácticas en laboratorio de redes (LRD), simulaciones en Packet Tracer, evaluación escrita por unidad y proyecto integrador.',
    },
  },
  {
    id: 'sub-sid-2301',
    code: 'SID-2301',
    shortName: 'SEGU EN INFR',
    name: 'SEGURIDAD EN INFRAESTRUCTURA Y SERVICIOS',
    group: 'A',
    teacher: 'FELIPE MORALES LOPEZ',
    credits: 5,
    finalGrade: 100,
    evaluationType: 'EVALUACIÓN DE PRIMERA OPORTUNIDAD',
    courseType: 'CURSO ORDINARIO',
    conformitySigned: false,
    syllabusSignedDate: null,
    isSpecialty: true,
    schedule: [
      { day: 'Lunes', startTime: '13:00', endTime: '14:00', room: 'K4' },
      { day: 'Martes', startTime: '13:00', endTime: '14:00', room: 'K4' },
      { day: 'Miércoles', startTime: '13:00', endTime: '14:00', room: 'K4' },
      { day: 'Viernes', startTime: '13:00', endTime: '14:00', room: 'K4' },
    ],
    syllabus: {
      objetivo:
        'Implementar controles de endurecimiento (hardening), detección de intrusiones y protección de servicios en servidores e infraestructura de red.',
      aportacion:
        'Materia medular de la especialidad ISIE-SIS-2026-01 que fortalece las competencias de ciberseguridad defensiva y continuidad operativa.',
      relacion:
        'Integra conocimientos de Sistemas Operativos, Redes de Computadoras y Administración de Bases de Datos.',
      temario: [
        '1. Fundamentos de seguridad en infraestructura crítica',
        '2. Hardening de sistemas Linux y Windows Server',
        '3. Firewalls perimetrales, VPNs y segmentación Zero Trust',
        '4. Monitoreo SIEM, IDS/IPS y análisis de bitácoras',
        '5. Respuesta a incidentes y planes de recuperación',
      ],
      unidades: 5,
      estrategias:
        'Laboratorios con máquinas virtuales, auditorías controladas, reportes técnicos y defensa de arquitectura segura.',
    },
  },
  {
    id: 'sub-aca-0910',
    code: 'ACA-0910',
    shortName: 'TALLER INV II',
    name: 'TALLER DE INVESTIGACION II',
    group: 'A',
    teacher: 'RUTH VARGAS RIVERA',
    credits: 4,
    finalGrade: 100,
    evaluationType: 'EVALUACIÓN DE PRIMERA OPORTUNIDAD',
    courseType: 'CURSO ORDINARIO',
    conformitySigned: false,
    syllabusSignedDate: null,
    schedule: [
      { day: 'Martes', startTime: '10:00', endTime: '11:00', room: 'K2' },
      { day: 'Miércoles', startTime: '10:00', endTime: '11:00', room: 'K2' },
      { day: 'Viernes', startTime: '10:00', endTime: '11:00', room: 'K2' },
    ],
    syllabus: {
      objetivo:
        'Consolidar el protocolo de investigación formulado en Taller de Investigación I, desarrollando la metodología, resultados y conclusiones.',
      aportacion:
        'Prepara al estudiante para la redacción científica, titulación integral y presentación de proyectos tecnológicos.',
      relacion:
        'Continuación directa de Fundamentos de Investigación y Taller de Investigación I.',
      temario: [
        '1. Evaluación y complementación del protocolo de investigación',
        '2. Desarrollo de la metodología y recolección de datos',
        '3. Análisis de resultados y validación',
        '4. Presentación del informe final y defensa oral',
      ],
      unidades: 4,
      estrategias:
        'Asesorías metodológicas semanales, revisión por pares, entregas parciales en formato APA/IEEE y coloquio final.',
    },
  },
  {
    id: 'sub-scd-1016',
    code: 'SCD-1016',
    shortName: 'LENG Y AUTO II',
    name: 'LENGUAJES Y AUTOMATAS II',
    group: 'A',
    teacher: 'J. GUADALUPE RAMOS DIAZ',
    credits: 5,
    finalGrade: 78,
    evaluationType: 'EVALUACIÓN DE PRIMERA OPORTUNIDAD',
    courseType: 'CURSO ORDINARIO',
    conformitySigned: false,
    syllabusSignedDate: null,
    schedule: [
      { day: 'Lunes', startTime: '11:00', endTime: '12:00', room: 'F1' },
      { day: 'Martes', startTime: '11:00', endTime: '12:00', room: 'F1' },
      { day: 'Miércoles', startTime: '11:00', endTime: '12:00', room: 'F1' },
      { day: 'Viernes', startTime: '11:00', endTime: '12:00', room: 'F1' },
    ],
    syllabus: {
      objetivo:
        'Diseñar e implementar las fases de análisis semántico, generación de código intermedio, optimización y generación de código objeto de un compilador.',
      aportacion:
        'Proporciona dominio profundo sobre traducción de lenguajes formales y arquitectura de compiladores e intérpretes.',
      relacion:
        'Requiere Lenguajes y Autómatas I, Estructura de Datos y Lenguajes de Interfaz.',
      temario: [
        '1. Análisis semántico y tablas de símbolos',
        '2. Generación de código intermedio (cuádruplos y código de tres direcciones)',
        '3. Optimización de código local y global',
        '4. Generación de código objeto y gestión de registros',
      ],
      unidades: 4,
      estrategias:
        'Desarrollo incremental de un compilador funcional, exámenes teórico-prácticos y revisión de código fuente.',
    },
  },
  {
    id: 'sub-scg-1009',
    code: 'SCG-1009',
    shortName: 'GEST PROY SOFT',
    name: 'GESTION DE PROYECTOS DE SOFTWARE',
    group: 'C',
    teacher: 'GERARDO SUÁREZ CERECERO',
    credits: 6,
    finalGrade: 85,
    evaluationType: 'EVALUACIÓN DE PRIMERA OPORTUNIDAD',
    courseType: 'CURSO ORDINARIO',
    conformitySigned: false,
    syllabusSignedDate: null,
    schedule: [
      { day: 'Lunes', startTime: '17:00', endTime: '19:00', room: 'K3' },
      { day: 'Martes', startTime: '17:00', endTime: '18:00', room: 'K3' },
      { day: 'Miércoles', startTime: '17:00', endTime: '19:00', room: 'K3' },
    ],
    syllabus: {
      objetivo:
        'Planificar, estimar, dirigir y controlar proyectos de desarrollo de software utilizando marcos de referencia ágiles y predictivos (PMBOK / Scrum).',
      aportacion:
        'Habilita al futuro ingeniero para liderar equipos de desarrollo cumpliendo alcance, tiempo, costo y calidad.',
      relacion:
        'Se vincula con Fundamentos de Ingeniería de Software e Ingeniería de Software.',
      temario: [
        '1. Introducción a la gestión de proyectos de software',
        '2. Planificación, alcance y estimación de costos y esfuerzo',
        '3. Gestión de riesgos y aseguramiento de la calidad',
        '4. Ejecución, seguimiento y control con metodologías ágiles',
        '5. Cierre de proyecto y entrega al cliente',
      ],
      unidades: 5,
      estrategias:
        'Estudio de casos reales, elaboración de plan de proyecto, tableros Kanban/Scrum y presentaciones ejecutivas.',
    },
  },
  {
    id: 'sub-scc-1019',
    code: 'SCC-1019',
    shortName: 'PROG LOGI Y FUNC',
    name: 'PROGRAMACION LOGICA Y FUNCIONAL',
    group: 'A',
    teacher: 'JESUS EDUARDO ALCARAZ CHAVEZ',
    credits: 4,
    finalGrade: 80,
    evaluationType: 'EVALUACIÓN DE PRIMERA OPORTUNIDAD',
    courseType: 'CURSO ORDINARIO',
    conformitySigned: false,
    syllabusSignedDate: null,
    schedule: [
      { day: 'Martes', startTime: '09:00', endTime: '10:00', room: 'K2' },
      { day: 'Miércoles', startTime: '09:00', endTime: '10:00', room: 'K2' },
      { day: 'Viernes', startTime: '09:00', endTime: '10:00', room: 'K2' },
    ],
    syllabus: {
      objetivo:
        'Resolver problemas computacionales complejos aplicando los paradigmas declarativos de programación funcional y programación lógica.',
      aportacion:
        'Amplía el pensamiento algorítmico hacia inferencia lógica, inmutabilidad, recursividad avanzada y bases para inteligencia artificial.',
      relacion:
        'Se relaciona con Matemáticas Discretas, Estructura de Datos e Inteligencia Artificial.',
      temario: [
        '1. Conceptos fundamentales de paradigmas declarativos',
        '2. Programación funcional (Haskell / Lisp): funciones de orden superior y recursión',
        '3. Programación lógica (Prolog): hechos, reglas, unificación y backtracking',
        '4. Aplicaciones en representación del conocimiento e inferencia',
      ],
      unidades: 4,
      estrategias:
        'Resolución de problemarios en Haskell y Prolog, prácticas guiadas y proyecto de motor de inferencia.',
    },
  },
];

export interface KardexCourse {
  code: string;
  name: string;
  grade: number; // 0 means NA / reprobada
  credits: number;
  periodShort?: string;
  courseType: 'CURSO ORDINARIO' | 'CURSO DE REPETICIÓN' | 'CURSO ESPECIAL';
  evaluationNote?: string;
  badge?: 'non-curriculum' | 'main-specialty' | 'extra-specialty';
}

export interface KardexPeriod {
  id: string;
  title: string;
  average: number;
  approvedCredits: number;
  attemptedCredits: number;
  courses: KardexCourse[];
}

export const KARDEX_HISTORY: KardexPeriod[] = [
  {
    id: 'per-2026-2',
    title: 'AGOSTO - DICIEMBRE / 2026',
    average: 85.83,
    approvedCredits: 29,
    attemptedCredits: 29,
    courses: [
      {
        code: 'SCD-1004',
        name: 'CONMUTACION Y ENRUTAMIENTO EN REDES DE DATOS',
        grade: 72,
        credits: 5,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'SID-2301',
        name: 'SEGURIDAD EN INFRAESTRUCTURA Y SERVICIOS',
        grade: 100,
        credits: 5,
        courseType: 'CURSO ORDINARIO',
        badge: 'main-specialty',
      },
      {
        code: 'ACA-0910',
        name: 'TALLER DE INVESTIGACION II',
        grade: 100,
        credits: 4,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'SCD-1016',
        name: 'LENGUAJES Y AUTOMATAS II',
        grade: 78,
        credits: 5,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'SCG-1009',
        name: 'GESTION DE PROYECTOS DE SOFTWARE',
        grade: 85,
        credits: 6,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'SCC-1019',
        name: 'PROGRAMACION LOGICA Y FUNCIONAL',
        grade: 80,
        credits: 4,
        courseType: 'CURSO ORDINARIO',
      },
    ],
  },
  {
    id: 'per-2026-1',
    title: 'ENERO - JUNIO Y VERANO / 2026',
    average: 78.83,
    approvedCredits: 27,
    attemptedCredits: 27,
    courses: [
      {
        code: 'SCD-1021',
        name: 'REDES DE COMPUTADORAS',
        grade: 84,
        credits: 5,
        periodShort: 'ENE-JUN/26',
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'SCD-1015',
        name: 'LENGUAJES Y AUTOMATAS I',
        grade: 76,
        credits: 5,
        periodShort: 'ENE-JUN/26',
        courseType: 'CURSO DE REPETICIÓN',
      },
      {
        code: 'ACA-0909',
        name: 'TALLER DE INVESTIGACION I',
        grade: 72,
        credits: 4,
        periodShort: 'ENE-JUN/26',
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'SCD-1011',
        name: 'INGENIERIA DE SOFTWARE',
        grade: 79,
        credits: 5,
        periodShort: 'ENE-JUN/26',
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'AEB-1055',
        name: 'PROGRAMACION WEB',
        grade: 80,
        credits: 4,
        periodShort: 'VERANO/26',
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'SCC-1023',
        name: 'SISTEMAS PROGRAMABLES',
        grade: 82,
        credits: 4,
        periodShort: 'ENE-JUN/26',
        courseType: 'CURSO ORDINARIO',
        evaluationNote: 'EVALUACIÓN DE PRIMERA OPORTUNIDAD',
      },
    ],
  },
  {
    id: 'per-2025-2',
    title: 'AGOSTO - DICIEMBRE / 2025',
    average: 74.5,
    approvedCredits: 20,
    attemptedCredits: 25,
    courses: [
      {
        code: 'SCA-1002',
        name: 'ADMINISTRACION DE BASES DE DATOS',
        grade: 82,
        credits: 5,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'SCC-1014',
        name: 'LENGUAJES DE INTERFAZ',
        grade: 75,
        credits: 4,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'SCD-1022',
        name: 'SIMULACION',
        grade: 86,
        credits: 5,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'SCC-1007',
        name: 'FUNDAMENTOS DE INGENIERIA DE SOFTWARE',
        grade: 90,
        credits: 4,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'SCD-1015',
        name: 'LENGUAJES Y AUTOMATAS I',
        grade: 0,
        credits: 5,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'SCD-1025',
        name: 'TALLER DE SISTEMAS OPERATIVOS',
        grade: 84,
        credits: 4,
        courseType: 'CURSO ORDINARIO',
        badge: 'extra-specialty',
      },
    ],
  },
  {
    id: 'per-2025-1',
    title: 'ENERO - JUNIO / 2025',
    average: 77.2,
    approvedCredits: 22,
    attemptedCredits: 26,
    courses: [
      {
        code: 'AEC-1034',
        name: 'FUNDAMENTOS DE TELECOMUNICACIONES',
        grade: 79,
        credits: 4,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'SCA-1025',
        name: 'TALLER DE BASES DE DATOS',
        grade: 88,
        credits: 4,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'AEC-1061',
        name: 'SISTEMAS OPERATIVOS',
        grade: 74,
        credits: 4,
        courseType: 'CURSO DE REPETICIÓN',
      },
      {
        code: 'SCD-1010',
        name: 'GRAFICACION',
        grade: 85,
        credits: 4,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'SCD-1003',
        name: 'ARQUITECTURA DE COMPUTADORAS',
        grade: 80,
        credits: 5,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'ACD-0908',
        name: 'DESARROLLO SUSTENTABLE',
        grade: 91,
        credits: 5,
        courseType: 'CURSO ORDINARIO',
      },
    ],
  },
  {
    id: 'per-2024-2',
    title: 'AGOSTO - DICIEMBRE / 2024',
    average: 68.4,
    approvedCredits: 18,
    attemptedCredits: 27,
    courses: [
      {
        code: 'AEF-1031',
        name: 'FUNDAMENTOS DE BASES DE DATOS',
        grade: 83,
        credits: 5,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'SCD-1027',
        name: 'TOPICOS AVANZADOS DE PROGRAMACION',
        grade: 78,
        credits: 5,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'SCC-1017',
        name: 'METODOS NUMERICOS',
        grade: 72,
        credits: 4,
        courseType: 'CURSO ESPECIAL',
      },
      {
        code: 'AEC-1061',
        name: 'SISTEMAS OPERATIVOS',
        grade: 0,
        credits: 4,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'SCD-1018',
        name: 'PRINCIPIOS ELECTRICOS Y APLICACIONES DIGITALES',
        grade: 0,
        credits: 5,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'SCC-1010',
        name: 'GRAFICACION BASICA',
        grade: 81,
        credits: 4,
        courseType: 'CURSO ORDINARIO',
        badge: 'non-curriculum',
      },
    ],
  },
  {
    id: 'per-2024-1',
    title: 'ENERO - JUNIO Y VERANO / 2024',
    average: 73.0,
    approvedCredits: 20,
    attemptedCredits: 25,
    courses: [
      {
        code: 'ACF-0905',
        name: 'ECUACIONES DIFERENCIALES',
        grade: 74,
        credits: 5,
        courseType: 'CURSO DE REPETICIÓN',
      },
      {
        code: 'SCC-1013',
        name: 'INVESTIGACION DE OPERACIONES',
        grade: 80,
        credits: 4,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'SCD-1020',
        name: 'PROGRAMACION ORIENTADA A OBJETOS',
        grade: 86,
        credits: 5,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'AED-1026',
        name: 'ESTRUCTURA DE DATOS',
        grade: 77,
        credits: 5,
        courseType: 'CURSO DE REPETICIÓN',
      },
      {
        code: 'SCC-1017',
        name: 'METODOS NUMERICOS',
        grade: 0,
        credits: 4,
        courseType: 'CURSO DE REPETICIÓN',
      },
    ],
  },
  {
    id: 'per-2023-2',
    title: 'AGOSTO - DICIEMBRE / 2023',
    average: 65.5,
    approvedCredits: 18,
    attemptedCredits: 28,
    courses: [
      {
        code: 'ACF-0904',
        name: 'CALCULO VECTORIAL',
        grade: 75,
        credits: 5,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'AEC-1008',
        name: 'CONTABILIDAD FINANCIERA',
        grade: 88,
        credits: 4,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'SCC-1005',
        name: 'CULTURA EMPRESARIAL',
        grade: 90,
        credits: 4,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'SCF-1006',
        name: 'FISICA GENERAL',
        grade: 76,
        credits: 5,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'ACF-0905',
        name: 'ECUACIONES DIFERENCIALES',
        grade: 0,
        credits: 5,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'AED-1026',
        name: 'ESTRUCTURA DE DATOS',
        grade: 0,
        credits: 5,
        courseType: 'CURSO ORDINARIO',
      },
    ],
  },
  {
    id: 'per-2023-1',
    title: 'ENERO - JUNIO Y VERANO / 2023',
    average: 80.2,
    approvedCredits: 23,
    attemptedCredits: 27,
    courses: [
      {
        code: 'ACF-0903',
        name: 'ALGEBRA LINEAL',
        grade: 82,
        credits: 5,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'AEF-1052',
        name: 'PROBABILIDAD Y ESTADISTICA',
        grade: 79,
        credits: 5,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'AEC-1058',
        name: 'QUIMICA',
        grade: 84,
        credits: 4,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'ACF-0902',
        name: 'CALCULO INTEGRAL',
        grade: 75,
        credits: 5,
        courseType: 'CURSO DE REPETICIÓN',
      },
      {
        code: 'SCC-1017',
        name: 'METODOS NUMERICOS',
        grade: 0,
        credits: 4,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'AEC-1039',
        name: 'INGLES NIVEL BASICO',
        grade: 92,
        credits: 4,
        courseType: 'CURSO ORDINARIO',
        badge: 'non-curriculum',
      },
    ],
  },
  {
    id: 'per-2022-2',
    title: 'AGOSTO - DICIEMBRE / 2022',
    average: 76.0,
    approvedCredits: 20,
    attemptedCredits: 25,
    courses: [
      {
        code: 'AEF-1041',
        name: 'MATEMATICAS DISCRETAS',
        grade: 85,
        credits: 5,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'ACC-0906',
        name: 'FUNDAMENTOS DE INVESTIGACION',
        grade: 94,
        credits: 4,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'SCH-1024',
        name: 'TALLER DE ADMINISTRACION',
        grade: 87,
        credits: 4,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'ACA-0907',
        name: 'TALLER DE ETICA',
        grade: 91,
        credits: 4,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'ACF-0902',
        name: 'CALCULO INTEGRAL',
        grade: 0,
        credits: 5,
        courseType: 'CURSO ORDINARIO',
      },
    ],
  },
  {
    id: 'per-2022-1',
    title: 'ENERO - JUNIO / 2022',
    average: 84.4,
    approvedCredits: 19,
    attemptedCredits: 22,
    courses: [
      {
        code: 'ACF-0901',
        name: 'CALCULO DIFERENCIAL',
        grade: 78,
        credits: 5,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'AED-1285',
        name: 'FUNDAMENTOS DE PROGRAMACION',
        grade: 89,
        credits: 5,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'ACA-0907',
        name: 'TALLER DE ETICA',
        grade: 90,
        credits: 4,
        courseType: 'CURSO ORDINARIO',
      },
      {
        code: 'AEF-1041',
        name: 'MATEMATICAS DISCRETAS',
        grade: 81,
        credits: 5,
        courseType: 'CURSO ORDINARIO',
      },
    ],
  },
];

export const STUDENT_EXTENDED_PROFILE = {
  datosGenerales: {
    nacionalidad: 'MEXICANA',
    estadoCivil: 'SOLTERO(A)',
    domicilio: 'AV. TECNOLÓGICO #1500, COL. LOMAS DE SANTIAGUITO',
    municipio: 'MORELIA',
    estado: 'MICHOACÁN',
    codigoPostal: '58120',
    escuelaProcedencia: 'CBTIS NO. 149 MORELIA',
    promedioBachillerato: '8.7',
  },
  padresTutor: {
    nombrePadre: 'LUIS HERNANDEZ GARCIA',
    nombreMadre: 'MARIA ELENA BAUTISTA LOPEZ',
    tutorLegal: 'MARIA ELENA BAUTISTA LOPEZ',
    telefonoTutor: '4432158890',
    ocupacionTutor: 'EMPLEADA',
  },
  salud: {
    tipoSangre: 'O+',
    alergias: 'NINGUNA CONOCIDA',
    enfermedadesCronicas: 'NINGUNA',
    discapacidad: 'NINGUNA',
    institucionMedica: 'IMSS',
    numeroSeguroSocial: '02220363150',
  },
  cultura: {
    lenguaIndigena: 'NO',
    actividadDeportiva: 'ATLETISMO / FÚTBOL',
    actividadCultural: 'MÚSICA Y TECNOLOGÍA',
    nivelIngles: 'INTERMEDIO (B1)',
  },
  emergencia: {
    contacto: 'MARIA ELENA BAUTISTA LOPEZ',
    parentesco: 'MADRE',
    telefono: '4432158890',
    telefonoAlterno: '4431205091',
  },
  socioeconomicos: {
    vivienda: 'CASA PROPIA FAMILIAR',
    transporte: 'TRANSPORTE PÚBLICO',
    trabajaActualmente: 'NO',
    becaActiva: 'JÓVENES ESCRIBIENDO EL FUTURO',
    internetEnCasa: 'SÍ (FIBRA ÓPTICA)',
  },
  informacionFamiliar: {
    integrantesHogar: '4 PERSONAS',
    dependientesEconomicos: '0',
    viveCon: 'PADRES Y HERMANOS',
    escolaridadPadre: 'BACHILLERATO',
    escolaridadMadre: 'LICENCIATURA',
  },
};

export const COMPLEMENTARY_ACTIVITIES = [
  {
    id: 'act-1',
    title: 'CRÉDITO DE TUTORÍAS',
    status: 'Aprobada' as const,
    credits: 1,
    date: '31/01/2022',
    performanceLevel: 'EXCELENTE',
    department: 'DEPARTAMENTO DE DESARROLLO ACADÉMICO',
    period: 'ENERO - JUNIO / 2022',
  },
];

export const SOCIAL_SERVICE_DATA = {
  requiredPercentage: 70,
  currentPercentage: 79.6,
  placements: [
    {
      id: 'ss-1419-2026',
      folio: '1419/2026',
      type: 'Externa',
      institution: 'Fiscalía General Del Estado De Michoacán',
      program: 'APOYO EN INFRAESTRUCTURA TECNOLÓGICA Y SEGURIDAD INFORMÁTICA',
      status: 'En proceso',
      startDate: '2026-08-18',
      endDate: '2027-02-18',
      hoursCompleted: 240,
      hoursRequired: 480,
      supervisor: 'ING. CARLOS MENDOZA RUIZ',
      location: 'PERIFÉRICO INDEPENDENCIA #5000, MORELIA, MICH.',
    },
  ],
};

export const DAYS_OF_WEEK = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'] as const;
export type DayOfWeek = (typeof DAYS_OF_WEEK)[number];

export const NAV_MENU_ITEMS = [
  { label: 'Inicio', href: '/inicio', icon: 'home' },
  { label: 'Carga Académica', href: '/carga-academica', icon: 'book-open' },
  { label: 'Horario', href: '/horario', icon: 'calendar-clock' },
  { label: 'Perfil', href: '/perfil', icon: 'user-round' },
  { label: 'Actividades Complementarias', href: '/actividades-complementarias', icon: 'award' },
  { label: 'Certificado', href: '/egreso/certificados', icon: 'file-badge' },
  { label: 'Datos Académicos', href: '/kardex', icon: 'graduation-cap' },
  { label: 'Evaluaciones y Encuestas', href: '/evaluaciones', icon: 'clipboard-check' },
  { label: 'Eventos y diplomas', href: '/eventos', icon: 'sparkles' },
  { label: 'Necesidades Especiales', href: '/necesidades', icon: 'heart-handshake' },
  { label: 'Pagos', href: '/pagos', icon: 'credit-card' },
  { label: 'Pendientes Inscripción', href: '/pendientes', icon: 'clock-alert' },
  { label: 'Reinscripción', href: '/reinscripcion', icon: 'refresh-cw' },
  { label: 'Residencias', href: '/residencias', icon: 'briefcase' },
  { label: 'Servicio Social', href: '/servicio-social', icon: 'hand-heart' },
  { label: 'Solicitudes', href: '/solicitudes', icon: 'file-text' },
  { label: 'Titulación', href: '/titulacion', icon: 'scroll-text' },
  { label: 'Verano', href: '/verano', icon: 'sun' },
] as const;
