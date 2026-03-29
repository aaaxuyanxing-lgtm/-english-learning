/**
 * Coach Shane 英语学习工具 - 主应用
 * 功能：Daily Dictation 听写练习 + Easy English Expression 学习笔记
 * 数据存储：localStorage
 */

// ==================== 全局状态 ====================
const AppState = {
    currentPage: 'home',
    dictationData: null,
    expressionData: null,
    currentDictationEpisode: null,
    currentExpressionEpisode: null,
    dictationFilter: 'all',
    expressionSearch: ''
};

// ==================== localStorage 键名 ====================
const StorageKeys = {
    DICTATION_PREFIX: 'dd_dictation_',
    NOTE_PREFIX: 'dd_note_',
    SETTINGS: 'dd_settings'
};

// ==================== 初始化 ====================
document.addEventListener('DOMContentLoaded', () => {
    // 直接使用嵌入的数据（避免本地文件fetch限制）
    loadEmbeddedData();
    initNavigation();
    initDictationPage();
    initExpressionPage();
    loadSettings();
    
    console.log('🎓 Coach Shane 英语学习工具已加载');
    console.log('- Daily Dictation 期数:', AppState.dictationData.episodes.length);
    console.log('- Easy English Expression 期数:', AppState.expressionData.episodes.length);
});

// ==================== 数据加载 ====================
function loadEmbeddedData() {
    // 使用 data.js 中嵌入的数据
    AppState.dictationData = DictationData;
    AppState.expressionData = ExpressionData;
    
    console.log('✅ 数据加载成功');
}

// 备用：如果需要从JSON加载（用于服务器环境）
async function loadDataFromJSON() {
    try {
        const dictationResponse = await fetch('data/daily_dictation.json');
        AppState.dictationData = await dictationResponse.json();
        
        const expressionResponse = await fetch('data/easy_expression.json');
        AppState.expressionData = await expressionResponse.json();
        
        console.log('数据加载成功:', {
            dictation: AppState.dictationData.episodes.length,
            expression: AppState.expressionData.episodes.length
        });
    } catch (error) {
        console.error('数据加载失败:', error);
        showNotification('数据加载失败，请刷新页面重试', 'error');
    }
}

// ==================== 导航功能 ====================
function initNavigation() {
    const navBtns = document.querySelectorAll('.nav-btn');
    const pages = document.querySelectorAll('.page');
    const cards = document.querySelectorAll('.card[data-goto]');
    
    // 导航按钮点击
    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const pageName = btn.dataset.page;
            switchPage(pageName);
        });
    });
    
    // 卡片点击
    cards.forEach(card => {
        card.addEventListener('click', () => {
            const goto = card.dataset.goto;
            switchPage(goto);
        });
    });
}

function switchPage(pageName) {
    // 更新导航按钮状态
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.page === pageName);
    });
    
    // 切换页面
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(`${pageName}-page`).classList.add('active');
    
    AppState.currentPage = pageName;
    
    // 页面特定初始化
    if (pageName === 'dictation') {
        renderDictationEpisodeList();
    } else if (pageName === 'expression') {
        renderExpressionEpisodeList();
    }
}

// ==================== Daily Dictation 页面 ====================
function initDictationPage() {
    // 难度筛选
    const levelFilter = document.getElementById('dictation-level-filter');
    levelFilter.addEventListener('change', (e) => {
        AppState.dictationFilter = e.target.value;
        renderDictationEpisodeList();
    });
    
    // 首字母提示切换
    const toggleHintBtn = document.getElementById('toggle-hint-btn');
    toggleHintBtn.addEventListener('click', toggleHint);
    
    // 清空按钮
    document.getElementById('clear-dictation-btn').addEventListener('click', () => {
        if (confirm('确定要清空当前听写内容吗？')) {
            document.getElementById('dictation-textarea').value = '';
        }
    });
    
    // 保存按钮
    document.getElementById('save-dictation-btn').addEventListener('click', saveDictation);
}

