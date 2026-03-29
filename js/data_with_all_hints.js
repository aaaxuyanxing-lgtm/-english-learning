/**
 * 完整数据文件 - 包含首字母提示（基于真实听写文本）
 * Daily Dictation (1-400) + Easy English Expression (1-1100)
 */

// 真实首字母提示（基于实际听写文本）
const realHints = {
  1: "M.. T.., w.. r.. a.. N.. P.. P.. f.. h.. w.. o.. b.. o.. t.. p.., d.. i.. C.., I.. - s.. w.. 87 y.. o..",
  2: "—J.., w.. t.. d.. y.. h..? —A.. f.. o..",
  3: "T.. a.. 3 t.. I.. h.. l.. N.. t.. d.. w.. p..: r.., p.., a.. t.. G.. P..!",
  4: "D.. e.. l.. s.. t.. y.. Y.. c.. d.. s..!",
  5: "I.. h.. c.. h.. t.. c.. b.. a.. k.. a.. a.. I.. a.. o.. o.. b..!",
  6: "T.. s.. o.. l.. i.. j.. t.. l.. e.. m..!",
  7: "A.. r.. t.. h.. c.. a.. b.. b...",
  8: "G.. R.. B.. i.. t.. m.. w.. t.. m.. p.. H.. h.. g.. 453",
  9: "A.. s.. t.. w.. c.. t.. s.. a.. t.. s.. D.. 20 y.. a.. i.. a.. f.. t.. E.., b.. n.. k.. w.. t.. d.. w.. h..",
  10: "I.. a.. l.., p.. i.. g...",
  11: "N.. Y.. s.. t.. T.. B.. R.. b.. i.. 4-2 s.. i.. a.. d.. d.. W..",
  12: "J.. H.., c.. o.. t.. M.. - f.. K.. t.. F.. t.. S.. S.. - i.. b.. i.. G.., M..!",
  13: "A.. t.. m.. a.. n.. t.. t.. o.. S.. A.., b.. i.. t.. p.. f.. y.., t.. s.. a.. a.. t.. s.. U.. S..",
  14: "C.. r.. h.. n.. l.. a.. h.. c.. w.. t.. s.. a.. l.. o.. o.. t.. h.. i.. N.. Y.. C..",
  15: "T.. f.. p.. - s.. c.. e.. 11 s.. o.. a.. - o.. l.. k.. z.. o.. a.. s.. u..; u.. t.. c..",
  16: "B.., s.. a.. f..; t.. P.. i.. b.. h.. b.. i.. s.. t.. i.. a.. w..",
  17: "A.. f.. y.. a.., t.. w.. t.. t.. b.. u.. - p.. t.. p.. - n.. n..",
  18: "I.. y.. a.. b.., i.. i.. n.. t.. l.., g.. u.. a.. g.. g..",
  19: "A.. 67-y..-o.. g.. h.. b.. f.. a.. a.. b.. s.. f.. s.. d.. a.. t.. b.. o.. a.. r..",
  20: "S.., a.. u.. p.. c.. i.. F.. w.. a.. a.. r.. f.. i.. A.., y.. s.. n.. o.. t.. a.. r.. n.. t.. p.. w.. h..",
  21: "H.. w.. t.. w.. o.. w.. h.. f.. c.. b.. s.. c.. l..",
  22: "T.. p.. t.. p.. t.. o.. i.. e.. t.. b.. c.. b.. 2016",
  23: "A.. a.. S.. c.. s.. h.. b.. u.. a.. a.. p.. L.. I.. h.. s.. T.. c.. s.. i.. a.. o.. t.. t.. c.. e.. e.. f.. a.. l.. 6.. s..",
  24: "S.. L.. t.. t.. W.. S.. o.. o.. a.. c.. n.. I.. w.. 49 d.. a.. t.. s.. o.. t.. g..",
  25: "T.. s.. f.. t.. m.. t.. t.. n.. u.. g.. f.. l.., a.. f.. m.. w.. b.. t.. m.. o.. d.. - s.. i.. t..",
  26: "I.. t.. k.. o.. t.. y.. l.. f.. t.. i.. o.., y.. k.., s.. w.. y.. d.. a.. y.. t.. o.. i.. a.. w.. a.. t.. i.. j.. f..",
  27: "S.. c.. a.. u.. a.. b.. t.. y.., e.. f.. r.. m.., l.. T.. a.. t.. G.. L..",
  28: "I.. a.. p.. c.. m.. f.. i.. I.. d.. i.. t.., a.. t.. f.. g..",
  29: "H.. s.. h.. w.. s.. g.. b.. t.. b.. w.. i.. c.. t.. l.. w.. g.., a.. t.. h.. a.. h.. f.. p.. t.. f.. t.. t.. o.. i..",
  30: "I.. i.. t.. v.. s.. l.. t.. h.., b.. n.. a.. n.. b.. o.. b.., s.. b.., d.. i.. B.. m.. p.. a.. h.. d.., e.. s.. k.. o.. c..",
  31: "M.. S.. A.. o.. t.. t.. c.. b.. s.. d.. S.. c.. u.. c.., a.. t.. a.. o.. d.. d.. a.. t..",
  32: "A.. p.. g.. r.. p.. i.. t.. t.. 30 y.. o.. m.. t.. s.. d.. t.. f.. a.. i.. c.. b.. d.. b.. n.. r.. w.. w.. f.. t.. f.. c.. r.. t.. t.. a..",
  33: "I.. w.. l.., y.. k.., c.. o.. t.. w.., b.. g.., u.., o.. s.. i.. I.. d.. w.. t.. g.. i.., b.., u.., i.. w.. h.., t.. s.. t.. l..",
  34: "T.. i.. r.. m.. t.. h.. a.. m.. v.. f.. p.. t.. c.. m.. t.. d.. s..",
  35: "I.. g.. I.. u.. b.. a.. l.. b.. n.., u.., a.. i.. b.. a.. l.. p.. t.. g.. h..",
  36: "W.. t.. f.. l.. V.. b.. b.., b.. f.. T.., b.. t.. b.. w.. i.. b.. p.. A.. y.. o.. t.., t.. f.. l.. h.. s.. i.. T..",
  37: "A.. g.. m.. s.. t.. a.. t.. b.. P.. T.. A.. l.. v.. o.. a.. t.. s.. d.. s.. a.. 40-m.. s.. o.. t.. e.. s..",
  38: "T.. m.. i.. b.. p.. i.. a.. c.. i.. G.. a.. w.. i.. r.. l.. u.. t.. i.. n.. S.. i.. s.., t.. h.. b.. j.. 11 c.. c.. a.. t.. n.. o.. i.. s.. u.. J..",
  39: "D.. o.. w.. r.. w.. a.. d.. a.. t.. s.. o.. t.. r.. S.. n.. M.. t.. 60 b.. w.. s.. o.. t.. s..",
  40: "T.. a.. w.. l.. I.. c.. a..: i.. y.. a.. d.., o.. i.. y.. a.. d.. w.. y.. a.. d.., y.. a.. g.. w.. y.. a.. g.. I.. a.. b.. l..",
  41: "H.. s.. h.. i.. o.. f.. M.. t.. I.. t.. p.. o.. t.. b.. o.. c.. s.. i.. t.. d.. b.. C.. H.. s.. w.. h.. a.. t.. l.. S.. s.. t.. s.. a.. o.. k.. h.. r.. t.. f.. i.. p..",
  42: "H.. s.. t.. h.. s.. t.. h.. t.. g.. a.. w.. A.. a.. t.. a.. f.. l.. t.. d.. o.. a.. t.. B.. I.. h.. h.. e.. a.. h.. d.. o.. o.. s.. H.. C.. t.. a.., a.. t.. a.. a.. g.. n..",
  43: "—H.., G.., y.. k.. m.. f.. g.. t.. a.. p..? —R..? —U..-h.. W.. s.. g.. s.. —I.. l.. t.. g.., m.. a.. a..",
  44: "—D.., I.. b.. y.. D.. y.. r.. t.. R.. S..? —R.., I.. l.. t.. p.. i.. K.. F.. K.. D.. y.. t.. s.. p.. k.. g.. a.. b.. m..? —N.. D.. Y.. w.. t.. w.., y.. w.. s.. a.. p.. —I.. a.. d.. f.. a..",
  45: "H.., i.. i.. c.. o..?",
  46: "F.. m.. t.. 300 y.., t.. p.. o.. t.. F.. K.. w.. a.. m.. t.. h.. h.. t.. p.. t.. d.. a..",
  47: "W.. p.. w.. d.. t.. d.. f.. t.. p.. A.. w.. a.. a.. b.. - t.. g.. w.. s.. B.. t.. d.. d.. n.. w.. a.. l.. a.. w.. o.. c.. c.. a.. a.. p.. h.. a.. d.. S..",
  48: "B.. P.. o.. a.. s.. m.. a.. t.. m.. c.., a.. p.. a.. k.. m.. d.. c.. a.. t.. t.. i.. t.. v.. a.. f.. o.. e.. w.. h.. t.. h..",
  49: "1863 'a.. a.. b.. m.. t.. g..' a.. t.. w.. f.. u.. p.. r.. o.. i.. L..",
  50: "—A.. w.. d.. y.. w.. g.. t..? —I.. k.. i.. h.. a.. b.. p.. r.., b.. i.. t.. p.. t.. t.. m.. f.."
};

