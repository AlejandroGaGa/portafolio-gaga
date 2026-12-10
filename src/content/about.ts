import { HobbyIcon } from '@/core/enums/hobby-icon.enum';
import { HobbyMediaKind } from '@/core/enums/hobby-media-kind.enum';
import type { HobbyMedia } from '@/core/interfaces/hobby-media.interface';
import type { About } from '@/core/interfaces/about.interface';
import type { Localized } from '@/core/types/localized.type';

const DIR = '/media/hobbies';

/** Crea una foto. */
const photo = (name: string, alt: string): HobbyMedia => ({
  kind: HobbyMediaKind.IMAGE,
  src: `${DIR}/${name}.jpg`,
  alt,
});

/** Crea un video con su portada. */
const video = (name: string, alt: string): HobbyMedia => ({
  kind: HobbyMediaKind.VIDEO,
  src: `${DIR}/${name}.mp4`,
  poster: `${DIR}/${name}.jpg`,
  alt,
});

/** Perfil de TikTok (datos del perfil a diciembre de 2026). */
const TIKTOK = {
  handle: 'comiendo_con_el_gaga',
  url: 'https://www.tiktok.com/@comiendo_con_el_gaga',
  videoIds: ['7584658681938152724', '7687458593053871381', '7669589000373488917'],
} as const;

/**
 * Sección personal "Más allá del código", en español e inglés.
 *
 * @remarks
 * Fotos y videos en `public/media/hobbies/`. Videos optimizados a 720 px con portada `.jpg`.
 */