function renderDictationEpisodeList() {
    const container = document.getElementById('dictation-episode-list');
    const episodes = AppState.dictationData.episodes;
    
    const filteredEpisodes = AppState.dictationFilter === 'all' 
        ? episodes 
        : episodes.filter(ep => ep.level === AppState.dictationFilter);
    
    container.innerHTML = filteredEpisodes.map(ep => {
        const savedData = getDictationData(ep.id);
        const hasContent = savedData && savedData.content;
        return `
            <div class="episode-item ${AppState.currentDictationEpisode?.id === ep.id ? 'active' : ''}" 
                 data-id="${ep.id}" 
                 onclick="selectDictationEpisode(${ep.id})">
                <span class="level-badge ${ep.level}"></span>
                <span class="episode-title">${ep.title} ${hasContent ? '✓' : ''}</span>
            </div>
        `;
    }).join('');
}

function selectDictationEpisode(id) {
    console.log('选择DD期数:', id);
    const episode = AppState.dictationData.episodes.find(ep => ep.id === id);
    if (!episode) {
        console.error('未找到期数:', id);
        return;
    }
    console.log('找到期数:', episode.title, 'BV号:', episode.bvid);
    
    AppState.currentDictationEpisode = episode;
    
    // 更新列表选中状态
    document.querySelectorAll('#dictation-episode-list .episode-item').forEach(item => {
        item.classList.toggle('active', parseInt(item.dataset.id) === id);
    });
    
    // 加载视频
    loadVideo('dictation', episode);
    
    // 显示工作区
    document.getElementById('dictation-workspace').style.display = 'block';
    
    // 加载保存的听写内容
    const savedData = getDictationData(id);
    document.getElementById('dictation-textarea').value = savedData?.content || '';
    
    // 设置提示
    const hintText = document.getElementById('hint-text');
    hintText.textContent = episode.hint || '暂无提示';
    
    // 重置提示显示
    document.getElementById('hint-box').style.display = 'none';
}

function toggleHint() {
    const hintBox = document.getElementById('hint-box');
    const isVisible = hintBox.style.display !== 'none';
    hintBox.style.display = isVisible ? 'none' : 'block';
}

function saveDictation() {
    if (!AppState.currentDictationEpisode) {
        showNotification('请先选择一期视频', 'warning');
        return;
    }
    
    const content = document.getElementById('dictation-textarea').value;
    const episodeId = AppState.currentDictationEpisode.id;
    
    const data = {
        episodeId: episodeId,
        title: AppState.currentDictationEpisode.title,
        content: content,
        savedAt: new Date().toISOString()
    };
    
    localStorage.setItem(
        `${StorageKeys.DICTATION_PREFIX}${episodeId}`, 
        JSON.stringify(data)
    );
    
    // 更新保存状态显示
    const statusEl = document.getElementById('save-status');
    statusEl.textContent = '✓ 已保存';
    statusEl.classList.remove('saving');
    
    // 更新列表中的标记
    renderDictationEpisodeList();
    
    showNotification('听写内容已保存', 'success');
    
    // 3秒后清除状态
    setTimeout(() => {
        statusEl.textContent = '';
    }, 3000);
}

function getDictationData(episodeId) {
    try {
        const data = localStorage.getItem(`${StorageKeys.DICTATION_PREFIX}${episodeId}`);
        return data ? JSON.parse(data) : null;
    } catch (e) {
        return null;
    }
}

// ==================== Easy English Expression 页面 ====================
function initExpressionPage() {
    // 搜索功能
    const searchInput = document.getElementById('expression-search');
    searchInput.addEventListener('input', (e) => {
        AppState.expressionSearch = e.target.value.toLowerCase();
        renderExpressionEpisodeList();
    });
    
    // 清空按钮
    document.getElementById('clear-note-btn').addEventListener('click', () => {
        if (confirm('确定要清空当前笔记吗？')) {
            document.getElementById('note-textarea').value = '';
        }
    });
    
    // 保存按钮
    document.getElementById('save-note-btn').addEventListener('click', saveNote);
}

function renderExpressionEpisodeList() {
    const container = document.getElementById('expression-episode-list');
    const episodes = AppState.expressionData.episodes;
    
    const filteredEpisodes = AppState.expressionSearch
        ? episodes.filter(ep => 
            ep.title.toLowerCase().includes(AppState.expressionSearch) ||
            ep.expression.toLowerCase().includes(AppState.expressionSearch) ||
            ep.meaning.toLowerCase().includes(AppState.expressionSearch)
          )
        : episodes;
    
    container.innerHTML = filteredEpisodes.map(ep => {
        const savedData = getNoteData(ep.id);
        const hasNote = savedData && savedData.content;
        return `
            <div class="episode-item ${AppState.currentExpressionEpisode?.id === ep.id ? 'active' : ''}" 
                 data-id="${ep.id}" 
                 onclick="selectExpressionEpisode(${ep.id})">
                <div class="episode-title">${ep.title} ${hasNote ? '✓' : ''}</div>
                <div style="font-size: 0.8rem; color: var(--text-secondary); margin-top: 2px;">
                    ${ep.expression}
                </div>
            </div>
        `;
    }).join('');
}

