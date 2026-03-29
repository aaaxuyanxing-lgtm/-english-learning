/**
 * 数据文件 - 直接嵌入到 JS 中避免 fetch 限制
 */

const DictationData = {
  "title": "Daily Dictation - Coach Shane",
  "description": "每日听写练习，提升英语听力和发音",
  "levels": {
    "blue": "初级 (Beginner)",
    "green": "中级 (Intermediate)",
    "red": "高级 (Advanced)"
  },
  "episodes": [
    {"id": 1, "title": "DD1 - Introduction", "level": "blue", "bvid": "BV1U7411a7xG", "page": 1, "hint": "s.., th... is a great d.. f.. m.. to g.. to k.. y.. g...", "youtubeUrl": ""},
    {"id": 2, "title": "DD2 - The Old Man", "level": "blue", "bvid": "BV1U7411a7xG", "page": 2, "hint": "t.. o.. m.. w.. d.. i.. t.. p...", "youtubeUrl": ""},
    {"id": 3, "title": "DD3 - New York City", "level": "blue", "bvid": "BV1U7411a7xG", "page": 3, "hint": "t.. c.. t.. n.. s.. t.. b.. b.., r..?", "youtubeUrl": ""},
    {"id": 4, "title": "DD4 - Keep Going", "level": "blue", "bvid": "BV1U7411a7xG", "page": 4, "hint": "k.. g..! y.. c.. d.. i..!", "youtubeUrl": ""},
    {"id": 5, "title": "DD5 - Chew Bubblegum", "level": "green", "bvid": "BV1U7411a7xG", "page": 5, "hint": "I h.. c.. h.. t.. c.. b.. a.. k.. a.., a.. I.. a.. o.. o.. b..!", "youtubeUrl": ""},
    {"id": 6, "title": "DD6 - Secret of Life", "level": "blue", "bvid": "BV1U7411a7xG", "page": 6, "hint": "t.. s.. o.. l.. i.. j.. t.. l.. e.. m..!", "youtubeUrl": ""},
    {"id": 7, "title": "DD7 - Rogue Trader", "level": "green", "bvid": "BV1U7411a7xG", "page": 7, "hint": "a.. r.. t.. h.. c.. a.. b.. b...", "youtubeUrl": ""},
    {"id": 8, "title": "DD8 - Most Piercings", "level": "green", "bvid": "BV1U7411a7xG", "page": 8, "hint": "G.., R.. B.. i.. t.. m.. w.. t.. m.. p.., h.. g.. 453!", "youtubeUrl": ""},
    {"id": 9, "title": "DD9 - Satellite", "level": "red", "bvid": "BV1U7411a7xG", "page": 9, "hint": "a.. s.. t.. w.. c.. t.. s.. a.. t.. s.. D.. 20 y.. a.. i.. a.. f.. t.. E.., b.. n.. k.. w.. t.. d.. w.. h..", "youtubeUrl": ""},
    {"id": 10, "title": "DD10 - Lofty Goal", "level": "green", "bvid": "BV1U7411a7xG", "page": 10, "hint": "i.. a.. l.., p.. i.. g...", "youtubeUrl": ""},
    {"id": 11, "title": "DD11 - Baseball Game", "level": "red", "bvid": "BV1U7411a7xG", "page": 11, "hint": "N.. Y.. s.. t.. T.. B.. R.. b.. i.. 4-2 s.., a.. i.. a.. d.. d.. W...", "youtubeUrl": ""},
    {"id": 12, "title": "DD12 - Jim Henson", "level": "red", "bvid": "BV1U7411a7xG", "page": 12, "hint": "J.. H.., c.. o.. t.. M.. - f.. K.. t.. F.. t.. S.. S.. - i.. b.. i.. G.., M..!", "youtubeUrl": ""},
    {"id": 13, "title": "DD13 - Chocolate", "level": "blue", "bvid": "BV1U7411a7xG", "page": 13, "hint": "l.. i.. a.. l.. o.. c..", "youtubeUrl": ""},
    {"id": 14, "title": "DD14 - Weather", "level": "blue", "bvid": "BV1U7411a7xG", "page": 14, "hint": "t.. w.. t.. i.. g.. t.. b.. n.. S..", "youtubeUrl": ""},
    {"id": 15, "title": "DD15 - SpongeBob", "level": "red", "bvid": "BV1U7411a7xG", "page": 15, "hint": "t.. f.. p.. - s.. c.. e.. 11 s.. o.. a.. - o.. l.. k.. z.. o.. a.. s.. u..; u.. t.. c...", "youtubeUrl": ""},
    {"id": 16, "title": "DD16 - Typhoon", "level": "green", "bvid": "BV1U7411a7xG", "page": 16, "hint": "B.., s.. a.. f..; t.. P.. i.. b.. h.. b.. i.. s.. t...", "youtubeUrl": ""},
    {"id": 17, "title": "DD17 - Christmas", "level": "blue", "bvid": "BV1U7411a7xG", "page": 17, "hint": "m.. C.. t.. a.. a.. a.. h.. N.. y..!", "youtubeUrl": ""},
    {"id": 18, "title": "DD18 - Beautiful", "level": "blue", "bvid": "BV1U7411a7xG", "page": 18, "hint": "I.. b.., i.. b.. i.. i...", "youtubeUrl": ""},
    {"id": 19, "title": "DD19 - Perfect", "level": "blue", "bvid": "BV1U7411a7xG", "page": 19, "hint": "t.. p.. i.. t.. e.. o.. i..", "youtubeUrl": ""},
    {"id": 20, "title": "DD20 - Ultralight Plane", "level": "red", "bvid": "BV1U7411a7xG", "page": 20, "hint": "S.., a.. u.. p.. c.. i.. F.. w.. a.. a.. r.. f.. i.. A.., y.. s.. n.. o.. o.. t.. a.. r.. n.. t.. p.. w.. h...", "youtubeUrl": ""}
  ]
};