export const ABOUT: Localized<About> = {
  es: {
    intro:
      'Dicen que tengo humor de alguien de 48 años, y algo de razón tienen. Soy sociable y directo: digo lo que pienso, con respeto, aunque no siempre sea lo que alguien quiere escuchar. Esto es lo que hago cuando no estoy frente a la compu.',
    hobbies: [
      {
        id: 'guitar',
        title: 'Guitarra',
        description:
          'Toco guitarra en mi tiempo libre; es mi forma de desconectarme y despejar la cabeza.',
        icon: HobbyIcon.GUITAR,
        media: [video('guitar', 'Tocando la guitarra')],
      },
      {
        id: 'skateboarding',
        title: 'Skateboarding',
        description:
          'Es el pasatiempo que más tiempo me ha acompañado. Tanto, que lo llevo tatuado: "Skate or die".',
        icon: HobbyIcon.SKATEBOARD,
        media: [
          photo('skate-3', 'Truco en unas escaleras'),
          photo('skate-1', 'Ollie en la calle'),
          photo('skate-2', 'Grind de noche'),
          video('skate-video', 'Sesión de skate'),
        ],
      },
      {
        id: 'ayla',
        title: 'Ayla, mi compañera',
        description:
          'Amo a los animalitos, y Ayla es mi bulldog francés. Me acompaña en los días de estrés por tanta carga de trabajo: con ella cerca, todo se ve más ligero.',
        icon: HobbyIcon.PAW,
        media: [
          photo('ayla-1', 'Ayla con su pañoleta navideña'),
          photo('ayla-2', 'Ayla jugando con su juguete'),
          photo('ayla-3', 'Ayla mirando por la ventana'),
        ],
      },
      {
        id: 'side-projects',
        title: 'Programar por gusto',
        description:
          'Muchas noches abro la computadora para probar ideas nuevas que después llevo a mi equipo.',
        icon: HobbyIcon.CODE,
      },
      {
        id: 'road-trips',
        title: 'Viajes',
        description:
          'Disfruto el camino tanto como el destino: manejar, detenerme donde se antoje y conocer lugares nuevos, de la sierra a la costa.',
        icon: HobbyIcon.ROAD,
        media: [
          photo('travel-1', 'Carretera entre montañas'),
          video('travel-cave', 'Recorrido en lancha por una cueva'),
          photo('travel-5', 'Costa de Acapulco'),
          photo('travel-2', 'Carretera bajo la lluvia'),
          photo('travel-4', 'Camino de terracería'),
          photo('travel-3', 'Ciudad desde el auto'),
        ],
      },
      {
        id: 'food',
        title: 'Comida',
        description: 'Soy fan de la buena comida y de descubrir lugares nuevos para comer.',
        icon: HobbyIcon.FOOD,
        media: [
          video('food-1', 'Caldo de mariscos'),
          video('food-3', 'Mercado y tortillas'),
          video('food-4', 'Probando comida callejera'),
          video('food-2', 'Taquería'),
          video('food-5', 'Mole de olla'),
        ],
      },
      {
        id: 'tiktok',
        title: 'TikTok',
        description:
          'En mis tiempos libres hago videos de comida en «Comiendo con el GAGA». Es mi proyecto personal y lo disfruto muchísimo.',
        icon: HobbyIcon.VIDEO,
        tiktok: {
          ...TIKTOK,
          stats:
            '1,460 seguidores · 67 mil me gusta · mi video más visto supera 1.1 millones de reproducciones',
        },
      },
    ],
    values: [
      {
        title: 'Me gusta enseñar',
        description: 'Compartir lo que sé es la forma más rápida de que el equipo crezca.',
      },
      {
        title: 'Decido rápido',
        description:
          'Prefiero decidir con la mejor información disponible y ajustar en el camino antes que detener al equipo.',
      },
      {
        title: 'Las fechas se cumplen',
        description:
          'Soy exigente con las entregas: un compromiso con el negocio es un compromiso de todo el equipo.',
      },
      {
        title: 'Esfuerzo parejo, decisiones imparciales',
        description:
          'Espero que todos aporten por igual y tomo decisiones sin favoritismos ni conflictos de interés.',
      },
      {
        title: 'Empatía con rumbo',
        description:
          'Soy humano cuando hace falta, cuidando que la empatía no nos aleje del objetivo.',
      },
    ],
    nextGoal:
      'Tengo certificados de plataformas de educación en línea y me siento listo para certificarme en AWS; es mi siguiente meta.',
  },
  en: {
    intro:
      "People say I have the sense of humor of a 48-year-old, and they're not entirely wrong. I'm sociable and straightforward: I say what I think, respectfully, even when it's not what someone wants to hear. This is what I do when I'm away from the computer.",
    hobbies: [
      {
        id: 'guitar',
        title: 'Guitar',
        description: 'I play guitar in my free time; it is how I unplug and clear my head.',
        icon: HobbyIcon.GUITAR,
        media: [video('guitar', 'Playing guitar')],
      },
      {
        id: 'skateboarding',
        title: 'Skateboarding',
        description:
          'It is the hobby that has stayed with me the longest. So much so that I have it tattooed: "Skate or die".',
        icon: HobbyIcon.SKATEBOARD,
        media: [
          photo('skate-3', 'Trick down a set of stairs'),
          photo('skate-1', 'Street ollie'),
          photo('skate-2', 'Night grind'),
          video('skate-video', 'Skate session'),
        ],
      },
      {
        id: 'ayla',
        title: 'Ayla, my sidekick',
        description:
          'I love animals, and Ayla is my French bulldog. She keeps me company on stressful days when the workload piles up: with her around, everything feels lighter.',
        icon: HobbyIcon.PAW,
        media: [
          photo('ayla-1', 'Ayla in her Christmas bandana'),
          photo('ayla-2', 'Ayla playing with her toy'),
          photo('ayla-3', 'Ayla looking out the window'),
        ],
      },
      {
        id: 'side-projects',
        title: 'Coding for fun',
        description:
          'Many nights I open my laptop to try out new ideas that I later bring to my team.',
        icon: HobbyIcon.CODE,
      },
      {
        id: 'road-trips',
        title: 'Travel',
        description:
          'I enjoy the journey as much as the destination: driving, stopping wherever I feel like it and discovering new places, from the mountains to the coast.',
        icon: HobbyIcon.ROAD,
        media: [
          photo('travel-1', 'Mountain road'),
          video('travel-cave', 'Boat ride through a cave'),
          photo('travel-5', 'Acapulco coastline'),
          photo('travel-2', 'Road in the rain'),
          photo('travel-4', 'Dirt road'),
          photo('travel-3', 'City from the car'),
        ],
      },
      {
        id: 'food',
        title: 'Food',
        description: 'I am a big fan of good food and of finding new places to eat.',
        icon: HobbyIcon.FOOD,
        media: [
          video('food-1', 'Seafood soup'),
          video('food-3', 'Market and tortillas'),
          video('food-4', 'Trying street food'),
          video('food-2', 'Taco stand'),
          video('food-5', 'Mole de olla'),
        ],
      },
      {
        id: 'tiktok',
        title: 'TikTok',
        description:
          "In my free time I make food videos on “Comiendo con el GAGA”. It's my personal project and I love it.",
        icon: HobbyIcon.VIDEO,
        tiktok: {
          ...TIKTOK,
          stats: '1,460 followers · 67K likes · my most viewed video passed 1.1 million views',
        },
      },
    ],
    values: [
      {
        title: 'I like teaching',
        description: 'Sharing what I know is the fastest way for the team to grow.',
      },
      {
        title: 'I decide fast',
        description:
          'I would rather decide with the best information available and adjust along the way than stall the team.',
      },
      {
        title: 'Deadlines are met',
        description:
          'I am demanding about delivery: a commitment to the business is a commitment of the whole team.',
      },
      {
        title: 'Equal effort, impartial decisions',
        description:
          'I expect everyone to contribute equally, and I make decisions without favoritism or conflicts of interest.',
      },
      {
        title: 'Empathy with direction',
        description:
          'I am human when it matters, making sure empathy never pulls us away from the goal.',
      },
    ],
    nextGoal:
      'I hold certificates from online learning platforms and I feel ready to get AWS certified; it is my next goal.',
  },
};