function selectExpressionEpisode(id) {
    const episode = AppState.expressionData.episodes.find(ep => ep.id === id);
    if (!episode) return;
    
    AppState.currentExpressionEpisode = episode;
    
    // 更新列表选中状态
    document.querySelectorAll('#expression-episode-list .episode-item').forEach(item => {
        item.classList.toggle('active', parseInt(item.dataset.id) === id);
    });
    
    // 加载视频
    loadVideo('expression', episode);
    
    // 显示工作区
    document.getElementById('expression-workspace').style.display = 'block';
    
    // 更新表达详情
    document.getElementById('expression-text').textContent = episode.expression;
    document.getElementById('expression-meaning').textContent = episode.meaning;
    
    // 加载保存的笔记
    const savedData = getNoteData(id);
    document.getElementById('note-textarea').value = savedData?.content || '';
}

function saveNote() {
    if (!AppState.currentExpressionEpisode) {
        showNotification('请先选择一期视频', 'warning');
        return;
    }
    
    const content = document.getElementById('note-textarea').value;
    const episodeId = AppState.currentExpressionEpisode.id;
    
    const data = {
        episodeId: episodeId,
        title: AppState.currentExpressionEpisode.title,
        expression: AppState.currentExpressionEpisode.expression,
        content: content,
        savedAt: new Date().toISOString()
    };
    
    localStorage.setItem(
        `${StorageKeys.NOTE_PREFIX}${episodeId}`, 
        JSON.stringify(data)
    );
    
    // 更新保存状态显示
    const statusEl = document.getElementById('note-save-status');
    statusEl.textContent = '✓ 已保存';
    statusEl.classList.remove('saving');
    
    // 更新列表中的标记
    renderExpressionEpisodeList();
    
    showNotification('笔记已保存', 'success');
    
    // 3秒后清除状态
    setTimeout(() => {
        statusEl.textContent = '';
    }, 3000);
}

function getNoteData(episodeId) {
    try {
        const data = localStorage.getItem(`${StorageKeys.NOTE_PREFIX}${episodeId}`);
        return data ? JSON.parse(data) : null;
    } catch (e) {
        return null;
    }
}

// ==================== 视频加载 ====================
function loadVideo(type, episode) {
    console.log('加载视频:', type, episode.title, 'BV号:', episode.bvid);
    const videoContainer = document.getElementById(`${type}-video`);
    const infoContainer = document.getElementById(`${type}-video-info`);
    
    if (!videoContainer) {
        console.error('视频容器未找到:', `${type}-video`);
        return;
    }
    
    // 生成外部视频链接
    const biliPage = episode.page || 1;
    const externalLink = episode.bvid 
        ? `https://www.bilibili.com/video/${episode.bvid}?p=${biliPage}`
        : (episode.youtubeUrl || null);
    
    // 更新信息，添加外部链接按钮
    infoContainer.innerHTML = `
        <h3>${episode.title}</h3>
        ${type === 'dictation' 
            ? `<p>难度: ${getLevelText(episode.level)} | ID: ${episode.id}</p>` 
            : `<p>${episode.expression} - ${episode.meaning}</p>`
        }
        ${externalLink ? `<a href="${externalLink}" target="_blank" style="display: inline-block; margin-top: 8px; color: #00a1d6; text-decoration: none; font-size: 0.9rem;">🔗 在B站/YouTube中打开视频</a>` : ''}
    `;
    
    // 优先使用 B站视频 (bvid)
    if (episode.bvid) {
        const page = episode.page || 1;
        videoContainer.className = 'video-container';
        // B站嵌入地址
        const biliUrl = `https://player.bilibili.com/player.html?bvid=${episode.bvid}&page=${page}&high_quality=1&danmaku=0`;
        const biliDirectUrl = `https://www.bilibili.com/video/${episode.bvid}?p=${page}`;
        
        videoContainer.innerHTML = `
            <iframe 
                src="${biliUrl}" 
                title="${episode.title}"
                scrolling="no" 
                frameborder="0" 
                allowfullscreen
                style="width: 100%; height: 100%; border: none;">
            </iframe>
            <div style="position: absolute; bottom: 10px; right: 10px; z-index: 10; background: rgba(0,0,0,0.7); padding: 5px 10px; border-radius: 4px;">
                <a href="${biliDirectUrl}" target="_blank" style="color: #fff; text-decoration: none; font-size: 12px;">▶️ 打不开？点击跳转B站</a>
            </div>
        `;
        console.log(`加载B站视频: ${episode.bvid}, 第${page}P`);
        return;
    }
    
    // 如果有 YouTube URL，嵌入视频
    if (episode.youtubeUrl) {
        const videoId = extractYouTubeId(episode.youtubeUrl);
        if (videoId) {
            videoContainer.className = 'video-container';
            videoContainer.innerHTML = `
                <iframe 
                    src="https://www.youtube.com/embed/${videoId}" 
                    title="${episode.title}"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen>
                </iframe>
            `;
            return;
        }
    }
    
    // 如果没有视频链接，显示占位符和输入框
    showVideoInput(videoContainer, type, episode.id);
}

