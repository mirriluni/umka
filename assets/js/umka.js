// Умка — рисунки Полины (стикеры с прозрачным фоном лежат в assets/img/umka-*.png).
//
// umka({ kind, room, mood, size, cls })
//   kind — конкретная картинка: 'chef' | 'maid' | 'mechanic' | 'thumbs' | 'think' | 'sad' | 'wink'
//   room — если kind не задан: Умка в костюме комнаты (kitchen → повар, living → уборка, workshop → мастер)
//   mood — если kind не задан: 'happy' → палец вверх, 'sad' → грустит, 'wow' → думает, 'wink' → подмигивает
//   size — примерная ширина в пикселях

const ROOM_KIND = { kitchen: 'chef', living: 'maid', workshop: 'mechanic' };
const MOOD_KIND = { happy: 'thumbs', sad: 'sad', wow: 'think', wink: 'wink' };

// Пропорции картинок (ширина / высота), чтобы место под Умку было известно заранее
const RATIO = { chef: 387 / 665, maid: 392 / 612, mechanic: 386 / 622, thumbs: 588 / 557, think: 555 / 548, sad: 452 / 436, wink: 451 / 448 };
const FULL_BODY = new Set(['chef', 'maid', 'mechanic']);

const LABEL = {
  chef: 'Умка-повар', maid: 'Умка наводит порядок', mechanic: 'Умка-мастер',
  thumbs: 'Умка показывает класс', think: 'Умка задумался', sad: 'Умка грустит', wink: 'Умка подмигивает',
};

export function umkaKind({ kind, room, mood } = {}) {
  return kind || MOOD_KIND[mood] || ROOM_KIND[room] || 'thumbs';
}

export function umka(opts = {}) {
  const { size = 220, cls = '' } = opts;
  const k = umkaKind(opts);
  // Фигурки в полный рост делаем чуть уже, чтобы по высоте они были как «головы»
  const w = Math.round(FULL_BODY.has(k) ? size * 0.72 : size);
  const h = Math.round(w / RATIO[k]);
  return `<img class="umka umka-${k} ${cls}" src="assets/img/umka-${k}.png" width="${w}" height="${h}" alt="${LABEL[k]}" draggable="false">`;
}
