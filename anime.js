/**

 * ==========================================================================

 * AI Smart Bus Ventilation System - Advanced Animation Engine

 * Architecture: Centralized requestAnimationFrame Control Loop

 * ==========================================================================

 */



document.addEventListener("DOMContentLoaded", () => {

    // 全域動畫狀態矩陣 (Global State Matrix)

    const AnimationEngine = {

        tick: 0,

        particles: [],

        binaryDrops: [],

        fanAngle: 0,

        radarAngle: 0,

        elementsToScroll: [],

        canvas: null,

        ctx: null,

    };



    // ─── 1. WEBSITE ANIMATION INITIALIZATION ───

    function init() {

        setupLoadingAnimation();

        setupScrollAnimation();

        setupBackgroundCanvas();

        setupCardAndButtonEffects();

        setupDashboardCounters();

        

        // 啟動主渲染循環

        setupAnimationLoop();

    }



    // ─── 2. LOADING ANIMATION (迎賓進度控制) ───

    function setupLoadingAnimation() {

        const progress = document.querySelector('.loading-bar-progress');

        const text = document.querySelector('.loading-text');

        const screen = document.getElementById('loading-screen');

        

        if (!screen) return;



        let percent = 0;

        const statusTexts = [

            "CONNECTING ESP32 MESH...",

            "INITIALIZING K230 KPU CORE...",

            "CALIBRATING SGP30 MOX SENSORS...",

            "DATASTREAM RECOVERY SUCCESSFUL"

        ];



        const interval = setInterval(() => {

            percent += Math.floor(Math.random() * 5) + 2;

            if (percent >= 100) {

                percent = 100;

                clearInterval(interval);

                

                // 觸發淡出與釋放記憶體

                setTimeout(() => {

                    screen.classList.add('fade-out');

                }, 400);

            }

            

            if (progress) progress.style.width = `${percent}%`;

            if (text) {

                const textIndex = Math.min(Math.floor(percent / 25), statusTexts.length - 1);

                text.innerText = `// ${statusTexts[textIndex]} [${percent}%]`;

            }

        }, 40);

    }



    // ─── 3. BACKGROUND CANVAS ANIMATION (粒子/雷達/掃描線/雨滴多合一引擎) ───

    function setupBackgroundCanvas() {

        const bgContainer = document.querySelector('.cyber-bg');

        if (!bgContainer) return;



        // 動態注入 HTML5 Canvas，不影響現有 HTML 佈局

        const canvas = document.createElement('canvas');

        canvas.style.position = 'absolute';

        canvas.style.inset = '0';

        canvas.style.pointerEvents = 'none';

        canvas.style.zIndex = '1';

        bgContainer.appendChild(canvas);



        AnimationEngine.canvas = canvas;

        AnimationEngine.ctx = canvas.getContext('2d');



        const resize = () => {

            canvas.width = window.innerWidth;

            canvas.height = window.innerHeight;

        };

        window.addEventListener('resize', resize);

        resize();



        // 3.1 粒子初始化 (Ambient Particles)

        for (let i = 0; i < 40; i++) {

            AnimationEngine.particles.push({

                x: Math.random() * canvas.width,

                y: Math.random() * canvas.height,

                radius: Math.random() * 1.5 + 0.5,

                vx: (Math.random() - 0.5) * 0.3,

                vy: (Math.random() - 0.5) * 0.3,

                alpha: Math.random() * 0.5 + 0.2

            });

        }



        // 3.2 數位雨初始化 (Binary Rain System)

        const columns = Math.floor(canvas.width / 20);

        for (let i = 0; i < columns; i++) {

            AnimationEngine.binaryDrops[i] = Math.random() * -100;

        }

    }



    function drawBackgroundMatrix() {

        const { canvas, ctx, particles, binaryDrops, tick } = AnimationEngine;

        if (!canvas || !ctx) return;



        ctx.clearRect(0, 0, canvas.width, canvas.height);



        // A. 繪製微光環境粒子 (Ambient Glow Particles)

        particles.forEach(p => {

            p.x += p.vx;

            p.y += p.vy;



            if (p.x < 0 || p.x > canvas.width) p.vx *= -1;

            if (p.y < 0 || p.y > canvas.height) p.vy *= -1;



            ctx.beginPath();

            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

            ctx.fillStyle = `rgba(0, 240, 255, ${p.alpha})`;

            ctx.fill();

        });



        // B. 繪製 AI 邊緣端二進制數據流 (Binary Matrix Drops)

        // 僅在控制台或特定寬度開啟，避免太過雜亂

        if (window.location.pathname.includes('system.html') && tick % 2 === 0) {

            ctx.font = '9px monospace';

            ctx.fillStyle = 'rgba(0, 255, 163, 0.08)';

            binaryDrops.forEach((y, x) => {

                const text = Math.random() > 0.5 ? "1" : "0";

                ctx.fillText(text, x * 20, y);

                

                if (y > canvas.height && Math.random() > 0.975) {

                    binaryDrops[x] = 0;

                } else {

                    binaryDrops[x] = y + 12;

                }

            });

        }

    }



    // ─── 4. HERO ANIMATION (主視角動態浮動) ───

    // 已由 style.css 中 .hero-title 及 .typing-effect 接管配合，

    // JS 端主要進行動態滑鼠微差（Parallax）反饋：

    document.addEventListener("mousemove", (e) => {

        const title = document.querySelector(".hero-title");

        if (title) {

            const x = (window.innerWidth / 2 - e.clientX) / 70;

            const y = (window.innerHeight / 2 - e.clientY) / 70;

            title.style.transform = `translateX(${x}px) translateY(${y}px)`;

        }

    });



    // ─── 5. SCROLL ANIMATION (高精密交會偵測 Reveal) ───

    function setupScrollAnimation() {

        // 自動為 HTML 中對應的區塊加入隱藏 class 準備淡入

        const sections = document.querySelectorAll('section, .hardware-card, .advantage-grid-card');

        

        const observerOptions = {

            root: null,

            threshold: 0.12,

            rootMargin: "0px 0px -40px 0px"

        };



        const scrollObserver = new IntersectionObserver((entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    // 根據元素類型賦予不同的方向爆發

                    if (entry.target.tagName === 'SECTION') {

                        entry.target.style.opacity = '1';

                        entry.target.style.transform = 'translateY(0)';

                    } else {

                        entry.target.style.opacity = '1';

                        entry.target.style.transform = 'scale(1) translateY(0)';

                    }

                    scrollObserver.unobserve(entry.target);

                }

            });

        }, observerOptions);



        sections.forEach(sec => {

            sec.style.opacity = '0';

            sec.style.transform = 'translateY(30px)';

            sec.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)';

            scrollObserver.observe(sec);

        });

    }



    // ─── 6. CARD & BUTTON ANIMATION (磁性邊框與漣漪) ───

    function setupCardAndButtonEffects() {

        const cards = document.querySelectorAll('.glassmorphism, .hardware-card');

        

        cards.forEach(card => {

            card.addEventListener('mousemove', (e) => {

                const rect = card.getBoundingClientRect();

                const x = e.clientX - rect.left;

                const y = e.clientY - rect.top;

                // 建立動態極光跟隨邊框特效

                card.style.backgroundImage = `radial-gradient(circle 120px at ${x}px ${y}px, rgba(0, 240, 255, 0.08), transparent)`;

            });



            card.addEventListener('mouseleave', () => {

                card.style.backgroundImage = 'none';

            });

        });



        // 按鈕點擊量子漣漪波 (Quantum Ripple)

        const buttons = document.querySelectorAll('.portal-card, .hero-btn-primary');

        buttons.forEach(btn => {

            btn.addEventListener('click', function(e) {

                const circle = document.createElement('span');

                const diameter = Math.max(this.clientWidth, this.clientHeight);

                const radius = diameter / 2;

                

                circle.style.width = circle.style.height = `${diameter}px`;

                circle.style.left = `${e.clientX - this.getBoundingClientRect().left - radius}px`;

                circle.style.top = `${e.clientY - this.getBoundingClientRect().top - radius}px`;

                circle.style.position = 'absolute';

                circle.style.borderRadius = '50%';

                circle.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';

                circle.style.transform = 'scale(0)';

                circle.style.animation = 'ripple 0.4s linear';

                circle.style.pointerEvents = 'none';

                

                this.style.position = 'relative';

                this.style.overflow = 'hidden';

                this.appendChild(circle);

                

                setTimeout(() => circle.remove(), 400);

            });

        });

    }



    // ─── 7. DASHBOARD & SENSOR ANIMATION (數字滾動計數器) ───

    function setupDashboardCounters() {

        const metrics = document.querySelectorAll('#panel-metrics span.font-black');

        if (metrics.length === 0) return;



        metrics.forEach(metric => {

            const rawText = metric.innerText;

            const targetNum = parseFloat(rawText);

            if (isNaN(targetNum)) return;



            const isFloat = rawText.includes('.');

            let currentNum = 0;

            const duration = 1500; // 1.5 秒滾動時間

            const steps = 60;

            const increment = targetNum / steps;

            let step = 0;



            const counterInterval = setInterval(() => {

                currentNum += increment;

                step++;

                

                if (step >= steps) {

                    metric.childNodes[0].textContent = targetNum + " ";

                    clearInterval(counterInterval);

                } else {

                    metric.childNodes[0].textContent = (isFloat ? currentNum.toFixed(1) : Math.floor(currentNum)) + " ";

                }

            }, duration / steps);

        });

    }



    // ─── 8. AIR FLOW & HARDWARE DRIVER (氣流物理模擬) ───

    function updateHardwareAndAirflows() {

        // A. 模擬驅動控制台的 PWM 變頻風扇

        AnimationEngine.fanAngle += 8.5; // 控制風扇旋轉速率

        const fanIcon = document.querySelector('.fa-fan');

        if (fanIcon) {

            fanIcon.style.transform = `rotate(${AnimationEngine.fanAngle}deg)`;

        }



        // B. 模擬智慧雷達掃描線進度

        AnimationEngine.radarAngle += 1;

        const radarMarker = document.querySelector('.radar-scan-effect');

        if (radarMarker && AnimationEngine.tick % 60 === 0) {

            // 每秒高頻模擬一次溫濕度微小飄移反饋（Data Pulse）

            const tempNode = document.querySelector('.text-orange-400');

            if (tempNode && Math.random() > 0.5) {

                const currentTemp = (25.0 + Math.random() * 0.8).toFixed(1);

                tempNode.childNodes[0].textContent = currentTemp + " ";

            }

        }

    }



    // ─── 9. CENTRALIZED ANIMATION LOOP (中央調度死循環) ───

    function setupAnimationLoop() {

        AnimationEngine.tick++;



        // 執行畫布刷新

        drawBackgroundMatrix();

        

        // 執行硬體調速與氣流更新

        updateHardwareAndAirflows();



        // 核心迴圈回調

        requestAnimationFrame(setupAnimationLoop);

    }



    // 啟動引擎

    init();

});



// 注入漣漪效果樣式至 Document Head 內

const style = document.createElement('style');

style.innerHTML = `

@keyframes ripple {

    to { transform: scale(4); opacity: 0; }

}

`;

document.head.appendChild(style);



