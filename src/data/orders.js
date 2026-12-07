/**
 * Demo order data for the table view.
 * A seeded pseudo-random generator keeps the data deterministic, so the demo
 * always shows the same orders – no backend required.
 */

const STATUSES = ['Offen', 'Bezahlt', 'Versendet', 'Storniert']

const CUSTOMERS = [
  'Anna Schmidt',
  'Lukas Weber',
  'Miriam Fischer',
  'Jonas Braun',
  'Sophie Krüger',
  'Felix Hoffmann',
  'Lea Schulz',
  'Maximilian Richter',
  'Emma Wagner',
  'Tim Becker',
  'Hannah Vogel',
  'Elias Neumann',
  'Clara Sommer',
  'Ben Schwarz',
  'Marie Lange',
  'Noah Krause',
  'Julia Hartmann',
  'David Otto',
  'Sarah Peters',
  'Leon Brandt',
]

const PRODUCTS = [
  { name: 'Kabellose Maus MX-200', category: 'Elektronik', price: 29.99 },
  { name: 'Mechanische Tastatur K75', category: 'Elektronik', price: 89.9 },
  { name: 'Espressomaschine Crema', category: 'Haushalt', price: 249.0 },
  { name: 'Standmixer V600', category: 'Haushalt', price: 129.0 },
  { name: 'Merino-Wollpullover', category: 'Mode', price: 59.95 },
  { name: 'Leder-Wanderschuhe', category: 'Mode', price: 119.0 },
  { name: 'Yoga-Matte Premium', category: 'Sport', price: 34.9 },
  { name: 'Fahrrad-Navi Trail', category: 'Sport', price: 149.5 },
  { name: 'Sachbuch Klar denken', category: 'Bücher', price: 19.9 },
  { name: 'Fotobuch Norddeutschland', category: 'Bücher', price: 39.9 },
]

// Deterministic pseudo-random generator (mulberry32).
function mulberry32(seed) {
  return function () {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function pickRandom(list, rand) {
  return list[Math.floor(rand() * list.length)]
}

function buildIsoDate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function generateOrders() {
  const rand = mulberry32(2026)
  const orders = []

  for (let i = 0; i < 84; i += 1) {
    const product = pickRandom(PRODUCTS, rand)
    const quantity = 1 + Math.floor(rand() * 3)
    const statusRoll = rand()

    const status =
      statusRoll < 0.15
        ? 'Offen'
        : statusRoll < 0.45
          ? 'Bezahlt'
          : statusRoll < 0.9
            ? 'Versendet'
            : 'Storniert'

    // Dates spread between 2026-10-01 and 2026-12-07.
    const dayOffset = Math.floor(rand() * 67)
    const date = new Date(2026, 9, 1 + dayOffset)

    orders.push({
      id: 10001 + i,
      date: buildIsoDate(date),
      customer: pickRandom(CUSTOMERS, rand),
      product: product.name,
      category: product.category,
      amount: Math.round(product.price * quantity * 100) / 100,
      status,
    })
  }

  // Newest orders first – the default view of the table.
  return orders.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.id - a.id))
}

export const orders = generateOrders()
export const orderStatuses = STATUSES
