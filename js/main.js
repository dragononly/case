// Tools Data Structure
const tools = [
    {
        id: 'markdown-to-word',
        title: 'Markdown 转 Word',
        description: '将 Markdown 文档快速转换为 Word 格式',
        url: 'https://case.moono.vip/converter/',
        icon: '📝',
        category: 'document'
    },
    {
        id: 'json-formatter',
        title: 'JSON 格式化',
        description: '美化和验证 JSON 数据，支持压缩和展开功能',
        url: '#',
        icon: '🔧',
        category: 'developer'
    },
    {
        id: 'image-compressor',
        title: '图片压缩',
        description: '在线压缩图片大小，保持高质量的同时减小文件体积',
        url: '#',
        icon: '🖼️',
        category: 'media'
    },
    {
        id: 'color-picker',
        title: '颜色选择器',
        description: '选择和转换颜色代码，支持 HEX、RGB、HSL 等多种格式',
        url: '#',
        icon: '🎨',
        category: 'design'
    },
    {
        id: 'qr-generator',
        title: '二维码生成',
        description: '快速生成二维码，支持文本、链接、名片等多种类型',
        url: '#',
        icon: '📱',
        category: 'utility'
    },
    {
        id: 'text-diff',
        title: '文档抽取',
        description: '通用文档抽取，可以通过大模型',
        url: 'https://case.moono.vip/docreade',
        icon: '📄',
        category: 'developer'
    }
];


// Function to create a tool card element
function createToolCard(tool) {
    const card = document.createElement('article');
    card.className = 'tool-card';
    card.setAttribute('data-tool-id', tool.id);

    card.innerHTML = `
        <div class="tool-icon">${tool.icon}</div>
        <h3 class="tool-title">${tool.title}</h3>
        <p class="tool-description">${tool.description}</p>
        <a href="${tool.url}" class="tool-link">使用工具</a>
    `;

    // Add click handler for the entire card
    card.addEventListener('click', (e) => {
        // If clicking on the link, let it handle navigation
        if (e.target.classList.contains('tool-link')) {
            return;
        }
        // Otherwise, navigate when clicking anywhere on the card
        window.location.href = tool.url;
    });

    return card;
}

// Function to render all tools
function renderTools() {
    const container = document.getElementById('toolsContainer');

    if (!container) {
        console.error('Tools container not found');
        return;
    }

    // Clear existing content
    container.innerHTML = '';

    // Create and append tool cards with stagger animation
    tools.forEach((tool, index) => {
        const card = createToolCard(tool);
        card.style.opacity = '0';
        card.style.animation = `fadeInUp 0.6s ease forwards ${index * 0.1}s`;
        container.appendChild(card);
    });
}

// Initialize on DOM content loaded
document.addEventListener('DOMContentLoaded', renderTools);
