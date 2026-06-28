/**

 * AI Smart Bus Ventilation System - Core Logic Engine (App.js)

 * Architecture: Website Initialization -> Loading -> Nav -> Dashboard Simulator -> Animations

 */



document.addEventListener('DOMContentLoaded', () => {

    AppEngine.init();

});



const AppEngine = {

    // 全域狀態機

    state: {

        currentPage: 'index',

        telemetry: {

            passenger: 42,

            temperature: 25.4,

            humidity: 58,

            eco2: 465,

            tvoc: 120,

            fanSpeed: 80

        }

    },



    // ==========================================================================

    // 1. WEBSITE INITIALIZATION（頁面初始化路由判斷）

    // ==========================================================================

    init() {

        this.detectPage();

        this.initLoadingSystem();

        this.initNavigation();

        this.initScrollAndCardEffects();

        this.initButtonEffects();

        this.initBackToTop();



        // 依據頁面分流啟動核心重器

        if (this.state.currentPage === 'system') {

            this.initDashboardSimulator();

            this.initAICameraAnimation();

            this.initSensorAnimation();

        }

        

        console.log(`%c[AI SMART BUS ENGINE] // Page '${this.state.currentPage}' initialized successfully.`, "color: #00f0ff; font-weight: bold;");

    },



    detectPage() {

        const path = window.location.pathname;

        if (path.includes('system.html') || document.getElementById('system-dashboard')) {

            this.state.currentPage = 'system';

        } else if (path.includes('about.html')) {

            this.state.currentPage = 'about';

        } else {

            this.state.currentPage = 'index';

        }

    },



    // ==========================================================================

    // 2. LOADING SYSTEM（迎賓緩衝控制）

    // ==========================================================================

    initLoadingSystem() {

        const loader = document.getElementById('loading-screen');

        if (loader) {

            // 確保進度條平滑拉滿後淡出

            setTimeout(() => {

                loader.classList.add('fade-out');

                // 觸發頁面進場動畫

                document.body.classList.add('page-entered');

            }, 1200);

        }

    },



    // ==========================================================================

    // 3. NAVIGATION（全導航交互與黏性頂欄）

    // ==========================================================================

    initNavigation() {

        const nav = document.querySelector('.sticky-nav');

        if (!nav) return;



        // Sticky Navbar 滾動偵測

        window.addEventListener('scroll', () => {

            if (window.scrollY > 50) {

                nav.style.boxShadow = '0 10px 30px rgba(0, 240, 255, 0.05)';

                nav.style.background = 'rgba(2, 2, 8, 0.85)';

            } else {

                nav.style.boxShadow = 'none';

                nav.style.background = 'rgba(0, 0, 0, 0.6)';

            }

            this.updateActiveMenu();

        });

    },



    updateActiveMenu() {

        if (this.state.currentPage !== 'index') return;

        const sections = document.querySelectorAll('section[id]');

        const scrollY = window.pageYOffset;



        sections.forEach(current => {

            const sectionHeight = current.offsetHeight;

            const sectionTop = current.offsetTop - 100;

            const sectionId = current.getAttribute('id');

            const navLink = document.querySelector(`.nav-link[href*=${sectionId}]`);



            if (navLink) {

                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {

                    navLink.style.color = '#00f0ff';

                    navLink.style.textShadow = '0 0 8px #00f0ff';

                } else {

                    navLink.style.color = '#9ca3af';

                    navLink.style.textShadow = 'none';

                }

            }

        });

    },



    // ==========================================================================

    // 5. ANIMATIONS & HOVER EFFECTS（滾動與卡片動態補丁）

    // ==========================================================================

    initScrollAndCardEffects() {

        // 利用 IntersectionObserver 實現現代化滾動進場特效

        const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };

        const scrollObserver = new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = '1';

                    entry.target.style.transform = 'translateY(0)';

                    scrollObserver.unobserve(entry.target);

                }

            });

        }, observerOptions);



        // 綁定所有卡片組

        const targets = document.querySelectorAll('.hardware-card, .advantage-grid-card, .problem-card');

        targets.forEach(el => {

            el.style.opacity = '0';

            el.style.transform = 'translateY(20px)';

            el.style.transition = 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)';

            scrollObserver.observe(el);

        });

    },



    // ==========================================================================

    // 6. DASHBOARD CONTROL LOOP（智慧車載環境閉環模擬引擎）

    // ==========================================================================

    initDashboardSimulator() {

        const metricsPanel = document.getElementById('panel-metrics');

        if (!metricsPanel) return;



        // 每 2.5 秒高頻更新環境指標，模擬真實感應器數據流（Telemetry Data Stream）

        setInterval(() => {

            // 1. 模擬環境微幅隨機飄移

            this.state.telemetry.temperature += (Math.random() - 0.5) * 0.2;

            this.state.telemetry.humidity += Math.floor((Math.random() - 0.5) * 2);

            this.state.telemetry.eco2 += Math.floor((Math.random() - 0.5) * 15);

            this.state.telemetry.tvoc += Math.floor((Math.random() - 0.5) * 5);



            // 2. 偶爾發生乘客上下車行為

            if (Math.random() > 0.8) {

                this.state.telemetry.passenger += Math.random() > 0.5 ? 1 : -1;

                if (this.state.telemetry.passenger < 5) this.state.telemetry.passenger = 12;

            }



            // 🎯 核心智控演算法邏輯：PWM風扇風速根據 [乘客數 + 二氧化碳濃度] 進行變頻演算

            let targetFanSpeed = 30; // 基礎風速

            if (this.state.telemetry.passenger > 30 || this.state.telemetry.eco2 > 480) {

                targetFanSpeed = 85;  // 高峰重載

            } else if (this.state.telemetry.passenger > 15 || this.state.telemetry.eco2 > 450) {

                targetFanSpeed = 60;  // 中度調節

            } else {

                targetFanSpeed = 40;  // 綠色節能

            }

            

            // 平滑過渡風速數值

            this.state.telemetry.fanSpeed = Math.floor(this.state.telemetry.fanSpeed * 0.7 + targetFanSpeed * 0.3);



            // 3. 渲染至 DOM 節點 (帶有滾動數字動畫優化)

            this.renderTelemetryUI();

        }, 2500);

    },



    renderTelemetryUI() {

        const updateText = (selector, val, unit = '') => {

            const el = document.querySelector(selector);

            if (el) el.innerHTML = `${val} <span class="text-xs text-gray-600 font-normal">${unit}</span>`;

        };



        const t = this.state.telemetry;

        updateText('#panel-metrics div:nth-child(1) .font-black', t.passenger, 'PPL');

        updateText('#panel-metrics div:nth-child(2) .font-black', t.temperature.toFixed(1), '°C');

        updateText('#panel-metrics div:nth-child(3) .font-black', t.humidity, '%');

        updateText('#panel-metrics div:nth-child(4) .font-black', t.eco2, 'PPM');

        updateText('#panel-metrics div:nth-child(5) .font-black', t.tvoc, 'PPB');

        

        // 更新風扇 PWM 變頻顯示

        const fanEl = document.querySelector('#panel-metrics div:nth-child(6) .font-black');

        if (fanEl) fanEl.innerHTML = `${t.fanSpeed} <span class="text-xs font-normal">%</span>`;



        // 根據風速動態調整 AI 狀態面板文字

        const statusTextEl = document.querySelector('#panel-metrics div:nth-child(7) .text-white');

        if (statusTextEl) {

            if (t.fanSpeed >= 75) {

                statusTextEl.textContent = "VENTILATION ACTIVE // HIGH OCCUPANCY MODE 🚨";

                statusTextEl.className = "text-xs font-bold text-red-400 truncate block mt-1 animate-pulse";

            } else if (t.fanSpeed >= 55) {

                statusTextEl.textContent = "DYNAMIC BALANCE // ECO INTELLIGENT REGULATION 🍃";

                statusTextEl.className = "text-xs font-bold text-[#00ffa3] truncate block mt-1";

            } else {

                statusTextEl.textContent = "STANDBY OPTIMIZED // LOW LOAD ENERGY SAVING 🔋";

                statusTextEl.className = "text-xs font-bold text-gray-400 truncate block mt-1";

            }

        }

    },



    // ==========================================================================

    // 7. SUBSYSTEM INTERACTION（AI 視覺追蹤與傳感器特效）

    // ==========================================================================

    initAICameraAnimation() {

        const aiBox = document.querySelector('.radar-scan-effect');

        if (!aiBox) return;



        // 模擬 YOLO 識別置信度（Confidence Score）在畫面上跳動

        const fpsBadge = aiBox.querySelector('.animate-pulse');

        const trackBadge = aiBox.querySelector('.inline-block');



        setInterval(() => {

            const mockFps = Math.floor(45 + Math.random() * 5);

            const mockConf = (95 + Math.random() * 4.8).toFixed(1);

            

            if (fpsBadge) fpsBadge.textContent = `FPS: ${mockFps}`;

            if (trackBadge) trackBadge.textContent = `Head_Track: ${mockConf}%`;

        }, 1800);

    },



    initSensorAnimation() {

        // 傳感器卡片點擊時會激發波紋邊框高亮

        const sensorCards = document.querySelectorAll('#panel-sensors .solution-step');

        sensorCards.forEach(card => {

            card.addEventListener('click', () => {

                card.style.borderColor = '#a855f7';

                card.style.boxShadow = '0 0 15px rgba(168, 85, 247, 0.2)';

                setTimeout(() => {

                    card.style.borderColor = 'rgba(255, 255, 255, 0.05)';

                    card.style.boxShadow = 'none';

                }, 1000);

            });

        });

    },



    // ==========================================================================

    // 8. UTILITY UTILS（按鈕與輔助小部件）

    // ==========================================================================

    initButtonEffects() {

        const btns = document.querySelectorAll('.portal-card, .hero-btn-primary');

        btns.forEach(btn => {

            btn.addEventListener('mouseenter', () => {

                btn.style.transform = 'scale(1.02)';

            });

            btn.addEventListener('mouseleave', () => {

                btn.style.transform = 'scale(1)';

            });

        });

    },



    initBackToTop() {

        // 自動動態插入「返回頂部」按鈕

        if (this.state.currentPage !== 'index') return;

        const bttBtn = document.createElement('button');

        bttBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';

        bttBtn.className = "fixed bottom-6 right-6 w-10 h-10 glassmorphism rounded-xl border border-white/10 text-white text-xs opacity-0 translate-y-5 transition-all duration-300 z-50 flex items-center justify-center hover:text-[#00f0ff] hover:border-[#00f0ff]/50";

        document.body.appendChild(bttBtn);



        window.addEventListener('scroll', () => {

            if (window.scrollY > 400) {

                bttBtn.style.opacity = '1';

                bttBtn.style.translateY = '0px';

            } else {

                bttBtn.style.opacity = '0';

                bttBtn.style.translateY = '20px';

            }

        });



        bttBtn.addEventListener('click', () => {

            window.scrollTo({ top: 0, behavior: 'smooth' });

        });

    }

};



