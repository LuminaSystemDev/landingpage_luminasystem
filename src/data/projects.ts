export interface ProjectItem {
    id: string;
    title: string;
    description: string;
    image: string;
    alt: string;
}

export const projects: ProjectItem[] = [
    {
        id: 'sistema-gestion-activos',
        title: 'Sistema de Gestión de Incidencias y Mantenimientos a Equipos Informáticos',
        description:
            'Software moderno y profesional desarrollado para dar seguimiento a incidencias en activos informáticos de la empresa.',
        image: '../assets/projects/Sistema_Gestion_Activos_Informaticos.png',
        alt: 'Imagen de sistema desarrollado por nuestro equipo de programadores en Venezuela, Maturín Estado Monagas',
    },
    {
        id: 'flujo-n8n-atencioncliente',
        title: 'Flujo de Automatizacion de Atencion al Cliente (N8N)',
        description:
            'Flujo de automatizacion de proceso de atencion al cliente asistido por agentes de inteligencia artificial.',
        image: '../assets/projects/Flujo_N8N_atencion_al_cliente.png',
        alt: 'Imagen de sistema desarrollado por nuestro equipo de programadores en Venezuela, Maturín Estado Monagas',
    },
    {
        id: 'sistema-gestion-empleados',
        title: 'Sistema Gestión de Empleados',
        description:
            'Sistema de información profesional desarrollado para la gestión del personal empresarial.',
        image: '../assets/projects/Sistema_Gestion_Empleados.png',
        alt: 'Imagen de sistema desarrollado por nuestro equipo de programadores en Venezuela, Maturín Estado Monagas',
    },
];
