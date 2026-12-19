/**
 * Base de conocimiento y grafos BPMN PHVA del Modelo y Metodología de Cualificación Académica
 * (ICSCU / UAFTT - Posgrados Tecnológicos, CACES).
 */

window.QUALIFICATION_MODEL = {
  meta: {
    title: "Modelo de Cualificación Académica — Posgrados Tecnológicos",
    subtitle: "ICSCU y UAFTT · Orientación PHVA en Notación BPMN (estilo Bizagi)",
    periodDefault: "Últimos 12 meses concluidos antes del inicio del proceso de cualificación académica",
    categories: [
      { id: "satisfactorio", label: "Satisfactorio", utility: 1, color: "#10b981", badge: "badge-sat" },
      { id: "cuasi", label: "Cuasi satisfactorio", utility: 0.7, color: "#3b82f6", badge: "badge-cuasi" },
      { id: "poco", label: "Poco satisfactorio", utility: 0.35, color: "#f59e0b", badge: "badge-poco" },
      { id: "deficiente", label: "Deficiente", utility: 0, color: "#ef4444", badge: "badge-def" }
    ],
    phvaPhases: {
      P: { code: "P", name: "Planificar", color: "#1d4ed8", bg: "#eff6ff", border: "#93c5fd", desc: "Definir normativa, diagnósticos, metas, planes (PEDI/POA), diseños y estándares." },
      H: { code: "H", name: "Hacer", color: "#047857", bg: "#ecfdf5", border: "#6ee7b7", desc: "Ejecutar procesos académicos, contratación, docencia, I+D y producción." },
      V: { code: "V", name: "Verificar", color: "#b45309", bg: "#fffbeb", border: "#fcd34d", desc: "Captar evidencias (SIIES e in situ), medir fórmulas y valorar elementos fundamentales." },
      A: { code: "A", name: "Actuar", color: "#6d28d9", bg: "#f5f3ff", border: "#c4b5fd", desc: "Retroalimentar PEDI/POA, aplicar acciones correctivas, mejora continua y estímulos." }
    }
  },

  criteria: [
    {
      id: "C1",
      code: "5.1",
      name: "Criterio 1: Propuesta Académica y Desarrollo Organizativo",
      shortName: "1. Propuesta y Desarrollo Org.",
      color: "#2563eb",
      summary: "Evalúa en qué medida el programa de posgrado responde a necesidades de la sociedad en correspondencia con fortalezas institucionales, el funcionamiento de espacios colectivos de análisis académico y el sistema de aseguramiento interno de la calidad (AIC).",
      indicators: [
        {
          id: "5.1.1",
          code: "5.1.1",
          name: "Propuesta Académica del Programa de Posgrado",
          type: "Cualitativo",
          period: "Últimos 12 meses concluidos antes del inicio del proceso de cualificación académica.",
          standard: "La institución presenta una propuesta académica del programa o programas de posgrado tecnológico que incluye datos generales. Esta propuesta se fundamenta en un diagnóstico externo e interno, con el objetivo de demostrar la pertinencia de o los programas en relación con las necesidades de la sociedad. Existe coherencia de la propuesta académica con las tecnologías superiores universitarias que constituyen el posgrado tecnológico.",
          description: "Documento básico en la postulación que debe contener al menos 14 componentes esenciales: (1) Título, (2) Nivel (especialización o maestría), (3) Modalidad, (4) Campo específico, (5) Campo detallado, (6) Carreras de TS/TSU afines, (7) Breve presentación (~500 palabras), (8) Proceso de construcción (hitos, actores internos y externos), (9) Diagnóstico externo, (10) Diagnóstico interno con limitaciones a superar, (11) Sustentación de pertinencia social, (12) Sustentación de capacidad institucional (personal académico y base material/centros de producción), (13) Acciones en PEDI y POA para superar limitaciones, y (14) Articulación con las TSU precedentes. Toda información concreta debe citar fuente y link.",
          highlights: [
            "14 componentes mínimos obligatorios en la propuesta académica",
            "Citación de fuentes y enlaces en toda información concreta",
            "Pertinencia social (sector productivo, sociedad civil, Estado y docencia FTT)",
            "Capacidad institucional: fortalezas docentes + base material + centros de producción"
          ],
          fundamentalElements: [
            {
              id: "5.1.1-EF1",
              code: "EF 1",
              posValue: 4,
              weight: 0.4,
              text: "La capacidad de la institución para desarrollar el o los programas con niveles satisfactorios de calidad está adecuadamente sustentada, principalmente, sobre la base del diagnóstico interno; si se han identificado limitaciones parciales deben planificarse y aplicarse acciones efectivas para solucionarlas (PEDI/POA)."
            },
            {
              id: "5.1.1-EF2",
              code: "EF 2",
              posValue: 3,
              weight: 0.3,
              text: "La pertinencia del programa con necesidades sociales debidamente identificadas está adecuadamente sustentada, principalmente, sobre la base del diagnóstico externo."
            },
            {
              id: "5.1.1-EF3",
              code: "EF 3",
              posValue: 2,
              weight: 0.2,
              text: "En la propuesta aparecen los diagnósticos externo e interno de la situación institucional respecto a los posgrados tecnológicos del campo específico, sustentados en fuentes documentales y comunicaciones de sujetos informados."
            },
            {
              id: "5.1.1-EF4",
              code: "EF 4",
              posValue: 1,
              weight: 0.1,
              text: "Se ha sustentado la coherencia de la propuesta académica del o los posgrados tecnológicos con la o las tecnologías superiores universitarias que le sirven de precedente."
            }
          ],
          evidences: [
            { id: "5.1.1-EV1", code: "EV 1", channel: "SIIES", text: "Documento con la propuesta académica del o los programas de posgrados tecnológicos según lo indicado en la Descripción." },
            { id: "5.1.1-EV2", code: "EV 2", channel: "SIIES", text: "Documentación técnica relacionada con la elaboración de los diagnósticos (informes, entrevistas, levantamientos de información con las fuentes, etc.)." }
          ]
        },
        {
          id: "5.1.2",
          code: "5.1.2",
          name: "Espacios Colectivos de Análisis Académico",
          type: "Cualitativo",
          period: "Últimos 12 meses concluidos antes del inicio del proceso de cualificación.",
          standard: "La institución cuenta con espacios colectivos de análisis académico que involucran a profesores, coordinadores y autoridades a nivel institucional. Estos colectivos académicos se reúnen regularmente, generando insumos informativos y se aprueben documentos académicos de alta calidad; existen registros documentales de su actividad y su funcionamiento se basa en una norma interna.",
          description: "El funcionamiento apropiado de los colectivos académicos genera ventajas clave: (a) mejora la calidad de las decisiones por pensamiento colectivo, (b) estimula a los participantes y fortalece sentido de pertenencia y compromiso, (d) espacio de aprendizaje especialmente para profesores jóvenes, y (e) espacio de rendición de cuentas de facultades, carreras o escuelas sobre cumplimiento de tareas y objetivos.",
          highlights: [
            "Antigüedad de funcionamiento sistemático >= 6 meses antes de iniciar cualificación",
            "Integrados por profesores, coordinadores y autoridades",
            "Actas correctamente elaboradas, convocatorias y control de acuerdos"
          ],
          fundamentalElements: [
            {
              id: "5.1.2-EF1",
              code: "EF 1",
              posValue: 4,
              weight: 0.4,
              text: "Los espacios colectivos de análisis académico existen y funcionan regularmente según la normativa interna, con antigüedad de funcionamiento sistemático no inferior a seis meses antes del inicio del proceso."
            },
            {
              id: "5.1.2-EF2",
              code: "EF 2",
              posValue: 3,
              weight: 0.3,
              text: "Existen registros documentales que recogen el funcionamiento de los espacios colectivos de análisis académico, especialmente actas correctamente elaboradas."
            },
            {
              id: "5.1.2-EF3",
              code: "EF 3",
              posValue: 2,
              weight: 0.2,
              text: "Existe una normativa interna, en el marco de las normas nacionales, que define cuáles son los espacios colectivos de análisis académico, su composición y normas de funcionamiento."
            },
            {
              id: "5.1.2-EF4",
              code: "EF 4",
              posValue: 1,
              weight: 0.1,
              text: "Los integrantes de esos espacios colectivos de análisis académico pueden explicar cómo funcionan."
            }
          ],
          evidences: [
            { id: "5.1.2-EV1", code: "EV 1", channel: "SIIES", text: "Normativa interna sobre existencia y funcionamiento de espacios colectivos, declarando la constitución de cada organismo." },
            { id: "5.1.2-EV2", code: "EV 2", channel: "SIIES", text: "Registros documentales sobre el funcionamiento (convocatorias, actas, control de acuerdos, etc.)." },
            { id: "5.1.2-EV3", code: "EV 3", channel: "Visita in situ", text: "Entrevistas a integrantes de los espacios colectivos de análisis académico." },
            { id: "5.1.2-EV4", code: "EV 4", channel: "SIIES", text: "Certificación institucional firmada por la máxima autoridad indicando el tiempo de funcionamiento de los órganos colectivos." }
          ]
        },
        {
          id: "5.1.3",
          code: "5.1.3",
          name: "Aseguramiento Interno de la Calidad (AIC)",
          type: "Cualitativo",
          period: "Últimos 12 meses concluidos antes del inicio del proceso de cualificación.",
          standard: "La institución implementa acciones sistemáticas de aseguramiento interno de la calidad (AIC), oficialmente normadas, para promover una cultura de mejora continua en todos los actores institucionales y garantizar la calidad en las funciones esenciales de la educación superior. El AIC se basa en el acompañamiento y asesoramiento sistemático al personal académico, así como en la revisión y evaluación de sus resultados. Estas acciones son llevadas a cabo por autoridades y equipos técnicos capacitados, y generan medidas correctivas, de mejora y de estímulo que se integran en la planificación estratégica y operativa de la institución.",
          description: "Sustentado en la LOES (Art. 93 Principio de calidad, Art. 96 AIC, Art. 95 vigencia mínima de 3 años de criterios). El AIC debe trascender la estructura administrativa para construir una cultura de la calidad con liderazgo directivo comprometido. Incluye procesos de autoevaluación sistemática (revisión documental, observación, reuniones, entrevistas, verificación del modelo CACES y opción de coevaluación con pares externos), cuyos resultados retroalimentan sistemáticamente el PEDI y el POA.",
          highlights: [
            "Marco legal LOES Art. 93, 95 y 96",
            "Cultura de calidad + acompañamiento sistemático + capacitación técnica",
            "Autoevaluación rigurosa (con opción de pares externos - Art. 178 COIP en A/V)",
            "Retroalimentación directa al PEDI y POA con acciones correctivas, mejora y estímulo"
          ],
          fundamentalElements: [
            {
              id: "5.1.3-EF1",
              code: "EF 1",
              posValue: 7,
              weight: 0.25,
              text: "Los actores del AIC acompañan a las dependencias institucionales para alcanzar los estándares de calidad en funciones sustantivas; los equipos técnicos se capacitan y se aprecia compromiso de las autoridades."
            },
            {
              id: "5.1.3-EF2",
              code: "EF 2",
              posValue: 6,
              weight: 0.21428571,
              text: "Los procesos de autoevaluación se basan en estándares rigurosos del referente declarado y adoptado, y son planificados y ejecutados según normativa."
            },
            {
              id: "5.1.3-EF3",
              code: "EF 3",
              posValue: 5,
              weight: 0.17857143,
              text: "A partir de los resultados de autoevaluación se generan acciones correctivas, de perfeccionamiento y de estímulo incorporadas en la planificación estratégica/operativa (PEDI/POA)."
            },
            {
              id: "5.1.3-EF4",
              code: "EF 4",
              posValue: 4,
              weight: 0.14285714,
              text: "Las acciones de AIC se rigen por normativa interna aprobada y vigente que establece objetivos, estructura, actores, procedimientos de autoevaluación y dependencia responsable."
            },
            {
              id: "5.1.3-EF5",
              code: "EF 5",
              posValue: 3,
              weight: 0.10714286,
              text: "Los actores del AIC demuestran dominio del Modelo de cualificación académica de ICSCU y UAFTT para posgrados técnico-tecnológicos."
            },
            {
              id: "5.1.3-EF6",
              code: "EF 6",
              posValue: 2,
              weight: 0.07142857,
              text: "Se divulga entre los actores institucionales la existencia, objetivos, procedimientos y actores del AIC, promoviendo la construcción colectiva de la calidad."
            },
            {
              id: "5.1.3-EF7",
              code: "EF 7",
              posValue: 1,
              weight: 0.03571429,
              text: "Si la institución optó por incorporar pares externos en sus procesos de autoevaluación, su participación fue un aporte significativo para la calidad."
            }
          ],
          evidences: [
            { id: "5.1.3-EV1", code: "EV 1", channel: "SIIES", text: "Normativa interna aprobada y vigente del AIC." },
            { id: "5.1.3-EV2", code: "EV 2", channel: "SIIES + In situ", text: "Evidencias de divulgación sobre AIC (web institucional, fotos de carteleras, conocimiento de la comunidad)." },
            { id: "5.1.3-EV3", code: "EV 3", channel: "Visita in situ", text: "Evidencias de planificación, ejecución y resultados de autoevaluación y divulgación de resultados." },
            { id: "5.1.3-EV4", code: "EV 4", channel: "SIIES + In situ", text: "Evidencias de acciones correctivas, perfeccionamiento y estímulo incorporadas en PEDI/POA y actas." },
            { id: "5.1.3-EV5", code: "EV 5", channel: "SIIES + In situ", text: "Si hay pares externos: cartas, acuerdos, material audiovisual (Art. 178 COIP) e informes firmados." },
            { id: "5.1.3-EV6", code: "EV 6", channel: "Visita in situ", text: "Entrevistas con actores del AIC para constatar dominio del Modelo de cualificación." },
            { id: "5.1.3-EV7", code: "EV 7", channel: "SIIES + In situ", text: "Evidencias de acompañamiento a actores y capacitación de equipos técnicos (procedimientos, relatorías, entrevistas)." }
          ]
        }
      ]
    },

    {
      id: "C2",
      code: "5.2",
      name: "Criterio 2: Profesores",
      shortName: "2. Profesores",
      color: "#059669",
      summary: "Aborda las características del factor más influyente en el aprendizaje: formación de posgrado e investigación, ejercicio profesional práctico (MT/TP), selección y concursos de titularidad, y remuneración promedio mensual.",
      indicators: [
        {
          id: "5.2.1",
          code: "5.2.1",
          name: "Formación de Posgrado y Experiencia en Investigación",
          type: "Cuantitativo",
          period: "Últimos 12 meses concluidos antes del inicio del proceso de cualificación.",
          formula: "FPEI = 100 * (PFPEI / TP)",
          formulaVars: [
            { key: "PFPEI", label: "Profesores con maestría/PhD afín y experiencia en I+D", defaultVal: 12, min: 0, max: 500, step: 0.5 },
            { key: "TP", label: "Número total de profesores (TP)", defaultVal: 20, min: 1, max: 500, step: 1 }
          ],
          unit: "%",
          standard: "Al menos, el 50% de los profesores satisfacen los requisitos indicados.",
          valuationTable: [
            { range: "Igual o mayor a 50%", min: 50, max: Infinity, category: "Satisfactorio", utility: 1 },
            { range: "Mayor o igual a 35% y menor a 50%", min: 35, max: 50, category: "Cuasi satisfactorio", utility: 0.7 },
            { range: "Mayor o igual a 25% y menor a 35%", min: 25, max: 35, category: "Poco satisfactorio", utility: 0.35 },
            { range: "Menor al 25%", min: -Infinity, max: 25, category: "Deficiente", utility: 0 }
          ],
          description: "Evalúa la capacidad del cuerpo docente para diseñar, implementar y ejecutar el posgrado mediante actividad investigativa y redacción académica. El profesor debe tener título de maestría académica o tecnológica o Ph.D. (o especialidad médica/odontológica en salud registrada en SENESCYT) en el campo específico, y haber dirigido o participado significativamente en al menos 1 proyecto de I+D concluido o en ejecución avanzada. Si obtuvo el título durante el período, se pondera proporcionalmente.",
          highlights: [
            "Maestría académica/tecnológica o Ph.D. correspondiente al campo específico",
            "Dirección o participación significativa en >= 1 proyecto I+D concluido o en ejecución avanzada",
            "Título obtenido durante el período se contabiliza proporcionalmente"
          ],
          evidences: [
            { id: "5.2.1-EV1", code: "EV 1", channel: "SIIES", text: "Registros en la SENESCYT de los títulos de los profesores." },
            { id: "5.2.1-EV2", code: "EV 2", channel: "SIIES", text: "Títulos o actas de grado de maestría o doctorado (PhD) de los profesores." },
            { id: "5.2.1-EV3", code: "EV 3", channel: "SIIES", text: "Evidencias de participación en I+D (documento del proyecto, informes de control, documento de salida, autocertificación o artículo publicado)." },
            { id: "5.2.1-EV4", code: "EV 4", channel: "SIIES", text: "Lista certificada de todos los profesores contratados (cédula, fechas, dedicación, carrera, título, asignaturas)." },
            { id: "5.2.1-EV5", code: "EV 5", channel: "SIIES", text: "Contratos de los profesores incluidos en la lista certificada." }
          ]
        },
        {
          id: "5.2.2",
          code: "5.2.2",
          name: "Ejercicio Profesional Práctico de Profesores MT o TP",
          type: "Cuantitativo",
          period: "Últimos 12 meses concluidos (acreditando >=24 meses de práctica dentro de los últimos 36 meses).",
          formula: "EPP = 100 * (PMTTPE / (NMT + NTP))",
          formulaVars: [
            { key: "PMTTPE", label: "Profesores MT o TP con título y >=24m práctica (últimos 36m)", defaultVal: 10, min: 0, max: 300, step: 1 },
            { key: "NMT", label: "Profesores MT de áreas profesionales (NMT)", defaultVal: 4, min: 0, max: 200, step: 1 },
            { key: "NTP", label: "Profesores TP de áreas profesionales (NTP)", defaultVal: 6, min: 0, max: 200, step: 1 }
          ],
          unit: "%",
          standard: "El 100% de los profesores con dedicación MT o TP de las áreas profesionales han realizado ejercicio profesional práctico en las condiciones indicadas.",
          valuationTable: [
            { range: "Igual 100%", min: 100, max: Infinity, category: "Satisfactorio", utility: 1 },
            { range: "Mayor o igual a 80% y menor a 100%", min: 80, max: 100, category: "Cuasi satisfactorio", utility: 0.7 },
            { range: "Mayor o igual a 70% y menor a 80%", min: 70, max: 80, category: "Poco satisfactorio", utility: 0.35 },
            { range: "Menor al 70%", min: -Infinity, max: 70, category: "Deficiente", utility: 0 }
          ],
          description: "Evalúa que los profesores MT o TP de asignaturas profesionales, formación práctica en entorno laboral real o titulación posean título profesional y hayan ejercido actividad profesional práctica al menos 24 meses en los últimos 36 meses. Facilita destrezas actuales, transferencia de innovación empresarial y enlaces para prácticas/I+D. Incluye ejercicio libre con contratos+facturas/informes o empresa propia con autocertificación y RUC.",
          highlights: [
            "Mínimo 24 meses de ejercicio práctico dentro de los últimos 36 meses",
            "Aplica a MT y TP en asignaturas profesionales, prácticas laborales o titulación",
            "Certificados laborales con 7 requisitos obligatorios o contratos/facturas/RUC"
          ],
          evidences: [
            { id: "5.2.2-EV1", code: "EV 1", channel: "SIIES", text: "Lista certificada de profesores de áreas profesionales (dedicación, título, asignaturas o tutoría práctica/titulación)." },
            { id: "5.2.2-EV2", code: "EV 2", channel: "SIIES", text: "Certificados de actividad laboral en hoja membretada con los 7 atributos obligatorios (contacto, cédula, fechas, puesto, firma, sello)." },
            { id: "5.2.2-EV3", code: "EV 3", channel: "SIIES", text: "Contratos por servicios profesionales con factura/informe recibido, o autocertificación + RUC si es empresa propia." }
          ]
        },
        {
          id: "5.2.3",
          code: "5.2.3",
          name: "Selección para Profesores",
          type: "Cualitativo",
          period: "Últimos 12 meses concluidos antes del inicio del proceso de cualificación.",
          supportIndicator: {
            label: "Indicador Cuantitativo de Sustento: Porcentaje de Profesores Titulares (TP)",
            formula: "TP = 100 * (NT / (NTC + NMT))",
            vars: [
              { key: "NT", label: "Profesores titulares (NT)", defaultVal: 11, min: 0, max: 300, step: 0.5 },
              { key: "NTC", label: "Profesores TC (NTC)", defaultVal: 12, min: 0, max: 300, step: 1 },
              { key: "NMT", label: "Profesores MT (NMT)", defaultVal: 4, min: 0, max: 300, step: 1 }
            ]
          },
          standard: "La institución desarrolla procesos de selección de profesores y concursos de méritos y oposición para el otorgamiento de titularidad, que son transparentes, técnicos y justos, para garantizar el ingreso a la institución de los mejores candidatos. Los procesos se desarrollan apegados a una norma interna que está enmarcada en las normas de la educación superior.",
          description: "Valora equilibradamente rasgos de impacto a largo plazo (vocación, dedicación al estudio, responsabilidad, talento, comunicación) y rasgos inmediatos (experiencia práctica y capacidad docente). Distingue entre selección interna de profesores no titulares (criterio de calidad CACES) y concursos de méritos y oposición para titularidad (exigencia legal RCE en públicas / procesos de selección en particulares), sustentado con el porcentaje de titularidad TP = 100 * NT / (NTC + NMT).",
          highlights: [
            "Equilibrio entre vocación/talento a largo plazo y capacidad/práctica inmediata",
            "Apego al RCE en concursos de méritos y oposición y norma interna vigente",
            "Registros de audio y video cumplen Art. 178 del COIP"
          ],
          fundamentalElements: [
            {
              id: "5.2.3-EF1",
              code: "EF 1",
              posValue: 2,
              weight: 0.67,
              text: "La institución ejecuta procesos de selección y/o concursos de méritos y oposición transparentes, técnicamente rigurosos y justos conforme normativa nacional e interna, considerando el indicador de sustento de titularidad (TP)."
            },
            {
              id: "5.2.3-EF2",
              code: "EF 2",
              posValue: 1,
              weight: 0.33,
              text: "Existe normativa interna aprobada y vigente (o manual de procesos equivalente) con objetivos, atributos de calidad, procedimientos, actores y dependencia responsable."
            }
          ],
          evidences: [
            { id: "5.2.3-EV1", code: "EV 1", channel: "SIIES", text: "Normativa interna aprobada y vigente, enmarcada en normas nacionales, para la selección de profesores." },
            { id: "5.2.3-EV2", code: "EV 2", channel: "SIIES", text: "Evidencias de divulgación pública y convocatorias (prensa, web institucional, comunicaciones a candidatos)." },
            { id: "5.2.3-EV3", code: "EV 3", channel: "SIIES + In situ", text: "Carpetas de candidatos, actas, grabaciones de entrevistas y clases demostrativas (Art. 178 COIP) y resultados." }
          ]
        },
        {
          id: "5.2.4",
          code: "5.2.4",
          name: "Remuneración Promedio Mensual TC",
          type: "Cuantitativo",
          period: "Últimos 12 meses concluidos antes del inicio del proceso de cualificación.",
          formula: "RPM = ((1/12) * MSE) / (NTC + 0.5 * NMT)",
          formulaVars: [
            { key: "MSE", label: "Masa salarial anual ejecutada TC y MT (USD)", defaultVal: 225000, min: 0, max: 10000000, step: 500 },
            { key: "NTC", label: "Número de profesores TC (NTC)", defaultVal: 12, min: 0, max: 300, step: 1 },
            { key: "NMT", label: "Número de profesores MT (NMT)", defaultVal: 4, min: 0, max: 300, step: 1 }
          ],
          unit: "USD",
          standard: "La remuneración promedio mensual de los profesores con dedicación a tiempo completo es de, al menos, USD. 1.200,00.",
          valuationTable: [
            { range: "Igual o mayor a 1.200", min: 1200, max: Infinity, category: "Satisfactorio", utility: 1 },
            { range: "Mayor o igual a 1.080 y menor a 1.200", min: 1080, max: 1200, category: "Cuasi satisfactorio", utility: 0.7 },
            { range: "Mayor o igual a 900 y menor a 1.080", min: 900, max: 1080, category: "Poco satisfactorio", utility: 0.35 },
            { range: "Menor a 900", min: -Infinity, max: 900, category: "Deficiente", utility: 0 }
          ],
          description: "Evalúa el reconocimiento salarial a profesores TC y MT equivalentes para atraer y retener talento docente. Excluye a rectores y vicerrectores para evitar distorsiones. No incluye aportes al IESS, décimos ni fondos de reserva. Modificaciones de dedicación requieren adéndum y salidas requieren documento de conclusión laboral.",
          highlights: [
            "Umbral satisfactorio >= USD 1.200,00 mensuales por TC equivalente",
            "Excluye rectores, vicerrectores, aportes IESS, décimos y fondos de reserva",
            "Requiere adéndums de dedicación y actas de terminación si aplica"
          ],
          evidences: [
            { id: "5.2.4-EV1", code: "EV 1", channel: "SIIES", text: "Contratos o nombramientos del personal académico del período (con adéndums o conclusión laboral)." },
            { id: "5.2.4-EV2", code: "EV 2", channel: "SIIES", text: "Mecanizados de aportes al IESS de los profesores de las carreras indicadas." },
            { id: "5.2.4-EV3", code: "EV 3", channel: "SIIES", text: "Facturas a nombre del interesado para profesores TC/MT sin relación de dependencia indicando meses pagados." }
          ]
        }
      ]
    },

    {
      id: "C3",
      code: "5.3",
      name: "Criterio 3: Docencia",
      shortName: "3. Docencia",
      color: "#d97706",
      summary: "Evalúa la capacidad institucional para diseñar, implementar y ejecutar un proceso docente de alto nivel científico-técnico y didáctico mediante PEA metodológicos, publicaciones docentes, infraestructura de prácticas y servicios bibliotecarios.",
      indicators: [
        {
          id: "5.3.1",
          code: "5.3.1",
          name: "Programas de Estudio de las Asignaturas (PEA)",
          type: "Cuantitativo",
          period: "Últimos 12 meses concluidos antes del inicio del proceso de cualificación.",
          formula: "PEA = 100 * (NPEAV / NAM)",
          formulaVars: [
            { key: "NPEAV", label: "Número de PEA validados (NPEAV)", defaultVal: 38, min: 0, max: 500, step: 1 },
            { key: "NAM", label: "Número de asignaturas en mallas (NAM)", defaultVal: 40, min: 1, max: 500, step: 1 }
          ],
          unit: "%",
          standard: "El 100% de los programas de estudio de las asignaturas (PEA) cumplen con los requisitos indicados en la Descripción.",
          valuationTable: [
            { range: "Igual 100%", min: 100, max: Infinity, category: "Satisfactorio", utility: 1 },
            { range: "Mayor o igual a 80% y menor a 100%", min: 80, max: 100, category: "Cuasi satisfactorio", utility: 0.7 },
            { range: "Mayor o igual a 70% y menor a 80%", min: 70, max: 80, category: "Poco satisfactorio", utility: 0.35 },
            { range: "Menor al 70%", min: -Infinity, max: 70, category: "Deficiente", utility: 0 }
          ],
          description: "El PEA es el documento rector de cada asignatura y requiere aprobación colectiva (no unipersonal). Debe contener 8 componentes metodológicos: (1) Datos generales + horas RRA 2023 Art. 22, (2) 4 funciones específicas (perfil de egreso, prerrequisitos, capacidades instrumentales, cultura general), (3) Resultados de aprendizaje cognitivo, procedimental y actitudinal, (4) Sistema de evaluación específico (Backward Design de Wiggins & McTighe), (5) Contenidos en unidades/secciones, (6) Metodología de enseñanza, (7) Actividades prácticas nominalizadas coincidentes con la Guía de Prácticas, y (8) Bibliografía básica y de consulta separadas. PEA no cargado en SIIES se considera no validado.",
          highlights: [
            "8 componentes metodológicos obligatorios + Backward Design en evaluación",
            "Debate y aprobación en colectivos de carrera (no acto administrativo unipersonal)",
            "Coincidencia exacta entre PEA y Guía de Prácticas; PEA faltante en SIIES = no validado"
          ],
          evidences: [
            { id: "5.3.1-EV1", code: "EV 1", channel: "SIIES", text: "Mallas curriculares de las carreras." },
            { id: "5.3.1-EV2", code: "EV 2", channel: "SIIES", text: "Documentos de inicio de clases o aplicación de rediseño y comunicación oficial al CES." },
            { id: "5.3.1-EV3", code: "EV 3", channel: "SIIES", text: "Programas de estudio de las asignaturas (PEA) cargados en SIIES." },
            { id: "5.3.1-EV4", code: "EV 4", channel: "SIIES", text: "Perfiles de egreso de las carreras." }
          ]
        },
        {
          id: "5.3.2",
          code: "5.3.2",
          name: "Publicaciones Docentes",
          type: "Cuantitativo",
          period: "Últimos 12 meses concluidos antes del inicio del proceso de cualificación.",
          formula: "PD = (4*NLT + 1.5*NF + 1*NCL + 1*NG) / (NTC + 0.5*NMT + 0.25*NTP)",
          formulaVars: [
            { key: "NLT", label: "Libros de texto (>=49 págs) (NLT)", defaultVal: 2, min: 0, max: 100, step: 1 },
            { key: "NF", label: "Folletos docentes (>=30 págs) (NF)", defaultVal: 3, min: 0, max: 100, step: 1 },
            { key: "NCL", label: "Capítulos de libro (NCL)", defaultVal: 4, min: 0, max: 200, step: 1 },
            { key: "NG", label: "Guías publicadas (estudio/práctica/dual/titulación) (NG)", defaultVal: 5, min: 0, max: 200, step: 1 },
            { key: "NTC", label: "Profesores TC (NTC)", defaultVal: 12, min: 0, max: 300, step: 1 },
            { key: "NMT", label: "Profesores MT (NMT)", defaultVal: 4, min: 0, max: 300, step: 1 },
            { key: "NTP", label: "Profesores TP (NTP)", defaultVal: 4, min: 0, max: 300, step: 1 }
          ],
          unit: "pts/prof",
          standard: "El instituto obtiene, al menos, un valor de 1 en este indicador.",
          valuationTable: [
            { range: "Igual o mayor a 1", min: 1, max: Infinity, category: "Satisfactorio", utility: 1 },
            { range: "Mayor o igual a 0.9 y menor a 1", min: 0.9, max: 1, category: "Cuasi satisfactorio", utility: 0.7 },
            { range: "Mayor o igual a 0.6 y menor a 0.9", min: 0.6, max: 0.9, category: "Poco satisfactorio", utility: 0.35 },
            { range: "Menor a 0.6", min: -Infinity, max: 0.6, category: "Deficiente", utility: 0 }
          ],
          description: "Evalúa la producción de materiales bibliográficos didácticos para soportar el trabajo autónomo (LOES Art. 120 maestría técnico-tecnológica). Libros >= 49 páginas (RAE) y folletos >= 30 páginas; guías de estudio, prácticas, entorno laboral y titulación. Todas requieren revisión (preferentemente externa) y adecuada editorialización (página legal, ISBN, créditos). Se registran hasta 2 capítulos por libro interinstitucional.",
          highlights: [
            "Pesos: Libro 4.0 · Folleto 1.5 · Capítulo 1.0 · Guía 1.0",
            "Libro >= 49 págs (sin cubiertas) y Folleto >= 30 págs",
            "Revisión (preferentemente externa) y editorialización con página legal / ISBN"
          ],
          evidences: [
            { id: "5.3.2-EV1", code: "EV 1", channel: "SIIES", text: "Versión digital en PDF de cada publicación ya editorializada." },
            { id: "5.3.2-EV2", code: "EV 2", channel: "SIIES", text: "Certificación institucional con intervalo de fechas de elaboración (mes y año)." },
            { id: "5.3.2-EV3", code: "EV 3", channel: "SIIES", text: "Contratos de autores (incluidos ex-profesores) probando vinculación al elaborar la obra." },
            { id: "5.3.2-EV4", code: "EV 4", channel: "SIIES", text: "Documentos/facturas/certificaciones de apoyo institucional a la obra." },
            { id: "5.3.2-EV5", code: "EV 5", channel: "SIIES", text: "Convenio o certificación interinstitucional de colectivos de autores (si corresponde)." }
          ]
        },
        {
          id: "5.3.3",
          code: "5.3.3",
          name: "Aulas, Laboratorios, Talleres y Áreas de Prácticas",
          type: "Cualitativo",
          period: "Últimos 12 meses concluidos antes del inicio del proceso de cualificación y visita in situ.",
          standard: "La formación práctica de los estudiantes se desarrolla en aulas, laboratorios, talleres y otras áreas, cuya existencia, equipamiento, insumos y otros recursos se corresponden con la tecnología de punta que dispone en el país, a efectos de contribuir a garantizar altos niveles de calidad en la formación práctica de los estudiantes en el entorno académico.",
          description: "Exige contacto con tecnologías de vanguardia nacional. Para equipamiento altamente costoso se admite convenio, contrato o arrendamiento formal. Todas las aulas del instituto se evalúan según mobiliario, computador institucional (ofimática, Windows/Linux, internet), proyección digital (>=20% interactivas), acceso internet y ambiente físico/mantenimiento (espacio, iluminación, acústica, ventilación, confort térmico, seguridad eléctrica, color claro, limpieza recurrente y basurero).",
          highlights: [
            "Equipamiento e insumos de tecnología de punta nacional en labs y talleres",
            "Al menos 20% de todas las aulas con medios de proyección digital interactivos",
            "Convenios/contratos válidos para equipamiento altamente costoso"
          ],
          fundamentalElements: [
            {
              id: "5.3.3-EF1",
              code: "EF 1",
              posValue: 4,
              weight: 0.4,
              text: "Existen los laboratorios, talleres y áreas de prácticas requeridos con equipamiento no fungible de avanzada en el país e insumos fungibles suficientes."
            },
            {
              id: "5.3.3-EF2",
              code: "EF 2",
              posValue: 3,
              weight: 0.3,
              text: "El estado de funcionalidad, mantenimiento, limpieza y orden de los espacios de formación satisface los objetivos de la Descripción."
            },
            {
              id: "5.3.3-EF3",
              code: "EF 3",
              posValue: 2,
              weight: 0.2,
              text: "El instituto ha establecido convenios, contratos o acuerdos escritos formales para acceder a equipamiento altamente costoso cuando aplica."
            },
            {
              id: "5.3.3-EF4",
              code: "EF 4",
              posValue: 1,
              weight: 0.1,
              text: "El 20% de las aulas de la institución cuenta con medios de proyección digital interactivos."
            }
          ],
          evidences: [
            { id: "5.3.3-EV1", code: "EV 1", channel: "Visita in situ", text: "Inspección de todas las aulas y de laboratorios, talleres, áreas de prácticas, equipos e insumos." },
            { id: "5.3.3-EV2", code: "EV 2", channel: "Visita in situ", text: "Inventario actualizado de equipos y equipos de seguridad en aulas, laboratorios y talleres." },
            { id: "5.3.3-EV3", code: "EV 3", channel: "SIIES", text: "Informes oficiales firmados por coordinadores sustentando el carácter de avanzada nacional del equipamiento e insumos." },
            { id: "5.3.3-EV4", code: "EV 4", channel: "SIIES", text: "Acuerdos, convenios o contratos firmados para uso de recursos altamente costosos externos." }
          ]
        },
        {
          id: "5.3.4",
          code: "5.3.4",
          name: "Servicios Bibliotecarios",
          type: "Cualitativo",
          period: "Últimos 12 meses concluidos antes del inicio del proceso de cualificación y visita in situ.",
          standard: "La institución cuenta con una biblioteca que posee un sistema informático específico que facilita su gestión y permite el acceso remoto al catálogo automatizado del acervo y a los documentos en formato digital. Su funcionamiento está normado y se encuentra a cargo de personal con preparación específica. Cuenta con condiciones adecuadas para el trabajo de los usuarios, que implica puestos de trabajo apropiados y acceso estable y con velocidad apropiada a internet. El acervo de la biblioteca tiene nivel de diversidad y actualización en las carreras de tecnología superior y tecnología superior universitaria que corresponden a los campos específicos en los que la institución ha solicitado cualificarse. El acervo de la biblioteca se enriquece, sistemáticamente, con documentación específica que la ha ido convirtiendo, paulatinamente, en un centro de referencia en los campos específicos correspondientes.",
          description: "Integra alfabetización informacional (búsqueda, citas, gestores), sistema informático automatizado con catálogo remoto y digitalización, personal capacitado (REBIUN), infraestructura para trabajo individual y grupal (cubículos aislados, computadores exclusivos, internet, ambiente físico y mantenimiento), acervo diverso para estudiantes e I+D docente, bibliotecas virtuales, indización temática y plan de adquisiciones con participación activa de colectivos de carrera.",
          highlights: [
            "Sistema informático de gestión con acceso remoto al catálogo e indización",
            "Al menos 1 biblioteca virtual suscrita utilizada por profesores y estudiantes",
            "Colectivos docentes participan en plan de adquisiciones, indización y aporte de documentos no comerciales"
          ],
          fundamentalElements: [
            { id: "5.3.4-EF1", code: "EF 1", posValue: 9, weight: 0.2, text: "El acervo es diverso, actualizado y suficiente para la formación integral en las carreras TS/TSU de los campos específicos." },
            { id: "5.3.4-EF2", code: "EF 2", posValue: 8, weight: 0.1777778, text: "Cuenta con sistema informático de gestión con acceso remoto a catálogo/digitales y seguimiento de uso utilizado eficazmente." },
            { id: "5.3.4-EF3", code: "EF 3", posValue: 7, weight: 0.1555556, text: "Están incorporadas en el sistema informático las referencias y el resultado de la indización por contenido." },
            { id: "5.3.4-EF4", code: "EF 4", posValue: 6, weight: 0.1333333, text: "Ofrece condiciones adecuadas para el trabajo individual y grupal de los usuarios." },
            { id: "5.3.4-EF5", code: "EF 5", posValue: 5, weight: 0.1111111, text: "Los colectivos de carrera obtienen documentación técnica no comercial (informes, catálogos, planos) y generan contenidos específicos." },
            { id: "5.3.4-EF6", code: "EF 6", posValue: 4, weight: 0.0888889, text: "Profesores y estudiantes acceden y utilizan al menos una biblioteca virtual suscrita por la institución." },
            { id: "5.3.4-EF7", code: "EF 7", posValue: 3, weight: 0.0666667, text: "El personal que atiende la biblioteca posee preparación específica para su adecuada gestión." },
            { id: "5.3.4-EF8", code: "EF 8", posValue: 2, weight: 0.0444444, text: "Estrecha relación entre colectivos de carrera y biblioteca para uso eficaz y catalogación." },
            { id: "5.3.4-EF9", code: "EF 9", posValue: 1, weight: 0.0222222, text: "Cuenta con plan de adquisiciones elaborado con participación de los profesores de las carreras afines." }
          ],
          evidences: [
            { id: "5.3.4-EV1", code: "EV 1", channel: "Visita in situ", text: "Sistema informático de gestión de biblioteca en pleno funcionamiento." },
            { id: "5.3.4-EV2", code: "EV 2", channel: "SIIES", text: "Preparación específica del personal técnico (SENESCYT, certificados de cursos)." },
            { id: "5.3.4-EV3", code: "EV 3", channel: "Visita in situ", text: "Verificación de las condiciones físicas, mobiliario, computadores y servicios." },
            { id: "5.3.4-EV4", code: "EV 4", channel: "Visita in situ", text: "Entrevistas a personal de biblioteca y a usuarios." },
            { id: "5.3.4-EV5", code: "EV 5", channel: "SIIES + In situ", text: "Participación docente en plan de adquisiciones y catalogación (actas, solicitudes)." },
            { id: "5.3.4-EV6", code: "EV 6", channel: "SIIES", text: "Listado de títulos especificando documentos no comerciales obtenidos o generados por carreras." },
            { id: "5.3.4-EV7", code: "EV 7", channel: "Visita in situ", text: "Verificación de existencia y revisión de los documentos del listado." },
            { id: "5.3.4-EV8", code: "EV 8", channel: "SIIES + In situ", text: "Coordinación e interrelación biblioteca-carreras (actas, informes de gestión, planes)." },
            { id: "5.3.4-EV9", code: "EV 9", channel: "SIIES + In situ", text: "Acceso y uso de bibliotecas virtuales (reportes estadísticos, contratos, pagos, entrevistas)." }
          ]
        }
      ]
    },

    {
      id: "C4",
      code: "5.4",
      name: "Criterio 4: Investigación y Desarrollo Experimental (I+D)",
      shortName: "4. Investigación (I+D)",
      color: "#7c3aed",
      summary: "Recoge la planificación estratégica (líneas, programas y proyectos), ejecución, participación estudiantil con PAPR, debate en colectivos y difusión de resultados de I+D y creación artística.",
      indicators: [
        {
          id: "5.4.1",
          code: "5.4.1",
          name: "Planificación, Ejecución y Resultados de I+D",
          type: "Cualitativo",
          period: "Últimos 12 meses concluidos antes del inicio del proceso de cualificación.",
          standard: "La planificación estratégica de la actividad de I+D y de creación artística se compone de líneas, programas y proyectos, que permiten concentrar los recursos disponibles, sobre todo humanos. Los programas de investigación responden a necesidades sociales y del proceso de creación artística. Los proyectos de I+D y de creación artística forman parte de programas y se ejecutan satisfactoriamente en función de sus objetivos cognitivos. Los estudiantes, dirigidos por sus profesores, participan en la ejecución de los proyectos. La intensidad del accionar en I+D y en creación artística se corresponde con el número de profesores que se disponen. La planificación de I+D y de creación artística en todos sus niveles, y los resultados de la ejecución de los proyectos, son objeto de debate en los colectivos académicos o en los espacios creativos correspondientes. La actividad de I+D y de creación artística está normada al interior de la institución y se desarrolla con altos estándares éticos.",
          description: "Abarca investigación básica, aplicada y desarrollo experimental (OCDE, 2003), y creación artística en institutos de artes. Exige concentrar esfuerzos en líneas pertinentes alineadas a vinculación, docencia y centros de producción; programas con objetivos y cronogramas; proyectos formulados con rigor; debate académico en colectivos; capacitación docente a largo plazo; y participación de estudiantes con Plan de Aprendizaje Práctico y de Rotación (PAPR) vinculado al perfil de egreso. Resultados publicados en web institucional e incorporados a biblioteca.",
          highlights: [
            "Cascada estratégica: Líneas -> Programas -> Proyectos (concentración de recursos)",
            "Participación estudiantil con PAPR sujeto a seguimiento y evaluación",
            "Documentos de salida subidos a la web institucional e ingresados a biblioteca",
            "Normativa interna de I+D con código de ética"
          ],
          fundamentalElements: [
            { id: "5.4.1-EF1", code: "EF 1", posValue: 10, weight: 0.181818182, text: "Los documentos de proyectos de I+D o creación artística están correctamente formulados, orientando en detalle la ejecución y confiabilidad." },
            { id: "5.4.1-EF2", code: "EF 2", posValue: 9, weight: 0.163636364, text: "Los proyectos se ejecutan según su plan con seguimiento, control y evaluación; existen proyectos concluidos con documentos de salida." },
            { id: "5.4.1-EF3", code: "EF 3", posValue: 8, weight: 0.145454545, text: "Existe planificación estratégica sustentada en diagnóstico con líneas y programas metodológicamente bien elaborados." },
            { id: "5.4.1-EF4", code: "EF 4", posValue: 7, weight: 0.127272727, text: "La intensidad del accionar en I+D se corresponde con la cantidad de profesores TC equivalentes de la carrera." },
            { id: "5.4.1-EF5", code: "EF 5", posValue: 6, weight: 0.109090909, text: "El plan de capacitación a largo plazo de los profesores participantes busca generar dominio creciente en el programa de I+D." },
            { id: "5.4.1-EF6", code: "EF 6", posValue: 5, weight: 0.090909091, text: "Planificación, proyectos y documentos de salida son objeto de análisis en los colectivos académicos o espacios artísticos." },
            { id: "5.4.1-EF7", code: "EF 7", posValue: 4, weight: 0.072727273, text: "Resultados plasmados en documentos de salida definitivos, subidos a la web institucional e ingresados al acervo de la biblioteca." },
            { id: "5.4.1-EF8", code: "EF 8", posValue: 3, weight: 0.054545455, text: "Normativa interna de I+D enmarcada en normas nacionales con estructura, roles y código de ética (incluyendo investigación con seres humanos)." },
            { id: "5.4.1-EF9", code: "EF 9", posValue: 2, weight: 0.036363636, text: "Participan estudiantes con Plan de Aprendizaje Práctico y de Rotación (PAPR) evaluado en función del perfil de egreso." },
            { id: "5.4.1-EF10", code: "EF 10", posValue: 1, weight: 0.018181818, text: "Los responsables de I+D pueden explicar y sustentar la planificación y el estado de su ejecución." }
          ],
          evidences: [
            { id: "5.4.1-EV1", code: "EV 1", channel: "SIIES", text: "Normativa interna sobre I+D." },
            { id: "5.4.1-EV2", code: "EV 2", channel: "SIIES", text: "Planificación estratégica de I+D y documentos de proyectos ejecutados o en ejecución." },
            { id: "5.4.1-EV3", code: "EV 3", channel: "SIIES", text: "Evidencias del análisis en colectivos de profesores (actas, entrevistas, material audiovisual)." },
            { id: "5.4.1-EV4", code: "EV 4", channel: "SIIES + In situ", text: "Evidencias de seguimiento, control y evaluación de la ejecución de proyectos." },
            { id: "5.4.1-EV5", code: "EV 5", channel: "SIIES + In situ", text: "Evidencias de participación estudiantil: PAPR y evaluación de cumplimiento." },
            { id: "5.4.1-EV6", code: "EV 6", channel: "SIIES", text: "Plan de capacitación de largo plazo de los profesores participantes en I+D." },
            { id: "5.4.1-EV7", code: "EV 7", channel: "Visita in situ", text: "Entrevistas a responsables de líneas/programas/proyectos, profesores y estudiantes." },
            { id: "5.4.1-EV8", code: "EV 8", channel: "SIIES", text: "Documentos de salida (informes oficiales, publicaciones, eventos científicos, tesis)." },
            { id: "5.4.1-EV9", code: "EV 9", channel: "Visita in situ", text: "Verificación de publicación de resultados en la web institucional." },
            { id: "5.4.1-EV10", code: "EV 10", channel: "Visita in situ", text: "Visita a la biblioteca para verificar absorción de documentos de salida." }
          ]
        }
      ]
    },

    {
      id: "C5",
      code: "5.5",
      name: "Criterio 5: Actividad de Producción de Bienes y Prestación de Servicios",
      shortName: "5. Producción y Servicios",
      color: "#db2777",
      summary: "Evalúa los centros de producción de bienes materiales, prestación de servicios y/o generación de productos artísticos gestionados por el instituto como escenarios reales de aprendizaje a escala comercial y articulación con funciones sustantivas.",
      indicators: [
        {
          id: "5.5.1",
          code: "5.5.1",
          name: "Funcionamiento Regular de los Centros de Producción y Servicios",
          type: "Cualitativo",
          period: "Últimos 12 meses concluidos antes del inicio del proceso de cualificación.",
          standard: "La institución gestiona centros de producción de bienes, de prestación de servicios y/o de generación de productos artísticos, los mismos que cuentan con los permisos de funcionamiento correspondientes. Se constata la adecuada calidad de los bienes, servicios y productos artísticos que se ofrecen, lo que contribuye a que sean apropiadamente demandados. En el caso de la generación de productos artísticos existe un reconocimiento al aporte que esta hace al mejoramiento de las cualidades estéticas de los artículos, especialmente decorativos, que consume la población. Existen normas para el funcionamiento del centro.",
          description: "El centro constituye un entorno laboral real a escala comercial dentro del instituto, aportando 5 beneficios: (1) formación práctica real, (2) fuente de ingresos, (3) entrenamiento a profesores jóvenes, (4) servicios comunitarios de vinculación y (5) proyectos y recolección de datos para I+D. Requiere independencia contable/gestión, permisos vigentes, satisfacción de usuarios/clientes, respeto laboral, seguridad e higiene y minimización de impacto ambiental.",
          highlights: [
            "Escala comercial con independencia económica y permisos de funcionamiento",
            "Satisfacción de clientes/usuarios y calidad funcional/estética",
            "Cumplimiento laboral, seguridad e higiene y gestión ambiental"
          ],
          fundamentalElements: [
            { id: "5.5.1-EF1", code: "EF 1", posValue: 4, weight: 0.4, text: "Gestión de actividades en escala comercial con independencia económica, reglamentación interna, registros y permisos de funcionamiento vigentes." },
            { id: "5.5.1-EF2", code: "EF 2", posValue: 3, weight: 0.3, text: "Clientes/usuarios reconocen calidad funcional y estética, reflejada en adecuados volúmenes de comercialización o entrega." },
            { id: "5.5.1-EF3", code: "EF 3", posValue: 2, weight: 0.2, text: "La reglamentación de las actividades respeta el marco normativo nacional y regulaciones laborales." },
            { id: "5.5.1-EF4", code: "EF 4", posValue: 1, weight: 0.1, text: "Garantía de derechos laborales, normas de seguridad e higiene en el trabajo y minimización del impacto ambiental." }
          ],
          evidences: [
            { id: "5.5.1-EV1", code: "EV 1", channel: "SIIES + In situ", text: "Estatuto institucional, normativa, manuales de procesos y entrevistas a responsables." },
            { id: "5.5.1-EV2", code: "EV 2", channel: "SIIES", text: "Registros y permisos de funcionamiento." },
            { id: "5.5.1-EV3", code: "EV 3", channel: "SIIES + In situ", text: "Observación de la actividad productiva y comercialización (informes económicos, facturas, encuestas a clientes)." },
            { id: "5.5.1-EV4", code: "EV 4", channel: "Visita in situ", text: "Entrevistas a quienes laboran en la producción de bienes y prestación de servicios." },
            { id: "5.5.1-EV5", code: "EV 5", channel: "SIIES", text: "Informes de auditorías ambientales (si existen) y normas ambientales internas." }
          ]
        },
        {
          id: "5.5.2",
          code: "5.5.2",
          name: "Desarrollo de las Funciones Sustantivas en los Centros",
          type: "Cualitativo",
          period: "Últimos 12 meses concluidos antes del inicio del proceso de cualificación.",
          standard: "Los centros de producción de bienes, de prestación de servicios y/o generación de productos artísticos, que gestiona el instituto son espacios en los que se ejecutan actividades de docencia, vinculación con la sociedad e investigación y desarrollo experimental e introducción de innovaciones, adecuadamente planificadas en función con las propuestas institucionales en cada una de ellas y con un elevado rigor académico.",
          description: "Exige que el rigor productivo sirva como ejemplo formativo crítico para los estudiantes y garantice mediciones confiables para proyectos de I+D. Integra docencia (APE, prácticas preprofesionales/dual, titulación), vinculación y educación continua con excelencia y calidez, proyectos I+D alineados a líneas institucionales, y recolección sistemática y ética de datos de procesos y usuarios.",
          highlights: [
            "Ejecución sistemática de Docencia (APE/Dual/Titulación), Vinculación e I+D",
            "Articulación estrecha entre centros y colectivos académicos",
            "Recolección planificada y ética de datos sobre procesos y usuarios"
          ],
          fundamentalElements: [
            { id: "5.5.2-EF1", code: "EF 1", posValue: 4, weight: 0.4, text: "Se desarrollan sistemáticamente y con alto rigor actividades docentes (APE, prácticas preprofesionales/formación dual, titulación) afines al posgrado." },
            { id: "5.5.2-EF2", code: "EF 2", posValue: 3, weight: 0.3, text: "Se desarrollan acciones de educación continua y programas de vinculación con la sociedad alineados a la planificación estratégica." },
            { id: "5.5.2-EF3", code: "EF 3", posValue: 2, weight: 0.2, text: "Se ejecutan sistemáticamente proyectos de I+D o creación artística alineados a las líneas y programas institucionales." },
            { id: "5.5.2-EF4", code: "EF 4", posValue: 1, weight: 0.1, text: "Se ejecuta de manera intencionada y planificada la recolección de datos sobre actividad y usuarios bajo estándares de ética científica." }
          ],
          evidences: [
            { id: "5.5.2-EV1", code: "EV 1", channel: "SIIES", text: "PEDI y POA sobre planificación estratégica de funciones sustantivas." },
            { id: "5.5.2-EV2", code: "EV 2", channel: "SIIES", text: "PEA, Guías de prácticas, PAPR y orientaciones de titulación vinculadas a los centros." },
            { id: "5.5.2-EV3", code: "EV 3", channel: "SIIES", text: "Programas/proyectos de vinculación y educación continua, informes, estadísticas y certificaciones." },
            { id: "5.5.2-EV4", code: "EV 4", channel: "SIIES", text: "Documentos, informes y estadísticas de programas y proyectos de I+D en los centros." },
            { id: "5.5.2-EV5", code: "EV 5", channel: "SIIES", text: "Instrucciones, matrices y formatos para captación, registro y conservación de datos." },
            { id: "5.5.2-EV6", code: "EV 6", channel: "Visita in situ", text: "Matrices y registros reales con datos captados en los centros." },
            { id: "5.5.2-EV7", code: "EV 7", channel: "Visita in situ", text: "Entrevistas a responsables de centros, coordinadores, profesores, estudiantes y usuarios." }
          ]
        }
      ]
    },

    {
      id: "ANEXOS",
      code: "Anexos",
      name: "Anexos Condicionales (Artes y Modalidad Online)",
      shortName: "Anexos (Artes / Online)",
      color: "#0891b2",
      summary: "Indicadores condicionales aplicables únicamente a instituciones/carreras aprobadas como de Artes (Anexo 1) o programas en modalidad Online (Anexo 2).",
      indicators: [
        {
          id: "Anexo1",
          code: "Anexo 1",
          name: "Formación de Posgrado y Experiencia de Creación Artística (Solo Artes)",
          type: "Cuantitativo",
          conditional: "arts",
          period: "Últimos 12 meses concluidos antes del inicio del proceso de cualificación.",
          formula: "FPECA = 100 * (PFPECA / TP)",
          formulaVars: [
            { key: "PFPECA", label: "Profesores con maestría/PhD y experiencia artística (PFPECA)", defaultVal: 5, min: 0, max: 300, step: 0.5 },
            { key: "TP", label: "Número total de profesores (TP)", defaultVal: 20, min: 1, max: 300, step: 1 }
          ],
          unit: "%",
          standard: "Al menos, el 20% de los profesores cumple con las condiciones indicadas en la Descripción.",
          valuationTable: [
            { range: "Mayor o igual a 20%", min: 20, max: Infinity, category: "Satisfactorio", utility: 1 },
            { range: "Mayor o igual a 15% y menor a 20%", min: 15, max: 20, category: "Cuasi satisfactorio", utility: 0.7 },
            { range: "Mayor o igual a 10% y menor a 15%", min: 10, max: 15, category: "Poco satisfactorio", utility: 0.35 },
            { range: "Menor al 10%", min: -Infinity, max: 10, category: "Deficiente", utility: 0 }
          ],
          description: "Aplica únicamente en carreras tecnológicas superiores y tecnológicas superiores universitarias aprobadas como de artes. Requiere título de maestría académica/tecnológica o Ph.D. (no incluye especialidades) y haber dirigido o participado significativamente en al menos un proyecto de creación artística (portafolio validado según reglamento CES).",
          highlights: [
            "Solo aplicable a institutos/conservatorios y carreras de artes",
            "No incluye especialidades como posgrado habilitante",
            "Requiere actas de validación de portafolio artístico (CES)"
          ],
          evidences: [
            { id: "A1-EV1", code: "EV 1", channel: "SIIES", text: "Registros en SENESCYT de títulos de maestría o PhD." },
            { id: "A1-EV2", code: "EV 2", channel: "SIIES", text: "Actas de validación del portafolio artístico conforme reglamento del CES." },
            { id: "A1-EV3", code: "EV 3", channel: "SIIES", text: "Lista certificada de profesores contratados de las carreras de artes." },
            { id: "A1-EV4", code: "EV 4", channel: "SIIES", text: "Contratos de los profesores incluidos en la lista." }
          ]
        },
        {
          id: "Anexo2",
          code: "Anexo 2",
          name: "Recursos Virtuales de Aprendizaje - RVA (Solo Online)",
          type: "Cualitativo",
          conditional: "online",
          period: "Últimos 12 meses concluidos antes del inicio del proceso de cualificación y visita in situ.",
          standard: "Los recursos virtuales de aprendizaje (RVA) con los que cuenta la institución permiten la interacción remota entre profesores y estudiantes a través de una plataforma. Los estudiantes acceden a recursos didácticos digitales existentes en la plataforma y esta registra los datos y conserva las evidencias de los procesos de cada asignatura. Estos recursos incluyen documentos orientativos y de contenido, programas informáticos utilizados en la actividad profesional, así como software que simulan situaciones reales. Los procesos están normados al interior de la institución y se dispone de tutoriales y otros recursos didácticos para la capacitación de los profesores y estudiantes en la utilización de la plataforma.",
          description: "Evalúa la infraestructura de Recursos Virtuales de Aprendizaje en modalidad online: acceso cotidiano a presentaciones, guías, software profesional y simuladores; registro y conservación de evidencias de evaluaciones y progreso; tutoriales para capacitación de docentes y estudiantes; y normativa aprobada de EVA (objetivos, responsable, seguridad, almacenamiento y soporte).",
          highlights: [
            "Solo aplicable a programas de posgrado en modalidad online",
            "Incluye software profesional y simuladores de situaciones reales",
            "Normativa EVA vigente con seguridad, almacenamiento y soporte"
          ],
          fundamentalElements: [
            { id: "A2-EF1", code: "EF 1", posValue: 4, weight: 0.4, text: "Disponibilidad y uso cotidiano de presentaciones, documentos orientativos, software profesional y simuladores que desarrollan pensamiento crítico." },
            { id: "A2-EF2", code: "EF 2", posValue: 3, weight: 0.3, text: "La plataforma registra datos y conserva evidencias de los procesos de cada asignatura (TS y TSU)." },
            { id: "A2-EF3", code: "EF 3", posValue: 2, weight: 0.2, text: "Existen tutoriales y recursos didácticos para capacitación de profesores y estudiantes en el uso de la plataforma." },
            { id: "A2-EF4", code: "EF 4", posValue: 1, weight: 0.1, text: "Normativa interna EVA aprobada y vigente (objetivos, responsable, lineamientos, seguridad, almacenamiento, soporte y uso)." }
          ],
          evidences: [
            { id: "A2-EV1", code: "EV 1", channel: "Visita in situ", text: "Verificación de plataforma con los recursos virtuales de aprendizaje." },
            { id: "A2-EV2", code: "EV 2", channel: "Visita in situ", text: "Reportes estadísticos de uso de la plataforma." },
            { id: "A2-EV3", code: "EV 3", channel: "Visita in situ", text: "Entrevistas a profesores y estudiantes." },
            { id: "A2-EV4", code: "EV 4", channel: "SIIES", text: "Normativa aprobada y vigente sobre EVA." },
            { id: "A2-EV5", code: "EV 5", channel: "SIIES", text: "Tutoriales y recursos didácticos para capacitación en plataforma." }
          ]
        }
      ]
    }
  ],

  /**
   * Definición de diagramas BPMN 2.0 (estilo Bizagi) organizados por carriles PHVA.
   * Coordenadas en espacio lógico SVG (ancho 1480 x alto 680).
   */
  diagrams: {
    MACRO: {
      id: "MACRO",
      title: "Macroproceso PHVA de Cualificación Académica (Vista Integral CACES)",
      poolName: "Proceso Institucional de Cualificación Académica — Posgrados Tecnológicos (ICSCU / UAFTT)",
      criterionId: null,
      width: 1480,
      height: 680,
      nodes: [
        {
          id: "m_start",
          type: "start",
          lane: "P",
          x: 115,
          y: 110,
          label: "Inicio Postulación\nCualificación",
          phvaNote: "La IES decide postular a la cualificación para ofertar posgrados tecnológicos (especialización o maestría)."
        },
        {
          id: "m_diag",
          type: "task",
          taskKind: "user",
          lane: "P",
          x: 260,
          y: 110,
          label: "Diagnóstico Externo/Interno\ny Propuesta Académica",
          indicatorId: "5.1.1",
          criterionId: "C1",
          sublabel: "Criterio 1 · Ind. 5.1.1",
          dataObjects: [{ label: "Propuesta + Diagnósticos\n(SIIES)", channel: "SIIES" }]
        },
        {
          id: "m_norm",
          type: "task",
          taskKind: "business",
          lane: "P",
          x: 470,
          y: 110,
          label: "Normativa Interna, PEDI/POA,\nLíneas I+D y Diseño PEA",
          indicatorId: "5.1.3",
          criterionId: "C1",
          sublabel: "C1 · C2 · C3 · C4",
          dataObjects: [{ label: "Normativas + PEDI/POA\n(SIIES)", channel: "SIIES" }]
        },
        {
          id: "m_prof",
          type: "task",
          taskKind: "user",
          lane: "H",
          x: 470,
          y: 270,
          label: "Gestión y Selección\ndel Claustro Docente",
          indicatorId: "5.2.1",
          criterionId: "C2",
          sublabel: "Criterio 2 · 5.2.1 a 5.2.4",
          dataObjects: [{ label: "SENESCYT + IESS + Contratos\n(SIIES)", channel: "SIIES" }]
        },
        {
          id: "m_doc",
          type: "task",
          taskKind: "manual",
          lane: "H",
          x: 685,
          y: 270,
          label: "Ejecución Docente, Labs,\nBiblioteca y Publicaciones",
          indicatorId: "5.3.1",
          criterionId: "C3",
          sublabel: "Criterio 3 · 5.3.1 a 5.3.4",
          dataObjects: [{ label: "PEA + PDF + Acervo\n(SIIES / In situ)", channel: "MIXTO" }]
        },
        {
          id: "m_id_prod",
          type: "task",
          taskKind: "service",
          lane: "H",
          x: 900,
          y: 270,
          label: "Ejecución I+D (PAPR) y\nCentros de Producción",
          indicatorId: "5.4.1",
          criterionId: "C4",
          sublabel: "Criterios 4 y 5",
          dataObjects: [{ label: "PAPR + Salidas + Permisos\n(SIIES / In situ)", channel: "MIXTO" }]
        },
        {
          id: "m_gw_cond",
          type: "gateway",
          gatewayKind: "inclusive",
          lane: "V",
          x: 685,
          y: 430,
          label: "¿Aplica Artes\nu Online?",
          conditionType: "macro_cond"
        },
        {
          id: "m_anexos",
          type: "task",
          taskKind: "script",
          lane: "V",
          x: 500,
          y: 430,
          label: "Evaluar Anexos\n(FPECA Artes / RVA Online)",
          indicatorId: "Anexo1",
          criterionId: "ANEXOS",
          sublabel: "Anexo 1 y Anexo 2"
        },
        {
          id: "m_eval",
          type: "task",
          taskKind: "script",
          lane: "V",
          x: 900,
          y: 430,
          label: "Autoevaluación AIC,\nCarga SIIES y Visita In Situ",
          indicatorId: "5.1.3",
          criterionId: "C1",
          sublabel: "Verificación Integral",
          dataObjects: [{ label: "Matriz Anexo 3 + Fórmulas\n(SIIES + In situ)", channel: "MIXTO" }]
        },
        {
          id: "m_gw_pass",
          type: "gateway",
          gatewayKind: "exclusive",
          lane: "V",
          x: 1110,
          y: 430,
          label: "¿Cumple Estándares\ndel Modelo?",
          conditionType: "global_pass"
        },
        {
          id: "m_actuar",
          type: "task",
          taskKind: "user",
          lane: "A",
          x: 1110,
          y: 590,
          label: "Plan de Mejora, Acciones\nCorrectivas y Estímulos",
          indicatorId: "5.1.3",
          criterionId: "C1",
          sublabel: "Retroalimentación PEDI/POA",
          dataObjects: [{ label: "Actas Colectivos + POA\n(SIIES)", channel: "SIIES" }]
        },
        {
          id: "m_end_ok",
          type: "end",
          lane: "A",
          x: 1350,
          y: 430,
          label: "Institución Cualificada\n(Posgrado Tecnológico)"
        }
      ],
      edges: [
        { id: "me1", from: "m_start", to: "m_diag" },
        { id: "me2", from: "m_diag", to: "m_norm" },
        { id: "me3", from: "m_norm", to: "m_prof", label: "Despliegue" },
        { id: "me4", from: "m_prof", to: "m_doc" },
        { id: "me5", from: "m_doc", to: "m_id_prod" },
        { id: "me6", from: "m_id_prod", to: "m_gw_cond", label: "Período 12m" },
        { id: "me7", from: "m_gw_cond", to: "m_anexos", label: "Sí (Artes/Online)", branch: "conditional" },
        { id: "me8", from: "m_anexos", to: "m_eval" },
        { id: "me9", from: "m_gw_cond", to: "m_eval", label: "Estándar", branch: "default" },
        { id: "me10", from: "m_eval", to: "m_gw_pass" },
        { id: "me11", from: "m_gw_pass", to: "m_end_ok", label: "Sí (Apto >= 70%)", branch: "pass" },
        { id: "me12", from: "m_gw_pass", to: "m_actuar", label: "Brechas / Mejora", branch: "fail" },
        { id: "me13", from: "m_actuar", to: "m_norm", label: "Ciclo PHVA", waypoints: [[260, 590], [260, 195], [470, 195]] }
      ]
    },

    C1: {
      id: "C1",
      title: "Criterio 1 PHVA: Propuesta Académica y Desarrollo Organizativo (5.1.1 – 5.1.3)",
      poolName: "Criterio 1 — Propuesta Académica, Colectivos Académicos y Aseguramiento Interno de la Calidad",
      criterionId: "C1",
      width: 1480,
      height: 680,
      nodes: [
        {
          id: "c1_start",
          type: "start",
          lane: "P",
          x: 110,
          y: 110,
          label: "Inicio Criterio 1\n(Últimos 12 meses)"
        },
        {
          id: "c1_p1",
          type: "task",
          taskKind: "business",
          lane: "P",
          x: 275,
          y: 110,
          label: "Normar Colectivos (5.1.2)\ny Sistema AIC (5.1.3)",
          indicatorId: "5.1.2",
          criterionId: "C1",
          sublabel: "LOES Art. 93 & 96",
          dataObjects: [{ label: "Normativas AIC y Colectivos\n(SIIES)", channel: "SIIES" }]
        },
        {
          id: "c1_p2",
          type: "task",
          taskKind: "user",
          lane: "P",
          x: 500,
          y: 110,
          label: "Elaborar Diagnósticos\nExterno/Interno y Propuesta",
          indicatorId: "5.1.1",
          criterionId: "C1",
          sublabel: "14 Componentes + TSU",
          dataObjects: [{ label: "Propuesta + Levantamientos\n(SIIES)", channel: "SIIES" }]
        },
        {
          id: "c1_h1",
          type: "task",
          taskKind: "user",
          lane: "H",
          x: 500,
          y: 270,
          label: "Debatir y Aprobar en\nColectivos (>= 6 meses)",
          indicatorId: "5.1.2",
          criterionId: "C1",
          sublabel: "Actas y Acuerdos",
          dataObjects: [{ label: "Actas + Certif. Antigüedad\n(SIIES)", channel: "SIIES" }]
        },
        {
          id: "c1_h2",
          type: "task",
          taskKind: "manual",
          lane: "H",
          x: 740,
          y: 270,
          label: "Acompañamiento AIC,\nCapacitación y Divulgación",
          indicatorId: "5.1.3",
          criterionId: "C1",
          sublabel: "Cultura de la Calidad",
          dataObjects: [{ label: "Talleres + Web/Carteleras\n(SIIES + In situ)", channel: "MIXTO" }]
        },
        {
          id: "c1_v1",
          type: "task",
          taskKind: "script",
          lane: "V",
          x: 740,
          y: 430,
          label: "Ejecutar Autoevaluación\n(y Pares Externos opc.)",
          indicatorId: "5.1.3",
          criterionId: "C1",
          sublabel: "Referente Modelo CACES",
          dataObjects: [{ label: "Informes + Pares Art.178 COIP\n(SIIES + In situ)", channel: "MIXTO" }]
        },
        {
          id: "c1_v2",
          type: "task",
          taskKind: "manual",
          lane: "V",
          x: 980,
          y: 430,
          label: "Valorar EFs (5.1.1, 5.1.2, 5.1.3)\ny Entrevistas In Situ",
          indicatorId: "5.1.1",
          criterionId: "C1",
          sublabel: "Anexo 3 · Pesos 4..1 / 7..1"
        },
        {
          id: "c1_gw",
          type: "gateway",
          gatewayKind: "exclusive",
          lane: "V",
          x: 1185,
          y: 430,
          label: "¿Criterio 1\nSatisfactorio?",
          conditionType: "criterion_pass",
          criterionTarget: "C1"
        },
        {
          id: "c1_a1",
          type: "task",
          taskKind: "user",
          lane: "A",
          x: 1185,
          y: 590,
          label: "Integrar Acciones Correctivas,\nMejora y Estímulo a PEDI/POA",
          indicatorId: "5.1.3",
          criterionId: "C1",
          sublabel: "Superar Limitaciones 5.1.1",
          dataObjects: [{ label: "PEDI / POA Actualizados\n(SIIES + In situ)", channel: "MIXTO" }]
        },
        {
          id: "c1_end",
          type: "end",
          lane: "A",
          x: 1380,
          y: 430,
          label: "Criterio 1\nValidado"
        }
      ],
      edges: [
        { id: "c1e1", from: "c1_start", to: "c1_p1" },
        { id: "c1e2", from: "c1_p1", to: "c1_p2" },
        { id: "c1e3", from: "c1_p2", to: "c1_h1" },
        { id: "c1e4", from: "c1_h1", to: "c1_h2" },
        { id: "c1e5", from: "c1_h2", to: "c1_v1" },
        { id: "c1e6", from: "c1_v1", to: "c1_v2" },
        { id: "c1e7", from: "c1_v2", to: "c1_gw" },
        { id: "c1e8", from: "c1_gw", to: "c1_end", label: "Sí (>= 0.7)", branch: "pass" },
        { id: "c1e9", from: "c1_gw", to: "c1_a1", label: "No / Mejora", branch: "fail" },
        { id: "c1e10", from: "c1_a1", to: "c1_p2", label: "Retroalimentación", waypoints: [[275, 590], [275, 195], [500, 195]] }
      ]
    },

    C2: {
      id: "C2",
      title: "Criterio 2 PHVA: Profesores (5.2.1 – 5.2.4)",
      poolName: "Criterio 2 — Posgrado e I+D, Ejercicio Práctico MT/TP, Selección/Titularidad y Remuneración TC",
      criterionId: "C2",
      width: 1480,
      height: 680,
      nodes: [
        {
          id: "c2_start",
          type: "start",
          lane: "P",
          x: 110,
          y: 110,
          label: "Inicio Criterio 2\n(Plan Docente)"
        },
        {
          id: "c2_p1",
          type: "task",
          taskKind: "business",
          lane: "P",
          x: 290,
          y: 110,
          label: "Aprobar Norma de Selección\n(RCE) y Presupuesto Salarial",
          indicatorId: "5.2.3",
          criterionId: "C2",
          sublabel: "Ind. 5.2.3 & 5.2.4",
          dataObjects: [{ label: "Norma Selección / Manual\n(SIIES)", channel: "SIIES" }]
        },
        {
          id: "c2_h1",
          type: "task",
          taskKind: "user",
          lane: "H",
          x: 290,
          y: 270,
          label: "Convocar Selección y Concursos\nde Méritos y Oposición",
          indicatorId: "5.2.3",
          criterionId: "C2",
          sublabel: "Evaluar Vocación + Práctica",
          dataObjects: [{ label: "Convocatorias + Carpetas + A/V\n(SIIES + In situ)", channel: "MIXTO" }]
        },
        {
          id: "c2_h2",
          type: "task",
          taskKind: "user",
          lane: "H",
          x: 530,
          y: 270,
          label: "Vincular Docentes Posgrado/I+D\ny Prácticos MT/TP (>=24m)",
          indicatorId: "5.2.1",
          criterionId: "C2",
          sublabel: "Ind. 5.2.1 & 5.2.2",
          dataObjects: [{ label: "SENESCYT + Certif. Laboral\n(SIIES)", channel: "SIIES" }]
        },
        {
          id: "c2_h3",
          type: "task",
          taskKind: "service",
          lane: "H",
          x: 770,
          y: 270,
          label: "Ejecutar Nómina TC/MT\n(sin Rector/Vicerrector)",
          indicatorId: "5.2.4",
          criterionId: "C2",
          sublabel: "Masa Salarial Anual (MSE)",
          dataObjects: [{ label: "Contratos + IESS + Facturas\n(SIIES)", channel: "SIIES" }]
        },
        {
          id: "c2_v1",
          type: "task",
          taskKind: "script",
          lane: "V",
          x: 530,
          y: 430,
          label: "Calcular FPEI (>=50%)\ny EPP (=100%)",
          indicatorId: "5.2.1",
          criterionId: "C2",
          sublabel: "Tablas 3 y 4"
        },
        {
          id: "c2_v2",
          type: "task",
          taskKind: "script",
          lane: "V",
          x: 770,
          y: 430,
          label: "Calcular TP (Sustento 5.2.3)\ny RPM (>= USD 1.200)",
          indicatorId: "5.2.4",
          criterionId: "C2",
          sublabel: "Tabla 5 + EF 5.2.3"
        },
        {
          id: "c2_gw",
          type: "gateway",
          gatewayKind: "exclusive",
          lane: "V",
          x: 1030,
          y: 430,
          label: "¿Cumple Estándares\nDocentes?",
          conditionType: "criterion_pass",
          criterionTarget: "C2"
        },
        {
          id: "c2_a1",
          type: "task",
          taskKind: "user",
          lane: "A",
          x: 1030,
          y: 590,
          label: "Plan de Titularidad, Formación\nPosgrado/I+D y Ajuste Salarial",
          indicatorId: "5.2.4",
          criterionId: "C2",
          sublabel: "Retención y Cualificación"
        },
        {
          id: "c2_end",
          type: "end",
          lane: "A",
          x: 1320,
          y: 430,
          label: "Criterio 2\nValidado"
        }
      ],
      edges: [
        { id: "c2e1", from: "c2_start", to: "c2_p1" },
        { id: "c2e2", from: "c2_p1", to: "c2_h1" },
        { id: "c2e3", from: "c2_h1", to: "c2_h2" },
        { id: "c2e4", from: "c2_h2", to: "c2_h3" },
        { id: "c2e5", from: "c2_h3", to: "c2_v1", waypoints: [[770, 345], [530, 345]] },
        { id: "c2e6", from: "c2_v1", to: "c2_v2" },
        { id: "c2e7", from: "c2_v2", to: "c2_gw" },
        { id: "c2e8", from: "c2_gw", to: "c2_end", label: "Sí (>= 0.7)", branch: "pass" },
        { id: "c2e9", from: "c2_gw", to: "c2_a1", label: "Brechas", branch: "fail" },
        { id: "c2e10", from: "c2_a1", to: "c2_p1", label: "Actualizar Plan", waypoints: [[160, 590], [160, 195], [290, 195]] }
      ]
    },

    C3: {
      id: "C3",
      title: "Criterio 3 PHVA: Docencia (5.3.1 – 5.3.4)",
      poolName: "Criterio 3 — PEA, Publicaciones Docentes, Aulas/Laboratorios/Talleres y Servicios Bibliotecarios",
      criterionId: "C3",
      width: 1480,
      height: 680,
      nodes: [
        {
          id: "c3_start",
          type: "start",
          lane: "P",
          x: 110,
          y: 110,
          label: "Inicio Criterio 3\n(Diseño Docente)"
        },
        {
          id: "c3_p1",
          type: "task",
          taskKind: "user",
          lane: "P",
          x: 295,
          y: 110,
          label: "Elaborar y Aprobar PEA en\nColectivos (Backward Design)",
          indicatorId: "5.3.1",
          criterionId: "C3",
          sublabel: "8 Componentes + RRA Art.22",
          dataObjects: [{ label: "Mallas + PEA + Perfiles\n(SIIES)", channel: "SIIES" }]
        },
        {
          id: "c3_p2",
          type: "task",
          taskKind: "business",
          lane: "P",
          x: 530,
          y: 110,
          label: "Plan de Adquisiciones Biblioteca\ny Convenios de Equipamiento",
          indicatorId: "5.3.4",
          criterionId: "C3",
          sublabel: "Ind. 5.3.3 & 5.3.4",
          dataObjects: [{ label: "Convenios Equipos + Plan Bib.\n(SIIES)", channel: "SIIES" }]
        },
        {
          id: "c3_h1",
          type: "task",
          taskKind: "user",
          lane: "H",
          x: 360,
          y: 270,
          label: "Producir y Editorializar\nPublicaciones Docentes (ISBN)",
          indicatorId: "5.3.2",
          criterionId: "C3",
          sublabel: "Libros, Folletos, Cap., Guías",
          dataObjects: [{ label: "PDF Editorializado + Contratos\n(SIIES)", channel: "SIIES" }]
        },
        {
          id: "c3_h2",
          type: "task",
          taskKind: "manual",
          lane: "H",
          x: 615,
          y: 270,
          label: "Operar Aulas (>=20% Interact.),\nLabs y Talleres de Punta",
          indicatorId: "5.3.3",
          criterionId: "C3",
          sublabel: "Guías Prácticas + Insumos",
          dataObjects: [{ label: "Inventario + Informes Coord.\n(SIIES + In situ)", channel: "MIXTO" }]
        },
        {
          id: "c3_h3",
          type: "task",
          taskKind: "service",
          lane: "H",
          x: 870,
          y: 270,
          label: "Gestionar Biblioteca, Sistema\nRemoto, Indización y Virtual",
          indicatorId: "5.3.4",
          criterionId: "C3",
          sublabel: "9 EFs · Docentes + Biblioteca",
          dataObjects: [{ label: "Catálogo + Bib. Virtual\n(SIIES + In situ)", channel: "MIXTO" }]
        },
        {
          id: "c3_v1",
          type: "task",
          taskKind: "script",
          lane: "V",
          x: 615,
          y: 430,
          label: "Calcular PEA (=100%)\ny PD (>=1.0)",
          indicatorId: "5.3.1",
          criterionId: "C3",
          sublabel: "Tablas 6 y 7"
        },
        {
          id: "c3_v2",
          type: "task",
          taskKind: "manual",
          lane: "V",
          x: 870,
          y: 430,
          label: "Inspección In Situ de Aulas,\nLabs y Servicios Bibliotecarios",
          indicatorId: "5.3.3",
          criterionId: "C3",
          sublabel: "Anexo 3 (5.3.3 & 5.3.4)"
        },
        {
          id: "c3_gw",
          type: "gateway",
          gatewayKind: "exclusive",
          lane: "V",
          x: 1110,
          y: 430,
          label: "¿Cumple Estándares\nde Docencia?",
          conditionType: "criterion_pass",
          criterionTarget: "C3"
        },
        {
          id: "c3_a1",
          type: "task",
          taskKind: "user",
          lane: "A",
          x: 1110,
          y: 590,
          label: "Actualizar PEA, Impulsar Obras,\nRenovar Equipos y Acervo",
          indicatorId: "5.3.2",
          criterionId: "C3",
          sublabel: "Innovación Pedagógica y Estímulos"
        },
        {
          id: "c3_end",
          type: "end",
          lane: "A",
          x: 1360,
          y: 430,
          label: "Criterio 3\nValidado"
        }
      ],
      edges: [
        { id: "c3e1", from: "c3_start", to: "c3_p1" },
        { id: "c3e2", from: "c3_p1", to: "c3_p2" },
        { id: "c3e3", from: "c3_p2", to: "c3_h1", waypoints: [[530, 195], [360, 195]] },
        { id: "c3e4", from: "c3_h1", to: "c3_h2" },
        { id: "c3e5", from: "c3_h2", to: "c3_h3" },
        { id: "c3e6", from: "c3_h3", to: "c3_v1", waypoints: [[870, 355], [615, 355]] },
        { id: "c3e7", from: "c3_v1", to: "c3_v2" },
        { id: "c3e8", from: "c3_v2", to: "c3_gw" },
        { id: "c3e9", from: "c3_gw", to: "c3_end", label: "Sí (>= 0.7)", branch: "pass" },
        { id: "c3e10", from: "c3_gw", to: "c3_a1", label: "Brechas", branch: "fail" },
        { id: "c3e11", from: "c3_a1", to: "c3_p1", label: "Mejora Continua", waypoints: [[185, 590], [185, 195], [295, 195]] }
      ]
    },

    C4: {
      id: "C4",
      title: "Criterio 4 PHVA: Investigación y Desarrollo Experimental I+D (5.4.1)",
      poolName: "Criterio 4 — Planificación Estratégica (Líneas/Programas/Proyectos), Ejecución con PAPR y Resultados",
      criterionId: "C4",
      width: 1480,
      height: 680,
      nodes: [
        {
          id: "c4_start",
          type: "start",
          lane: "P",
          x: 110,
          y: 110,
          label: "Inicio Criterio 4\n(I+D / Creación Art.)"
        },
        {
          id: "c4_p1",
          type: "task",
          taskKind: "business",
          lane: "P",
          x: 295,
          y: 110,
          label: "Normar I+D y Código de Ética;\nDefinir Líneas y Programas",
          indicatorId: "5.4.1",
          criterionId: "C4",
          sublabel: "EF 3 & EF 8 · OCDE Frascati",
          dataObjects: [{ label: "Normativa + Plan Estratégico I+D\n(SIIES)", channel: "SIIES" }]
        },
        {
          id: "c4_p2",
          type: "task",
          taskKind: "user",
          lane: "P",
          x: 540,
          y: 110,
          label: "Formular Proyectos I+D y\nPlan Capacitación + PAPR",
          indicatorId: "5.4.1",
          criterionId: "C4",
          sublabel: "EF 1, EF 4, EF 5, EF 9",
          dataObjects: [{ label: "Proyectos + PAPR + Cap. Largo Plazo\n(SIIES)", channel: "SIIES" }]
        },
        {
          id: "c4_h1",
          type: "task",
          taskKind: "user",
          lane: "H",
          x: 540,
          y: 270,
          label: "Debatir en Colectivos y\nEjecutar Proyectos con Estudiantes",
          indicatorId: "5.4.1",
          criterionId: "C4",
          sublabel: "EF 2, EF 6 & EF 9",
          dataObjects: [{ label: "Actas Colectivos + Ejecución\n(SIIES)", channel: "SIIES" }]
        },
        {
          id: "c4_h2",
          type: "task",
          taskKind: "service",
          lane: "H",
          x: 790,
          y: 270,
          label: "Generar Documentos de Salida\ny Cargar en Web y Biblioteca",
          indicatorId: "5.4.1",
          criterionId: "C4",
          sublabel: "EF 7 · Sistema de Absorción",
          dataObjects: [{ label: "Informes, Artículos, Tesis\n(SIIES)", channel: "SIIES" }]
        },
        {
          id: "c4_v1",
          type: "task",
          taskKind: "manual",
          lane: "V",
          x: 790,
          y: 430,
          label: "Seguimiento, Control, Evaluación\nPAPR, Web y Visita Biblioteca",
          indicatorId: "5.4.1",
          criterionId: "C4",
          sublabel: "EF 2, EF 7, EF 9 & EF 10",
          dataObjects: [{ label: "Entrevistas + Web + Biblioteca\n(In situ)", channel: "Visita in situ" }]
        },
        {
          id: "c4_gw",
          type: "gateway",
          gatewayKind: "exclusive",
          lane: "V",
          x: 1050,
          y: 430,
          label: "¿Cumple 10 EFs\nde I+D?",
          conditionType: "criterion_pass",
          criterionTarget: "C4"
        },
        {
          id: "c4_a1",
          type: "task",
          taskKind: "user",
          lane: "A",
          x: 1050,
          y: 590,
          label: "Ajustar Líneas, Fortalecer\nCapacitación y Proyectos I+D",
          indicatorId: "5.4.1",
          criterionId: "C4",
          sublabel: "Concentración de Recursos"
        },
        {
          id: "c4_end",
          type: "end",
          lane: "A",
          x: 1320,
          y: 430,
          label: "Criterio 4\nValidado"
        }
      ],
      edges: [
        { id: "c4e1", from: "c4_start", to: "c4_p1" },
        { id: "c4e2", from: "c4_p1", to: "c4_p2" },
        { id: "c4e3", from: "c4_p2", to: "c4_h1" },
        { id: "c4e4", from: "c4_h1", to: "c4_h2" },
        { id: "c4e5", from: "c4_h2", to: "c4_v1" },
        { id: "c4e6", from: "c4_v1", to: "c4_gw" },
        { id: "c4e7", from: "c4_gw", to: "c4_end", label: "Sí (>= 0.7)", branch: "pass" },
        { id: "c4e8", from: "c4_gw", to: "c4_a1", label: "Brechas", branch: "fail" },
        { id: "c4e9", from: "c4_a1", to: "c4_p2", label: "Reorientar Plan", waypoints: [[420, 590], [420, 195], [540, 195]] }
      ]
    },

    C5: {
      id: "C5",
      title: "Criterio 5 PHVA: Centros de Producción y Prestación de Servicios (5.5.1 – 5.5.2)",
      poolName: "Criterio 5 — Funcionamiento Regular Comercial y Desarrollo de Funciones Sustantivas en Centros",
      criterionId: "C5",
      width: 1480,
      height: 680,
      nodes: [
        {
          id: "c5_start",
          type: "start",
          lane: "P",
          x: 110,
          y: 110,
          label: "Inicio Criterio 5\n(Centros Prod./Serv.)"
        },
        {
          id: "c5_p1",
          type: "task",
          taskKind: "business",
          lane: "P",
          x: 295,
          y: 110,
          label: "Reglamentar Centro, Permisos,\nSeguridad Laboral y Ambiental",
          indicatorId: "5.5.1",
          criterionId: "C5",
          sublabel: "Ind. 5.5.1 · EF 1, EF 3, EF 4",
          dataObjects: [{ label: "Estatuto + Permisos + Normas\n(SIIES)", channel: "SIIES" }]
        },
        {
          id: "c5_p2",
          type: "task",
          taskKind: "user",
          lane: "P",
          x: 545,
          y: 110,
          label: "Planificar Docencia, Vinculación,\nI+D y Protocolos de Datos",
          indicatorId: "5.5.2",
          criterionId: "C5",
          sublabel: "PEDI/POA + PEA/PAPR + Matrices",
          dataObjects: [{ label: "PEDI/POA + PAPR + Instrucc.\n(SIIES)", channel: "SIIES" }]
        },
        {
          id: "c5_h1",
          type: "task",
          taskKind: "manual",
          lane: "H",
          x: 545,
          y: 270,
          label: "Operar Escala Comercial\n(Bienes / Servicios / Artes)",
          indicatorId: "5.5.1",
          criterionId: "C5",
          sublabel: "Ind. 5.5.1 · EF 1 & EF 2",
          dataObjects: [{ label: "Facturas + Inf. Económicos\n(SIIES + In situ)", channel: "MIXTO" }]
        },
        {
          id: "c5_h2",
          type: "task",
          taskKind: "user",
          lane: "H",
          x: 800,
          y: 270,
          label: "Ejecutar APE/Dual/Titulación,\nVinculación, I+D y Captar Datos",
          indicatorId: "5.5.2",
          criterionId: "C5",
          sublabel: "Ind. 5.5.2 · EF 1 a EF 4",
          dataObjects: [{ label: "Registros + Datos Éticos\n(SIIES + In situ)", channel: "MIXTO" }]
        },
        {
          id: "c5_v1",
          type: "task",
          taskKind: "manual",
          lane: "V",
          x: 800,
          y: 430,
          label: "Verificar Demanda, Auditoría\nAmbiental y Entrevistas In Situ",
          indicatorId: "5.5.1",
          criterionId: "C5",
          sublabel: "Anexo 3 (5.5.1 & 5.5.2)",
          dataObjects: [{ label: "Encuestas + Entrevistas\n(In situ)", channel: "Visita in situ" }]
        },
        {
          id: "c5_gw",
          type: "gateway",
          gatewayKind: "exclusive",
          lane: "V",
          x: 1060,
          y: 430,
          label: "¿Cumple Estándares\nde Centros?",
          conditionType: "criterion_pass",
          criterionTarget: "C5"
        },
        {
          id: "c5_a1",
          type: "task",
          taskKind: "user",
          lane: "A",
          x: 1060,
          y: 590,
          label: "Optimizar Gestión Comercial,\nRigor Académico y Datos I+D",
          indicatorId: "5.5.2",
          criterionId: "C5",
          sublabel: "Articulación Colectivos-Centros"
        },
        {
          id: "c5_end",
          type: "end",
          lane: "A",
          x: 1320,
          y: 430,
          label: "Criterio 5\nValidado"
        }
      ],
      edges: [
        { id: "c5e1", from: "c5_start", to: "c5_p1" },
        { id: "c5e2", from: "c5_p1", to: "c5_p2" },
        { id: "c5e3", from: "c5_p2", to: "c5_h1" },
        { id: "c5e4", from: "c5_h1", to: "c5_h2" },
        { id: "c5e5", from: "c5_h2", to: "c5_v1" },
        { id: "c5e6", from: "c5_v1", to: "c5_gw" },
        { id: "c5e7", from: "c5_gw", to: "c5_end", label: "Sí (>= 0.7)", branch: "pass" },
        { id: "c5e8", from: "c5_gw", to: "c5_a1", label: "Brechas", branch: "fail" },
        { id: "c5e9", from: "c5_a1", to: "c5_p2", label: "Mejora Continua", waypoints: [[420, 590], [420, 195], [545, 195]] }
      ]
    },

    ANEXOS: {
      id: "ANEXOS",
      title: "Anexos Condicionales PHVA: Carreras de Artes (Anexo 1) y Modalidad Online (Anexo 2)",
      poolName: "Evaluación Condicional — Creación Artística (Artes) y Recursos Virtuales de Aprendizaje (Online)",
      criterionId: "ANEXOS",
      width: 1480,
      height: 680,
      nodes: [
        {
          id: "ax_start",
          type: "start",
          lane: "P",
          x: 110,
          y: 110,
          label: "Inicio Anexos\nCondicionales"
        },
        {
          id: "ax_p1",
          type: "task",
          taskKind: "business",
          lane: "P",
          x: 310,
          y: 110,
          label: "Definir Normativa EVA (Anexo 2)\ny Perfil Artístico Docente (Anexo 1)",
          indicatorId: "Anexo2",
          criterionId: "ANEXOS",
          sublabel: "Seguridad, Soporte y Portafolio",
          dataObjects: [{ label: "Normativa EVA vigente\n(SIIES)", channel: "SIIES" }]
        },
        {
          id: "ax_h1",
          type: "task",
          taskKind: "user",
          lane: "H",
          x: 310,
          y: 270,
          label: "Validar Portafolios Artísticos\ny Proyectos de Creación (Artes)",
          indicatorId: "Anexo1",
          criterionId: "ANEXOS",
          sublabel: "Anexo 1 · Reglamento CES",
          dataObjects: [{ label: "SENESCYT + Actas Portafolio\n(SIIES)", channel: "SIIES" }]
        },
        {
          id: "ax_h2",
          type: "task",
          taskKind: "service",
          lane: "H",
          x: 590,
          y: 270,
          label: "Desplegar RVA, Simuladores\ny Tutoriales en Plataforma",
          indicatorId: "Anexo2",
          criterionId: "ANEXOS",
          sublabel: "Anexo 2 · Registro Asignaturas",
          dataObjects: [{ label: "Tutoriales + Plataforma\n(SIIES + In situ)", channel: "MIXTO" }]
        },
        {
          id: "ax_v1",
          type: "task",
          taskKind: "script",
          lane: "V",
          x: 590,
          y: 430,
          label: "Calcular FPECA (>=20%)\ny Verificar RVA In Situ",
          indicatorId: "Anexo1",
          criterionId: "ANEXOS",
          sublabel: "Tabla 1 + Tabla 2 Anexo 2",
          dataObjects: [{ label: "Reportes Uso + Entrevistas\n(In situ)", channel: "Visita in situ" }]
        },
        {
          id: "ax_gw",
          type: "gateway",
          gatewayKind: "exclusive",
          lane: "V",
          x: 920,
          y: 430,
          label: "¿Cumple Anexos\nAplicables?",
          conditionType: "criterion_pass",
          criterionTarget: "ANEXOS"
        },
        {
          id: "ax_a1",
          type: "task",
          taskKind: "user",
          lane: "A",
          x: 920,
          y: 590,
          label: "Ampliar Simuladores RVA,\nCapacitación y Posgrados Artes",
          indicatorId: "Anexo2",
          criterionId: "ANEXOS",
          sublabel: "Cierre de Brechas"
        },
        {
          id: "ax_end",
          type: "end",
          lane: "A",
          x: 1260,
          y: 430,
          label: "Anexos\nValidados"
        }
      ],
      edges: [
        { id: "axe1", from: "ax_start", to: "ax_p1" },
        { id: "axe2", from: "ax_p1", to: "ax_h1" },
        { id: "axe3", from: "ax_h1", to: "ax_h2" },
        { id: "axe4", from: "ax_h2", to: "ax_v1" },
        { id: "axe5", from: "ax_v1", to: "ax_gw" },
        { id: "axe6", from: "ax_gw", to: "ax_end", label: "Sí (>= 0.7)", branch: "pass" },
        { id: "axe7", from: "ax_gw", to: "ax_a1", label: "Brechas", branch: "fail" },
        { id: "axe8", from: "ax_a1", to: "ax_p1", label: "Ciclo PHVA", waypoints: [[180, 590], [180, 195], [310, 195]] }
      ]
    }
  }
};
