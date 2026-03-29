/**
 * 完整数据文件 - 包含真实首字母提示（1-20期）
 * Daily Dictation (1-400) + Easy English Expression (1-1100)
 */

// 前20期的真实首字母提示
const realHints = {
  1: "s.., th... is a great d.. f.. m.. to g.. to k.. y.. g...",
  2: "t.. o.. m.. w.. d.. i.. t.. p...",
  3: "t.. c.. t.. n.. s.. t.. b.. b.., r..?",
  4: "k.. g..! y.. c.. d.. i..!",
  5: "I h.. c.. h.. t.. c.. b.. a.. k.. a.., a.. I.. a.. o.. o.. b..!",
  6: "t.. s.. o.. l.. i.. j.. t.. l.. e.. m..!",
  7: "a.. r.. t.. h.. c.. a.. b.. b...",
  8: "G.., R.. B.. i.. t.. m.. w.. t.. m.. p.., h.. g.. 453!",
  9: "a.. s.. t.. w.. c.. t.. s.. a.. t.. s.. D.. 20 y.. a.. i.. a.. f.. t.. E.., b.. n.. k.. w.. t.. d.. w.. h..",
  10: "i.. a.. l.., p.. i.. g...",
  11: "N.. Y.. s.. t.. T.. B.. R.. b.. i.. 4-2 s.., a.. i.. a.. d.. d.. W...",
  12: "J.. H.., c.. o.. t.. M.. - f.. K.. t.. F.. t.. S.. S.. - i.. b.. i.. G.., M..!",
  13: "l.. i.. a.. l.. o.. c..",
  14: "t.. w.. t.. i.. g.. t.. b.. n.. S..",
  15: "t.. f.. p.. - s.. c.. e.. 11 s.. o.. a.. - o.. l.. k.. z.. o.. a.. s.. u..; u.. t.. c...",
  16: "B.., s.. a.. f..; t.. P.. i.. b.. h.. b.. i.. s.. t...",
  17: "m.. C.. t.. a.. a.. a.. h.. N.. y..!",
  18: "I.. b.., i.. b.. i.. i...",
  19: "t.. p.. i.. t.. e.. o.. i..",
  20: "S.., a.. u.. p.. c.. i.. F.. w.. a.. a.. r.. f.. i.. A.., y.. s.. n.. o.. o.. t.. a.. r.. n.. t.. p.. w.. h..."
};

// Daily Dictation 1-400
const DictationData = {
  title: 'Daily Dictation - Coach Shane',
  description: '每日听写练习 (1-400全)',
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
  
  // 使用真实提示或占位符
  const hint = realHints[i] || `【第${i}期首字母提示待补充】请观看视频完成听写，或根据视频内容自行添加提示。`;
  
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
console.log(`- Daily Dictation: ${DictationData.episodes.length} 期 (1-20期有真实首字母提示)`);
console.log(`- Easy English Expression: ${ExpressionData.episodes.length} 期`);
