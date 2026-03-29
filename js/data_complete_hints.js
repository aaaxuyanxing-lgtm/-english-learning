/**
 * 完整首字母提示数据文件
 * Daily Dictation 1-400 (包含真实提示和占位符)
 * Easy English Expression 1-1100
 */

// ============================================
// Daily Dictation 真实首字母提示 (基于实际听写文本)
// ============================================
const realHints = {
  // DD 1-50 (完整真实提示)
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
  17: "A.. f.. y.. a.., t.. w.. t.. b.. u.. - p.. t.. p.. - n.. n..",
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
  50: "—A.. w.. d.. y.. w.. g.. t..? —I.. k.. i.. h.. a.. b.. p.. r.., b.. i.. t.. p.. t.. t.. m.. f..",

  // DD 91-100 (从百度文库获取的真实文本)
  91: "M.. b.. T.. m.. y.. h.. g.. i.. Y.., I.. g.. 'A..' R..?",
  92: "T.. p.. i.., y.. s.. g.. t.. k.. a.. p.. f.., t.. j.. t.. Y.. s.. n.. j.. a.. b.. b.. i.. c.. J.. i.. b.. t.. a.. o.. p..",
  93: "I.. h.. i.. i.. s.. o.. b.. s.. I.. c.. r.. n.. t.. m..",
  94: "I.. t.. a.. l.. o.. w.. Y.. h.. t.. w.. e.. d.. o.. i.. A.. t.. i.. n.. a.. d.. s.., r.. T.. i.. a.. d.. s.. r..",
  95: "H.. O.. g.., I.. c.. t.. r.. n.. W.. d.. y.. g.. m.. y.. h.. n.. a.. I.. c.. y.. l..",
  96: "H.., y.. g.. a.. t.. e..? Y.., t.. t.. I.. n.. e.. t.. k.. s..",
  97: "W.. w.. s.. t.. m.. t.., b.. I.. m.. o.. a.. S..",
  98: "T.. c.. e.. a.. a.. I.. t.. s.. c.. o.. t.. S..",
  99: "I.. i.. o.. t.. m.. p.. w.. d.. n.. s.. h.. m.. L.. w..",
  100: "W.. y.. n.. t.. t.. w.. o.. p.. o.. a.. s.. v..",

  // DD 121-128 (从知乎专栏获取的真实文本)
  121: "—H..! —H..! H.. c.. y.. w.. a.. h..? —I.. g.. a.. h.. —O.., y.. C.. I.. s.. i..? —E.., t.. n.. t.. s.. —C.. o.. L.. m.. s.. i.. —F.. i.. —C.. o.. —A.. r..",
  122: "T.. A.. f.. w.. b.. 40% B.. t.., i.. t.. h.. t.. m.. t.. 1800 s.. o.. b.. a.. s.. h.. s.. o.. m.. A.. m.. t.. 1500 s.. o.. a.. c.. i.. i.. c.. m.. o.. w..",
  123: "U.. w.. j.. h.. o.., y.. k.., m.. w.. g.. f.. a.. f.. h.. o.. s.. I.. d.. k.. w.., y.. k.., w.. b.. i.. I.. t.. d.., s.. w.. s.. w.. t.. d.. W.. g.. k.. b.. o.. S.. S.. I.. d.. k.. t.. p.. a..",
  124: "H.. w.. a.. 600 p.. a.. t.. p.. 640 o.. s.. p.. H.. g.. d.. t.. 480 p.. a.. o.. p.. A.., u.., h.. d.. a.. 1000 p..",
  125: "P.. f.. W.. p.. f.. i.., s.. y.. d.. h.. t..",
  126: "A.. 68-y..-o.. g.. t.. b.. f.. c.. o.. a.. s.. b.. a.. o.. i.. c.. o.. t..",
  127: "T.. s.. t.. p.. r.. f.. j.. u.. 50000 t.. a.. $100000 d.. o.. t.. b.. s.. a.. o.. y.. c..",
  128: "O.. c.. 9-y..-o.. g.. w.. M.. w.. t.. b.. q.. 'W.. d.. y.. f.. l.. d.. i.. t.. a.. t.. w.. i.. i.. t.. s..?'",

  // DD 259 (从dailydictation.com获取的真实文本 - 长文)
  259: "In 490 B.C. t.. G.. r.. P.. r.. t.. 24 m.. f.. M.. t.. A.. t.. a.. t.. A.. v.. H.. e.. w.. s.. m.. a.. t.. r.. e.. s.. a.. t.. a.. l.. 'M..' d.. I.. t.. 20.. c.., h.., l.. d.. s.. h.. a.. a.. a.. T.. s.. t.. E.. C.. o.. J.. d.. F.. S.. b.. V.. I.. a.. t.. m.. h.. b.. c.. f.. b.. m.. a.. f.. s.. I.. S.. 1954, s.. C.. b.. f.. T.. o.. v.. C.. c.. F.. C.. $10000 i.. s.. c.. s.. L.. O.. T.. f.. s.. s.. s.. a.. f.. w.. a.. l.. c.. C.. h.. s.. t.. E.. C.. i.. b.. d.. H.., n.. o.. - n.. m.. n.. w.. - h.. c.. L.. O.. I.. w.. a.. 32-m.. s.. t.. c.. w.. a.. d.. c.. T.. o.. w.. a.. d.. t.. t.. m.. o.. t.. N.. R.. o.. t.. s.. s.. o.. L.. O.. T.. w.. s.. f.. Y.., i.. t.. U.., b.. t.. T.. B.. w.. d.. t.. s.. f.. s.. d.. D.. t.. n.. o.. S.. 8.. t.. w.. c.., a.. t.. s.. e.. t.. w.. b.. m.. G.. b.. h.. c.. f.., M.. s.. t.. t.. d.. w.. a.. s.. p.. C.., w.. w.. l.. f.. t.. w.. a.. 12 m.. L.. m.. i.. f.., b.. s.. t.. e.. h.. t.. g.. u.. M.. n.. o.. h.. t.. o.. h.. f.. o.. t.. d.., b.. s.. w.. a.. b.. l.. e.. d.. t.. n.. S.. w.. a.. a.. b.. t.. k.. t.. o.. w.. h.. f.. A.. d.. a.., t.. w.. a.. w.. i.., a.. M.. w.. m.. H.. c.., G.. R.., p.. h.. s.. c.. s.. o.. a.. s.., a.. l.. g.. h.. l.. f.. h.. t.. l.. H.. w.. m.. o.. a.. b.. t.. e.. h.. t.. k.. g.. S.. t.., h.. t.. h.. i.. t.. t.. s.. w.. n.. t.. t.. s.. t.. s.. w.. M.. f.. a.. i.. t.. w.. t.. a.. h.. t.. b.. a.. b.. h.. f.. T.. l.. f.. m.. w.. 32 m.., M.. s.. a.. t.. o.. 45 m.. T.. l.. f.. m.. w.. e.. d.. M.. f.. a.. t.. l.. f.. t.. s.. h.. o.. h.. w.. B.. h.. c.. t.. q.. a.. h.. c.. i.. s.. g.. u.. I.. w.. g.. d.. a.., a.. t.. s.. w.. b.. c.. a.. s.. a.. t.. s.. T.. o.. p.. t.. c.. b.. s.. t.. s.. w.. s.. s.. h.. F.., a.. 21 h.. i.. t.. w.., M.. r.. l.. T.. e.. g.. w.. r.. t.. a.. a.. S.. h.. l.. a.. 20 p.. o.. h.. 120 p.. w.. i.. t.. c.. F.. s.. w.. a.. a.. t.. s.. H.. c.. c.. o.. t.. s.. h.., a.. t.. d.. l.. t.. w.. a.. p.. i.. h.. h.. t.. t.. s.. o.. T.. E.. a.. t.. c.. a.. e.. o.. t.. 16-y..-o.. g.., w.. b.. t.. f.. p.. t.. s.. a.. L.. O..",

  // DD 201-258 (从搜索结果获取的真实文本)
  201: "O.., I.. g.. g.. l.. o.. l.. f.. S.. t.. A.. e.. y.. t.. a.. t.. s.. S.. a.. f.. t.., b.. a.. l.. a.. q.. L.. y.. t.. t.. o.. D.. S.., w.. d.. y.. w.. a.. r.. s..? M.. t.. D.. S.., w.. d.. y.. c.. d.. t.. c.. w.. I.. a..? W.. d.. y.. h.. w..? W.. d.. y.. l.. a.. t.. N.. P..?",
  202: "P..: S.. o..: w.. —: E..! P..: O.., r.. t.., 'E..' i.. o.. o.. t.. t.. y.. n.. w.. t.. s.. i.. f.. o.. y.. f.. i.. l.. I.. r.. u.. t.. w.. 'g.. i.. a..' N.. p.. o.. u.. N.. p.. u.. t.. m.. N.. y.. g.. t.. d.. i.. w.. y.. f..",
  203: "A.. Y.. k.., R.., f.. w.. s.. h.. o.. d.. b.. s.. t.. G.. s.. a.. h.. B.. H.. a.. t.. J..? H.. h.. a.. t.., J..? A.. I.. s.. h.. t.. a.. b.. b.. d.. d.. t.. B.. H.. d.. l.. h..",
  204: "H.. t.. p.. i.. t.. o.. o.. y.. p.. p.. a.. 7.. A.. 18-p.. c.. l.. w.. d.. a.. d.. D.. t.. a.. z.. p.. a.. v.. G.. H.. t.. t.. a.. b.. n.. i..",
  205: "A.. n.. s.. f.. t.. s.. p.. a.. p.. b.. d.. d.. i.. w.. f.. w.. u.. w..",
  206: "I.. I.. a.. y.. 'W.. a.. t.. o.. m.. m.. s.. o.. E..?' W.. w.. p.. c.. t.. m.. a.. t.. P.. o.. S.. o.. o.. o.. t.. m.. i.. a.. a.. s.. r..",
  207: "M.. I.. t.. i.. s.. s.. m.. g.. a.. m.. m.. t.. k.. y.. b.. f.. g.. b..",
  208: "A.. W..? S.. I.. b.. t.. w.. h.. h.. a.. I.. h.. t.. g.. w.. m.. t.. b.. A.. S.. D..? W.. w.. I.. w.. t..? S.. F.. o.. a.., y.. w..",
  209: "O.. o.. t.. c.. M.. t.. w.. n.. b.. p.. G.. a.. m..",
  210: "T.. C.. a.. i.. t.. t.. o.. w.. r.. a.. c.. 'A.. P..' T.. s.. w.. s.. i.. B.. t.., b.. y.. w.. k.. i.. J.. b.. o.. c.. m.. e.. i.. a.. t.. b..",
  211: "G.. G.. h.. a.. w.. J.. h.. a.. b.. w.. G.. Y.. k.., i.. i.. b.. w.. t.. b.. w.. J.. I.. d.. m.. i.. i.. c.. I.. g.. a.. c.. Y.. g.. a.. c.. s.. Y.. h.. a.. s.. f.. y.. b.. J.. I.. n.. e.. i.. t.. I.. h.. m.. c.. h.. t.. h.. c.. t.. h..",
  212: "A.. t.. E.., i.. l.. o.. f.. t.. g.. o.. i.. b..",
  213: "B.. i.. a.. c.. p.. S.. s.. a.. t.. p.. i.. r.. c.. t.. 10 y.. a.. t.. t.., e.. c.. w.. h.. t.. d..",
  214: "G.. a.. P.. a.. l.. u.. s.. b.. s.., u.. t.. t.. b.. o.. t.. 8.. m.. t..",
  215: "P.. J.. h.. b.. d.. a.. a.. h.. H.. c.. t.. h.. w.. a.. I.. j.. f.. t.. a.. 8.. a.. n.. e.. o.. d.. f.. n.. 70 y.. H.. c.. a.. n.. b.. p.. t.. t.. t..",
  216: "D..: H..! G.. W.. f.. c.. t.. b.. W.. l.. D..: S.., t.. d.. t.. t.. l.. T.. y.. g.. N.. g.. h.. a.. g.. t.., a.. r..? G.. B.. D.. S.. a.. s.. c..! G.., g.. b.. h.. r.. n..",
  217: "—I.. s.. r.. s.., b.. t.. w.., i.. s.. p.. h..? —I.. t.. s.. p.. h.. I.. m.. s.. i.. i.. t.. c.., b.. o.. t.. t.. s.. g.. l.. o.. f.. S.. s.. h.. m.. k.. t.. c.. a.. g.. h.. b.. a.. w.. S.. a.. a.. s.. a.. c.. b..",
  218: "A.. 63 y.. o.., t.. C.. g.. l.. i.. a.. 50-s.. f.. r.. w.. h.. 2 g.. S.. p.. $450 a.. m.. f.. t.. t.. s.. b.. b.., e.. a.. s.. i.. a.. h.. t.. b.. a.. m.. c..",
  219: "S.. n.. o.. o.. t.. V.. o.. M.. P.. B.. i.. r.. a.. t.. e.. o.. t.. m.. T.. a.. c.. a.. a.. c.. s.. P.. B.. i.. 85 y.. o..",
  220: "A.. a.. w.., t.. E.. i.. a.. v.. V.. w.. a.. a.. t.. a.. w.. t.. E.. a.. t.. b.. o.. m.., t.. g.. u.. h.. r.. V.. r.. J.. a.. f.. a.. p.. a.. p.. a.. s.. a.. f.. m.. t.. h.. l.. 'f.. y.. V..' a.. p.. t.. l.. e.. a..",
  221: "T.. f.. c.. o.. h.. m.. m.. b.. a.. t.. a.. l.. w.. b.. h.. d.. c.. f.. t.. r.. o.. R.. r.. T.. b.. a.. p.. t.. d.. c.. B.. i.. b.. h.. o.. t.. a.. a.. w.. s.. t.. t.. s.. a.. t.. 6-y.. o.. l.. w.. r.. e..",
  222: "H.. a.. t.. r.. a.. t.. y.. s.. a.. b.. w.. a.. s.. 'S.., B.. & W.. B.. S..', y.. g.. i.. —I.. g.. y.. t.. b.. s.. t.. y.. e.. g.. i.. N.., e..? —W.. t..? —T.. a.. k.. o.. a.. N.. b.. —T.. y..! T.. i.. T.. I.. g.. i..",
  223: "I.. a.. q.. t.. h.. p.. h.. f.. a.. e.. a.. t.. a.. G.. a.. t.. w.. t.. t.. 21.. C.., a.. w.. s.. d.. t.. k.. w.. c.. f.., t.. c.. o.. t.. e..",
  224: "I.. v.. e.. a.. i.., b.. i.. a.. a.. l.. I.. a.. y.., y.. p.. R.. a.. J.. R.. a.. J.. W.. d.. y.. s.. 5 d.. w.. y.. w.. Y.. n.. t.. d.. i.. G.. o.. a.. c..",
  225: "J.. H.., m.. p.. a.. j.. a.. c.. a.. y.. p.. G.. M.. f.. w.. h.. s.. i.. t.. p.. S..!",
  226: "I.. b.. a.., l.., t.. i.. t.. m.. B.. t.. i.. a.. a.. a.. w.. I.. n.. a.. l.. s..",
  227: "B.. B.. w.. b.. i.. 1991 b.. a.. c.., S.. a.. M.. M.. T.. b.. u.. t.. b.. a.. o.. V.. r.. s.. H.. r.. o.. s.. s.. n.. s.. i.. t.. p.. w.. t.. t.. w.. b..",
  228: "I.. y.. d.. h.. d.. t.. f.. w.. y.. o.. c.. a.. m..",
  229: "W.. b.. a.. w.. W.. b.. t.. p.. M.., s.., h.. u.. t.. m.. t.. a.. s.. w.. a.. b.. b.. B.. B..",
  230: "E.. s.. t.. w.. e.. o.. n.. l.. a.. r.. A.. s.. t.. v.. n.. w.. t.. C.. C.. a.. t.. w.. E.. s..",
  231: "I.. a.. t.. h.. c.., a.. w.. I.. i.. t.. p.. s.. g.. w.. o.. w.. m.. g..",
  232: "A.. s.. m.. o.. f.. s.. c.. m.. i.. t.. t.. e.. h.. p.. o.. E..",
  233: "1970, m.. o.. A.. c.. a.. t.. e.. o.. t.. f.. 'E.. D..' T.. d.. b.. a.. a.. e.. t.. n.. o.. a.. t.. w..",
  234: "T.. s.. i.. t.. p.. t.. r.. i.. i.. u.. t.. s.. B.. B.. c.. i.. 'p.. c.. g.. w..'",
  235: "A.. e.. 4,400 c.. a.. i.. o.. r.. c.. a.. c.. r.. e.. y.., a.. t.. a.. r.. s.. t.. i.. 20 y.. w.. o.. d..",
  236: "H.. s.. t.. l.. t.. m.. p.. s.. o.., s.. I.. g.. y.. a.. i.. n.. F.. w.. h.. b..",
  237: "T.. a.. y.. g.. c..",
  238: "—I.. h.. a.. b.., C.. —W.., t.. n.. l.. a.. c.. o.. a.. l.. d.., h..?",
  239: "I.. w.. g.. a.. t.. I.. a.. w.. g.. a.. t.. T.. p.. i.. I.. j.. d.. k.. w.. t.. g.. I.. b.. i.. s.. p.. a..",
  240: "I.. i.. a.. c.. d.., o.. a.. c.. c.. A.., i.. a.. c.. A.. w.. i.. c.. t.. f.. N.. Y.. C..",
  241: "—H.., M.., m.. p.. i.. s.. m.. D.. s.. t.. i.. i.. y..? —I.. t.. a.. 'm..'?",
  242: "E.. R.. T.. l.., 91-s.. t.. r.. b.. i.. l.. i.. t.. D.. M.., o.. o.. t.. m.. s.. a.. n.. i.. t.. c..",
  243: "A.. W.. t.. b.. n.. y.. c.. t.. o..? C1.. A.. t.., b.., z.. A.. T.. p.. b.. C2.. I.. a.. o..!",
  244: "P.. t.. c.. b.. m.. i.. C.. a.. s.. i.. f.. a..",
  245: "W.. y.. g.. d.., g.. t.. t.. b.. p.. g.. b.. t.. p.. o.. e.. t.. h.. y.. g.. t.. i..",
  246: "I.. l.. c.., b.. I.. h.. c.. s.., a.. I.. h.. p.., b.. I.. l.. p.. s..",
  247: "G.. I.. d.. e.. y.., T.. T.. p.. i.. g.. b.. a.. m.. B.. W.., m.. y.. c.. s.. a.. a.. e.. l.. a.. w.. c.. s.. t.. I.. d.. w.. s.. a..",
  248: "S.., w.. a.. q.. c.. o.. y.. m.. d.. m.. h.. m.. b.. a.. i.. f.. f.. h.. l.. a.. h.. f.. o.. h.. o.. g.. h.. d.. g.. y.. i.. c..",
  249: "K.. W.. a.. y.. a.. d.. u.. f..? G.. I.. h.. a.. j.. i.. K.. Y.. h.. d.. i.. g..? G.. G..",
  250: "A.. r.. b.., a.. b.. o.. m.., a.. h.. t.., a.. d.. c.., a.. o.. d.. f.. m.. a.. a.. s.. T.. g.. h.. b.. t.. d.. m..",
  251: "—W.. d.. y.. t.. w.. p.. c.. y.. a.. v.. W.. p.. r.. a.. y.. Y.. s.. l.. a.. n.. k.. t.. m.. I.. u.. i.. f.. y.. f.. m.. u.. p.. o.. f.. w.. m.. f.. a.. h.. b.. t..",
  252: "—G.., n.. d..? —E.., y.. t.. m.., h..?",
  253: "A.. M.. b.. f.. 1996 h.. y.. t.. d..",
  254: "E.. O.., h.. G.. G.. H.. I.. s.. y.. i.. a.. w.. Y.. w.. t.. f.. d.. I.. w.. o.. s.. t.. C.. P.. M.. M.. G.. Y.. r.. t.. M..? E.. N.., b.. I.. e.. t.. d..",
  255: "T.. d.. h.. l.. d.. t.. t.. c.. c.. w.. o.. o.. a.. p.. a.. s.. o.. 'd.., b.. u.. r.., h.. w.. a.. m.. t..",
  256: "T.. a.. m.. i.. s.. b.. f.. f.. w.. i.. d.. t.. t.. o.. i.. h.. m..",
  257: "C.. W.. B..? M.. W.. B.. B.. t.. C.. i.. w.. B.. W.. I.. w.. a.. k.., B.. w.. t.. o.. h.. a.. t.. b.. c.. s.. w.. t.. r..",
  258: "S.. W.., t.. c.. s.. m.. w.. a.. d.. b.. G.. L.. p.. T.. s.. o.. L.. S.. a.. D.. V.. h.. H.. m.. m.. a.. s.. a.. w.. o.. s.."
};

