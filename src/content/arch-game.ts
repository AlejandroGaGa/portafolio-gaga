import type { Localized } from '@/core/types/localized.type';

type Option = readonly [label: string, detail: string];

/** Textos del reto de arquitectura. */
export interface ArchGameCopy {
  readonly eyebrow: string;
  readonly title: string;
  readonly brief: string;
  readonly goals: readonly [string, string, string];
  readonly lastWin: string;
  readonly firstPlayer: string;
  readonly layers: {
    readonly edge: readonly [string, Option, Option, Option];
    readonly security: readonly [string, Option, Option, Option];
    readonly compute: readonly [string, Option, Option, Option];
    readonly instances: string;
    readonly extras: string;
    readonly balancer: Option;
    readonly cache: Option;
    readonly replica: Option;
    readonly database: readonly [string, Option, Option, Option];
    readonly queue: readonly [string, Option, Option, Option];
  };
  readonly perMonth: string;
  readonly fewer: string;
  readonly more: string;
  readonly playerLabel: string;
  readonly playerPlaceholder: string;
  readonly playerRequired: string;
  readonly recentTitle: string;
  readonly recentEmpty: string;
  readonly recentDown: string;
  readonly paletteTitle: string;
  readonly usageNote: string;
  readonly eachNote: string;
  readonly dropHere: string;
  readonly tapToPick: string;
  readonly removeLabel: string;
  readonly done: string;
  readonly needCore: string;
  readonly deploy: string;
  readonly deploying: string;
  readonly reset: string;
  readonly downTitle: string;
  readonly goalFailed: readonly [string, string, string];
  readonly winTitle: string;
  readonly yourCost: string;
  readonly efficiency: string;
  readonly beatLast: string;
  readonly tiedLast: string;
  readonly lostToLast: string;
  readonly perfect: string;
  readonly paintingTitle: string;
  readonly users: string;
  readonly winText: string;
  readonly winLink: string;
}