// 显示视频输入界面
function showVideoInput(container, type, episodeId) {
    container.className = 'video-placeholder';
    container.innerHTML = `
        <div class="placeholder-content" style="width: 100%; padding: 2rem;">
            <p>🎬</p>
            <p>暂无视频链接</p>
            <div style="margin-top: 1.5rem; text-align: center; max-width: 400px; margin-left: auto; margin-right: auto;">
                <!-- B站输入 -->
                <div style="background: rgba(0,161,214,0.1); padding: 1rem; border-radius: 8px; margin-bottom: 1rem; border: 1px solid rgba(0,161,214,0.3);">
                    <div style="color: #00a1d6; font-weight: bold; margin-bottom: 0.5rem;">📺 B站视频 (推荐)</div>
                    <input type="text" 
                           id="bvid-input-${type}-${episodeId}" 
                           placeholder="输入 BV号，如: BV1U7411a7xG" 
                           style="padding: 0.5rem; width: 100%; max-width: 260px; border-radius: 4px; border: 1px solid #ccc; margin-bottom: 0.5rem; font-size: 0.9rem;">
                    <div style="margin-bottom: 0.5rem;">
                        <input type="number" 
                               id="page-input-${type}-${episodeId}" 
                               placeholder="第几P" 
                               value="1"
                               min="1"
                               style="padding: 0.5rem; width: 80px; border-radius: 4px; border: 1px solid #ccc; font-size: 0.9rem;">
                        <button onclick="setBilibiliUrl('${type}', ${episodeId})" 
                                style="padding: 0.5rem 1rem; cursor: pointer; border-radius: 4px; border: none; background: #00a1d6; color: white; font-size: 0.9rem; margin-left: 0.5rem;">
                            添加视频
                        </button>
                    </div>
                    <p style="font-size: 0.75rem; color: #888; margin-top: 0.5rem;">
                        💡 在B站视频页面，地址栏中 "BV" 开头的就是
                    </p>
                </div>
                
                <!-- YouTube输入 -->
                <div style="background: rgba(255,0,0,0.1); padding: 1rem; border-radius: 8px; border: 1px solid rgba(255,0,0,0.3);">
                    <div style="color: #ff4444; font-weight: bold; margin-bottom: 0.5rem;">▶️ YouTube 视频</div>
                    <input type="text" 
                           id="youtube-input-${type}-${episodeId}" 
                           placeholder="粘贴 YouTube 视频链接..." 
                           style="padding: 0.5rem; width: 100%; max-width: 260px; border-radius: 4px; border: 1px solid #ccc; margin-bottom: 0.5rem; font-size: 0.9rem;">
                    <button onclick="setYouTubeUrl('${type}', ${episodeId})" 
                            style="padding: 0.5rem 1rem; cursor: pointer; border-radius: 4px; border: none; background: #ff4444; color: white; font-size: 0.9rem;">
                        添加视频
                    </button>
                </div>
            </div>
        </div>
    `;
}

function extractYouTubeId(url) {
    if (!url) return null;
    
    // 匹配各种 YouTube URL 格式
    const patterns = [
        /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\s?]+)/,
        /youtube\.com\/watch\?.*v=([^&\s]+)/
    ];
    
    for (const pattern of patterns) {
        const match = url.match(pattern);
        if (match) return match[1];
    }
    
    return null;
}

