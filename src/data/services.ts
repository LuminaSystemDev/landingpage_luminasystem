export type ServiceIcon =
    | 'globe'
    | 'monitor'
    | 'smartphone'
    | 'settings'
    | 'search'
    | 'tool';

export interface ServiceItem {
    id: string;
    title: string;
    description: string;
    icon: ServiceIcon;
    featured?: boolean;
    badge?: string;
    href?: string;
}

export const services: ServiceItem[] = [
    {
        id: 'desarrollo-web',
        title: 'Desarrollo Web',
        description:
            'Páginas y aplicaciones web rápidas, seguras y optimizadas para posicionar tu negocio y convertir visitantes en clientes.',
        icon: 'globe',
        featured: true,
        badge: 'Más solicitado',
        href: '#contact-form-section',
    },
    {
        id: 'sistemas-de-informacion',
        title: 'Sistemas de Información',
        description:
            'Software a medida para centralizar procesos, controlar inventarios, ventas y personal con información confiable para decidir.',
        icon: 'monitor',
        href: '#contact-form-section',
    },
    {
        id: 'aplicaciones',
        title: 'Aplicaciones',
        description:
            'Aplicaciones móviles y de escritorio multiplataforma diseñadas para acompañar a tu equipo y a tus clientes donde estén.',
        icon: 'smartphone',
        href: '#contact-form-section',
    },
    {
        id: 'automatizaciones-e-integracion',
        title: 'Automatizaciones e Integración',
        description:
            'Conectamos tus herramientas y automatizamos tareas repetitivas para ahorrar tiempo, reducir errores y escalar tu operación.',
        icon: 'settings',
        href: '#contact-form-section',
    },
    {
        id: 'consultorias',
        title: 'Consultorías',
        description:
            'Asesoría técnica y estratégica para definir el camino digital de tu empresa, priorizar inversiones y modernizar tu tecnología.',
        icon: 'search',
        href: '#contact-form-section',
    },
    {
        id: 'soporte-tecnico',
        title: 'Soporte Técnico',
        description:
            'Mantenimiento preventivo y correctivo, monitoreo y atención oportuna para que tus sistemas operen siempre sin interrupciones.',
        icon: 'tool',
        href: '#contact-form-section',
    },
];
