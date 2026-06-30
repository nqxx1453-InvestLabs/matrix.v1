// Mobile-First Algeni Staking & Financial Freedom Simulation Logic v1.0

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Global Matrix Background Animation ---
    const globalMatrixCanvas = document.getElementById('global-matrix-canvas');
    const gmCtx = globalMatrixCanvas.getContext('2d');
    
    const resizeGlobalMatrixCanvas = () => {
        globalMatrixCanvas.width = window.innerWidth;
        globalMatrixCanvas.height = window.innerHeight;
    };
    
    resizeGlobalMatrixCanvas();
    window.addEventListener('resize', resizeGlobalMatrixCanvas);
    
    const globalChars = "010101Φ";
    const globalFontSize = 14;
    let globalColumns = Math.floor(globalMatrixCanvas.width / globalFontSize);
    let globalDrops = Array(globalColumns).fill(1);
    
    const drawGlobalMatrix = () => {
        gmCtx.fillStyle = "rgba(2, 3, 5, 0.05)"; // Dark trail
        gmCtx.fillRect(0, 0, globalMatrixCanvas.width, globalMatrixCanvas.height);
        
        for (let i = 0; i < globalDrops.length; i++) {
            const char = globalChars.charAt(Math.floor(Math.random() * globalChars.length));
            
            // Extremely subtle opacity to avoid interfering with readability
            if (char === 'Φ') {
                gmCtx.fillStyle = "rgba(229, 193, 88, 0.04)";
            } else {
                gmCtx.fillStyle = "rgba(16, 185, 129, 0.025)";
            }
            
            gmCtx.font = globalFontSize + "px 'Fira Code', monospace";
            gmCtx.fillText(char, i * globalFontSize, globalDrops[i] * globalFontSize);
            
            if (globalDrops[i] * globalFontSize > globalMatrixCanvas.height && Math.random() > 0.975) {
                globalDrops[i] = 0;
            }
            globalDrops[i]++;
        }
    };
    
    setInterval(drawGlobalMatrix, 50);

    // --- 2. Local Trading Desk Matrix Animation ---
    const localMatrixCanvas = document.getElementById('matrix-canvas');
    const lmCtx = localMatrixCanvas.getContext('2d');
    
    const resizeLocalMatrixCanvas = () => {
        localMatrixCanvas.width = localMatrixCanvas.parentElement.clientWidth;
        localMatrixCanvas.height = localMatrixCanvas.parentElement.clientHeight;
    };
    
    resizeLocalMatrixCanvas();
    window.addEventListener('resize', resizeLocalMatrixCanvas);
    
    const localChars = "0123456789ABCDEFΦ";
    const localFontSize = 11;
    let localColumns = Math.floor(localMatrixCanvas.width / localFontSize);
    let localDrops = Array(localColumns).fill(1);
    
    const drawLocalMatrix = () => {
        lmCtx.fillStyle = "rgba(0, 0, 0, 0.06)";
        lmCtx.fillRect(0, 0, localMatrixCanvas.width, localMatrixCanvas.height);
        
        for (let i = 0; i < localDrops.length; i++) {
            const char = localChars.charAt(Math.floor(Math.random() * localChars.length));
            
            if (char === 'Φ') {
                lmCtx.fillStyle = "#e5c158";
            } else {
                lmCtx.fillStyle = "rgba(16, 185, 129, 0.7)";
            }
            
            lmCtx.font = localFontSize + "px 'Fira Code', monospace";
            lmCtx.fillText(char, i * localFontSize, localDrops[i] * localFontSize);
            
            if (localDrops[i] * localFontSize > localMatrixCanvas.height && Math.random() > 0.97) {
                localDrops[i] = 0;
            }
            localDrops[i]++;
        }
    };
    
    setInterval(drawLocalMatrix, 40);

    // --- 3. Mobile Navigation Menu Overlay ---
    const navToggleBtn = document.getElementById('nav-toggle-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    navToggleBtn.addEventListener('click', () => {
        navToggleBtn.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        
        // Prevent body scroll when menu is active
        if (mobileMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });
    
    // Close menu when clicking navigation links
    document.querySelectorAll('.m-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navToggleBtn.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // --- 4. Simulation State Variables ---
    let simInterval = null;
    let isSimulating = false;
    let currentDay = 0;
    
    let initialStake = 10000;
    let currentStake = 10000;
    let currentBankTRY = 10000;
    let currentBankUSD = 10000;
    
    let totalEarned = 0;
    let selectedCap = 1.618;
    let selectedTierName = "365 Gün Lock-up";
    let selectedMarket = "stable"; // bear, stable, bull
    let compoundFrequency = "daily"; // none, daily, weekly
    let totalDays = 60;
    
    const baseFloor = 0.100;
    const commissionRate = 0.10; // 10%
    const bankTRYRate = 0.45; // 45% APR
    const bankUSDRate = 0.03; // 3% APR
    
    let dailyRatesList = [];
    
    let chartData = {
        labels: [0],
        datasets: [
            {
                label: 'Algeni Stake (ALG)',
                data: [10000],
                borderColor: '#e5c158',
                backgroundColor: 'rgba(229, 193, 88, 0.02)',
                borderWidth: 2,
                fill: true,
                tension: 0.25,
                pointRadius: 0
            },
            {
                label: 'Banka TRY (%45)',
                data: [10000],
                borderColor: '#94a3b8',
                borderWidth: 1.5,
                borderDash: [3, 3],
                fill: false,
                tension: 0.1,
                pointRadius: 0
            },
            {
                label: 'Banka USD (%3)',
                data: [10000],
                borderColor: '#38bdf8',
                borderWidth: 1.5,
                borderDash: [2, 2],
                fill: false,
                tension: 0.1,
                pointRadius: 0
            }
        ]
    };

    // --- 5. DOM Elements ---
    const paramStakeAmount = document.getElementById('param-stake-amount');
    const valStakeAmount = document.getElementById('val-stake-amount');
    const tierButtons = document.querySelectorAll('.tier-btn');
    const marketButtons = document.querySelectorAll('.market-btn');
    const paramCompound = document.getElementById('param-compound');
    const paramDuration = document.getElementById('param-duration');
    const valDuration = document.getElementById('val-duration');
    
    const btnRun = document.getElementById('btn-run');
    const btnReset = document.getElementById('btn-reset');
    
    const simStatus = document.getElementById('sim-status');
    const simCurrentDay = document.getElementById('sim-current-day');
    const simTotalDays = document.getElementById('sim-total-days');
    
    // Metrics
    const metricBalance = document.getElementById('metric-balance');
    const metricEarned = document.getElementById('metric-earned');
    const metricBankTRY = document.getElementById('metric-bank-try');
    const metricBankTRYEarned = document.getElementById('metric-bank-try-earned');
    const metricBankUSD = document.getElementById('metric-bank-usd');
    const metricBankUSDEarned = document.getElementById('metric-bank-usd-earned');
    const metricMultiplier = document.getElementById('metric-multiplier');
    
    // Tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    // Ledger & Milestones
    const ledgerBody = document.getElementById('ledger-body');
    const milestonesContainer = document.getElementById('milestones-container');
    
    // Terminal & Trade Logs
    const terminalLogs = document.getElementById('terminal-logs');
    const tradeLogs = document.getElementById('trade-logs');
    
    // Hero stats
    const heroTokenPrice = document.getElementById('hero-token-price');
    const heroTotalStaked = document.getElementById('hero-total-staked');
    const heroAvgApy = document.getElementById('hero-avg-apy');
    const motOps = document.getElementById('mot-ops');

    // --- 6. Chart Setup ---
    const ctxChart = document.getElementById('simChart').getContext('2d');
    const simChart = new Chart(ctxChart, {
        type: 'line',
        data: chartData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    labels: { color: '#5e6b7e', font: { family: 'Space Grotesk', size: 9 } }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: '#020305',
                    borderColor: 'rgba(229, 193, 88, 0.15)',
                    borderWidth: 1
                }
            },
            scales: {
                x: { grid: { color: 'rgba(255, 255, 255, 0.015)' }, ticks: { color: '#5e6b7e', font: { family: 'Space Grotesk', size: 9 } } },
                y: { grid: { color: 'rgba(255, 255, 255, 0.015)' }, ticks: { color: '#5e6b7e', font: { family: 'Space Grotesk', size: 9 } } }
            }
        }
    });

    // --- 7. Formatting Helpers ---
    const formatALG = (num) => num.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ALG';
    const formatTRY = (num) => num.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ₺';
    const formatUSD = (num) => '$' + num.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const formatPercent = (num) => `%${num.toFixed(3)}`;

    const addLog = (text, type = 'tx-log') => {
        const logLine = document.createElement('div');
        logLine.className = `log-line ${type}`;
        const now = new Date();
        const timeStr = now.toTimeString().split(' ')[0];
        logLine.innerHTML = `[${timeStr}] ${text}`;
        terminalLogs.appendChild(logLine);
        terminalLogs.scrollTop = terminalLogs.scrollHeight;
    };

    const highlightContractLine = (lineNum) => {
        document.querySelectorAll('.c-line').forEach(el => el.classList.remove('highlight-line'));
        const lineEl = document.getElementById(`cl-${lineNum}`);
        if (lineEl) lineEl.classList.add('highlight-line');
    };

    // --- 8. Dynamic Valuation Milestones ---
    const generateMilestones = () => {
        milestonesContainer.innerHTML = '';
        
        let marketMultiplier = 0.65;
        if (selectedMarket === 'bear') marketMultiplier = 0.25;
        else if (selectedMarket === 'bull') marketMultiplier = 0.9;
        
        const estDailyRate = baseFloor + (marketMultiplier * (selectedCap - baseFloor));
        
        const milestones = [
            { day: 15, title: "15 Günlük İlk Hasat", desc: "Hasat kilidi açıldı." },
            { day: 30, title: "1. Ay Kazancı", desc: "İlk ay fatura bütçesi çıktı." },
            { day: 60, title: "2. Ay Kar Amorti", desc: "Mutfak masrafı karşılandı." },
            { day: 90, title: "3. Ay Finansal Güvence", desc: "Güvenlik birikimi oluştu." },
            { day: 120, title: "4. Ay Kartopu Etkisi", desc: "Pasif gelir katlanmaya başladı." }
        ];

        let tempBalance = initialStake;
        let accumRewards = 0;

        milestones.forEach((m, idx) => {
            for (let d = (idx === 0 ? 1 : milestones[idx-1].day + 1); d <= m.day; d++) {
                const dayGross = tempBalance * (estDailyRate / 100);
                const dayNet = dayGross * (1 - commissionRate);
                accumRewards += dayNet;
                if (compoundFrequency === 'daily') {
                    tempBalance += dayNet;
                }
            }

            const isMet = currentDay >= m.day;
            const item = document.createElement('div');
            item.className = 'milestone-item';
            item.innerHTML = `
                <div class="ms-dot ${isMet ? 'completed' : ''}">${m.day}</div>
                <div class="ms-content">
                    <span class="ms-title">${m.title}</span>
                    <span class="ms-desc">${m.desc} | Tahmini: <strong class="text-gold">${formatALG(tempBalance)}</strong></span>
                </div>
            `;
            milestonesContainer.appendChild(item);
        });
    };

    // --- 9. Financial Freedom Roadmap Highlighting ---
    const updateRoadmapHighlight = () => {
        document.querySelectorAll('.stage-card').forEach(card => {
            card.classList.remove('active');
            card.querySelector('.stage-status').textContent = "KİLİTLİ";
        });
        
        let activeStageId = 'stage-1';
        if (initialStake < 5000) activeStageId = 'stage-1';
        else if (initialStake >= 5000 && initialStake < 25000) activeStageId = 'stage-2';
        else if (initialStake >= 25000 && initialStake < 100000) activeStageId = 'stage-3';
        else activeStageId = 'stage-4';

        const activeCard = document.getElementById(activeStageId);
        if (activeCard) {
            activeCard.classList.add('active');
            activeCard.querySelector('.stage-status').textContent = "AKTİF AŞAMANIZ";
        }
    };

    // --- 10. Inputs Change Events ---
    paramStakeAmount.addEventListener('input', (e) => {
        if (isSimulating) return;
        initialStake = parseFloat(e.target.value);
        currentStake = initialStake;
        currentBankTRY = initialStake;
        currentBankUSD = initialStake;
        valStakeAmount.textContent = initialStake.toLocaleString('tr-TR') + ' ALG';
        resetSimulation();
    });

    paramDuration.addEventListener('input', (e) => {
        if (isSimulating) return;
        totalDays = parseInt(e.target.value);
        valDuration.textContent = totalDays + ' Gün';
        simTotalDays.textContent = totalDays;
        resetSimulation();
    });

    tierButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            if (isSimulating) return;
            tierButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedCap = parseFloat(btn.dataset.cap);
            selectedTierName = btn.querySelector('.tier-name').textContent;
            resetSimulation();
        });
    });

    marketButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            if (isSimulating) return;
            marketButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedMarket = btn.dataset.market;
            resetSimulation();
        });
    });

    paramCompound.addEventListener('change', (e) => {
        if (isSimulating) return;
        compoundFrequency = e.target.value;
        resetSimulation();
    });

    // Tab switcher with slide animation triggers
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            btn.classList.add('active');
            const targetTab = document.getElementById(btn.dataset.tab);
            targetTab.classList.add('active');
        });
    });

    // --- 11. Simulation Loop & Calc ---
    
    const resetSimulation = () => {
        clearInterval(simInterval);
        isSimulating = false;
        currentDay = 0;
        currentStake = initialStake;
        currentBankTRY = initialStake;
        currentBankUSD = initialStake;
        totalEarned = 0;
        dailyRatesList = [];
        
        simCurrentDay.textContent = '0';
        simTotalDays.textContent = totalDays;
        
        // Reset metrics
        metricBalance.textContent = formatALG(initialStake);
        metricEarned.textContent = `Net: 0.00 ALG`;
        metricBankTRY.textContent = formatTRY(initialStake);
        metricBankTRYEarned.textContent = `Faiz (%${bankTRYRate*100})`;
        metricBankUSD.textContent = formatUSD(initialStake);
        metricBankUSDEarned.textContent = `Faiz (%${bankUSDRate*100})`;
        metricMultiplier.textContent = '1.0x';
        
        // Reset status
        simStatus.className = 'db-status-badge IDLE';
        simStatus.textContent = 'BEKLEMEDE';
        
        // Reset buttons
        btnRun.disabled = false;
        btnRun.querySelector('span').textContent = 'Başlat';
        btnRun.querySelector('svg').innerHTML = '<polygon points="5 3 19 12 5 21 5 3"></polygon>';
        btnReset.disabled = true;
        
        // Reset Chart
        chartData.labels = [0];
        chartData.datasets[0].data = [initialStake];
        chartData.datasets[1].data = [initialStake];
        chartData.datasets[2].data = [initialStake];
        simChart.update();
        
        // Reset table
        ledgerBody.innerHTML = `<tr><td colspan="5" class="text-center text-muted">Simülasyon henüz başlatılmadı.</td></tr>`;
        
        // Highlights & Milestones
        updateRoadmapHighlight();
        generateMilestones();
    };

    const runSimulationStep = () => {
        currentDay++;
        simCurrentDay.textContent = currentDay;
        
        // Algeni Yield Rate
        let performance = Math.random();
        if (selectedMarket === 'bear') performance *= 0.35;
        else if (selectedMarket === 'stable') performance = 0.1 + (performance * 0.6);
        else performance = 0.5 + (performance * 0.5);
        
        let dailyRate = baseFloor + (performance * (selectedCap - baseFloor));
        if (dailyRate > selectedCap) dailyRate = selectedCap;
        dailyRatesList.push(dailyRate);
        
        highlightContractLine(7);
        
        // Algeni Calculations
        const gross = currentStake * (dailyRate / 100);
        const commission = gross * commissionRate;
        const netReward = gross - commission;
        totalEarned += netReward;
        
        if (compoundFrequency === 'daily') {
            currentStake += netReward;
        } else if (compoundFrequency === 'weekly' && currentDay % 7 === 0) {
            currentStake += netReward;
        }
        
        setTimeout(() => highlightContractLine(11), simSpeed * 0.3);
        
        // Bank Calculations
        const dailyTRYRate = bankTRYRate / 365;
        currentBankTRY = currentBankTRY * (1 + dailyTRYRate);
        
        const dailyUSDRate = bankUSDRate / 365;
        currentBankUSD = currentBankUSD * (1 + dailyUSDRate);
        
        // Update Metrics
        metricBalance.textContent = formatALG(currentStake);
        metricEarned.textContent = `Net: +${totalEarned.toFixed(1)} ALG`;
        metricBankTRY.textContent = formatTRY(currentBankTRY);
        metricBankTRYEarned.textContent = `Faiz: +${(currentBankTRY - initialStake).toFixed(1)} ₺`;
        metricBankUSD.textContent = formatUSD(currentBankUSD);
        metricBankUSDEarned.textContent = `Faiz: +${formatUSD(currentBankUSD - initialStake)}`;
        
        const algeniNetGain = currentStake - initialStake;
        const bankTRYNetGain = currentBankTRY - initialStake;
        const multiplier = bankTRYNetGain > 0 ? (algeniNetGain / bankTRYNetGain) : 1;
        metricMultiplier.textContent = `${multiplier.toFixed(1)}x`;
        
        // Update Chart
        chartData.labels.push(currentDay);
        chartData.datasets[0].data.push(currentStake);
        chartData.datasets[1].data.push(currentBankTRY);
        chartData.datasets[2].data.push(currentBankUSD);
        simChart.update();
        
        // Update Ledger
        if (currentDay === 1) ledgerBody.innerHTML = '';
        const newRow = document.createElement('tr');
        newRow.innerHTML = `
            <td>${currentDay}</td>
            <td class="text-gold">${formatPercent(dailyRate)}</td>
            <td><strong>${currentStake.toFixed(1)}</strong></td>
            <td>${currentBankTRY.toFixed(1)} ₺</td>
            <td>${formatUSD(currentBankUSD)}</td>
        `;
        ledgerBody.appendChild(newRow);
        
        const tableWrapper = document.querySelector('.table-wrapper');
        tableWrapper.scrollTop = tableWrapper.scrollHeight;
        
        generateMilestones();
        
        // Terminal Logs
        const blockNum = 481200 + currentDay * 14;
        addLog(`[TVM] Call calculateDailyYield() | Blok: #${blockNum}`, 'system-log');
        setTimeout(() => {
            addLog(`[TVM] Ödül Dağıtıldı: <span class="text-green">+${netReward.toFixed(2)} ALG</span>`, 'reward-log');
        }, simSpeed * 0.2);
        
        if (currentDay >= totalDays) {
            endSimulation(true);
        }
    };

    let simSpeed = 150;
    const startSimulation = () => {
        isSimulating = true;
        btnReset.disabled = false;
        
        simStatus.className = 'db-status-badge RUNNING';
        simStatus.textContent = 'ÇALIŞIYOR';
        
        btnRun.querySelector('span').textContent = 'Duraklat';
        btnRun.querySelector('svg').innerHTML = '<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>';
        
        if (totalDays > 90) simSpeed = 70;
        else if (totalDays > 45) simSpeed = 110;
        else simSpeed = 150;
        
        simInterval = setInterval(runSimulationStep, simSpeed);
    };

    const pauseSimulation = () => {
        isSimulating = false;
        clearInterval(simInterval);
        simStatus.className = 'db-status-badge PAUSED';
        simStatus.textContent = 'DURDURULDU';
        btnRun.querySelector('span').textContent = 'Devam Et';
        btnRun.querySelector('svg').innerHTML = '<polygon points="5 3 19 12 5 21 5 3"></polygon>';
        highlightContractLine(0);
    };

    const endSimulation = (completed = false) => {
        isSimulating = false;
        clearInterval(simInterval);
        highlightContractLine(0);
        
        simStatus.className = 'db-status-badge IDLE';
        simStatus.textContent = 'TAMAMLANDI';
        
        btnRun.disabled = true;
        btnRun.querySelector('span').textContent = 'Bitti';
        btnRun.querySelector('svg').innerHTML = '<polyline points="20 6 9 17 4 12"></polyline>';
        
        if (completed) {
            addLog(`[System] Simülasyon Tamamlandı!`, 'system-log');
            addLog(`[Sonuç] Algeni bankaya göre <strong>${formatALG(currentStake - currentBankTRY)}</strong> daha fazla kazandırdı.`, 'reward-log');
        }
    };

    btnRun.addEventListener('click', () => {
        if (isSimulating) pauseSimulation();
        else startSimulation();
    });

    btnReset.addEventListener('click', () => {
        resetSimulation();
    });

    // --- 12. Live Team Trade Desk Logger ---
    const exchanges = ["BINANCE", "OKX", "BYBIT", "UNISWAP", "DYDX"];
    const pairs = ["BTC/USDT", "ETH/USDT", "ALG/USDT", "TRX/USDT"];
    const operations = ["Arbitraj", "Piyasa Yapıcılık", "DeFi Likidite", "Grid Bot"];
    
    let opsCount = 148920;
    const generateTradeLog = () => {
        const ex = exchanges[Math.floor(Math.random() * exchanges.length)];
        const pair = pairs[Math.floor(Math.random() * pairs.length)];
        const op = operations[Math.floor(Math.random() * operations.length)];
        const rate = (0.1 + Math.random() * 0.6).toFixed(2);
        
        const now = new Date();
        const timeStr = now.toTimeString().split(' ')[0];
        
        const logLine = document.createElement('div');
        logLine.className = 'monitor-log-line';
        logLine.innerHTML = `
            <span class="ml-time">[${timeStr}] [${ex}]</span>
            <span class="ml-text">${op}</span>
            <span class="ml-val">+${rate}%</span>
        `;
        
        tradeLogs.appendChild(logLine);
        if (tradeLogs.children.length > 6) {
            tradeLogs.removeChild(tradeLogs.firstChild);
        }
        tradeLogs.scrollTop = tradeLogs.scrollHeight;
        
        opsCount += Math.floor(Math.random() * 3) + 1;
        motOps.textContent = opsCount.toLocaleString('tr-TR');
    };
    
    setInterval(generateTradeLog, 2500);

    // --- 13. Dynamic Token Price & Staked Pool ---
    let tokenPrice = 1.00;
    let poolStaked = 94821390;
    setInterval(() => {
        const priceDiff = (Math.random() - 0.5) * 0.002;
        tokenPrice = Math.max(0.95, Math.min(1.15, tokenPrice + priceDiff));
        heroTokenPrice.textContent = `$${tokenPrice.toFixed(4)} USD`;
        
        const stakeDiff = Math.floor(Math.random() * 50) - 15;
        poolStaked += stakeDiff;
        heroTotalStaked.textContent = poolStaked.toLocaleString('tr-TR') + ' ALG';
        
        const baseApy = 128.4;
        const currentApy = baseApy - ((poolStaked - 94821390) / 1500000);
        heroAvgApy.textContent = `%${currentApy.toFixed(1)}`;
    }, 4000);

    // Initialize Page
    resetSimulation();
});
