import { CareerStage } from '@/core/enums/career-stage.enum';
import type { Chapter } from '@/core/interfaces/chapter.interface';
import type { Localized } from '@/core/types/localized.type';

/** Datos que no cambian con el idioma. */
const BASE = {
  slug: 'b-life-cloud',
  company: 'B Life',
  stage: CareerStage.SYSTEMS,
  period: { start: { year: 2024, month: 2 }, end: { year: 2025, month: 2 } },
  brand: { color: '#1c1c1c', monogram: 'BL', logoSrc: '/images/logos/b-life.png' },
} as const;

/**
 * Capítulo 03: B Life, en español e inglés.
 *
 * @remarks
 * Color de marca tomado del logo de la empresa.
 */
export const B_LIFE_CLOUD_CHAPTER: Localized<Chapter> = {
  es: {
    ...BASE,
    challenge: {
      title: 'Sostener la plataforma mientras el equipo se duplicaba',
      situation:
        'El e-commerce pasó de 21 a 48 desarrolladores, sin procesos definidos y con dos monolitos en EC2.',
      obstacle:
        'Cada despliegue era un riesgo y la infraestructura no escalaba al ritmo del negocio.',
      actions: [
        'Migré los dos monolitos de EC2 a ECS con autoescalado.',
        'Automaticé los despliegues con GitHub Actions e infraestructura como código.',
        'Protegí la plataforma con WAF y Cloudflare, y documenté la arquitectura.',
      ],
      result:
        'La operación se mantuvo estable mientras el equipo se duplicaba, con despliegues sin pausas.',
      lesson: 'La nube no es solo infraestructura: es que el equipo pueda entregar sin miedo.',
    },
    role: 'De backend developer a cloud computing',
    context:
      'E-commerce nacional de suplementos con ERP propio, que creció de 21 a 48 desarrolladores sin procesos definidos.',
    impact:
      'Llevé el e-commerce a contenedores con autoescalado, CI/CD y seguridad mientras el equipo se duplicaba.',
    story:
      'Entré a B Life como backend developer para construir el ERP y las integraciones con Amazon. Vi que podía aportar en las decisiones de plataforma, así que levanté la mano para pasarme a nube, y desde ahí sostuve la operación del e-commerce mientras el equipo crecía de 21 a 48 desarrolladores. En 2025 me fui a probar la consultoría en un proyecto global.',
    scope: {
      people: 0,
      systems: [
        'ERP, e-commerce y app',
        'NestJS · MongoDB · Amazon Seller API',
        'AWS: ECS, Lambda, SQS',
      ],
    },
    highlights: [
      'Desarrollé el backend de la app móvil, el sitio web y el ERP con NestJS y MongoDB.',
      'Integré la Amazon Seller API para sincronizar productos, pedidos y reportes.',
      'Implementé colas para procesamiento asíncrono y cron jobs.',
      'Ya en nube, configuré DNS, backends y autoescalado para desplegar sin pausas.',
      'Monitoreé la salud de los servidores con Uptime Kuma.',
      'Documenté la arquitectura de nube para proponer mejoras.',
      'Conecté la infraestructura local con la nube por VPN para dar accesos limitados a empresas externas de ciberseguridad.',
      'Orquesté microservicios con Docker y Kubernetes, con autoescalado.',
      'Desplegué hacia cada ambiente con GitHub Actions y Jenkins.',
      'Centralicé secretos en AWS Secrets Manager y monitoreé con CloudWatch.',
    ],
    stack: [
      'NestJS',
      'MongoDB',
      'Amazon Seller API',
      'AWS ECS',
      'Lambda',
      'GitHub Actions',
      'Cloudflare',
      'AWS WAF',
      'Kubernetes',
      'Jenkins',
    ],
    achievements: [
      { metric: '2', description: 'monolitos migrados de EC2 a ECS con autoescalado.' },
      {
        description: 'Sostuve la plataforma mientras el equipo crecía de 21 a 48 desarrolladores.',
      },
      {
        description:
          'Automaticé los despliegues con GitHub Actions e infraestructura como código, protegidos con WAF y Cloudflare.',
      },
    ],
    legacy: {
      title: 'Plataforma en la nube',
      description:
        'Dejé backends con autoescalado, pipelines, dominios seguros y facturación consolidada sosteniendo el e-commerce y la app.',
    },
  },
  en: {
    ...BASE,
    challenge: {
      title: 'Keeping the platform up while the team doubled',
      situation:
        'The e-commerce grew from 21 to 48 developers, with no defined processes and two monoliths on EC2.',
      obstacle:
        'Every deployment was a risk and the infrastructure could not scale at the pace of the business.',
      actions: [
        'I migrated both monoliths from EC2 to ECS with autoscaling.',
        'I automated deployments with GitHub Actions and infrastructure as code.',
        'I protected the platform with WAF and Cloudflare, and documented the architecture.',
      ],
      result: 'Operations stayed stable while the team doubled, with zero-downtime deployments.',
      lesson: "Cloud isn't just infrastructure: it's letting the team ship without fear.",
    },
    role: 'From backend developer to cloud computing',
    context:
      'A nationwide supplements e-commerce with its own ERP, growing from 21 to 48 developers with no defined processes.',
    impact:
      'I moved the e-commerce to containers with autoscaling, CI/CD and security while the team doubled.',
    story:
      'I joined B Life as a backend developer to build the ERP and the Amazon integrations. I saw I could contribute to platform decisions, so I raised my hand to move into cloud, and from there I kept the e-commerce running while the team grew from 21 to 48 developers. In 2025 I left to try consulting on a global project.',
    scope: {
      people: 0,
      systems: [
        'ERP, e-commerce and app',
        'NestJS · MongoDB · Amazon Seller API',
        'AWS: ECS, Lambda, SQS',
      ],
    },
    highlights: [
      'I built the backend for the mobile app, the website and the ERP with NestJS and MongoDB.',
      'I integrated the Amazon Seller API to sync products, orders and reports.',
      'I implemented queues for async processing and cron jobs.',
      'Once in cloud, I set up DNS, backends and autoscaling for zero-downtime deploys.',
      'I monitored server health with Uptime Kuma.',
      'I documented the cloud architecture to propose improvements.',
      'Connected on-premise infrastructure to the cloud over VPN to give external cybersecurity firms limited access.',
      'Orchestrated microservices with Docker and Kubernetes, with autoscaling.',
      'Deployed to each environment with GitHub Actions and Jenkins.',
      'Centralized secrets in AWS Secrets Manager and monitored with CloudWatch.',
    ],
    stack: [
      'NestJS',
      'MongoDB',
      'Amazon Seller API',
      'AWS ECS',
      'Lambda',
      'GitHub Actions',
      'Cloudflare',
      'AWS WAF',
      'Kubernetes',
      'Jenkins',
    ],
    achievements: [
      { metric: '2', description: 'monoliths migrated from EC2 to ECS with autoscaling.' },
      { description: 'Kept the platform running while the team grew from 21 to 48 developers.' },
      {
        description:
          'Automated deployments with GitHub Actions and infrastructure as code, protected by WAF and Cloudflare.',
      },
    ],
    legacy: {
      title: 'Cloud platform',
      description:
        'I left autoscaling backends, pipelines, secure domains and consolidated billing keeping the e-commerce and the app running.',
    },
  },
};
