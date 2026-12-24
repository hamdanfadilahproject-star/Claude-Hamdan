// Komponen bersama: identitas wajib, speedometer, headlight, cincin emblem.
const BASE = document.currentScript.src.replace(/brand\.js.*$/, '');
const EMBLEM = BASE + 'Logo_Regional/logo-vespasn-kaltim_800.png';
const NASIONAL = BASE + 'Logo_Nasional/logo-indonesia-vespasn_transparan.png';

// <vesp-id>            logo + website + Instagram
// <vesp-id no-logo>    dipakai hanya bila emblem sudah tampil besar di desain
// <vesp-id nasional>   tambah logo Indonesia VespASN (hanya di atas dasar terang)
customElements.define('vesp-id', class extends HTMLElement {
  connectedCallback() {
    const ig = '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.4"/><circle cx="17.4" cy="6.6" r=".7" fill="currentColor"/></svg>';
    this.innerHTML =
      (this.hasAttribute('no-logo') ? '' : `<img class="em" data-emblem src="${EMBLEM}">`) +
      `<div><div>vespasnindonesia.com</div><div class="ig">${ig}<span>@vespaasn_kaltim</span></div></div>` +
      (this.hasAttribute('nasional') ? `<img class="nas" src="${NASIONAL}">` : '');
  }
});

const P = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];

// Speedometer Vespa lawas: bezel = cincin emblem, jarum = tahun baru.
function speedometer(dari, tengah, ke) {
  const c = 500, A0 = 170, A1 = 370; let s = '';
  for (let i = 0; i <= 24; i++) {
    const a = A0 + (A1 - A0) * i / 24, maj = i % 12 === 0, mid = i % 6 === 0;
    const [x1, y1] = P(c, c, 392, a), [x2, y2] = P(c, c, maj ? 336 : mid ? 352 : 366, a);
    s += `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#010181" stroke-width="${maj ? 12 : mid ? 8 : 4}"/>`;
  }
  [[dari, A0 - 13, 306], [tengah, 270, 288], [ke, A1 + 13, 300]].forEach(([t, a, r], i) => {
    const [x, y] = P(c, c, r, a);
    s += `<text x="${x}" y="${y + 18}" text-anchor="middle" font-family="League Spartan" font-weight="800" font-size="${i === 2 ? 66 : 50}" letter-spacing="-2" fill="${i === 2 ? '#FF3131' : '#010181'}">${t}</text>`;
  });
  const dig = String(ke).split(''); let od = '';
  dig.forEach((d, i) => {
    const x = 356 + i * 74, last = i === 3;
    od += `<svg x="${x}" y="668" width="66" height="92" viewBox="0 0 66 92"><rect width="66" height="92" rx="6" fill="${last ? '#FF3131' : '#010181'}"/>` +
      `<g font-family="League Spartan" font-weight="700" font-size="78" fill="#fff" text-anchor="middle">` +
      (last ? `<text x="33" y="22">${d - 1}</text><text x="33" y="90">${d}</text>` : `<text x="33" y="73">${d}</text>`) + `</g></svg>`;
  });
  const na = A1 - 2, [nx, ny] = P(c, c, 372, na), [bx, by] = P(c, c, -80, na), [l1, l2] = P(c, c, 13, na + 90), [r1, r2] = P(c, c, 13, na - 90);
  return `<svg viewBox="0 0 1000 1000" width="100%" height="100%"><defs><linearGradient id="ring" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#779CFF"/><stop offset="1" stop-color="#9FE8FF"/></linearGradient></defs>
  <circle cx="500" cy="500" r="496" fill="#FAF9EA"/><circle cx="500" cy="500" r="482" fill="#004AAD"/><circle cx="500" cy="500" r="454" fill="url(#ring)"/><circle cx="500" cy="500" r="422" fill="#F6F6F6"/>
  ${s}<text x="500" y="405" text-anchor="middle" font-family="Yellowtail" font-size="62" fill="#CC9E52">Kalimantan Timur</text>${od}
  <path d="M${nx} ${ny}L${l1} ${l2}L${bx} ${by}L${r1} ${r2}Z" fill="#FF3131"/><circle cx="500" cy="500" r="40" fill="#010181"/><circle cx="500" cy="500" r="14" fill="#CC9E52"/></svg>`;
}

// Headlight bulat Vespa, on = 0..1
function headlight(x, y, r, on) {
  const mix = on > .97;
  return `<g transform="translate(${x} ${y})"><circle r="${r}" fill="${mix ? '#fff' : '#9FDEFF'}" fill-opacity="${mix ? 1 : on * .75}" stroke="#9FDEFF" stroke-opacity="${.3 + on * .7}" stroke-width="3"/>` +
    `<circle r="${r * .72}" fill="none" stroke="${mix ? '#CC9E52' : '#9FDEFF'}" stroke-opacity="${.22 + on * .6}" stroke-width="2"/>` +
    [-.36, 0, .36].map(k => `<path d="M${k * r} ${-r * Math.sqrt(.5 - k * k)}V${r * Math.sqrt(.5 - k * k)}" stroke="${mix ? '#CC9E52' : '#9FDEFF'}" stroke-opacity="${.18 + on * .5}" stroke-width="2"/>`).join('') + `</g>`;
}
document.querySelectorAll && addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-speedo]').forEach(e => e.innerHTML = speedometer(...e.dataset.speedo.split(',')));
});

