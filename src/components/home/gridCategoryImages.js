function normalizeLabel(label) {
  return label
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
}

// Match complete category names. Only PNGs with verified transparent backgrounds belong here.
const entries = [
  ['Fresh_fruits_and_vegetables.png', 'Fruita i verdura per cuinar al ritme de les estacions.', [
    'Fruites i Verdures', 'Fruita i Verdura', 'Frutas y Verduras',
    'Frutas y Verduras Frescas', 'Fresh Fruits and Vegetables', 'Fruits and Vegetables',
  ]],
  ['Herramientas_de_campo.png', 'Eines per preparar la terra i cuidar els conreus.', [
    'Eines i Maquinària', 'Eines de Camp', 'Herramientas y Maquinaria',
    'Herramientas de Campo', 'Farm Tools', 'Tools and Machinery',
  ]],
  ['Accesorios_para_animales.png', 'Accessoris per a la cura diària dels animals.', [
    'Accessoris pels Animals', 'Accessoris per a Animals', 'Accessoris per als Animals',
    'Accesorios para Animales', 'Animal Accessories', 'Pet Accessories',
  ]],
  ['Legumes_and_grains.png', 'Llegums i cereals per a amanides, sopes i guisats.', [
    'Llegums i Cereals', 'Legumbres y Cereales', 'Legumbres y Granos',
    'Legumes and Grains', 'Legumes and Cereals',
  ]],
  ['Cuts_of_meat.png', 'Talls de carn per cuinar a la planxa o a foc lent.', [
    'Carn de Granja', 'Talls de Carn', 'Carne de Granja', 'Cortes de Carne',
    'Farm Meat', 'Cuts of Meat', 'Meat Cuts',
  ]],
  ['Artesanal_dairy_products.png', 'Productes elaborats amb llet de manera artesanal.', [
    'Làctis Artesanals', 'Làctics Artesanals', 'Productes Lactis Artesanals',
    'Lácteos Artesanales', 'Productos Lácteos Artesanales',
    'Artisanal Dairy Products', 'Artisanal Dairy',
  ]],
]

const categoryDetailsByLabel = new Map(entries.flatMap(([file, description, labels]) => {
  const details = { src: `/images/grid/${file}`, description }
  return labels.map((label) => [normalizeLabel(label), details])
}))

export function getGridCategoryDetails(label) {
  return typeof label === 'string' ? categoryDetailsByLabel.get(normalizeLabel(label)) : undefined
}
