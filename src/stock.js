// Наличие по салонам. Сервер отдаёт у товара stock: { miras, samal, astana, almaty } — для наборов это целые наборы.
export const SALONS = [
  { id: 'samal', cityKey: 'almaty', city: 'Алматы', name: 'Алматы · Самал-2, 52' },
  { id: 'miras', cityKey: 'almaty', city: 'Алматы', name: 'Алматы · мкр. Мирас, 2Б' },
  { id: 'astana', cityKey: 'astana', city: 'Астана', name: 'Астана · Мангилик Ел, 42' },
]

export const STOCK_CITIES = ['almaty', 'astana']

// Срок, за который привозим товар из другого магазина, рабочих дней
export const TRANSFER_DAYS = 3

export const hasStock = (stock) => Boolean(stock) && typeof stock === 'object'

// place — салон (miras/samal/astana) или город (almaty/astana). Нет данных — считаем, что товар есть, и ничего не обещаем.
export const isEnough = (stock, place, quantity) =>
  !hasStock(stock) || !place || (stock[place] ?? 0) >= quantity
