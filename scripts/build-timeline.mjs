import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const S = '따라 부르기';

const songs = {
  fromis9: [
    [3, '함성!', 5], [18, '프로미스나인', 2], [33, S, 1.7], [48.5, 'Woo', 1], [51.5, '응', 0.8],
    [55.5, S, 1.2], [61, S, 1.8], [63, S, 1.7], [71.5, S, 1], [79, S, 1],
    [113, 'Yeah', 1], [115, 'Yeah', 1], [117.5, '하얀 그리움', 1.5], [123, S, 1.4], [124.5, S, 2],
    [133, S, 1], [141, S, 1], [150, 'Oh', 2], [153.5, 'Oh', 2], [157.5, 'Oh', 1.7],
    [164.2, '송하영', 1], [165.2, '박지원', 0.8], [166, '이채영', 1], [168, '이나경', 0.7],
    [168.7, '백지헌', 1], [169.7, '프로미스나인', 2], [181, '함성!', 2.5],
  ],
  aespa: [
    [29.8, 'aespa! KISS N TELL!', 1.7], [34.5, S, 1.5], [38.3, S, 1.5], [42, S, 1.5], [47.3, S, 5], [55, S, 5],
    [84, S, 1], [88.5, S, 1.5], [92, S, 0.8], [96, S, 1.3], [101, S, 5], [109, S, 4.5],
    [131, S, 2.7], [143.5, S, 1.5], [147.3, S, 1.4], [151, S, 1.3], [156, S, 5], [164, S, 4.5],
    [171.3, '함성!', 2.4], [173.8, 'aespa!', 1.4], [176.2, 'KISS N TELL!', 2.4], [181.2, 'aespa!', 1.4],
  ],
  bestie: [
    [11, '베스티 베스티', 2], [13, '베스티 베스티', 2], [15, '베스티 베스티', 1.8], [17, '베.스.티.짱', 2.5],
    [22, S, 1.7], [53, S, 1.7], [58, '야', 1.7], [60, '야', 1.8], [62, 'Hey', 1.7], [68, S, 1.7],
    [74, '야', 1.5], [76, '야', 1.2], [78, 'Hey', 1.2], [82, '뚜루뚜', 1.8], [84, '뚜뚜', 1.8],
    [86, '뚜루뚜', 1.8], [90, '뚜루뚜', 1.8], [92, '뚜뚜', 1.8], [94, '뚜루뚜', 1.2],
    [131, S, 1.7], [136, '야', 1.7], [138, '야', 1.7], [140, 'Hey', 1.7], [146, S, 1.7],
    [152, '야', 1.3], [154, '야', 1.3], [156, 'Hey', 1.2],
    [175.5, '뚜루뚜', 1.5], [177, '뚜뚜', 2.3], [179.5, '뚜루뚜', 1.5], [183, '뚜루뚜', 1.9], [185, '뚜뚜', 1.9], [187, '뚜루뚜', 1.8],
  ],
  yena: [
    [20, '캐치 캐치!', 1], [21, 'DA (줄 끝마다)', 4.8], [28, 'DA (줄 끝마다)', 6.8],
    [48.7, 'Oh oh', 3], [52, 'Oh oh', 3.5], [55.8, 'Oh oh', 4], [75, 'Catch catch', 1.8],
    [77, 'DA (줄 끝마다)', 4.8], [84, 'DA (줄 끝마다)', 6.7], [91, '함성!', 3], [103.5, '네!', 1.3],
    [110.7, 'Oh oh', 4], [115, 'Oh oh', 2.8], [118, 'Oh oh', 3.8], [137.5, 'Catch catch', 1.4],
    [139, 'DA (줄 끝마다)', 5.8], [146, 'DA (줄 끝마다)', 6.8], [160, '함성!', 4.8],
    [174.5, 'Catch catch', 1.4], [176, 'DA (줄 끝마다)', 4.8], [183, 'DA (줄 끝마다)', 7.8], [191, '함성!', 3],
  ],
  illit: [
    [51.3, '호루라기 삑– 삑– 삑– 삑–', 6], [57.6, '호루라기 삑– 삑– 삑– 삑–', 6.6], [67.8, 'ILLIT', 1], [69.7, '호루라기 삑 삑', 1.2],
    [74.6, 'ILLIT', 1.2], [76.6, '호루라기 삑 삑', 1.2], [103.6, '윤아 민주 모카 원희 이로하 아일릿!', 3.2],
    [110.6, 'ILLIT', 1.2], [112.5, '호루라기 삑 삑', 1.3], [117.3, 'ILLIT', 1], [119, '호루라기 삑 삑', 1],
    [120.2, '호루라기 삐– 삑 삑삑', 3], [123.7, '호루라기 삐– 삑 삑삑', 3], [127, '호루라기 삐– 삑 삑삑', 2.8],
    [130.2, '호루라기 삐– 삑 삑삑', 3], [146, S, 2], [152.6, S, 2], [171.5, 'ILLIT', 1.2], [173.4, '호루라기 삑 삑', 1.3],
    [178, 'ILLIT', 1], [180, '호루라기 삑 삑', 1.3], [187.8, '윤아 민주 모카 원희 이로하 아일릿', 4.6], [192.6, '체포하겠어!', 1.4],
    [197.7, 'ILLIT', 1], [199.5, '호루라기 삑 삑', 1.3], [204.5, 'ILLIT', 1.2], [206.4, '호루라기 삑 삑', 1.3],
    [207.8, 'ILLIT ILLIT', 2.8], [210.8, 'ILLIT ILLIT', 2.8], [213.8, 'ILLIT ILLIT', 2.8], [216.8, 'ILLIT ILLIT', 3.4],
  ],
};

