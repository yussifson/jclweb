export const departments = [
  [
    'Home appliances',
    'Refrigerators, washing machines, air conditioners and cookers',
  ],
  ['Televisions & audio', 'Smart TVs, speakers and home entertainment'],
  ['Mobile devices & accessories', 'Phones, tablets, chargers and power banks'],
  ['Solar & backup power', 'Solar panels, inverters and battery storage'],
  ['Smart home & security', 'CCTV, smart lighting and remote monitoring'],
  ['Small electronics', 'Kettles, fans, blenders and irons'],
];
export const availability = ['In stock', 'On order', 'Out of stock'];
export const blank = {
  id: '',
  version: 0,
  name: '',
  brand: '',
  category: departments[0][0],
  description: '',
  specs: '',
  price: '',
  stock: availability[0],
  photos: [] as string[],
  published: false,
};
export type Product = typeof blank;
export const priceLabel = (price: string) =>
  price
    ? new Intl.NumberFormat('en-GH', {
        style: 'currency',
        currency: 'GHS',
      }).format(Number(price))
    : 'Ask for price';
export const photoUrl = (id: string) => '/api/tonefo/photos/' + id;
export function matches(p: Product, query: string) {
  return [p.name, p.brand, p.category, p.description, p.specs]
    .join(' ')
    .toLowerCase()
    .includes(query.trim().toLowerCase());
}
export const enquire = (name: string) =>
  'https://wa.me/233552666222?text=' +
  encodeURIComponent('Hello Tonefo, please tell me more about ' + name + '.');
