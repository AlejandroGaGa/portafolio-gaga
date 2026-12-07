import type { Localized } from '@/core/types/localized.type';

/** Pregunta típica de reclutamiento con la respuesta que Alejandro aprobó. */
export interface RecruiterAnswer {
  /** Pregunta tal como la mostraría Milo en sus botones. */
  readonly question: string;
  readonly topic: string;
  readonly answer: string;
}

/**
 * Respuestas de Alejandro a preguntas comunes de reclutadores y líderes técnicos.
 *
 * @remarks
 * Milo las usa como fuente; editar aquí cambia lo que responde.
 */
export const RECRUITER_FAQ: Localized<readonly RecruiterAnswer[]> = {
  es: [
    {
      question: '¿Qué tipo de puesto busca?',
      topic: 'Qué busca / por qué está abierto a cambiar',
      answer:
        'Se adapta a las dos caras de la moneda: puede sumarse como desarrollador fullstack que entrega código o como líder técnico, de nube o DevOps que ordena equipos y procesos. Siempre está abierto a escuchar ofertas.',
    },
    {
      question: '¿Trabaja remoto o presencial?',
      topic: 'Modalidad, ubicación y disponibilidad',
      answer:
        'Prefiere trabajo presencial. Si la vacante implica reubicación, se puede negociar. La fecha de inicio es negociable según el momento en que se encuentre.',
    },
    {
      question: '¿Habla inglés?',
      topic: 'Inglés',
      answer: 'Usa inglés para leer y trabajar con documentación técnica; no lo habla con fluidez.',
    },
    {
      question: '¿Cuál es su sueldo actual?',
      topic: 'Sueldo actual / expectativa salarial',
      answer:
        'Actualmente se encuentra entre 40 y 45 mil pesos mexicanos mensuales. Los detalles se platican directamente con él.',
    },
    {
      question: '¿Cómo es su estilo de liderazgo?',
      topic: 'Estilo de liderazgo y manejo de conflictos',
      answer:
        'Escucha a ambas partes y deja que cada una resuelva sus dudas. Les muestra el camino ideal de la solución y valora los dos puntos de vista para elegir una opción equitativa, aunque puede haber puntos no negociables.',
    },
    {
      question: '¿De qué error ha aprendido?',
      topic: 'Error del que aprendió / área de mejora',
      answer:
        'Al inicio programaba a prueba y error. Aprendió a documentarse y entender bien un proceso antes de empezar a construir.',
    },
    {
      question: '¿Qué lo hace diferente?',
      topic: 'Por qué contratarlo / qué lo hace diferente',
      answer:
        'Porque la experiencia habla más que la teoría. No le gusta decir que es "DevOps": prefiere decir que resuelve problemas gracias a DevOps.',
    },
    {
      question: '¿Dónde se ve en 3 a 5 años?',
      topic: 'Dónde se ve en 3 a 5 años',
      answer:
        'Liderando equipos, estableciendo procesos en equipos nuevos o sosteniendo la infraestructura de empresas grandes.',
    },
    {
      question: '¿Cómo maneja la presión?',
      topic: 'Metodología y manejo de presión o fechas ajustadas',
      answer:
        'Trabaja con metodologías ágiles. Maneja la presión con compensaciones e intercambio de facilidades: cuando hay una fecha ajustada (no siempre pasa), el equipo entiende el esfuerzo extra y se le compensa en su momento.',
    },
    {
      question: '¿Cuántas personas ha liderado?',
      topic: 'Tamaño de equipo liderado',
      answer: 'Ha liderado hasta 13 personas con perfiles de frontend, backend, QA y nube.',
    },
    {
      question: '¿Qué opina de la capacitación?',
      topic: 'Formación y capacitación',
      answer:
        'Ha podido formarse gracias a las empresas donde ha trabajado (por ejemplo, asistió a Odoo Experience América Latina). Cree que, una vez formado, puede dar el 100 % y más a la empresa, así que la capacitación siempre vale la pena.',
    },
    {
      question: '¿Puedo agendar una llamada?',
      topic: 'Agendar llamada',
      answer:
        '¡Claro! Al final de la página está el formulario "Agenda una llamada": deja tus datos y Alejandro te contacta.',
    },
  ],
  en: [
    {
      question: 'What kind of role is he looking for?',
      topic: 'What he is looking for / why open to change',
      answer:
        'He adapts to both sides of the coin: he can join as a fullstack developer who ships code or as a tech, cloud or DevOps lead who organizes teams and processes. He is always open to hearing offers.',
    },
    {
      question: 'Remote or on-site?',
      topic: 'Work mode, location and availability',
      answer:
        'He prefers on-site work. Relocation can be negotiated. His start date is negotiable depending on his situation at the time.',
    },
    {
      question: 'Does he speak English?',
      topic: 'English',
      answer:
        'He uses English to read and work with technical documentation; he is not a fluent speaker.',
    },
    {
      question: 'What is his current salary?',
      topic: 'Current salary / expectations',
      answer:
        'He currently earns between 40,000 and 45,000 Mexican pesos per month. Details are best discussed with him directly.',
    },
    {
      question: 'What is his leadership style?',
      topic: 'Leadership style and conflict handling',
      answer:
        'He listens to both sides and lets each one clear up their doubts, shows them the ideal path to a solution and weighs both points of view to choose a fair option, though some things may be non-negotiable.',
    },
    {
      question: 'What mistake has he learned from?',
      topic: 'A mistake he learned from / area to improve',
      answer:
        'Early on he coded by trial and error. He learned to research and understand a process well before he starts building.',
    },
    {
      question: 'What makes him different?',
      topic: 'Why hire him / what makes him different',
      answer:
        'Because experience speaks louder than theory. He does not like to call himself "a DevOps": he prefers to say he solves problems thanks to DevOps.',
    },
    {
      question: 'Where does he see himself in 3 to 5 years?',
      topic: 'Where he sees himself in 3 to 5 years',
      answer:
        'Leading teams, setting up processes for new teams, or running the infrastructure of large companies.',
    },
    {
      question: 'How does he handle pressure?',
      topic: 'Methodology and handling pressure or tight deadlines',
      answer:
        'He works with agile methodologies. He handles pressure through trade-offs and compensation: when a deadline is tight (it does not always happen), the team understands the extra effort and is compensated for it later.',
    },
    {
      question: 'How many people has he led?',
      topic: 'Largest team led',
      answer: 'He has led up to 13 people across frontend, backend, QA and cloud.',
    },
    {
      question: 'What does he think about training?',
      topic: 'Training and learning',
      answer:
        'He has grown thanks to the companies he has worked for (for example, he attended Odoo Experience Latin America). He believes that, once trained, he can give the company 100% and more, so training is always worth it.',
    },
    {
      question: 'Can I schedule a call?',
      topic: 'Schedule a call',
      answer:
        'Of course! At the end of the page there is a "Schedule a call" form: leave your details and Alejandro will reach out.',
    },
  ],
};
