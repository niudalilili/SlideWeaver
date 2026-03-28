let currentSlide = 0;
let slidesData = [];
let selectedFile = null;
let currentStyle = 'industrial';

// DOM Elements
const uploadZone = document.getElementById('upload-zone');
const fileInput = document.getElementById('file-input');
const convertBtn = document.getElementById('convert-btn');
const demoBtn = document.getElementById('demo-btn');
const fileInfo = document.getElementById('file-info');
const fileName = document.getElementById('file-name');
const fileStatus = document.getElementById('file-status');
const styleBtns = document.querySelectorAll('.style-btn');
const regenerateBtn = document.getElementById('regenerate-btn');

const uploadSection = document.getElementById('upload-section');
const loadingSection = document.getElementById('loading-section');
const errorSection = document.getElementById('error-section');
const presentationSection = document.getElementById('presentation-section');
const errorMessage = document.getElementById('error-message');

const slidesContainer = document.getElementById('slides-container');
const currentSlideEl = document.getElementById('current-slide');
const totalSlidesEl = document.getElementById('total-slides');
const slideProgress = document.getElementById('slide-progress');
const summaryContent = document.getElementById('summary-content');
const notesContent = document.getElementById('notes-content');
const exampleContent = document.getElementById('example-content');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

// Demo Content
const demoContent = `# 人工智能简介

## 什么是人工智能

人工智能（Artificial Intelligence，简称 AI）是计算机科学的一个分支，旨在创造能够执行智能任务的机器系统。这些任务通常包括学习、推理、问题解决、感知和理解语言等人类智能特征。

## 人工智能的发展历史

1950 年代：艾伦·图灵提出"图灵测试"，为人工智能奠定理论基础
1956 年：达特茅斯会议正式提出"人工智能"这一术语
1980 年代：专家系统兴起，AI 开始商业化应用
2010 年代：深度学习突破，AI 在图像识别、语音识别等领域取得重大进展
2020 年代：大语言模型爆发，生成式 AI 开始广泛应用

## 人工智能的主要类型

弱人工智能（ANI）：专注于特定任务，如语音助手、图像识别
强人工智能（AGI）：具备与人类相当的通用智能（尚未实现）
超级人工智能（ASI）：超越人类智能的理论形态

## 机器学习基础

机器学习是 AI 的核心技术之一，它使计算机能够从数据中学习而无需显式编程。主要类型包括：

监督学习：使用标记数据训练模型，如分类和回归
无监督学习：从无标记数据中发现模式，如聚类
强化学习：通过奖励机制学习最优策略

## 深度学习

深度学习是机器学习的一个子领域，使用多层神经网络来学习数据的层次化表示。关键特点：

- 自动特征提取
- 适合处理大规模数据
- 在图像、语音、文本处理中表现优异

## 自然语言处理

自然语言处理（NLP）使计算机能够理解、解释和生成人类语言。应用包括：

机器翻译：如 Google 翻译
情感分析：分析文本中的情感倾向
聊天机器人：智能客服系统
文本生成：如 AI 写作助手

## 计算机视觉

计算机视觉使机器能够"看懂"图像和视频。主要应用：

人脸识别：安全验证、照片标记
医学影像：辅助诊断
自动驾驶：路况识别
工业检测：产品质量检查

## 人工智能的伦理挑战

隐私问题：数据收集和使用
算法偏见：训练数据中的偏见导致不公平
就业影响：自动化可能取代某些工作
责任归属：AI 决策错误的责任认定

## 未来展望

人工智能将继续在以下领域发展：

1. 更强大的通用 AI 系统
2. 人机协作的增强
3. 在医疗、教育、科研等领域的深度应用
4. 更完善的伦理和法律框架

## 总结

人工智能正在重塑我们的世界。理解 AI 的基础知识对于适应未来社会至关重要。通过持续学习和关注这一领域的发展，我们可以更好地把握机遇，应对挑战。
`;

