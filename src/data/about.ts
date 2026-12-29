export interface AboutItem {
    id: string;
    title: string;
    description: string;
}

export const about: AboutItem[] = [
    {
        id: 'quienes-somos',
        title: '¿Quiénes somos?',
        description:
            'Somos un equipo de desarrolladores freelancers especializados en la creación de soluciones digitales a medida. Desde Maturín, Estado Monagas, ayudamos a empresas de Venezuela y Latinoamérica a crecer mediante tecnología eficiente y escalable.',
    },
    {
        id: 'mision',
        title: 'Nuestra misión',
        description:
            'Transformar la tecnología en crecimiento sostenible para tu negocio, construyendo software moderno, seguro y optimizado que convierta visitantes en clientes y simplifique la operación diaria.',
    },
    {
        id: 'vision',
        title: 'Nuestra visión',
        description:
            'Ser el aliado tecnológico de referencia para emprendedores y empresas que buscan modernizar sus procesos, priorizar inversiones digitales y destacar en el mercado con soluciones propias y profesionales.',
    },
];