// 设置 B站 链接
function setBilibiliUrl(type, episodeId) {
    const bvidInput = document.getElementById(`bvid-input-${type}-${episodeId}`);
    const pageInput = document.getElementById(`page-input-${type}-${episodeId}`);
    let bvid = bvidInput.value.trim();
    const page = parseInt(pageInput.value) || 1;
    
    if (!bvid) {
        showNotification('请输入B站 BV号', 'warning');
        return;
    }
    
    // 格式化 BV 号
    if (!bvid.startsWith('BV')) {
        bvid = 'BV' + bvid;
    }
    
    // 更新 episode 数据
    let episode;
    if (type === 'dictation') {
        episode = AppState.dictationData.episodes.find(ep => ep.id === episodeId);
    } else {
        episode = AppState.expressionData.episodes.find(ep => ep.id === episodeId);
    }
    
    if (episode) {
        episode.bvid = bvid;
        episode.page = page;
        loadVideo(type, episode);
        showNotification(`B站视频已设置: ${bvid} 第${page}P`, 'success');
        saveBilibiliUrl(type, episodeId, bvid, page);
    }
}

// 设置 YouTube 链接
function setYouTubeUrl(type, episodeId) {
    const input = document.getElementById(`youtube-input-${type}-${episodeId}`);
    const url = input.value.trim();
    
    if (!url) {
        showNotification('请输入 YouTube 链接', 'warning');
        return;
    }
    
    // 更新 episode 数据
    let episode;
    if (type === 'dictation') {
        episode = AppState.dictationData.episodes.find(ep => ep.id === episodeId);
    } else {
        episode = AppState.expressionData.episodes.find(ep => ep.id === episodeId);
    }
    
    if (!episode) return;
    
    // 检查是否是 YouTube 链接
    const videoId = extractYouTubeId(url);
    if (videoId) {
        episode.youtubeUrl = url;
        loadVideo(type, episode);
        showNotification('YouTube 链接已设置', 'success');
        saveVideoUrl(type, episodeId, url);
        return;
    }
    
    showNotification('无效的 YouTube 链接', 'error');
}

// 提取 B站 BV 号
function extractBilibiliId(url) {
    if (!url) return null;
    
    // 匹配 B站 BV 号
    const patterns = [
        /bilibili\.com\/video\/(BV[\w]+)/,
        /bvid=(BV[\w]+)/i,
        /BV([\w]+)/
    ];
    
    for (const pattern of patterns) {
        const match = url.match(pattern);
        if (match) {
            // 如果没有 BV 前缀，添加它
            return match[1].startsWith('BV') ? match[1] : 'BV' + match[1];
        }
    }
    
    return null;
}

// 保存 B站视频链接
function saveBilibiliUrl(type, episodeId, bvid, page) {
    const key = `dd_${type}_bilibili_${episodeId}`;
    localStorage.setItem(key, JSON.stringify({bvid, page}));
}

// 加载 B站视频链接
function loadBilibiliUrl(type, episodeId) {
    const key = `dd_${type}_bilibili_${episodeId}`;
    try {
        return JSON.parse(localStorage.getItem(key));
    } catch (e) {
        return null;
    }
}

function saveVideoUrl(type, episodeId, url) {
    const key = `dd_${type}_video_${episodeId}`;
    localStorage.setItem(key, url);
}

function loadVideoUrl(type, episodeId) {
    return localStorage.getItem(`dd_${type}_video_${episodeId}`);
}

// ==================== 辅助函数 ====================
function getLevelText(level) {
    const levelMap = {
        'blue': '🟦 初级',
        'green': '🟩 中级',
        'red': '🟥 高级'
    };
    return levelMap[level] || level;
}

