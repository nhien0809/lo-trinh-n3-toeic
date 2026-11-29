// Chấm câu trả lời gõ nghĩa tiếng Việt (không cần mạng).
// Chấp nhận: đúng một trong các nghĩa (tách theo / , ;), bỏ/giữ phần trong ngoặc, gõ không dấu,
// sai chính tả nhẹ, từ đồng nghĩa (bảng SYN), thiếu/thừa từ đệm (sự, việc, cái...), hoặc trùng phần lớn ý chính.
(function (root) {
  const SYN = [
    ['bố', 'cha', 'ba', 'tía'], ['mẹ', 'má', 'u'], ['anh chị em', 'anh em'], ['anh', 'anh trai'], ['chị', 'chị gái'],
    ['ông', 'ông nội', 'ông ngoại'], ['bà', 'bà nội', 'bà ngoại'], ['vợ', 'bà xã'], ['chồng', 'ông xã'],
    ['to', 'lớn', 'to lớn'], ['nhỏ', 'bé', 'nhỏ bé'], ['đẹp', 'xinh', 'xinh đẹp'], ['nhanh', 'mau', 'nhanh chóng'],
    ['chậm', 'chậm chạp'], ['vui', 'vui vẻ'], ['buồn', 'buồn bã'], ['rẻ', 'giá rẻ'], ['đắt', 'mắc', 'giá cao', 'đắt đỏ'],
    ['nóng', 'oi'], ['lạnh', 'rét'], ['ngon', 'ngon miệng'], ['dở', 'không ngon'], ['khó', 'khó khăn'], ['dễ', 'dễ dàng'],
    ['nhiều', 'đông'], ['thấp', 'lùn'], ['bận', 'bận rộn'], ['rảnh', 'rảnh rỗi', 'rỗi'], ['mệt', 'mệt mỏi'],
    ['khỏe', 'khỏe mạnh', 'mạnh khỏe'], ['yên tĩnh', 'im lặng', 'yên lặng'], ['ồn', 'ồn ào'], ['nổi tiếng', 'có tiếng'],
    ['tiện lợi', 'tiện'], ['thú vị', 'hay'], ['chán', 'nhàm chán', 'buồn chán', 'tẻ nhạt'], ['thích', 'yêu thích', 'ưa'],
    ['nhìn', 'xem', 'ngắm', 'trông'], ['nói', 'kể'], ['gặp', 'gặp gỡ'], ['cho', 'tặng', 'biếu'], ['nhận', 'nhận được'],
    ['dạy', 'giảng dạy'], ['học', 'học tập'], ['làm', 'làm việc'], ['nghỉ', 'nghỉ ngơi'], ['dậy', 'thức dậy'],
    ['bắt đầu', 'khởi đầu'], ['kết thúc', 'xong', 'hoàn tất'], ['về', 'trở về', 'quay về'], ['đến', 'tới'],
    ['chụp ảnh', 'chụp hình'], ['ảnh', 'hình', 'tấm ảnh', 'bức ảnh'], ['phim', 'bộ phim'], ['bài hát', 'ca khúc'],
    ['hát', 'ca hát'], ['âm nhạc', 'nhạc'], ['nấu ăn', 'nấu nướng', 'nấu'], ['món ăn', 'đồ ăn', 'thức ăn'],
    ['đồ uống', 'thức uống', 'nước uống'], ['hoa quả', 'trái cây'], ['rau', 'rau củ'], ['nhà hàng', 'quán ăn'],
    ['quán cà phê', 'tiệm cà phê', 'quán nước'], ['cửa hàng', 'tiệm', 'cửa tiệm', 'shop'], ['ga', 'nhà ga'],
    ['sân bay', 'phi trường'], ['nhà vệ sinh', 'toilet', 'wc', 'phòng vệ sinh'], ['bạn', 'bạn bè'], ['người yêu', 'bồ'],
    ['gia đình', 'nhà'], ['công ty', 'cty'], ['công việc', 'việc làm', 'việc'], ['sinh nhật', 'ngày sinh'],
    ['buổi sáng', 'sáng'], ['buổi trưa', 'trưa'], ['buổi tối', 'tối'], ['ban đêm', 'đêm', 'buổi đêm'], ['mặt trăng', 'trăng'],
    ['quần áo', 'áo quần', 'trang phục'], ['mũ', 'nón'], ['ô', 'dù'], ['túi', 'cặp', 'túi xách'], ['vở', 'quyển vở'],
    ['bút', 'cây bút'], ['tivi', 'ti vi', 'tv'], ['điều hòa', 'máy lạnh'], ['bếp', 'nhà bếp'], ['xe buýt', 'xe bus', 'buýt'],
    ['tàu điện', 'xe điện'], ['tàu hỏa', 'xe lửa', 'tàu'], ['máy bay', 'phi cơ'], ['đường', 'con đường'],
    ['ngã tư', 'giao lộ'], ['tiếng nhật', 'nhật ngữ'], ['tiếng anh', 'anh ngữ'], ['chuẩn bị', 'sửa soạn'],
    ['nhớ', 'ghi nhớ'], ['lo lắng', 'lo'], ['vất vả', 'cực khổ', 'mệt nhọc'], ['cảm ơn', 'cám ơn'],
    ['thật', 'thực sự', 'thật sự'], ['một chút', 'một ít', 'chút', 'chút ít'], ['luôn luôn', 'luôn'],
    ['thường', 'thường xuyên', 'hay'], ['thỉnh thoảng', 'đôi khi', 'đôi lúc'], ['thay đổi', 'đổi'], ['giúp', 'giúp đỡ'],
    ['điện thoại di động', 'di động', 'điện thoại'], ['máy tính', 'máy vi tính', 'laptop', 'pc'], ['ô tô', 'xe hơi'],
    ['giáo viên', 'thầy giáo', 'cô giáo', 'thầy cô'], ['bác sĩ', 'thầy thuốc'], ['bệnh', 'ốm', 'đau ốm', 'bị bệnh'],
    ['sốt', 'bị sốt'], ['giá', 'giá cả'], ['nhanh', 'sớm'], ['bị thương', 'chấn thương'], ['đau', 'nhức'],
    ['quyết định', 'định'], ['hiểu', 'hiểu được'], ['biết', 'hiểu biết'], ['tìm', 'tìm kiếm'], ['dùng', 'sử dụng'],
    ['mở', 'bật'], ['đóng', 'tắt'], ['đợi', 'chờ', 'chờ đợi'], ['mang', 'cầm', 'mang theo'], ['gửi', 'gởi'],
    ['ngủ', 'đi ngủ'], ['tắm', 'đi tắm'], ['chơi', 'vui chơi'], ['đi dạo', 'tản bộ'], ['nhà ở', 'nhà'],
    ['tiền', 'tiền bạc'], ['họng', 'cổ họng'], ['bụng', 'cái bụng'], ['đầu', 'cái đầu'], ['cửa hàng tiện lợi', 'konbini'], ['siêu thị', 'chợ'], ['đồ', 'đồ vật', 'vật'],
  ];
  const STOP = new Set(['sự', 'việc', 'cái', 'chiếc', 'con', 'cây', 'quyển', 'cuốn', 'tấm', 'bức', 'những', 'các', 'một', 'thì', 'là', 'được', 'bị', 'của', 'mình', 'ai', 'gì', 'đó', 'rất', 'hơi', 'cho', 'với', 'và', 'kiểu', 'loại']);
  const strip = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D');
  const norm = s => String(s || '').normalize('NFC').toLowerCase().replace(/[~～〜…·.!?。、"'“”‘’]/g, ' ').replace(/\s+/g, ' ').trim();
  // bảng tra đồng nghĩa: cụm -> nhóm (so cả có dấu và không dấu)
  const GROUP = new Map();
  SYN.forEach((g, i) => g.forEach(w => GROUP.set(norm(w), i)));           // có dấu trước
  SYN.forEach((g, i) => g.forEach(w => { const k = strip(norm(w)); if (!GROUP.has(k)) GROUP.set(k, i); })); // không dấu: không ghi đè
  function canon(s) { // thay cụm đồng nghĩa (dài trước) bằng mã nhóm
    const words = s.split(' '); const out = [];
    for (let i = 0; i < words.length;) {
      let hit = 0;
      for (let n = Math.min(4, words.length - i); n > 0; n--) {
        const ph = words.slice(i, i + n).join(' ');
        if (GROUP.has(ph)) { out.push('#' + GROUP.get(ph)); hit = n; break; }
      }
      if (hit) i += hit; else out.push(words[i++]);
    }
    return out.join(' ');
  }
  const content = s => s.split(' ').filter(w => w && !STOP.has(w) && !STOP.has(strip(w)));
  function lev(a, b) {
    if (Math.abs(a.length - b.length) > 3) return 99;
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }
  // tách đáp án thành các nghĩa được chấp nhận
  function alts(vi) {
    const out = new Set(), full = norm(vi);
    const add = s => { s = norm(s); if (s) out.add(s); };
    add(full.replace(/\([^)]*\)/g, ' '));
    topSplit(full).forEach(p => {
      add(p.replace(/\([^)]*\)/g, ' '));           // bỏ ngoặc
      add(p.replace(/[()]/g, ' '));                // giữ chữ trong ngoặc
    });
    return [...out].filter(a => a.length > 0);
  }
  function topSplit(s) { // tách theo / ; , hoặc "hoặc" nhưng không tách bên trong ngoặc
    const out = []; let depth = 0, buf = '';
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (c === '(') depth++; else if (c === ')') depth = Math.max(0, depth - 1);
      if (!depth && /[\/;,]/.test(c)) { out.push(buf); buf = ''; continue; }
      buf += c;
    }
    out.push(buf);
    return out.flatMap(x => x.split(/\s+hoặc\s+/)).map(x => x.trim()).filter(Boolean);
  }
  // so 1 ý người dùng với 1 nghĩa chuẩn
  function cmp(u, a) {
    if (u === a) return 'exact';
    const us = strip(u), as = strip(a);
    if (us === as) return 'accent';
    const cu = canon(u), ca = canon(a);
    if (cu === ca || strip(cu) === strip(ca)) return 'synonym';
    const wu = content(cu), wa = content(ca);
    if (wu.length && wu.join(' ') === wa.join(' ')) return 'synonym';
    if (strip(wu.join(' ')) === strip(wa.join(' ')) && wu.length) return 'accent';
    for (const [x, y] of [[wu, wa], [content(u), content(a)]]) { // sai chính tả nhẹ
      const tu = strip(x.join(' ')), ta = strip(y.join(' '));
      if (ta.length >= 5 && !ta.includes('#') && lev(tu, ta) <= (ta.length >= 12 ? 2 : 1) && tu[0] === ta[0]) return 'typo';
    }
    // trùng phần lớn ý chính
    const A = new Set(wa.map(strip)), U = wu.map(strip);
    if (A.size && U.length) {
      const hit = U.filter(w => A.has(w)).length;
      const extra = U.length - hit;
      if ((extra === 0 && hit / A.size >= .6) || (hit === A.size && extra <= 1 && A.size >= 2)) return 'partial';
    }
    return null;
  }
  function judgeText(answer, accepted) {
    const u0 = norm(answer);
    if (!u0) return { ok: false, how: 'empty' };
    const parts = [...new Set([u0, norm(u0.replace(/\([^)]*\)/g, ' ')), norm(u0.replace(/[()]/g, ' ')), ...topSplit(u0).map(x => norm(x.replace(/\([^)]*\)/g, ' ')))])].filter(Boolean);
    let best = null;
    for (const a of accepted) for (const u of parts) {
      const r = cmp(u, a);
      if (r && (!best || rank(r) < rank(best.how))) best = { ok: true, how: r, match: a };
    }
    return best || { ok: false, how: 'wrong' };
  }
  const rank = h => ['exact', 'accent', 'synonym', 'typo', 'partial'].indexOf(h);
  // item: {t:'w', vi} hoặc {t:'k', hv, vi}
  function judge(answer, item) {
    const acc = alts(item.vi);
    if (item.t === 'k' && item.hv) item.hv.split(/\s*,\s*/).forEach(h => acc.push(norm(h)));
    return judgeText(answer, acc);
  }
  /* ---------- chấm tiếng Nhật (Việt -> Nhật) ---------- */
  const RO = { a: 'あ', i: 'い', u: 'う', e: 'え', o: 'お' };
  const ROW = { k: 'かきくけこ', s: 'さしすせそ', t: 'たちつてと', n: 'なにぬねの', h: 'はひふへほ', m: 'まみむめも', y: 'や い ゆ え よ', r: 'らりるれろ', w: 'わゐうゑを', g: 'がぎぐげご', z: 'ざじずぜぞ', d: 'だぢづでど', b: 'ばびぶべぼ', p: 'ぱぴぷぺぽ', f: 'ふぁふぃふふぇふぉ', j: 'じゃじじゅじぇじょ', v: 'ゔぁゔぃゔゔぇゔぉ', l: 'ぁぃぅぇぉ', x: 'ぁぃぅぇぉ' };
  const V = 'aiueo';
  const SPEC = { shi: 'し', chi: 'ち', tsu: 'つ', fu: 'ふ', ji: 'じ', wo: 'を', di: 'ぢ', du: 'づ', ltu: 'っ', xtu: 'っ', lya: 'ゃ', lyu: 'ゅ', lyo: 'ょ', xya: 'ゃ', xyu: 'ゅ', xyo: 'ょ', 'n\'': 'ん', nn: 'ん' };
  const YO = { ya: 'ゃ', yu: 'ゅ', yo: 'ょ', ye: 'ぇ' };
  function syl(c, v) { // phụ âm đơn + nguyên âm
    if (!c) return RO[v];
    if (c === 'f') return { a: 'ふぁ', i: 'ふぃ', u: 'ふ', e: 'ふぇ', o: 'ふぉ' }[v];
    if (c === 'j') return { a: 'じゃ', i: 'じ', u: 'じゅ', e: 'じぇ', o: 'じょ' }[v];
    if (c === 'v') return { a: 'ゔぁ', i: 'ゔぃ', u: 'ゔ', e: 'ゔぇ', o: 'ゔぉ' }[v];
    if (c === 'y') return { a: 'や', i: 'い', u: 'ゆ', e: 'いぇ', o: 'よ' }[v];
    const r = ROW[c]; return r ? r[V.indexOf(v)] : null;
  }
  function romaji(s) { // romaji (Hepburn/kunrei) -> hiragana; ký tự lạ giữ nguyên
    s = s.toLowerCase().replace(/[āâ]/g, 'aa').replace(/[īî]/g, 'ii').replace(/[ūû]/g, 'uu').replace(/[ēê]/g, 'ee').replace(/[ōô]/g, 'ou');
    let out = '', i = 0;
    while (i < s.length) {
      const c = s[i];
      if (!/[a-z']/.test(c)) { out += c === '-' ? 'ー' : c; i++; continue; }
      if (c === s[i + 1] && /[bcdfghjkmprstvwz]/.test(c)) { out += 'っ'; i++; continue; } // phụ âm đôi
      let hit = false;
      if (c === 'n' && s[i + 1] === 'n' && /[aiueoy]/.test(s[i + 2] || '')) { out += 'ん'; i++; continue; } // konnichiwa
      for (const L of [3, 2]) { const k = s.substr(i, L); if (SPEC[k]) { out += SPEC[k]; i += L; hit = true; break; } }
      if (hit) continue;
      if (V.includes(c)) { out += RO[c]; i++; continue; }
      const t3 = s.substr(i, 3); // sha, cha, kya, tsa…
      if (/^(sh|ch)[aueo]$/.test(t3)) { out += (c === 's' ? 'し' : 'ち') + { a: 'ゃ', u: 'ゅ', e: 'ぇ', o: 'ょ' }[t3[2]]; i += 3; continue; }
      if (/^ts[aieo]$/.test(t3)) { out += 'つ' + { a: 'ぁ', i: 'ぃ', e: 'ぇ', o: 'ぉ' }[t3[2]]; i += 3; continue; }
      if (/^[kgnhbpmrzdjc]y[auoe]$/.test(t3)) { const b = c === 'c' ? 'ち' : c === 'j' ? 'じ' : syl(c, 'i'); out += b + YO[t3.slice(1)]; i += 3; continue; }
      const v = s[i + 1];
      if (c === 'n' && (!v || !(V.includes(v) || v === 'y'))) { out += 'ん'; i++; continue; }
      if (v && V.includes(v)) { const r = syl(c === 'c' ? 'k' : c, v); if (r) { out += r; i += 2; continue; } }
      out += c; i++;
    }
    return out;
  }
  const kata2hira = s => s.replace(/[ァ-ヶ]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60));
  // chuẩn hoá: NFKC, bỏ ～ dấu câu khoảng trắng, katakana -> hiragana
  const jnorm = s => kata2hira((s || '').normalize('NFKC').toLowerCase()).replace(/[\s～〜~。、．，,.!?！？「」『』・\/]/g, '');
  function jforms(s) { // "(お)名前" -> [お名前, 名前]; "きれい(な)" -> [きれいな, きれい]
    if (!s) return [];
    const out = [];
    for (const p of s.split(/[\/／]/)) {
      out.push(p.replace(/[()（）]/g, ''), p.replace(/[(（][^)）]*[)）]/g, ''));
    }
    return out.map(jnorm).filter(Boolean);
  }
  const hasKanji = s => /[㐀-鿿]/.test(s);
  function judgeJa(answer, item) {
    const raw = (answer || '').trim();
    if (!raw) return { ok: false, how: 'empty' };
    const us = [...new Set(jforms(raw))], r0 = raw.normalize('NFKC');
    const rs = [...new Set([...jforms(romaji(r0)), ...jforms(romaji(r0.replace(/n(?=y)/gi, "n'")))])].filter(x => !us.includes(x));
    const acc = []; // [dạng, cách tính]
    if (item.t === 'k') {
      acc.push([jnorm(item.jp), 'exact']);
      (item.on || '').split(/[・、,]/).forEach(r => r && acc.push([jnorm(r.replace(/[.\-]/g, '')), 'reading']));
      (item.kun || '').split(/[・、,]/).forEach(r => { if (!r) return; const x = r.replace(/-/g, ''); acc.push([jnorm(x.replace(/\./g, '')), 'reading']); });
    } else {
      jforms(item.jp).forEach(f => acc.push([f, 'exact']));
      jforms(item.full).forEach(f => acc.push([f, 'kanji']));
      jforms(item.kana).forEach(f => acc.push([f, hasKanji(item.jp) ? 'kana' : 'exact']));
    }
    for (const [f, how] of acc) {
      if (f && us.includes(f)) return { ok: true, how, match: f };
    }
    for (const [f, how] of acc) {
      if (f && rs.includes(f)) return { ok: true, how: 'romaji', match: f };
    }
    return { ok: false, how: 'wrong' };
  }
  const api = { judge, judgeJa, romaji, alts, norm, strip };
  if (typeof module !== 'undefined') module.exports = api; else root.ViJudge = api;
})(typeof window !== 'undefined' ? window : globalThis);