// Vespa tampak depan. hiasan = SVG yang digantung di legshield (pusat 450,545).
function vespaDepan(hiasan = '') {
  const both = s => s + `<g transform="matrix(-1 0 0 1 900 0)">${s}</g>`;
  return `<svg viewBox="0 0 900 1000" width="100%" height="100%" style="overflow:visible"><defs>
  <radialGradient id="glow"><stop stop-color="#FFF3D6" stop-opacity=".85"/><stop offset=".35" stop-color="#FFE3A6" stop-opacity=".32"/><stop offset="1" stop-color="#FFE3A6" stop-opacity="0"/></radialGradient>
  <linearGradient id="bodi" x1="0" x2="1"><stop stop-color="#fff"/><stop offset=".55" stop-color="#FAF9EA"/><stop offset="1" stop-color="#D3DCE8"/></linearGradient></defs>
  <ellipse cx="450" cy="972" rx="300" ry="20" fill="#04062E" opacity=".55"/>
  ${both('<path d="M262 640C150 640 128 720 140 790C150 840 210 850 290 836Z" fill="#C3CFDF"/><path d="M318 205L215 92" stroke="#C3CFDF" stroke-width="11"/><circle cx="196" cy="72" r="56" fill="#C3CFDF"/><circle cx="196" cy="72" r="43" fill="#9FDEFF"/><rect x="118" y="196" width="112" height="44" rx="20" fill="#2D2D2D"/><path d="M150 262L262 250" stroke="#C3CFDF" stroke-width="12" stroke-linecap="round"/>')}
  <rect x="398" y="780" width="104" height="194" rx="46" fill="#2D2D2D"/>
  <path d="M424 870V950M450 870V962M476 870V950" stroke="#555" stroke-width="7"/>
  <path d="M385 300C300 330 212 372 208 480C205 600 226 740 270 822C290 852 340 852 450 852S610 852 630 822C674 740 695 600 692 480C688 372 600 330 515 300Z" fill="url(#bodi)" stroke="#010181" stroke-width="9"/>
  <path d="M388 330C318 356 238 392 235 484C232 600 252 728 290 804M512 330C582 356 662 392 665 484C668 600 648 728 610 804" fill="none" stroke="#C3CFDF" stroke-width="6"/>
  <path d="M412 300H488L506 700H394Z" fill="#fff" stroke="#C3CFDF" stroke-width="6"/>
  <path d="M346 850C340 740 390 694 450 694S560 740 554 850C554 872 530 880 450 880S346 872 346 850Z" fill="url(#bodi)" stroke="#010181" stroke-width="9"/>
  <path d="M222 196C300 190 330 120 450 120S600 190 678 196V242C600 250 570 330 450 330S300 250 222 242Z" fill="url(#bodi)" stroke="#010181" stroke-width="9"/>
  <circle cx="450" cy="222" r="330" fill="url(#glow)"/>
  <circle cx="450" cy="222" r="96" fill="#fff" stroke="#010181" stroke-width="9"/><circle cx="450" cy="222" r="78" fill="#FFF3D6"/>
  <path d="M402 164V280M426 152V292M450 148V296M474 152V292M498 164V280" stroke="#CC9E52" stroke-width="4"/><circle cx="450" cy="222" r="24" fill="#fff"/>
  ${hiasan}</svg>`;
}

function karanganNatal() {
  const cx = 450, cy = 545; let s = `<circle cx="${cx}" cy="${cy}" r="122" fill="none" stroke="#7A5A1E" stroke-width="26"/>`;
  [[142, 1, '#A87C36'], [104, -1, '#A87C36'], [124, 1, '#CC9E52']].forEach(([r, d, c], k) => {
    for (let i = 0; i < 26; i++) { const a = i * 360 / 26 + k * 5, [x, y] = P(cx, cy, r, a);
      s += `<path d="M0 -34C15 -16 15 12 0 30C-15 12 -15 -16 0 -34Z" transform="translate(${x} ${y}) rotate(${a + (d > 0 ? 145 : 215)})" fill="${i % 3 === k ? '#E2BD7C' : c}"/>`; }
  });
  for (const a of [-90, -38, 14, 166, 218]) { const [x, y] = P(cx, cy, 124, a); s += `<circle cx="${x}" cy="${y}" r="17" fill="#FF3131"/><circle cx="${x - 5}" cy="${y - 6}" r="4.5" fill="#fff"/>`; }
  const pita = '<path d="M450 668C410 612 344 620 346 664C348 712 414 712 450 676Z" fill="#FF3131"/><path d="M444 676L392 776L424 768L442 794L462 684Z" fill="#D81F1F"/>';
  return s + pita + `<g transform="matrix(-1 0 0 1 900 0)">${pita}</g><circle cx="450" cy="674" r="22" fill="#FF3131" stroke="#D81F1F" stroke-width="4"/>`;
}
