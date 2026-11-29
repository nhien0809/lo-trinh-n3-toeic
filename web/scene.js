// Nền minh hoạ: góc phố Nhật về đêm (vẽ bằng SVG, tự vẽ cho web này).
// Lớp này nằm dưới cùng; web/bg.js (three.js) vẽ cánh hoa + đom đóm phía trên nó.
(function () {
  let seed = 7;
  const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const W = 1600, H = 900, GROUND = 760;
  const out = [];
  const add = s => out.push(s);

  add(`<defs>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#121a3d"/><stop offset=".45" stop-color="#243466"/>
    <stop offset=".72" stop-color="#4a4f8c"/><stop offset=".86" stop-color="#9a86c4"/><stop offset="1" stop-color="#e7b9c9"/>
  </linearGradient>
  <radialGradient id="moonGlow"><stop offset="0" stop-color="#fff6d8" stop-opacity=".55"/><stop offset=".35" stop-color="#cfd6ff" stop-opacity=".18"/><stop offset="1" stop-color="#cfd6ff" stop-opacity="0"/></radialGradient>
  <radialGradient id="moon" cx=".42" cy=".4"><stop offset="0" stop-color="#fffbea"/><stop offset=".8" stop-color="#ece6cf"/><stop offset="1" stop-color="#d6cfb5"/></radialGradient>
  <radialGradient id="lamp"><stop offset="0" stop-color="#ffe9a3" stop-opacity=".95"/><stop offset=".3" stop-color="#ffc861" stop-opacity=".45"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
  <radialGradient id="vend"><stop offset="0" stop-color="#fff2d6" stop-opacity=".7"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
  <linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b3e63"/><stop offset="1" stop-color="#23253f"/></linearGradient>
  <linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe3a0" stop-opacity=".42"/><stop offset="1" stop-color="#ffe3a0" stop-opacity="0"/></linearGradient>
  <filter id="soft"><feGaussianBlur stdDeviation="2.2"/></filter>
  <filter id="blur6"><feGaussianBlur stdDeviation="6"/></filter>
</defs>`);
  add(`<rect width="${W}" height="${H}" fill="url(#sky)"/>`);

  // sao
  for (let i = 0; i < 140; i++) {
    const x = R() * W, y = R() * 430, r = R() * 1.4 + .3;
    add(`<circle class="star" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="#fff" opacity="${(.35 + R() * .6).toFixed(2)}" style="animation-delay:${(R() * 4).toFixed(2)}s"/>`);
  }
  // trăng
  add(`<circle cx="1290" cy="150" r="230" fill="url(#moonGlow)"/>
  <circle cx="1290" cy="150" r="66" fill="url(#moon)"/>
  <g fill="#cfc6a6" opacity=".55"><circle cx="1268" cy="132" r="11"/><circle cx="1308" cy="170" r="8"/><circle cx="1300" cy="122" r="5"/><circle cx="1262" cy="176" r="6"/><circle cx="1320" cy="140" r="4"/></g>`);
  // mây mỏng
  const cloud = (x, y, s, o) => add(`<g opacity="${o}" fill="#c7c4ef" filter="url(#blur6)"><ellipse cx="${x}" cy="${y}" rx="${120 * s}" ry="${18 * s}"/><ellipse cx="${x + 70 * s}" cy="${y - 10 * s}" rx="${80 * s}" ry="${16 * s}"/></g>`);
  cloud(300, 210, 1.3, .22); cloud(820, 120, 1, .16); cloud(1100, 300, 1.4, .18);

  // hàng cây/hoa xa ở chân trời
  for (let i = 0; i < 70; i++) {
    const x = R() * W, y = 590 + R() * 60, r = 26 + R() * 38;
    const c = ['#3c3f78', '#46447f', '#55488a', '#3a4a7a'][i % 4];
    add(`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(0)}" fill="${c}" opacity=".9"/>`);
  }

  // nhà
  const house = (x, w, h, roof, col, wins) => {
    const top = GROUND - h;
    add(`<rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${col}"/>`);
    if (roof === 'gable') add(`<polygon points="${x - 18},${top + 4} ${x + w / 2},${top - 46} ${x + w + 18},${top + 4}" fill="#262a4f"/><rect x="${x - 18}" y="${top}" width="${w + 36}" height="9" fill="#1d2142"/>`);
    else add(`<rect x="${x - 14}" y="${top - 12}" width="${w + 28}" height="14" rx="3" fill="#262a4f"/>`);
    wins.forEach(([wx, wy, ww, wh, lit]) => {
      add(`<rect x="${x + wx}" y="${top + wy}" width="${ww}" height="${wh}" rx="2" fill="${lit ? '#ffd98c' : '#2d3260'}" ${lit ? 'class="win"' : ''}/>`);
      if (lit) {
        add(`<rect x="${x + wx - 6}" y="${top + wy - 6}" width="${ww + 12}" height="${wh + 12}" fill="#ffcf73" opacity=".18" filter="url(#soft)"/>`);
        for (let k = 1; k < 3; k++) add(`<line x1="${x + wx + ww * k / 3}" y1="${top + wy}" x2="${x + wx + ww * k / 3}" y2="${top + wy + wh}" stroke="#a6703a" stroke-width="1.5" opacity=".6"/>`);
        add(`<line x1="${x + wx}" y1="${top + wy + wh / 2}" x2="${x + wx + ww}" y2="${top + wy + wh / 2}" stroke="#a6703a" stroke-width="1.5" opacity=".6"/>`);
      }
    });
  };
  house(40, 230, 250, 'gable', '#33386a', [[30, 60, 70, 50, 1], [130, 60, 70, 50, 0], [40, 150, 150, 60, 1]]);
  house(300, 190, 330, 'flat', '#3b3f74', [[25, 40, 55, 45, 0], [110, 40, 55, 45, 1], [25, 130, 55, 45, 1], [110, 130, 55, 45, 0], [25, 220, 140, 50, 1]]);
  house(520, 260, 210, 'gable', '#2f3464', [[30, 50, 80, 55, 1], [150, 50, 80, 55, 1]]);
  house(1040, 240, 290, 'gable', '#363b6f', [[30, 70, 75, 55, 0], [135, 70, 75, 55, 1], [30, 170, 180, 55, 1]]);
  house(1310, 260, 230, 'flat', '#30355f', [[30, 50, 90, 55, 1], [150, 50, 80, 55, 0], [30, 140, 200, 45, 1]]);

  // cầu thang ngoài trời
  add(`<g stroke="#5a5f93" stroke-width="4" fill="none"><path d="M1285 ${GROUND} L1220 ${GROUND - 120} L1150 ${GROUND - 120}"/></g>`);
  for (let i = 0; i < 8; i++) add(`<line x1="${1285 - i * 8}" y1="${GROUND - i * 15}" x2="${1300 - i * 8}" y2="${GROUND - i * 15}" stroke="#5a5f93" stroke-width="3"/>`);

  // cột điện + dây
  const pole = (x) => add(`<rect x="${x - 5}" y="300" width="10" height="${GROUND - 300}" fill="#1c1f3d"/><rect x="${x - 40}" y="330" width="80" height="7" fill="#1c1f3d"/><rect x="${x - 30}" y="365" width="60" height="6" fill="#1c1f3d"/>
    <rect x="${x + 6}" y="420" width="14" height="22" rx="3" fill="#2a2e57"/>`);
  pole(250); pole(900); pole(1520);
  add(`<g stroke="#15182f" stroke-width="2" fill="none" opacity=".9">
    <path d="M-20 360 Q120 400 210 333"/><path d="M290 333 Q600 395 860 333"/><path d="M940 333 Q1240 395 1480 333"/><path d="M1560 333 Q1600 345 1640 340"/>
    <path d="M-20 390 Q130 425 220 368"/><path d="M280 368 Q590 420 870 368"/><path d="M930 368 Q1230 420 1490 368"/></g>`);

  // giàn hoa tím (tử đằng) + chuỗi đèn lồng trước hiên giữa
  const blossom = (cx, cy, n, spread) => {
    for (let i = 0; i < n; i++) {
      const x = cx + (R() - .5) * spread, y = cy + (R() - .5) * spread * .45, r = 10 + R() * 18;
      add(`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(0)}" fill="${['#9f7fd6', '#b897e6', '#c9a9f0', '#8a6cc8', '#d7b6f2'][i % 5]}" opacity="${(.75 + R() * .25).toFixed(2)}"/>`);
    }
    for (let i = 0; i < n / 3; i++) { // chùm rủ xuống
      const x = cx + (R() - .5) * spread, y = cy + spread * .2;
      add(`<ellipse cx="${x.toFixed(0)}" cy="${(y + 18).toFixed(0)}" rx="6" ry="${(16 + R() * 14).toFixed(0)}" fill="#c4a3ee" opacity=".85"/>`);
    }
  };
  blossom(150, 500, 40, 230); blossom(640, 535, 50, 300); blossom(1170, 470, 40, 240); blossom(1460, 520, 30, 200);
  add(`<rect x="560" y="540" width="10" height="${GROUND - 540}" fill="#4a3b2e"/><rect x="800" y="540" width="10" height="${GROUND - 540}" fill="#4a3b2e"/><rect x="550" y="532" width="270" height="12" fill="#5a4636"/>`);
  add(`<path d="M520 520 Q690 575 860 520" stroke="#2a2340" stroke-width="2" fill="none"/>`);
  for (let i = 0; i <= 8; i++) {
    const t = i / 8, x = 520 + 340 * t, y = 520 + 4 * 55 * t * (1 - t);
    add(`<circle cx="${x.toFixed(0)}" cy="${(y + 14).toFixed(0)}" r="30" fill="url(#lamp)" class="glow"/><circle cx="${x.toFixed(0)}" cy="${(y + 14).toFixed(0)}" r="9" fill="#ffd86f" stroke="#c8892e" stroke-width="1.5"/>`);
  }

  // máy bán nước tự động
  add(`<ellipse cx="985" cy="${GROUND - 70}" rx="120" ry="110" fill="url(#vend)" class="glow"/>
  <rect x="940" y="${GROUND - 170}" width="92" height="170" rx="6" fill="#e2493d" stroke="#1b1730" stroke-width="3"/>
  <rect x="948" y="${GROUND - 160}" width="76" height="86" rx="3" fill="#fff4d9"/>`);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++)
    add(`<rect x="${952 + c * 14.5}" y="${GROUND - 154 + r * 27}" width="9" height="18" rx="2" fill="${['#3a7bd5', '#e94f4f', '#f2a93b', '#4cb07a', '#8a5bd6'][(r + c) % 5]}"/>`);
  add(`<rect x="952" y="${GROUND - 64}" width="68" height="10" rx="2" fill="#7d1f1a"/><rect x="962" y="${GROUND - 40}" width="48" height="22" rx="3" fill="#2b2233"/>`);

  // hòm thư đỏ
  add(`<g><rect x="430" y="${GROUND - 110}" width="56" height="110" rx="10" fill="#d93f36" stroke="#1b1730" stroke-width="3"/><rect x="424" y="${GROUND - 118}" width="68" height="16" rx="8" fill="#b8312a" stroke="#1b1730" stroke-width="3"/><rect x="442" y="${GROUND - 88}" width="32" height="6" rx="3" fill="#1b1730"/></g>`);

  // đèn đường
  add(`<polygon points="1385,${GROUND - 210} 1340,${GROUND} 1450,${GROUND}" fill="url(#cone)"/>
  <rect x="1380" y="${GROUND - 220}" width="8" height="220" fill="#1c1f3d"/><path d="M1384 ${GROUND - 220} q0 -24 26 -24" stroke="#1c1f3d" stroke-width="6" fill="none"/>
  <rect x="1398" y="${GROUND - 252}" width="26" height="14" rx="4" fill="#ffe7a8"/><circle cx="1411" cy="${GROUND - 238}" r="34" fill="url(#lamp)" class="glow"/>`);

  // biển chỉ đường tròn
  add(`<rect x="872" y="${GROUND - 200}" width="7" height="200" fill="#9aa0c8"/><circle cx="875" cy="${GROUND - 200}" r="26" fill="#3d6fd6" stroke="#fff" stroke-width="4"/>
  <path d="M866 ${GROUND - 190} l9 -20 l9 20" stroke="#fff" stroke-width="4" fill="none"/>`);

  // đường + vỉa hè
  add(`<rect x="0" y="${GROUND}" width="${W}" height="${H - GROUND}" fill="url(#road)"/>
  <rect x="0" y="${GROUND}" width="${W}" height="22" fill="#7b7fa6"/><rect x="0" y="${GROUND + 22}" width="${W}" height="5" fill="#4a4d74"/>`);
  for (let x = 30; x < W; x += 160) add(`<rect x="${x}" y="${GROUND + 80}" width="80" height="6" rx="3" fill="#d8d6ee" opacity=".55"/>`);
  for (let x = 0; x < W; x += 70) add(`<line x1="${x}" y1="${GROUND}" x2="${x}" y2="${GROUND + 22}" stroke="#5f6390" stroke-width="2"/>`);

  // cây cảnh tiền cảnh
  const bush = (cx, n, s) => { for (let i = 0; i < n; i++) add(`<ellipse cx="${(cx + (R() - .5) * 90 * s).toFixed(0)}" cy="${(GROUND - R() * 40 * s).toFixed(0)}" rx="${(22 + R() * 24) * s}" ry="${(30 + R() * 30) * s}" fill="${['#2f6b55', '#3d8466', '#4f9a6e', '#2a5c4c'][i % 4]}"/>`); };
  bush(110, 10, 1.1); bush(520, 6, .8); bush(1240, 8, 1); bush(1560, 9, 1.1);
  for (let i = 0; i < 26; i++) add(`<circle cx="${(R() * W).toFixed(0)}" cy="${(GROUND - 8 - R() * 50).toFixed(0)}" r="${(3 + R() * 3).toFixed(1)}" fill="${['#f2c94c', '#ff8fb1', '#ffffff', '#e2573f'][i % 4]}" opacity=".9"/>`);

  // con mèo nhỏ trên tường
  add(`<g fill="#1b1730"><ellipse cx="760" cy="${GROUND - 222}" rx="18" ry="12"/><circle cx="776" cy="${GROUND - 234}" r="9"/><polygon points="770,${GROUND - 241} 773,${GROUND - 251} 778,${GROUND - 242}"/><polygon points="778,${GROUND - 242} 784,${GROUND - 250} 785,${GROUND - 238}"/><path d="M743 ${GROUND - 222} q-16 -4 -10 -22" stroke="#1b1730" stroke-width="4" fill="none"/></g>`);

  const box = document.createElement('div');
  box.id = 'scene';
  box.setAttribute('aria-hidden', 'true');
  box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">${out.join('')}</svg>`;
  const put = () => document.body.prepend(box);
  if (document.body) put(); else document.addEventListener('DOMContentLoaded', put);
})();
