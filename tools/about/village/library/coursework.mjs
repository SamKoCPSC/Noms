// Each screen occupies a 486 × 264 region of the reading-room print atlas.
const mono = 'DejaVu Sans Mono';
const serif = 'DejaVu Serif';

function codeLines(x, y, lines, {size = 16, leading = 23, color}) {
  return `<g font-family="${mono}" font-size="${size}" fill="${color}" xml:space="preserve">${lines
    .map((line, i) => `<text x="${x}" y="${y + i * leading}">${line}</text>`)
    .join('')}</g>`;
}

function graphNodes(points, radius, fill, stroke, textColor) {
  return points
    .map(
      ([
        x,
        y,
        label
      ]) => `<circle cx="${x}" cy="${y}" r="${radius}" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>
    <text x="${x}" y="${y + 5}" text-anchor="middle" font-family="${mono}" font-weight="bold" font-size="16" fill="${textColor}">${label}</text>`
    )
    .join('');
}

function traversalNotes() {
  const dark = '#193e36',
    leaf = '#357359';
  return `<rect width="486" height="264" fill="#f2e8cc"/>
    <path d="M12 0v264" stroke="#c69770" stroke-width="2"/>
    <g font-weight="bold">${txt(25, 24, 'DATA STRUCTURES', 15, leaf)}</g>
    ${txt(345, 24, 'Homework 01', 15, dark, serif)}
    ${txt(24, 63, 'In-order traversal', 32, dark, serif)}
    <path d="M25 75h436" stroke="#5b7b65" stroke-width="2"/>
    <path d="m118 98-52 44m52-44 52 44m-104 0-33 40m33-40 31 40" stroke="${leaf}" stroke-width="3.5" fill="none"/>
    ${graphNodes(
      [
        [118, 98, '7'],
        [66, 142, '4'],
        [170, 142, '9'],
        [33, 182, '2'],
        [97, 182, '5']
      ],
      13,
      '#e2e9cd',
      leaf,
      dark
    )}
    ${txt(219, 106, 'Visit left, root, then right.', 18, dark, serif)}
    ${codeLines(222, 137, ['walk(node.left);', 'visit(node.key);', 'walk(node.right);'], {color: leaf, leading: 23})}
    <rect x="19" y="211" width="451" height="43" rx="3" fill="#d8e2c5"/>
    ${txt(31, 238, 'Visit order', 17, dark, serif)}${txt(148, 240, '2 → 4 → 5 → 7 → 9', 23, dark, mono)}`;
}

function routeLab() {
  const navy = '#102e49',
    ice = '#e1f2f5',
    cyan = '#94d9e6',
    gold = '#ffcc66';
  return `<defs><pattern id="route-paper" width="17" height="17" patternUnits="userSpaceOnUse">
    <path d="M0 17V0h17" stroke="#355572" stroke-width="1" fill="none"/></pattern></defs>
    <rect width="486" height="264" fill="${navy}"/><rect x="0" y="78" width="241" height="135" fill="url(#route-paper)"/>
    <rect width="486" height="32" fill="#205470"/>
    <g font-weight="bold">${txt(16, 22, 'ALGORITHMS  /  LAB 02', 15, ice, mono)}
    ${txt(15, 64, 'Breadth-first search', 29, ice)}</g>${txt(383, 22, 'route.py', 15, cyan, mono)}
    <path d="m40 148 79 36 79-36m-79 36v-74" fill="none" stroke="#72a8c0" stroke-width="3" stroke-dasharray="6 3"/>
    <path d="m40 148 79-38 79 38" fill="none" stroke="${gold}" stroke-width="5"/>
    ${graphNodes(
      [
        [40, 148, 'S'],
        [119, 110, 'A'],
        [198, 148, 'T']
      ],
      15,
      navy,
      gold,
      gold
    )}
    ${graphNodes([[119, 184, 'B']], 13, navy, '#84adc1', ice)}
    ${txt(252, 104, 'Find the fewest hops', 19, ice)}${txt(252, 126, 'from S to T.', 19, ice)}
    ${codeLines(252, 155, ['node = q.popleft()', 'for v in unseen(node):', '    q.append(v)'], {size: 15, leading: 21, color: cyan})}
    <rect x="0" y="218" width="486" height="46" fill="#244961"/>
    ${txt(17, 247, 'Shortest path', 16, ice)}${txt(165, 248, 'S → A → T', 24, gold, mono)}${txt(385, 247, '2 hops', 19, ice, mono)}`;
}

