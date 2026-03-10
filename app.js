// 旅行记录APP - 主JavaScript文件

// 页面切换功能
class PageManager {
    constructor() {
        this.pages = document.querySelectorAll('.page-content');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.currentPage = 'dashboard';
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.switchPage('dashboard');
    }

    setupEventListeners() {
        // 导航链接点击事件
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const pageId = link.getAttribute('data-page');
                this.switchPage(pageId);
                this.closeMobileMenu();
            });
        });

        // 用户菜单切换
        const userMenuBtn = document.getElementById('user-menu');
        const dropdownMenu = document.getElementById('dropdown-menu');

        if (userMenuBtn && dropdownMenu) {
            userMenuBtn.addEventListener('click', () => {
                dropdownMenu.classList.toggle('hidden');
            });

            // 点击外部关闭下拉菜单
            document.addEventListener('click', (event) => {
                if (!userMenuBtn.contains(event.target) && !dropdownMenu.contains(event.target)) {
                    dropdownMenu.classList.add('hidden');
                }
            });
        }

        // 移动端菜单切换
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');

        if (mobileMenuBtn && mobileMenu) {
            mobileMenuBtn.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
            });
        }

        // 快速操作按钮
        document.querySelectorAll('.bg-blue-50, .bg-green-50, .bg-purple-50, .bg-yellow-50').forEach(button => {
            button.addEventListener('click', () => {
                const buttonText = button.querySelector('span').textContent;
                let pageId = 'dashboard';

                if (buttonText.includes('地图')) pageId = 'map';
                else if (buttonText.includes('规划')) pageId = 'plan';
                else if (buttonText.includes('美食')) pageId = 'food';

                this.switchPage(pageId);
            });
        });
    }

    switchPage(pageId) {
        // 隐藏所有页面
        this.pages.forEach(page => {
            page.classList.remove('active');
        });

        // 显示目标页面
        const targetPage = document.getElementById(`${pageId}-page`);
        if (targetPage) {
            targetPage.classList.add('active');
        }

        // 更新导航激活状态
        this.navLinks.forEach(link => {
            link.classList.remove('active-nav');
            if (link.getAttribute('data-page') === pageId) {
                link.classList.add('active-nav');
            }
        });

        // 更新页面标题
        const pageTitles = {
            'dashboard': '仪表盘',
            'map': '世界地图',
            'plan': '旅行规划',
            'tickets': '票务比价',
            'food': '美食发现',
            'profile': '个人中心',
            'settings': '设置'
        };

        if (pageTitles[pageId]) {
            document.title = `${pageTitles[pageId]} - 世界这本书你翻到了第几页`;
        }

        this.currentPage = pageId;
    }

    closeMobileMenu() {
        const mobileMenu = document.getElementById('mobile-menu');
        if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
        }
    }
}

// 表单处理
class FormHandler {
    constructor() {
        this.initForms();
    }

    initForms() {
        // 旅行规划表单
        const planForm = document.getElementById('plan-form');
        if (planForm) {
            const generateBtn = planForm.querySelector('button[type="button"]');
            if (generateBtn) {
                generateBtn.addEventListener('click', () => {
                    this.generateTravelPlan();
                });
            }
        }

        // 个人资料表单
        const profileForm = document.querySelector('form');
        if (profileForm && profileForm.contains(document.querySelector('input[value="旅行者"]'))) {
            const saveBtn = profileForm.querySelector('button[type="button"]');
            if (saveBtn) {
                saveBtn.addEventListener('click', () => {
                    this.showNotification('个人资料已保存！', 'success');
                });
            }
        }
    }

    generateTravelPlan() {
        // 模拟AI生成行程
        const destination = document.querySelector('input[placeholder="例如：日本东京"]')?.value || '日本东京';
        const days = document.querySelector('select')?.value || '7天';

        this.showNotification(`正在为 ${destination} 生成${days}的AI旅行计划...`, 'info');

        // 模拟延迟后显示成功
        setTimeout(() => {
            this.showNotification('旅行计划生成成功！', 'success');
        }, 1500);
    }

    showNotification(message, type = 'info') {
        // 创建通知元素
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 ${
            type === 'success' ? 'bg-green-500' :
            type === 'error' ? 'bg-red-500' : 'bg-blue-500'
        } text-white`;
        notification.textContent = message;

        document.body.appendChild(notification);

        // 3秒后移除通知
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
}

// 数据模拟
class DataSimulator {
    constructor() {
        this.travelStats = {
            countries: 12,
            cities: 47,
            photos: 1248,
            upcomingTrips: 3
        };
    }

    updateStats() {
        // 更新统计卡片
        document.querySelectorAll('.stat-card').forEach((card, index) => {
            const valueElement = card.querySelector('.text-2xl');
            if (valueElement) {
                const stats = Object.values(this.travelStats);
                if (stats[index] !== undefined) {
                    valueElement.textContent = stats[index];
                }
            }
        });
    }

    simulateFlightSearch() {
        // 模拟航班搜索
        const searchBtn = document.querySelector('#tickets-page button.bg-blue-600');
        if (searchBtn) {
            searchBtn.addEventListener('click', () => {
                const from = document.querySelector('input[placeholder="城市或机场"]')?.value;
                const to = document.querySelectorAll('input[placeholder="城市或机场"]')[1]?.value;

                if (from && to) {
                    this.showNotification(`正在搜索从 ${from} 到 ${to} 的航班...`, 'info');
                }
            });
        }
    }
}

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    const pageManager = new PageManager();
    const formHandler = new FormHandler();
    const dataSimulator = new DataSimulator();

    dataSimulator.updateStats();
    dataSimulator.simulateFlightSearch();

    console.log('旅行记录APP已初始化！');
});

// 工具函数
const Utils = {
    formatDate(date) {
        return new Date(date).toLocaleDateString('zh-CN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    },

    formatCurrency(amount, currency = 'CNY') {
        const formatter = new Intl.NumberFormat('zh-CN', {
            style: 'currency',
            currency: currency
        });
        return formatter.format(amount);
    },

    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
};