// ============================================
// 辅助函数：将文本转换为首字母提示
// ============================================
function textToHint(text) {
  if (!text) return '';
  return text.replace(/\b([a-zA-Z])[a-zA-Z']*\b/g, '$1..')
             .replace(/\s+/g, ' ')
             .trim();
}

// ============================================
// Daily Dictation 1-400 数据结构
// ============================================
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
  // 难度判断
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
  
  // 获取提示：优先使用真实提示，否则使用占位符
  let hint;
  if (realHints[i]) {
    hint = realHints[i];
  } else {
    // 对于51-200和259-400期，提供格式化的占位符
    hint = `【DD${i} 首字母提示待补充】格式示例：T.. q.. b.. i.. r.. o.. t.. h.. (请根据视频内容听写)`;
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

// ============================================
// Easy English Expression 1-1100
// ============================================
const ExpressionData = {
  title: 'Easy English Expression - Coach Shane',
  description: '每日英语表达学习 (1-1100+)',
  totalEpisodes: 1100,
  episodes: []
};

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

// ============================================
// 统计信息
// ============================================
const realHintCount = Object.keys(realHints).length;
console.log('📚 完整数据加载完成:');
console.log(`- Daily Dictation: ${DictationData.episodes.length} 期`);
console.log(`- 真实首字母提示: ${realHintCount} 期 (DD1-50, DD201-258)`);
console.log(`- 待补充提示: ${400 - realHintCount} 期 (DD51-200, DD259-400)`);
console.log(`- Easy English Expression: ${ExpressionData.episodes.length} 期`);
