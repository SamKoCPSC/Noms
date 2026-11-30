// Original reading-room artwork. Each tile has a gutter for mipmapped sampling.
import sharp from 'sharp';
import {addBackpackPrints} from './backpack.mjs';
import {addGalleryPrints} from './gallery.mjs';
import {addHomework, addReadingPrints} from './coursework.mjs';
import {addLaptopPrints} from './laptops.mjs';

const cream = '#f5e6c5';
const faces = [
  ['#435f59', '#a4674b', '#392f2c', '#29454a', '#d99e59', 'curl', true],
  ['#76594c', '#e2b08c', '#c6bfb2', '#353a50', '#73a9a2', 'sweep', false],
  ['#4f6273', '#c18966', '#3c3338', '#693d45', '#e4be75', 'bun', true],
  ['#665a73', '#9d624a', '#483730', '#304c44', '#b0c196', 'wave', false],
  ['#446570', '#ddb493', '#6d4d3b', '#674a37', '#aacacf', 'bob', true],
  ['#88644c', '#925d47', '#d1c7ae', '#484158', '#d19f84', 'crop', false],
  ['#56654a', '#d7ab83', '#51382c', '#364752', '#dfbe64', 'sweep', true],
  ['#81575c', '#ac7657', '#302c31', '#354c47', '#d3ac75', 'bun', false],
  ['#52697b', '#d8a480', '#9b948a', '#69454a', '#80b1aa', 'wave', true],
  ['#756344', '#d0a187', '#493735', '#354657', '#d7ad72', 'bob', false],
  ['#58706c', '#ac7056', '#cbc1a8', '#67453e', '#e2b786', 'curl', true]
];
const hair = {
  sweep: 'M89 112Q76 74 97 57Q120 34 154 57Q174 64 163 92Q148 87 144 72Q126 91 96 91L94 114Z',
  crop: 'M87 105Q83 61 105 55Q133 44 154 61L163 76L150 84Q137 72 122 77L96 84L94 108Z',
  bun: 'M85 115Q67 101 77 77Q72 52 95 47Q116 33 141 51Q167 53 168 83L153 79L143 67Q121 85 96 89L93 115Z',
  wave: 'M80 125Q62 107 77 88Q70 62 89 56Q100 32 122 46Q149 32 162 56Q184 59 168 93L152 82Q140 88 133 70Q123 92 99 90L95 123Z',
  bob: 'M86 144Q69 150 70 130L73 86Q74 43 117 44Q157 35 169 73Q178 100 171 143L153 151L150 93Q122 94 118 74Q105 89 93 94Z',
  curl: 'M87 112Q72 112 75 97Q63 83 79 74Q69 57 90 54Q90 34 111 43Q125 27 137 41Q158 32 163 51Q180 48 176 68Q190 84 167 91L154 81Q141 91 134 78Q120 90 111 78L96 89L94 113Z'
};
function portrait(i) {
  const [bg, skin, locks, coat, trim, style, glasses] = faces[i];
  const etching = Array.from(
    {length: 15},
    (_, k) => `<path d="M${-75 + k * 23} 290l104 -136" stroke="#f8deb0" opacity=".15"/>`
  ).join('');
  const lenses = glasses
    ? '<g fill="none" stroke="#453930" stroke-width="3"><rect x="103" y="93" width="22" height="13" rx="5"/><rect x="133" y="92" width="21" height="13" rx="5"/><path d="M125 98l8 -1m-30 1l-10 -3"/></g>'
    : '';
  return `<rect width="256" height="288" fill="${bg}"/><path fill="#fff2cf" opacity=".11" d="M0 0h184L0 224Z"/><circle cx="128" cy="112" r="79" fill="none" stroke="#e1c59b" opacity=".43"/>${etching}
  <g transform="${i % 2 ? 'translate(256 0) scale(-1 1)' : ''} translate(0 ${(i % 3) * 3})">
  <path fill="${coat}" d="M10 291l12 -59q5 -32 45 -47l40 -13h35l44 16q38 14 48 53l14 50Z"/>
  <path fill="${skin}" d="M107 140l-2 34 20 17 21 -14 -6 -39Z"/><path d="M107 145q19 20 35 1v10q-16 19 -36 6Z" fill="#53382d" opacity=".32"/>
  <path fill="${skin}" d="M89 82q1 -34 39 -31 36 2 35 42l-2 26q-4 26 -21 34 -11 6 -24 -1 -17 -10 -22 -31 -13 0 -14 -15 -1 -11 9 -8Z"/>
  <path fill="${locks}" d="${hair[style]}"/>
  <g fill="none" stroke="#4a342e" stroke-linecap="round"><path d="M104 90q9 -5 17 -1m15 -2q9 -4 16 1" stroke-width="3"/><path d="M130 102l-3 15 7 1M119 130q11 6 20 -2" stroke-width="2"/></g>
  <g fill="#302c2a"><ellipse cx="115" cy="99" rx="2.6" ry="3"/><ellipse cx="145" cy="97" rx="2.5" ry="3"/></g>${lenses}
  <path d="M94 175l30 18 23 -20 12 5 -29 48Z" fill="${cream}"/>
  <path d="M89 177l22 13 10 98H93l-8 -60 -19 -21Zm69 0l-19 15 -8 96h25l14 -72 16 -13Z" fill="${trim}"/>
  <path d="M54 265q24 -30 55 -28l44 10 -4 40H58Z" fill="${coat}"/>
  <g transform="rotate(-9 141 245)"><rect x="116" y="219" width="51" height="66" rx="2" fill="#3d3634"/><rect x="119" y="219" width="47" height="62" fill="${bg}"/><path d="M126 226h32v44h-32z" fill="none" stroke="${trim}"/></g>
  <path fill="${skin}" d="M99 254q4 -12 17 -14l15 -1q4 2 0 5l-11 5 12 1q4 3 -2 5l-19 6Z"/></g>`;
}
const books = [
  ['ALGORITHMS', 'Trees & paths', '#285354'],
  ['SYSTEMS', 'Memory & machines', '#964b36'],
  ['NETWORKS', 'Nodes & signals', '#434d71']
];
function cover(i) {
  const [title, sub, color] = books[i];
  const plot = [
    '<path d="M118 117l-48 44m48 -44l48 44m-96 0l-21 37m21 -37l24 37m72 -37l-25 37m25 -37l23 37"/>',
    '<path d="M74 136l43 -22 53 22 -48 23Zm0 19l47 24 49 -25m-96 18l47 24 49 -24"/>',
    '<circle cx="120" cy="159" r="40"/><ellipse cx="120" cy="159" rx="65" ry="21" transform="rotate(-31 120 159)"/><circle cx="71" cy="189" r="5"/>'
  ][i];
  return `<rect width="240" height="310" fill="${color}"/><path d="M15 0v310M26 38h190m0 216H26" fill="none" stroke="#dbc294"/><g fill="${cream}" font-family="DejaVu Sans"><text x="26" y="28" font-size="9" letter-spacing="2">NOOK FIELD GUIDES</text><text x="24" y="73" font-family="DejaVu Serif" font-size="26">${title}</text><text x="26" y="93" font-size="12">${sub.replace('&', '&amp;')}</text><text x="26" y="280" font-size="12">COMPUTING SERIES</text><text x="194" y="280" font-size="12">0${i + 1}</text></g><g fill="none" stroke="#e4c483" stroke-width="3">${plot}</g>`;
}
export async function printAtlas() {
  const rects = {},
    tiles = [];
  function tile(name, x, y, w, h, content) {
    rects[name] = [x, y, w, h];
    tiles.push(`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${content}</svg>`);
  }
  faces.forEach((_, i) =>
    tile('portrait' + i, 4 + (i % 7) * 270, 4 + Math.floor(i / 7) * 302, 256, 288, portrait(i))
  );
  addGalleryPrints(tile);
  addBackpackPrints(tile);
  addHomework(tile);
  addReadingPrints(tile);
  addLaptopPrints(tile);
  books.forEach((_, i) => tile('book' + i, 1090 + 255 * i, 296, 240, 310, cover(i)));
  tile(
    'label',
    4,
    892,
    720,
    114,
    '<rect width="720" height="114" fill="#314c47"/><rect x="5" y="5" width="710" height="104" rx="3" fill="none" stroke="#cfb487" stroke-width="2"/><g text-anchor="middle" fill="#f6e7c8"><text x="360" y="33" font-family="DejaVu Sans" font-size="16" letter-spacing="5">THE NOMS NOOK</text><text x="360" y="83" font-family="DejaVu Serif" font-size="42">Computing Collection</text></g>'
  );
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="2048" height="2048"><rect width="100%" height="100%" fill="#514b43"/>${tiles.join('')}</svg>`;
  return {rects, image: await sharp(Buffer.from(svg)).png().toBuffer()};
}