// Style Selection
styleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        styleBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentStyle = btn.dataset.style;
        
        // Update indicator
        const commandEl = document.querySelector('.command');
        if (selectedFile) {
            commandEl.textContent = `风格已切换: ${currentStyle.toUpperCase()} | 文件: ${selectedFile.name}`;
        } else {
            commandEl.textContent = `风格已切换: ${currentStyle.toUpperCase()} | 等待文档输入...`;
        }
    });
});

// Upload Zone Events
uploadZone.addEventListener('click', () => fileInput.click());

uploadZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadZone.classList.add('dragover');
});

uploadZone.addEventListener('dragleave', () => {
    uploadZone.classList.remove('dragover');
});

uploadZone.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadZone.classList.remove('dragover');
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleFile(files[0]);
    }
});

fileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        handleFile(e.target.files[0]);
    }
});

// Demo Button
demoBtn.addEventListener('click', async () => {
    const blob = new Blob([demoContent], { type: 'text/markdown' });
    const demoFile = new File([blob], 'ai-intro-demo.md', { type: 'text/markdown' });
    handleFile(demoFile);
    
    // Auto start conversion
    setTimeout(() => {
        convertFile(demoFile);
    }, 300);
});

// Regenerate Button
regenerateBtn.addEventListener('click', () => {
    if (selectedFile) {
        convertFile(selectedFile);
    }
});

function handleFile(file) {
    const validTypes = ['.txt', '.md', '.markdown'];
    const ext = '.' + file.name.split('.').pop().toLowerCase();
    
    if (!validTypes.includes(ext) && !file.type.startsWith('text/')) {
        showError('不支持的文件格式。请上传 TXT 或 Markdown 文件');
        return;
    }
    
    selectedFile = file;
    convertBtn.disabled = false;
    
    // Update UI
    fileName.textContent = file.name;
    fileStatus.textContent = '[READY]';
    fileInfo.style.display = 'flex';
    
    // Update command line
    const commandEl = document.querySelector('.command');
    commandEl.textContent = `文件已加载: ${file.name} | 风格: ${currentStyle.toUpperCase()}`;
}

convertBtn.addEventListener('click', async () => {
    if (convertBtn.disabled || !selectedFile) return;
    
    await convertFile(selectedFile);
});

async function convertFile(file) {
    switchSection('loading');
    
    const formData = new FormData();
    formData.append('file', file);
    formData.append('style', currentStyle);
    
    try {
        const response = await fetch('/api/convert', {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error || '转换失败');
        }
        
        if (!data.slides || data.slides.length === 0) {
            throw new Error('AI 没有生成有效的幻灯片内容');
        }
        
        slidesData = data.slides;
        showPresentation();
        
    } catch (error) {
        console.error('转换失败:', error);
        showError(error.message);
    }
}

function switchSection(sectionName) {
    // Hide all sections
    uploadSection.classList.remove('active');
    loadingSection.classList.remove('active');
    errorSection.classList.remove('active');
    presentationSection.classList.remove('active');
    
    // Show target section
    switch(sectionName) {
        case 'upload':
            uploadSection.classList.add('active');
            break;
        case 'loading':
            loadingSection.classList.add('active');
            break;
        case 'error':
            errorSection.classList.add('active');
            break;
        case 'presentation':
            presentationSection.classList.add('active');
            break;
    }
}

function showPresentation() {
    switchSection('presentation');
    renderSlides();
    currentSlide = 0;
    showSlide(0);
}

