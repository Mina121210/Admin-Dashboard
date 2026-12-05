import { getPropertyList } from "../PropertyStore/PropertyStore";

const STOCK_IMAGES = {
  Villa: [
    "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80"
  ],
  Apartment: [
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80"
  ],
  House: [
    "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80",
    "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80",
    "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&q=80",
    "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=800&q=80"
  ],
  default: [
    "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80"
  ]
};

export function pickStockImage(type) {
  const images = pickStockImages(type, 1);
  return images[0] || "";
}

/*
 * يرجع مصفوفة صور حسب نوع العقار
 * بيستخدم عدد العقارات الحالي عشان كل عقار ياخد صور مختلفة
 */
export function pickStockImages(type, count) {
  if (count === undefined || count === null) {
    count = 4;
  }

  let pool = STOCK_IMAGES.default;

  if (type && STOCK_IMAGES[type]) {
    pool = STOCK_IMAGES[type];
  }

  const list = getPropertyList();
  const startIndex = list.length % pool.length;

  const result = [];

  for (let i = 0; i < count; i++) {
    const index = (startIndex + i) % pool.length;
    result.push(pool[index]);
  }

  return result;
}