const ExpressionData = {
  "title": "Easy English Expression - Coach Shane",
  "description": "每日英语表达学习，轻松掌握地道美式英语",
  "episodes": [
    {"id": 1, "title": "E3 0001 - I'm beat", "bvid": "BV1QK4y1h7TA", "page": 1, "expression": "I'm beat", "meaning": "我很累 / 我累坏了", "youtubeUrl": ""},
    {"id": 2, "title": "E3 0002 - I'm spent", "bvid": "BV1QK4y1h7TA", "page": 2, "expression": "I'm spent", "meaning": "我精疲力尽了", "youtubeUrl": ""},
    {"id": 3, "title": "E3 0003 - I'm exhausted", "bvid": "BV1QK4y1h7TA", "page": 3, "expression": "I'm exhausted", "meaning": "我筋疲力尽了", "youtubeUrl": ""},
    {"id": 4, "title": "E3 0004 - I'm pooped", "bvid": "BV1QK4y1h7TA", "page": 4, "expression": "I'm pooped", "meaning": "我累垮了（口语）", "youtubeUrl": ""},
    {"id": 5, "title": "E3 0005 - I'm drained", "bvid": "BV1QK4y1h7TA", "page": 5, "expression": "I'm drained", "meaning": "我被榨干了（精疲力尽）", "youtubeUrl": ""},
    {"id": 6, "title": "E3 0006 - I slept in", "bvid": "BV1QK4y1h7TA", "page": 6, "expression": "I slept in", "meaning": "我睡过头了 / 我睡懒觉了", "youtubeUrl": ""},
    {"id": 7, "title": "E3 0007 - I overslept", "bvid": "BV1QK4y1h7TA", "page": 7, "expression": "I overslept", "meaning": "我睡过头了", "youtubeUrl": ""},
    {"id": 8, "title": "E3 0008 - I'm an early bird", "bvid": "BV1QK4y1h7TA", "page": 8, "expression": "I'm an early bird", "meaning": "我是个早起的人", "youtubeUrl": ""},
    {"id": 9, "title": "E3 0009 - I'm a night owl", "bvid": "BV1QK4y1h7TA", "page": 9, "expression": "I'm a night owl", "meaning": "我是个夜猫子", "youtubeUrl": ""},
    {"id": 10, "title": "E3 0010 - Take a nap", "bvid": "BV1QK4y1h7TA", "page": 10, "expression": "Take a nap", "meaning": "小睡一会儿", "youtubeUrl": ""},
    {"id": 11, "title": "E3 0011 - Sleep on it", "bvid": "BV1QK4y1h7TA", "page": 11, "expression": "Sleep on it", "meaning": "考虑一下；花点时间想想", "youtubeUrl": ""},
    {"id": 12, "title": "E3 0012 - Toss and turn", "bvid": "BV1QK4y1h7TA", "page": 12, "expression": "Toss and turn", "meaning": "辗转反侧；翻来覆去睡不着", "youtubeUrl": ""},
    {"id": 13, "title": "E3 0013 - Hit the sack", "bvid": "BV1QK4y1h7TA", "page": 13, "expression": "Hit the sack", "meaning": "去睡觉", "youtubeUrl": ""},
    {"id": 14, "title": "E3 0014 - Hit the hay", "bvid": "BV1QK4y1h7TA", "page": 14, "expression": "Hit the hay", "meaning": "去睡觉（同hit the sack）", "youtubeUrl": ""},
    {"id": 15, "title": "E3 0015 - Take a rain check", "bvid": "BV1QK4y1h7TA", "page": 15, "expression": "Take a rain check", "meaning": "改天吧；下次吧", "youtubeUrl": ""},
    {"id": 16, "title": "E3 0016 - It's raining cats and dogs", "bvid": "BV1QK4y1h7TA", "page": 16, "expression": "It's raining cats and dogs", "meaning": "下着倾盆大雨", "youtubeUrl": ""},
    {"id": 17, "title": "E3 0017 - Under the weather", "bvid": "BV1QK4y1h7TA", "page": 17, "expression": "Under the weather", "meaning": "身体不适；生病了", "youtubeUrl": ""},
    {"id": 18, "title": "E3 0018 - Feeling blue", "bvid": "BV1QK4y1h7TA", "page": 18, "expression": "Feeling blue", "meaning": "感到沮丧/忧郁", "youtubeUrl": ""},
    {"id": 19, "title": "E3 0019 - Once in a blue moon", "bvid": "BV1QK4y1h7TA", "page": 19, "expression": "Once in a blue moon", "meaning": "千载难逢；非常罕见", "youtubeUrl": ""},
    {"id": 20, "title": "E3 0020 - Out of the blue", "bvid": "BV1QK4y1h7TA", "page": 20, "expression": "Out of the blue", "meaning": "出乎意料；突然", "youtubeUrl": ""}
  ]
};
