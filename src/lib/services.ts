export type ServiceItem = {
  title: string;
  text: string;
};

export type Service = {
  slug: string;
  n: string;
  title: string;
  short: string;
  intro: string;
  icon: string;
  photo: string;
  items: ServiceItem[];
};

export const services: Service[] = [
  {
    slug: "insumos-veterinarios",
    n: "01",
    photo: "/slides/ganaderia.jpg",
    title: "Insumos veterinarios",
    short: "Sanidad y nutrición para el rodeo.",
    intro: "Vacunas, antiparasitarios y nutrición animal, con asesoramiento en el establecimiento.",
    icon: "/servicios/veterinarios.png",
    items: [
      {
        title: "Sanidad y vacunación",
        text: "Plan sanitario y vacunas según categoría y momento del año.",
      },
      {
        title: "Antiparasitarios",
        text: "Internos y externos, con el principio activo y el momento de aplicación.",
      },
      {
        title: "Nutrición animal",
        text: "Suplementos y líneas de nutrición para campo y corral.",
      },
      {
        title: "Asesoramiento en el campo",
        text: "Vemos el planteo en el establecimiento y armamos la propuesta.",
      },
    ],
  },
  {
    slug: "semillas",
    n: "02",
    photo: "/slides/cosecha.jpg",
    title: "Semillas",
    short: "Soja, maíz, trigo y coberturas.",
    intro: "Semilla para el planteo agrícola, con asesoramiento de implantación según zona y fecha.",
    icon: "/servicios/semillas.png",
    items: [
      {
        title: "Soja",
        text: "Materiales según zona y fecha de siembra.",
      },
      {
        title: "Maíz",
        text: "Híbridos para grano o silo, de acuerdo al objetivo del lote.",
      },
      {
        title: "Trigo y coberturas",
        text: "Invernales y cultivos de servicio para rotar y cuidar el suelo.",
      },
      {
        title: "Asesoramiento de implantación",
        text: "Densidad, fecha y manejo del material.",
      },
    ],
  },
  {
    slug: "agroquimicos",
    n: "03",
    photo: "/slides/campo.jpg",
    title: "Agroquímicos",
    short: "Protección de cultivos y fertilización.",
    intro: "Herbicidas, insecticidas, fungicidas y fertilizantes, con recomendación técnica de lote.",
    icon: "/servicios/agroquimicos.png",
    items: [
      {
        title: "Herbicidas",
        text: "Barbecho y cultivo, según malezas y residualidad del lote.",
      },
      {
        title: "Insecticidas y fungicidas",
        text: "Control de plagas y enfermedades en el momento que el cultivo lo pide.",
      },
      {
        title: "Fertilizantes",
        text: "Nutrición de base y reposición, de acuerdo al análisis y al objetivo de rinde.",
      },
      {
        title: "Recomendación técnica",
        text: "Vemos el lote y armamos el programa de protección y nutrición.",
      },
    ],
  },
  {
    slug: "comercializacion-de-granos",
    n: "04",
    photo: "/slides/silos.jpg",
    title: "Comercialización de granos",
    short: "Compra, venta y logística.",
    intro: "Compra y venta de grano, con acopio y logística cuando el negocio lo requiere.",
    icon: "/servicios/granos.png",
    items: [
      {
        title: "Compra y venta",
        text: "Soja, maíz, trigo y otros granos de la campaña.",
      },
      {
        title: "Acopio y logística",
        text: "Origen, destino y flete, coordinados según la operación.",
      },
      {
        title: "Condiciones de negocio",
        text: "Volumen, entrega y forma de pago, cerrados en cada operación.",
      },
    ],
  },
  {
    slug: "ganaderia",
    n: "05",
    photo: "/slides/ganaderia.jpg",
    title: "Ganadería",
    short: "Hacienda, reposición y el planteo del campo.",
    intro: "Hacienda y reposición, con mirada de campo sobre recría, terminación y carga.",
    icon: "/servicios/ganaderia.png",
    items: [
      {
        title: "Hacienda",
        text: "Invernada, gordo y categorías para comprar o vender.",
      },
      {
        title: "Reposición",
        text: "Armamos la reposición de acuerdo al planteo y a la hacienda disponible.",
      },
      {
        title: "Asesoramiento productivo",
        text: "Recría, terminación y carga del establecimiento.",
      },
    ],
  },
  {
    slug: "energias-renovables",
    n: "06",
    photo: "/hero.jpg",
    title: "Energías renovables",
    short: "Energía solar para el establecimiento.",
    intro: "Paneles, bombeo y sistemas solares dimensionados al consumo del campo.",
    icon: "/servicios/renovables.png",
    items: [
      {
        title: "Paneles solares",
        text: "Sistemas para casa, galpón o puesto.",
      },
      {
        title: "Bombeo solar",
        text: "Agua para hacienda o riego, sin depender de un grupo electrógeno.",
      },
      {
        title: "Proyectos a medida",
        text: "Relevamos el lugar, vemos la demanda y armamos el sistema.",
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