function loanWorkbench() {
  const navy = '#273c51',
    ink = '#233842',
    teal = '#20665c';
  return `<rect width="486" height="264" fill="#e9efed"/><rect width="105" height="264" fill="${navy}"/>
    <g fill="none" stroke="#9de0d3" stroke-width="2.4"><ellipse cx="31" cy="23" rx="14" ry="5"/>
    <path d="M17 23v16c0 7 28 7 28 0V23M17 31c0 7 28 7 28 0"/></g>
    <g font-weight="bold">${txt(11, 69, 'DATABASES', 14, '#eaf5f0')}</g>
    ${txt(11, 90, 'Lab 03', 16, '#a4d6cc')}${txt(11, 146, 'Tables', 15, '#ccdadf')}
    <path d="M17 159v38m0-28h10m-10 26h10" fill="none" stroke="#79a5b4" stroke-width="2"/>
    ${txt(33, 174, 'books', 15, '#eaf5f0', mono)}${txt(33, 201, 'loans', 15, '#eaf5f0', mono)}
    <g font-weight="bold">${txt(116, 32, 'Count library loans', 25, ink)}</g>
    ${txt(117, 55, 'Include books with zero checkouts.', 17, ink)}
    <rect x="116" y="66" width="359" height="94" rx="3" fill="#fcfaf4"/>
    ${codeLines(123, 86, ['SELECT b.title, COUNT(l.book_id)', 'FROM books b LEFT JOIN loans l', 'ON b.id = l.book_id', 'GROUP BY b.id, b.title;'], {size: 15, leading: 21, color: teal})}
    <rect x="116" y="169" width="359" height="83" fill="#fcfaf4" stroke="#a0b5b5"/>
    <rect x="116" y="169" width="359" height="27" fill="#c3d9d3"/>
    <path d="M309 169v82m-193-27h359" fill="none" stroke="#a0b5b5"/>
    <g font-weight="bold">${txt(126, 188, 'Book title', 15, ink)}${txt(321, 188, 'Loans', 15, ink)}</g>
    ${txt(126, 216, 'Atlas', 17, ink)}${txt(321, 216, '2', 17, teal, mono)}${txt(126, 246, 'Birch', 17, ink)}${txt(321, 246, '0', 17, teal, mono)}`;
}

function bracketTests() {
  const plum = '#32283f',
    lilac = '#e6dbed',
    dark = '#3d2a4c',
    pink = '#ffbed1';
  return `<rect width="486" height="264" fill="${plum}"/><rect width="192" height="264" fill="${lilac}"/>
    <g font-weight="bold">${txt(13, 23, 'PROGRAM DESIGN', 15, dark)}
    ${txt(12, 83, 'Balance', 34, dark)}${txt(12, 119, 'brackets', 34, dark)}</g>
    ${txt(14, 45, 'Homework 04', 15, '#64466f')}
    ${txt(14, 151, 'Use a stack to pair', 16, dark)}${txt(14, 172, 'opening brackets.', 16, dark)}
    <path d="M22 185v61h128v-61" fill="none" stroke="#785585" stroke-width="3"/>
    <rect x="26" y="191" width="120" height="22" rx="3" fill="#b39bc6"/><rect x="26" y="216" width="120" height="25" rx="3" fill="#79548a"/>
    ${txt(79, 207, '[', 17, dark, mono)}${txt(79, 235, '(', 18, '#fff2f7', mono)}
    ${txt(204, 28, 'stack.ts', 18, pink, mono)}<path d="M204 40h267" stroke="#806e89"/>
    ${codeLines(204, 64, ['if (open.has(ch))', '  stack.push(ch);', 'else if (stack.pop()', '         !== mate[ch])', '  return false;'], {size: 16, leading: 20, color: '#f1e8f2'})}
    ${txt(205, 174, 'Test results', 16, lilac)}
    <rect x="204" y="183" width="267" height="30" rx="4" fill="#32574e"/><rect x="204" y="218" width="267" height="31" rx="4" fill="#664050"/>
    <path d="m215 198 4 4 9-11m-12 36 10 11m0-11-10 11" fill="none" stroke="#fff1ed" stroke-width="2.7"/>
    ${txt(241, 205, '([])', 20, '#f3fbf3', mono)}${txt(392, 204, 'PASS', 16, '#c8f1d9', mono)}
    ${txt(241, 241, '([)]', 20, '#fff1ed', mono)}${txt(392, 240, 'FAIL', 16, '#ffc5cd', mono)}`;
}

export function addHomework(tile) {
  [traversalNotes, routeLab, loanWorkbench, bracketTests].forEach((render, i) =>
    tile('screen' + i, 4 + i * 500, 610, 486, 264, render())
  );
}

const ink = '#303c3b',
  teal = '#517975',
  rust = '#9d5443',
  paper = '#f3e9d6';