function renderSlides() {
    slidesContainer.innerHTML = '';
    
    slidesData.forEach((slide, index) => {
        const slideElement = document.createElement('div');
        slideElement.className = 'slide';
        slideElement.dataset.index = index;
        
        const slideNum = String(index + 1).padStart(2, '0');
        
        let pointsHTML = '';
        if (slide.points && slide.points.length > 0) {
            pointsHTML = '<ul class="slide-points">' + 
                slide.points.map(point => `<li>${point}</li>`).join('') + 
                '</ul>';
        }
        
        let exampleHTML = '';
        if (slide.example) {
            exampleHTML = `
                <div class="slide-example">
                    <div class="slide-example-label">EXAMPLE / ANALOGY</div>
                    <div>${slide.example}</div>
                </div>
            `;
        }
        
        let summaryHTML = '';
        if (slide.summary) {
            summaryHTML = `<div class="slide-summary">${slide.summary}</div>`;
        }
        
        slideElement.innerHTML = `
            <div class="slide-content">
                <div class="slide-number">SLIDE_${slideNum}</div>
                <h2 class="slide-title">${slide.title || 'UNTITLED'}</h2>
                ${summaryHTML}
                ${pointsHTML}
                ${exampleHTML}
            </div>
        `;
        
        slidesContainer.appendChild(slideElement);
    });
    
    totalSlidesEl.textContent = String(slidesData.length).padStart(2, '0');
}

function showSlide(index) {
    const slides = document.querySelectorAll('.slide');
    
    slides.forEach((slide, i) => {
        slide.classList.remove('active');
        if (i === index) {
            slide.classList.add('active');
        }
    });
    
    // Update counter
    currentSlideEl.textContent = String(index + 1).padStart(2, '0');
    
    // Update progress
    const progress = ((index + 1) / slidesData.length) * 100;
    slideProgress.style.width = `${progress}%`;
    
    // Update side panel content
    const currentSlideData = slidesData[index];
    if (currentSlideData) {
        summaryContent.textContent = currentSlideData.summary || '// 无核心结论';
        notesContent.textContent = currentSlideData.notes || '// 无备注';
        exampleContent.textContent = currentSlideData.example || '// 无示例';
    }
    
    // Update buttons
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === slidesData.length - 1;
}

prevBtn.addEventListener('click', () => {
    if (currentSlide > 0) {
        currentSlide--;
        showSlide(currentSlide);
    }
});

nextBtn.addEventListener('click', () => {
    if (currentSlide < slidesData.length - 1) {
        currentSlide++;
        showSlide(currentSlide);
    }
});

document.addEventListener('keydown', (e) => {
    if (!presentationSection.classList.contains('active')) return;
    
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        prevBtn.click();
    } else if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        nextBtn.click();
    } else if (e.key === 'Escape') {
        if (document.fullscreenElement) {
            document.exitFullscreen();
        }
    }
});

function showError(message) {
    errorMessage.textContent = message;
    switchSection('error');
}

function resetApp() {
    selectedFile = null;
    slidesData = [];
    currentSlide = 0;
    
    // Reset UI
    convertBtn.disabled = true;
    fileInfo.style.display = 'none';
    fileName.textContent = '';
    
    const commandEl = document.querySelector('.command');
    commandEl.textContent = '等待文档输入...';
    
    fileInput.value = '';
    
    switchSection('upload');
}

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        presentationSection.requestFullscreen().catch(err => {
            console.error('全屏模式失败:', err);
        });
    } else {
        document.exitFullscreen();
    }
}

// Export JSON
function exportJSON() {
    if (!slidesData || slidesData.length === 0) return;
    
    const dataStr = JSON.stringify(slidesData, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `presentation_${new Date().getTime()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Copy Content
function copyContent() {
    if (!slidesData || slidesData.length === 0) return;
    
    const currentSlideData = slidesData[currentSlide];
    if (!currentSlideData) return;
    
    const text = `${currentSlideData.title}\n\n${currentSlideData.summary || ''}\n\n${currentSlideData.points ? currentSlideData.points.join('\n') : ''}`;
    
    navigator.clipboard.writeText(text).then(() => {
        // Show feedback
        const originalText = notesContent.textContent;
        notesContent.textContent = '[✓ 已复制到剪贴板]';
        setTimeout(() => {
            notesContent.textContent = originalText;
        }, 1500);
    }).catch(err => {
        console.error('复制失败:', err);
    });
}

// Initialize
switchSection('upload');
