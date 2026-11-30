export const ONLINE_STOCK_THRESHOLD = 3

export function hasOnlineStock(stock: number | null | undefined, category?: string | null) {
  const normalizedCategory = category?.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  const threshold = normalizedCategory === 'electrodomesticos' ? 0 : ONLINE_STOCK_THRESHOLD
  return typeof stock === 'number' && stock > threshold
}