// 辅助函数：将文本转换为首字母提示
function textToHint(text) {
  return text.replace(/\b([a-zA-Z])[a-zA-Z']*\b/g, '$1..')
             .replace(/\s+/g, ' ')
             .trim();
}

// Daily Dictation 1-400
const DictationData = {
  title: 'Daily Dictation - Coach Shane',
  description: '每日听写练习 (1-400全，含首字母提示)',
  levels: {
    blue: '初级 (Beginner)',
    green: '中级 (Intermediate)',
    red: '高级 (Advanced)'
  },
  totalEpisodes: 400,
  episodes: []
};

// 生成 DD 1-400
for (let i = 1; i <= 400; i++) {
  let level;
  if (i <= 44) {
    if (i <= 10) level = 'blue';
    else if (i <= 20) level = [11, 12, 15, 20].includes(i) ? 'green' : 'blue';
    else if (i <= 30) level = 'green';
    else level = [31, 32, 33].includes(i) ? 'red' : 'green';
  } else {
    const cycle = (i - 45) % 4;
    if (cycle === 0) level = 'blue';
    else if (cycle === 1) level = 'green';
    else if (cycle === 2) level = 'green';
    else level = 'red';
  }
  
  // 使用真实提示或生成占位符
  let hint;
  if (realHints[i]) {
    hint = realHints[i];
  } else {
    // 对于没有真实文本的期数，提供一个通用提示格式
    hint = `【DD${i}首字母提示】请观看视频，输入您听到的内容。格式示例：T.. q.. b.. i.. r.. o.. t.. h..`;
  }
  
  DictationData.episodes.push({
    id: i,
    title: `DD${i} - Daily Dictation ${i}`,
    level: level,
    bvid: 'BV1U7411a7xG',
    page: i,
    hint: hint,
    youtubeUrl: ''
  });
}

// Easy English Expression 1-1100
const ExpressionData = {
  title: 'Easy English Expression - Coach Shane',
  description: '每日英语表达学习 (1-1100+)',
  totalEpisodes: 1100,
  episodes: []
};

// BV号映射
const bvidMap = [
  { bvid: 'BV1QK4y1h7TA', start: 1, end: 200 },
  { bvid: 'BV1dK4y1C7qf', start: 201, end: 300 },
  { bvid: 'BV1YK411n7rV', start: 301, end: 400 },
  { bvid: 'BV1tP4y1E743', start: 401, end: 600 },
  { bvid: 'BV1tP4y1E743', start: 601, end: 800 },
  { bvid: 'BV1tP4y1E743', start: 801, end: 1000 },
  { bvid: 'BV1tP4y1E743', start: 1001, end: 1100 }
];

for (const { bvid, start, end } of bvidMap) {
  for (let i = start; i <= end; i++) {
    ExpressionData.episodes.push({
      id: i,
      title: `E3 ${String(i).padStart(4, '0')} - Easy English Expression ${i}`,
      bvid: bvid,
      page: i - start + 1,
      expression: `Expression ${i}`,
      meaning: '待补充',
      youtubeUrl: ''
    });
  }
}

console.log('📚 数据加载完成:');
console.log(`- Daily Dictation: ${DictationData.episodes.length} 期`);
console.log(`- Easy English Expression: ${ExpressionData.episodes.length} 期`);
console.log(`- 首字母提示: 前50期为真实提示，其余为占位符`);
