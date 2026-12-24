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