const line = (d, color = teal) =>
  `<path d="${d}" stroke="${color}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const txt = (x, y, words, size = 15, color = ink, font = 'DejaVu Sans') =>
  `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-family="${font}">${words}</text>`;
function node(x, y, label) {
  return (
    `<circle cx="${x}" cy="${y}" r="15" fill="#e1e9dc" stroke="${teal}" stroke-width="2"/>` +
    txt(x - 5, y + 5, label, 15)
  );
}
function diagram(i) {
  switch (i) {
    case 0:
      return (
        line('M123 119l-51 48m51-48 51 48m-102 0-29 42m29-42 30 42') +
        [
          [123, 119, '7'],
          [72, 167, '4'],
          [174, 167, '9'],
          [43, 209, '2'],
          [102, 209, '5']
        ]
          .map((v) => node(...v))
          .join('')
      );
    case 1:
      return (
        line('M43 157l66-42 84 42-84 43-66-43Zm66-42v85') +
        [
          [43, 157, 'S'],
          [109, 115, 'A'],
          [109, 200, 'B'],
          [193, 157, 'T']
        ]
          .map((v) => node(...v))
          .join('')
      );
    case 2:
      return (
        txt(25, 123, 'BOOK', 14, teal) +
        txt(136, 123, 'LOANS', 14, teal) +
        line('M25 134h73m37 0h74M25 163h73m37 0h74M25 192h73m37 0h74') +
        txt(25, 156, '01  Atlas') +
        txt(25, 185, '02  Birch') +
        txt(140, 156, '01  ·  Mo') +
        txt(140, 185, '01  ·  Lu') +
        line('M99 152l32 0m-32 0 32 28', rust)
      );
    case 3:
      return ['call main', 'open (', 'open [']
        .map(
          (v, j) =>
            `<rect x="45" y="${190 - 39 * j}" width="147" height="33" rx="4" fill="${j % 2 ? '#d2e1d8' : '#e7dbc2'}"/>` +
            txt(64, 212 - 39 * j, v, 16)
        )
        .join('');
    case 4:
      return (
        ['A  request', 'B  receive', 'A  reply'].map((v, j) => txt(55, 128 + j * 43, v, 16)).join('') +
        line('M34 103v124m155-124v124m-154-82 150 25m0 18-150 23')
      );
    default:
      return (
        line('M35 192q32-75 84-65 61 5 80-21M40 203q63-40 130-31') +
        line('M55 178q19-45 45-48m21 1q33 14 55 3', rust) +
        node(47, 189, '1') +
        node(172, 118, '2')
      );
  }
}
const spreads = [
  [
    'Tree walks',
    'In-order walk',
    ['walk(left)', 'visit(key)', 'walk(right)'],
    '2, 4, 5, 7, 9',
    'left before root'
  ],
  [
    'Shortest paths',
    'Queue trace',
    ['start    S', 'visit    A, B', 'reach    T'],
    'Two hops to T.',
    'mark on enqueue'
  ],
  [
    'Outer joins',
    'Empty groups',
    ['Atlas    2 loans', 'Birch    0 loans', 'COUNT(loan_id)'],
    'Keep every book.',
    'count the key'
  ],
  [
    'Stack frames',
    'Close in order',
    ['read    ( [', 'close   ] )', 'end     empty'],
    'Last in, first out.',
    'pop the top'
  ],
  [
    'Message order',
    'Trace events',
    ['send(request)', 'recv(request)', 'send(reply)'],
    'Follow causality.',
    'time runs down'
  ],
  [
    'Field notes',
    'A walk to lunch',
    ['past the inlet', 'along the cedars', 'back before rain'],
    'A seat by the water.',
    'take the long way'
  ]
];
function page(i, right) {
  const [title, heading, steps, caption, note] = spreads[i];
  const content = right
    ? txt(20, 74, heading, 23, ink, 'DejaVu Serif') +
      steps.map((v, j) => txt(22, 132 + j * 28, v, 16, ink, 'DejaVu Sans Mono')).join('') +
      line('M20 222q65 4 168-2', rust) +
      ('<g transform="rotate(-3 24 246)">' + txt(23, 250, note, 21, rust, 'Z003, DejaVu Serif') + '</g>')
    : txt(20, 74, title, 23, ink, 'DejaVu Serif') + diagram(i) + txt(20, 257, caption, 15);
  return `<rect width="240" height="320" fill="${paper}"/>${txt(20, 29, i === 5 ? 'TRAIL JOURNAL' : 'NOOK STUDY EDITION', 11, teal)}${line('M20 40h200')}${content}${txt(20, 298, String(24 + i * 8 + Number(right)), 12, teal)}`;
}
export function addReadingPrints(tile) {
  tile(
    'reflector',
    1490,
    1380,
    64,
    128,
    '<defs><linearGradient id="enamel" x2="0%" y2="100%"><stop stop-color="#bfaa82"/><stop offset=".13" stop-color="#ecdbb5"/><stop offset=".67" stop-color="#fbefd3"/><stop offset="1" stop-color="#fff5db"/></linearGradient></defs><rect width="64" height="128" fill="url(#enamel)"/>'
  );
  tile('opal', 1564, 1380, 32, 64, '<rect width="32" height="64" fill="#fff2d3"/>');
  spreads.forEach((_, i) => {
    for (const side of [0, 1])
      tile(
        'page' + i + '-' + side,
        6 + (i % 4) * 508 + side * 246,
        1032 + Math.floor(i / 4) * 334,
        240,
        320,
        page(i, side)
      );
  });
  let rings = '';
  for (let k = 0; k < 14; k++) {
    const x = 18 + k * 30;
    rings += line(
      `M${x - 35} 63q${18 + (k % 3) * 6} -44 51 -65m-31 65q11 -29 37 -43`,
      k % 4 ? '#b18b61' : '#9c7651'
    );
  }
  tile(
    'endgrain',
    1032,
    1380,
    416,
    62,
    `<rect width="416" height="62" fill="#c39f77"/><g opacity=".43">${rings}</g>`
  );
}
