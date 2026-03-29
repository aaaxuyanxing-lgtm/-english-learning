// 生成 Daily Dictation 和 Easy English Expression 的完整数据

const fs = require('fs');
const path = require('path');

// 生成 Daily Dictation 1-400
function generateDailyDictation() {
    const episodes = [];
    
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
        
        episodes.push({
            id: i,
            title: `DD${i} - Daily Dictation ${i}`,
            level: level,
            bvid: 'BV1U7411a7xG',
            page: i,
            hint: `第${i}期听写内容...`,
            youtubeUrl: ''
        });
    }
    
    return {
        title: 'Daily Dictation - Coach Shane',
        description: '每日听写练习 (1-400全)',
        levels: {
            blue: '初级 (Beginner)',
            green: '中级 (Intermediate)',
            red: '高级 (Advanced)'
        },
        totalEpisodes: 400,
        episodes: episodes
    };
}

// 生成 Easy English Expression 1-1100
function generateEasyExpression() {
    const episodes = [];
    
    // BV号映射
    const bvidMap = [
        { bvid: 'BV1QK4y1h7TA', start: 1, end: 200 },
        { bvid: 'BV1dK4y1C7qf', start: 201, end: 300 },
        { bvid: 'BV1YK411n7rV', start: 301, end: 400 },
        { bvid: 'BV1tP4y1E743', start: 401, end: 600 },
        { bvid: 'BV1tP4y1E743', start: 601, end: 800 },
        { bvid: 'BV1tP4y1E743', start: 801, end: 1000 },
        { bvid: 'BV1tP4y1E743', start: 1001, end: 1100 },
    ];
    
    for (const { bvid, start, end } of bvidMap) {
        for (let i = start; i <= end; i++) {
            episodes.push({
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
    
    return {
        title: 'Easy English Expression - Coach Shane',
        description: '每日英语表达学习 (1-1100+)',
        totalEpisodes: episodes.length,
        episodes: episodes
    };
}

// 生成并保存
const ddData = generateDailyDictation();
const eeData = generateEasyExpression();

fs.writeFileSync(
    path.join(__dirname, 'data', 'daily_dictation_full.json'),
    JSON.stringify(ddData, null, 2),
    'utf-8'
);

fs.writeFileSync(
    path.join(__dirname, 'data', 'easy_expression_full.json'),
    JSON.stringify(eeData, null, 2),
    'utf-8'
);

console.log(`Generated Daily Dictation: ${ddData.episodes.length} episodes`);
console.log(`Generated Easy English Expression: ${eeData.episodes.length} episodes`);