export const ARCH_GAME: Localized<ArchGameCopy> = {
  es: {
    eyebrow: 'Reto para devs',
    title: 'Sobrevive al Black Friday',
    brief:
      'El e-commerce va a recibir 20 mil peticiones por segundo en el pico (el 60 % es contenido estático y cada petición dinámica hace 0.5 consultas a la base de datos). Arma la infraestructura y despliégala. Hay más de una forma de lograrlo.',
    goals: [
      'Que el sitio no se caiga',
      'Que no se pierda ningún pedido',
      'Máximo USD 5,000 al mes',
    ],
    lastWin: 'La última persona en lograrlo gastó USD {cost} al mes. ¿Puedes gastar menos?',
    firstPlayer: 'Nadie lo ha logrado todavía. Sé la primera persona.',
    layers: {
      edge: [
        'Orilla (CDN)',
        ['Sin CDN', 'Todo llega a tus servidores.'],
        ['Cloudflare', 'Sirve lo estático desde el borde.'],
        ['CloudFront', 'Sirve lo estático desde el borde.'],
      ],
      security: [
        'Seguridad',
        ['Sin protección', 'Nada filtra el tráfico.'],
        ['AWS WAF', 'Filtra bots en AWS.'],
        ['Cloudflare WAF', 'Filtra bots en la red de Cloudflare.'],
      ],
      compute: [
        'Cómputo',
        ['Contenedores', '1,500 req/s cada uno.'],
        ['Instancias spot', '1,500 req/s cada una; AWS puede reclamar una en cualquier momento.'],
        ['Lambda', 'Escala sola; se cobra USD 0.15 por cada req/s sostenida.'],
      ],
      instances: 'Instancias',
      extras: 'Extras',
      balancer: ['Balanceador', 'Reparte el tráfico entre instancias.'],
      cache: ['Caché (Redis)', 'Responde el 70 % de las lecturas.'],
      replica: ['Réplica de lectura', '+3,000 consultas/s.'],
      database: [
        'Base de datos',
        ['Chica', '2,000 consultas/s.'],
        ['Mediana', '4,000 consultas/s.'],
        ['Grande', '6,000 consultas/s.'],
      ],
      queue: [
        'Pedidos',
        ['Directo a la base', 'Sin cola.'],
        ['SQS', 'Cola administrada.'],
        ['Kafka', 'Streaming con todo y réplicas.'],
      ],
    },
    perMonth: '/mes',
    fewer: 'Quitar una instancia',
    more: 'Agregar una instancia',
    playerLabel: 'Tu nombre de jugador',
    playerPlaceholder: 'Ej. DevOpsNinja',
    playerRequired: 'Escribe tu nombre (mínimo 2 letras) para registrar tu intento.',
    recentTitle: 'Últimos 3 jugadores',
    recentEmpty: 'Todavía no juega nadie.',
    recentDown: 'Se cayó',
    paletteTitle: 'Servicios',
    usageNote: 'pago por uso',
    eachNote: 'c/u',
    dropHere: 'Arrastra aquí un servicio',
    tapToPick: 'Toca para elegir',
    removeLabel: 'Quitar',
    done: 'Listo',
    needCore: 'Coloca al menos cómputo y base de datos para desplegar.',
    deploy: 'Desplegar 🚀',
    deploying: 'Desplegando…',
    reset: 'Jugar otra vez',
    downTitle: 'Se cayó en producción 🔥',
    goalFailed: [
      'El sitio se cayó en el pico.',
      'Se perdieron pedidos.',
      'Te pasaste del presupuesto.',
    ],
    winTitle: '¡Sobreviviste al Black Friday! 🎉',
    yourCost: 'Tu infraestructura cuesta USD {cost} al mes.',
    efficiency: 'Eficiencia de costo',
    beatLast: 'Le ahorraste USD {diff} al mes a la última persona que lo logró. 🏆',
    tiedLast: 'Empataste con la última persona que lo logró.',
    lostToLast: 'La última persona lo logró con USD {diff} menos al mes. Se puede gastar menos.',
    perfect: 'Encontraste la arquitectura más barata posible. Nada que recortar. 👌',
    paintingTitle: 'Tu infraestructura',
    users: 'Usuarios',
    winText:
      'Así pienso la nube: primero quitarle carga a lo caro y luego escalar solo lo necesario. Con esa idea bajé 75 % la factura de AWS en B Life.',
    winLink: 'Ver cómo lo hice en B Life',
  },
  en: {
    eyebrow: 'A challenge for devs',
    title: 'Survive Black Friday',
    brief:
      'The e-commerce site is about to get 20K requests per second at peak (60% is static content and each dynamic request makes 0.5 database queries). Build the infrastructure and deploy it. There is more than one way to do it.',
    goals: ["Don't let the site go down", "Don't lose a single order", 'At most USD 5,000 a month'],
    lastWin: 'The last person to beat it spent USD {cost} a month. Can you spend less?',
    firstPlayer: 'Nobody has beaten it yet. Be the first.',
    layers: {
      edge: [
        'Edge (CDN)',
        ['No CDN', 'Everything hits your servers.'],
        ['Cloudflare', 'Serves static content from the edge.'],
        ['CloudFront', 'Serves static content from the edge.'],
      ],
      security: [
        'Security',
        ['No protection', 'Nothing filters traffic.'],
        ['AWS WAF', 'Filters bots in AWS.'],
        ['Cloudflare WAF', "Filters bots on Cloudflare's network."],
      ],
      compute: [
        'Compute',
        ['Containers', '1,500 req/s each.'],
        ['Spot instances', '1,500 req/s each; AWS can reclaim one at any time.'],
        ['Lambda', 'Scales on its own; USD 0.15 per sustained req/s.'],
      ],
      instances: 'Instances',
      extras: 'Extras',
      balancer: ['Load balancer', 'Spreads traffic across instances.'],
      cache: ['Cache (Redis)', 'Answers 70% of reads.'],
      replica: ['Read replica', '+3,000 queries/s.'],
      database: [
        'Database',
        ['Small', '2,000 queries/s.'],
        ['Medium', '4,000 queries/s.'],
        ['Large', '6,000 queries/s.'],
      ],
      queue: [
        'Orders',
        ['Straight to the DB', 'No queue.'],
        ['SQS', 'Managed queue.'],
        ['Kafka', 'Streaming, replicas and all.'],
      ],
    },
    perMonth: '/mo',
    fewer: 'Remove an instance',
    more: 'Add an instance',
    playerLabel: 'Your player name',
    playerPlaceholder: 'e.g. DevOpsNinja',
    playerRequired: 'Type your name (at least 2 letters) to record your attempt.',
    recentTitle: 'Last 3 players',
    recentEmpty: 'Nobody has played yet.',
    recentDown: 'Went down',
    paletteTitle: 'Services',
    usageNote: 'pay per use',
    eachNote: 'each',
    dropHere: 'Drop a service here',
    tapToPick: 'Tap to choose',
    removeLabel: 'Remove',
    done: 'Done',
    needCore: 'Place at least compute and a database to deploy.',
    deploy: 'Deploy 🚀',
    deploying: 'Deploying…',
    reset: 'Play again',
    downTitle: 'It went down in production 🔥',
    goalFailed: ['The site went down at peak.', 'Orders were lost.', 'You went over budget.'],
    winTitle: 'You survived Black Friday! 🎉',
    yourCost: 'Your infrastructure costs USD {cost} a month.',
    efficiency: 'Cost efficiency',
    beatLast: 'You saved USD {diff} a month compared to the last person who beat it. 🏆',
    tiedLast: 'You tied with the last person who beat it.',
    lostToLast: 'The last person did it with USD {diff} less a month. It can be done cheaper.',
    perfect: 'You found the cheapest possible architecture. Nothing left to cut. 👌',
    paintingTitle: 'Your infrastructure',
    users: 'Users',
    winText:
      "This is how I think about cloud: first take load off the expensive parts, then scale only what's needed. With that idea I cut the AWS bill by 75% at B Life.",
    winLink: 'See how I did it at B Life',
  },
};
