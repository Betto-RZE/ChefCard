import type { Cookbook } from '../types/domain';

export const COOKBOOKS: Cookbook[] = [
  {
    slug: 'cocina-vegana',
    title: 'Cocina Vegana',
    subtitle: 'Plant-based fresco y lleno de sabor',
    description:
      'Bowls nutritivos, salsas cremosas sin lácteos y platillos cotidianos 100% vegetales listos sin complicaciones.',
    themeColor: '#059669',
    accentBg: 'from-emerald-600 to-teal-700',
    emoji: '🥑',
    idealFor: 'Comidas ligeras y llenas de color',
    timeRange: '10–25 min',
    highlights: ['100% vegetal', 'Ingredientes cotidianos', 'Sin lácteos'],
  },
  {
    slug: 'carnes-frias',
    title: 'Carnes Frías y Tablas',
    subtitle: 'Charcutería, marinados y montajes',
    description:
      'Combinaciones equilibradas de embutidos, quesos, aderezos y panes para reuniones o cenas rápidas sin encender el horno.',
    themeColor: '#be123c',
    accentBg: 'from-rose-700 to-red-900',
    emoji: '🥩',
    idealFor: 'Reuniones, cenas ligeras y picoteo',
    timeRange: '10–15 min',
    highlights: ['Sin horno', 'Montaje rápido', 'Listo para compartir'],
  },
  {
    slug: 'postres',
    title: 'Postres y Repostería',
    subtitle: 'Dulces caseros con tiempos precisos',
    description:
      'Recetas probadas de repostería sencilla y postres en minutos con pasos claros y resultados consistentes.',
    themeColor: '#d97706',
    accentBg: 'from-amber-500 to-orange-600',
    emoji: '🍰',
    idealFor: 'Antojos dulces y sobremesas',
    timeRange: '5–26 min',
    highlights: ['Pasos sencillos', 'Pocos moldes', 'Temporizadores exactos'],
  },
  {
    slug: 'cocina-rapida',
    title: 'Cocina Rápida',
    subtitle: 'Listo en menos de 20 minutos',
    description:
      'Soluciones prácticas para días ocupados con pocos ingredientes, técnica simple y máximo sabor en una sola sartén.',
    themeColor: '#ea580c',
    accentBg: 'from-orange-500 to-amber-600',
    emoji: '⚡',
    idealFor: 'Desayunos, comidas y cenas exprés',
    timeRange: '8–17 min',
    highlights: ['Menos de 20 min', 'Una sola sartén', 'Cero estrés'],
  },
];

export function getCookbookBySlug(slug: string): Cookbook | undefined {
  return COOKBOOKS.find((book) => book.slug === slug);
}