const fileMap = {
  fromis9: 'fromis9-하얀-그리움-응원포함.txt',
  aespa: 'aespa-kiss-n-tell-응원포함.txt',
  bestie: 'bestie-연애의-조건-응원포함.txt',
  yena: 'yena-캐치-캐치-응원포함.txt',
  illit: 'illit-체포하겠어-응원포함.txt',
};

function parseUntimed(content) {
  return content
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'))
    .map((l) => {
      const k = l.match(/^(응원|가사|따라)\s*[|｜]\s*(.*)$/);
      if (!k) return null;
      const kind = k[1] === '응원' ? 'fan' : k[1] === '따라' ? 'sing' : 'lyric';
      return { kind, w: k[2].trim(), t: null, dur: 2 };
    })
    .filter(Boolean);
}

function fmt(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s.toFixed(1).padStart(4, '0')}`;
}

function norm(s) {
  return s.replace(/\s+/g, '').toLowerCase();
}

function fanMatch(line, cueText) {
  const a = norm(line);
  const b = norm(cueText);
  if (a.includes(b) || b.includes(a)) return true;
  if (line.includes('함성') && cueText.includes('함성')) return true;
  if (line.includes('베스티') && cueText.includes('베스티')) return true;
  if (line.includes('ILLIT') && cueText.includes('ILLIT')) return true;
  if (line.includes('호루라기') && cueText.includes('호루라기')) return true;
  if (line.includes('Catch') && cueText.includes('Catch')) return true;
  if (line === '야' && cueText === '야') return true;
  if (line === 'Hey' && cueText === 'Hey') return true;
  if (line.startsWith('뚜') && cueText.startsWith('뚜')) return true;
  if (line.includes('Oh') && cueText.includes('Oh')) return true;
  if (line.includes('Woo') && cueText.includes('Woo')) return true;
  if (line === '응' && cueText === '응') return true;
  if (line.includes('Yeah') && cueText.includes('Yeah')) return true;
  if (line.includes('하얀 그리움') && cueText.includes('하얀 그리움')) return true;
  if (line.includes('송하영') && cueText.includes('송하영')) return true;
  if (line.includes('박지원') && cueText.includes('박지원')) return true;
  if (line.includes('이채영') && cueText.includes('이채영')) return true;
  if (line.includes('이나경') && cueText.includes('이나경')) return true;
  if (line.includes('백지헌') && cueText.includes('백지헌')) return true;
  if (line.includes('프로미스나인') && cueText.includes('프로미스나인')) return true;
  if (line.includes('캐치') && cueText.includes('캐치')) return true;
  if (line.includes('최예나') && cueText.includes('최예나')) return true;
  if (line === '네!' && cueText.includes('네')) return true;
  if (line.includes('체포') && cueText.includes('체포')) return true;
  if (line.includes('윤아') && cueText.includes('윤아')) return true;
  if (line.includes('KISS') && cueText.includes('KISS')) return true;
  if (line.includes('aespa') && cueText.includes('aespa')) return true;
  return false;
}

function assignYena(rows, cues) {
  const daCues = cues.filter((c) => c[1].includes('DA'));
  const ohCues = cues.filter((c) => c[1].includes('Oh oh'));
  const catchCues = cues.filter((c) => c[1].includes('Catch'));
  const fanCues = cues.filter(
    (c) =>
      c[1].includes('함성') ||
      c[1].includes('네') ||
      c[1].includes('캐치 캐치') ||
      c[1].includes('최예나'),
  );
  const introCue = cues.find((c) => c[1].includes('캐치 캐치'));
  for (const row of rows) {
    if (row.t != null) continue;
    if (row.w === '최예나!') {
      row.t = introCue?.[0] ?? 20;
      row.dur = 0.8;
    } else if (row.w === '캐치캐치!') {
      row.t = (introCue?.[0] ?? 20) + 0.8;
      row.dur = 0.8;
    }
  }
  let da = 0;
  let oh = 0;
  let cat = 0;
  let fan = 0;
  for (const row of rows) {
    if (row.w.includes('DA DA')) {
      const c = daCues[da++] ?? daCues.at(-1);
      row.t = c[0];
      row.dur = c[2];
    } else if (row.w.startsWith('Oh oh')) {
      const c = ohCues[oh++] ?? ohCues.at(-1);
      row.t = c[0];
      row.dur = Math.max(1.2, c[2] / 2);
    } else if (row.w === 'Catch catch') {
      const c = catchCues[cat++] ?? catchCues.at(-1);
      row.t = c[0];
      row.dur = c[2];
    } else if (row.kind === 'fan') {
      const c = fanCues[fan++] ?? fanCues.at(-1);
      row.t = c[0];
      row.dur = c[2];
    }
  }
  return assignTimes(rows, cues, true);
}

function assignTimes(rows, cues, skipSing = false) {
  const fanCues = cues.filter((c) => c[1] !== S);
  const singCues = cues.filter((c) => c[1] === S);
  let fi = 0;
  let si = 0;
  let singGroup = [];
  let lastT = 0;

  const flushSing = (cue) => {
    if (!singGroup.length) return;
  const [t0, , dur] = cue;
    const step = dur / singGroup.length;
    singGroup.forEach((row, j) => {
      row.t = Math.round((t0 + j * step) * 10) / 10;
      row.dur = Math.max(0.6, Math.round(step * 10) / 10);
    });
    singGroup = [];
  };

  for (const row of rows) {
    if (!skipSing && row.kind === 'sing') {
      singGroup.push(row);
      continue;
    }
    if (singGroup.length && si < singCues.length) {
      flushSing(singCues[si++]);
    }
    if (row.kind === 'fan') {
      while (fi < fanCues.length) {
        const cue = fanCues[fi];
        fi++;
        if (fanMatch(row.w, cue[1]) || fanCues.length <= rows.filter((r) => r.kind === 'fan').length) {
          row.t = cue[0];
          row.dur = cue[2];
          lastT = cue[0];
          break;
        }
      }
      if (row.t == null && fi <= fanCues.length) {
        const cue = fanCues[Math.min(fi, fanCues.length - 1)];
        row.t = cue[0];
        row.dur = cue[2];
      }
    }
  }
  while (singGroup.length && si < singCues.length) flushSing(singCues[si++]);
  if (singGroup.length) {
    const lastF = rows.filter((r) => r.kind === 'fan' && r.t != null).at(-1);
    const t0 = lastF ? lastF.t + 0.3 : singCues.at(-1)?.[0] ?? 0;
    singGroup.forEach((row, j) => {
      row.t = Math.round((t0 + j * 1.2) * 10) / 10;
      row.dur = 2;
    });
    singGroup = [];
  }

  // 가사: 이전·다음 시점 사이에 균등 배치
  const anchors = rows.filter((r) => r.t != null).map((r) => r.t);
  const endT = cues[cues.length - 1][0] + cues[cues.length - 1][2];
  let li = 0;
  for (let i = 0; i < rows.length; i++) {
    if (rows[i].kind !== 'lyric' || rows[i].t != null) continue;
    while (li < rows.length && (rows[li].kind !== 'lyric' || rows[li].t != null)) li++;
    const block = [];
    for (let j = i; j < rows.length && rows[j].kind === 'lyric' && rows[j].t == null; j++) block.push(rows[j]);
    if (!block.length) break;
    const prev = rows.slice(0, i).findLast((r) => r.t != null)?.t ?? 0;
    const next =
      rows.slice(i + block.length).find((r) => r.t != null)?.t ??
      endT;
    const span = Math.max(1, next - prev);
    const step = span / (block.length + 1);
    block.forEach((row, j) => {
      row.t = Math.round((prev + step * (j + 1)) * 10) / 10;
      row.dur = Math.max(1.5, Math.round(step * 10) / 10);
    });
    i += block.length - 1;
  }
  rows.sort((a, b) => (a.t ?? 0) - (b.t ?? 0));
  return rows;
}

// 영상과 대조한 시각(초). *-응원포함.txt의 줄 순서대로. 줄 수가 다르면 자동 배치로 돌아간다
const times = JSON.parse(fs.readFileSync(path.join(root, 'scripts', 'times.json'), 'utf8'));

for (const [id, cues] of Object.entries(songs)) {
  const p = path.join(root, 'lyrics', fileMap[id]);
  const base = parseUntimed(fs.readFileSync(p, 'utf8'));
  let rows;
  if (times[id]?.length === base.length) {
    rows = base.map((r, i) => ({ ...r, t: times[id][i] })).sort((a, b) => a.t - b.t);
  } else {
    console.warn(`${id}: times.json 줄 수가 달라 자동 배치합니다 (${times[id]?.length} / ${base.length})`);
    rows = id === 'yena' ? assignYena(base, cues) : assignTimes(base, cues);
  }
  const kindKr = { fan: '응원', lyric: '가사', sing: '따라' };
  const out = [
    `# ${id} · 영상 타임라인 (초 단위, 시각은 scripts/times.json)`,
    '# 형식: M:SS.s kind | 가사',
    '',
    ...rows.map((r) => `${fmt(r.t ?? 0)} ${kindKr[r.kind]} | ${r.w}`),
  ].join('\n');
  const outPath = p.replace('응원포함', '타임라인');
  fs.writeFileSync(outPath, out, 'utf8');
  console.log('wrote', path.basename(outPath), rows.filter((r) => r.t == null).length, 'unassigned');
}

const embed = {};
for (const id of Object.keys(songs)) {
  embed[id] = fs
    .readFileSync(path.join(root, 'lyrics', fileMap[id].replace('응원포함', '타임라인')), 'utf8')
    .split('\n')
    .filter((l) => l.trim() && !l.startsWith('#'))
    .join('\n');
}
fs.writeFileSync(
  path.join(root, 'timelines-embed.js'),
  `window.SOO_TIMELINES=${JSON.stringify(embed)};`,
  'utf8',
);
console.log('wrote timelines-embed.js');