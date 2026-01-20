import { Product } from '@/types/product';

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Pastillas de Freno Delanteras',
    description: 'Pastillas de freno de alta calidad para vehículos',
    fullDescription: 'Pastillas de freno premium fabricadas con materiales de alta resistencia. Diseñadas para proporcionar un frenado suave y eficiente, reduciendo el ruido y el desgaste. Compatibles con la mayoría de vehículos del mercado.',
    benefits: [
      'Mayor durabilidad',
      'Frenado suave y silencioso',
      'Reducción de desgaste en discos',
      'Garantía de calidad'
    ],
    images: ['/products/pastillas-freno.jpg'],
    price: 850.00,
    category: 'Frenos',
    brand: 'Bosch',
    vehicleType: ['Sedán', 'SUV', 'Pickup'],
    compatibility: ['Toyota', 'Honda', 'Nissan'],
    stock: 45,
    onSale: false,
    sku: 'PF-BOS-001'
  },
  {
    id: '2',
    name: 'Aceite Motor 5W-30',
    description: 'Aceite sintético de alto rendimiento',
    fullDescription: 'Aceite motor sintético de última generación que protege el motor en todas las condiciones de manejo. Mejora el rendimiento del combustible y extiende la vida útil del motor.',
    benefits: [
      'Protección superior del motor',
      'Mayor rendimiento de combustible',
      'Duración extendida',
      'Apto para altas temperaturas'
    ],
    images: ['/products/aceite-motor.jpg'],
    price: 420.00,
    category: 'Lubricantes',
    brand: 'Castrol',
    vehicleType: ['Sedán', 'SUV', 'Pickup', 'Motocicleta'],
    compatibility: ['Universal'],
    stock: 120,
    onSale: true,
    discount: 15,
    sku: 'AM-CAS-530'
  },
  {
    id: '3',
    name: 'Batería 12V 70AH',
    description: 'Batería automotriz de ciclo profundo',
    fullDescription: 'Batería de plomo-ácido de alta capacidad, ideal para vehículos con alta demanda eléctrica. Tecnología de ciclo profundo para mayor durabilidad.',
    benefits: [
      'Alta capacidad de arranque',
      'Mayor vida útil',
      'Libre de mantenimiento',
      'Resistente a vibraciones'
    ],
    images: ['/products/bateria-12v.jpg'],
    price: 3200.00,
    category: 'Eléctricos',
    brand: 'ACDelco',
    vehicleType: ['Sedán', 'SUV', 'Pickup'],
    compatibility: ['Toyota', 'Ford', 'Chevrolet'],
    stock: 28,
    onSale: false,
    sku: 'BAT-ACD-70'
  },
  {
    id: '4',
    name: 'Filtro de Aire Premium',
    description: 'Filtro de aire de alta eficiencia',
    fullDescription: 'Filtro de aire de papel plisado con tecnología de nanofiltración. Captura partículas de polvo, polen y contaminantes, mejorando la calidad del aire y el rendimiento del motor.',
    benefits: [
      'Filtración superior',
      'Mejor rendimiento del motor',
      'Fácil instalación',
      'Larga duración'
    ],
    images: ['/products/filtro-aire.jpg'],
    price: 380.00,
    category: 'Filtros',
    brand: 'Mann',
    vehicleType: ['Sedán', 'SUV', 'Pickup'],
    compatibility: ['Honda', 'Toyota', 'Mazda'],
    stock: 65,
    onSale: false,
    sku: 'FA-MAN-001'
  },
  {
    id: '5',
    name: 'Amortiguadores Delanteros',
    description: 'Par de amortiguadores de gas nitrógeno',
    fullDescription: 'Amortiguadores de gas nitrógeno de alta presión para mejor control y estabilidad. Reducen el balanceo y mejoran el confort de conducción.',
    benefits: [
      'Mejor estabilidad',
      'Confort superior',
      'Mayor control',
      'Instalación fácil'
    ],
    images: ['/products/amortiguadores.jpg'],
    price: 2800.00,
    category: 'Suspensión',
    brand: 'Monroe',
    vehicleType: ['Sedán', 'SUV'],
    compatibility: ['Honda', 'Toyota', 'Nissan'],
    stock: 18,
    onSale: true,
    discount: 20,
    sku: 'AMO-MON-PAR'
  },
  {
    id: '6',
    name: 'Radiador de Aluminio',
    description: 'Radiador universal de alto rendimiento',
    fullDescription: 'Radiador de aluminio soldado por plasma para máxima eficiencia de enfriamiento. Ideal para vehículos con alta demanda de refrigeración.',
    benefits: [
      'Enfriamiento eficiente',
      'Ligero y duradero',
      'Resistente a corrosión',
      'Garantía extendida'
    ],
    images: ['/products/radiador.jpg'],
    price: 4500.00,
    category: 'Sistema de Enfriamiento',
    brand: 'Spectra',
    vehicleType: ['Sedán', 'SUV', 'Pickup'],
    compatibility: ['Universal'],
    stock: 12,
    onSale: false,
    sku: 'RAD-SPE-AL'
  },
  {
    id: '7',
    name: 'Discos de Freno Delanteros',
    description: 'Discos de freno ventilados',
    fullDescription: 'Discos de freno ventilados de acero de alta calidad. Diseño optimizado para disipación de calor y mejor rendimiento de frenado.',
    benefits: [
      'Mejor disipación de calor',
      'Mayor vida útil',
      'Frenado consistente',
      'Reducción de vibraciones'
    ],
    images: ['/products/discos-freno.jpg'],
    price: 1200.00,
    category: 'Frenos',
    brand: 'Brembo',
    vehicleType: ['Sedán', 'SUV'],
    compatibility: ['Toyota', 'Honda'],
    stock: 32,
    onSale: false,
    sku: 'DF-BRE-VEN'
  },
  {
    id: '8',
    name: 'Bujías Iridium',
    description: 'Bujías de iridio de larga duración',
    fullDescription: 'Bujías de iridio con electrodo central ultra fino. Proporcionan mejor ignición, mejor rendimiento del combustible y mayor durabilidad.',
    benefits: [
      'Mayor eficiencia',
      'Mejor economía de combustible',
      'Durabilidad extendida',
      'Arranque mejorado'
    ],
    images: ['/products/bujias-iridium.jpg'],
    price: 650.00,
    category: 'Encendido',
    brand: 'NGK',
    vehicleType: ['Sedán', 'SUV', 'Pickup', 'Motocicleta'],
    compatibility: ['Universal'],
    stock: 85,
    onSale: true,
    discount: 10,
    sku: 'BUJ-NGK-IR'
  }
];

export const categories = [
  'Todos',
  'Frenos',
  'Lubricantes',
  'Eléctricos',
  'Filtros',
  'Suspensión',
  'Sistema de Enfriamiento',
  'Encendido'
];

export const brands = [
  'Bosch',
  'Castrol',
  'ACDelco',
  'Mann',
  'Monroe',
  'Spectra',
  'Brembo',
  'NGK'
];

export const vehicleTypes = [
  'Sedán',
  'SUV',
  'Pickup',
  'Motocicleta'
];