function showNotification(message, type = 'info') {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    
    // 根据类型设置颜色
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        warning: '#f59e0b',
        info: '#3b82f6'
    };
    notification.style.backgroundColor = colors[type] || colors.info;
    
    // 添加动画样式
    if (!document.getElementById('notification-style')) {
        const style = document.createElement('style');
        style.id = 'notification-style';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // 3秒后移除
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ==================== 设置和导出 ====================
function loadSettings() {
    // 加载保存的视频链接
    if (AppState.dictationData) {
        AppState.dictationData.episodes.forEach(ep => {
            // 加载 YouTube 链接
            const savedUrl = loadVideoUrl('dictation', ep.id);
            if (savedUrl) ep.youtubeUrl = savedUrl;
            
            // 加载 B站链接
            const savedBili = loadBilibiliUrl('dictation', ep.id);
            if (savedBili) {
                ep.bvid = savedBili.bvid;
                ep.page = savedBili.page;
            }
        });
    }
    
    if (AppState.expressionData) {
        AppState.expressionData.episodes.forEach(ep => {
            // 加载 YouTube 链接
            const savedUrl = loadVideoUrl('expression', ep.id);
            if (savedUrl) ep.youtubeUrl = savedUrl;
            
            // 加载 B站链接
            const savedBili = loadBilibiliUrl('expression', ep.id);
            if (savedBili) {
                ep.bvid = savedBili.bvid;
                ep.page = savedBili.page;
            }
        });
    }
}

// 导出功能（可以在控制台使用）
window.DictationApp = {
    // 导出所有数据
    exportData() {
        const data = {
            dictations: {},
            notes: {},
            videos: {}
        };
        
        // 导出听写数据
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key.startsWith(StorageKeys.DICTATION_PREFIX)) {
                data.dictations[key] = JSON.parse(localStorage.getItem(key));
            } else if (key.startsWith(StorageKeys.NOTE_PREFIX)) {
                data.notes[key] = JSON.parse(localStorage.getItem(key));
            } else if (key.startsWith('dd_dictation_video_') || key.startsWith('dd_expression_video_')) {
                data.videos[key] = localStorage.getItem(key);
            }
        }
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `dictation_backup_${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
        
        showNotification('数据已导出', 'success');
        return data;
    },
    
    // 导入数据
    importData(jsonData) {
        try {
            const data = typeof jsonData === 'string' ? JSON.parse(jsonData) : jsonData;
            
            Object.entries(data.dictations || {}).forEach(([key, value]) => {
                localStorage.setItem(key, JSON.stringify(value));
            });
            
            Object.entries(data.notes || {}).forEach(([key, value]) => {
                localStorage.setItem(key, JSON.stringify(value));
            });
            
            Object.entries(data.videos || {}).forEach(([key, value]) => {
                localStorage.setItem(key, value);
            });
            
            showNotification('数据已导入，请刷新页面', 'success');
            return true;
        } catch (e) {
            showNotification('数据导入失败', 'error');
            return false;
        }
    },
    
    // 获取统计数据
    getStats() {
        let dictationCount = 0;
        let noteCount = 0;
        
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key.startsWith(StorageKeys.DICTATION_PREFIX)) {
                const data = JSON.parse(localStorage.getItem(key));
                if (data.content) dictationCount++;
            } else if (key.startsWith(StorageKeys.NOTE_PREFIX)) {
                const data = JSON.parse(localStorage.getItem(key));
                if (data.content) noteCount++;
            }
        }
        
        return {
            dictationsCompleted: dictationCount,
            notesTaken: noteCount,
            totalDictations: AppState.dictationData?.episodes.length || 0,
            totalExpressions: AppState.expressionData?.episodes.length || 0
        };
    }
};

// 键盘快捷键
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + S 保存
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        if (AppState.currentPage === 'dictation') {
            saveDictation();
        } else if (AppState.currentPage === 'expression') {
            saveNote();
        }
    }
});

// 自动保存（每30秒）
setInterval(() => {
    if (AppState.currentPage === 'dictation' && AppState.currentDictationEpisode) {
        const content = document.getElementById('dictation-textarea').value;
        if (content) {
            const statusEl = document.getElementById('save-status');
            statusEl.textContent = '自动保存中...';
            statusEl.classList.add('saving');
            saveDictation();
        }
    } else if (AppState.currentPage === 'expression' && AppState.currentExpressionEpisode) {
        const content = document.getElementById('note-textarea').value;
        if (content) {
            const statusEl = document.getElementById('note-save-status');
            statusEl.textContent = '自动保存中...';
            statusEl.classList.add('saving');
            saveNote();
        }
    }
}, 30000);

console.log('🎓 Coach Shane 英语学习工具已加载');
console.log('使用 DictationApp.exportData() 导出数据');
console.log('使用 DictationApp.getStats() 查看学习统计');
