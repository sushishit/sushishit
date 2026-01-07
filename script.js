// Chart.js defaults
Chart.defaults.font.family = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

// サンプルデータ（実際の日付範囲に合わせて調整）
const sampleData = {
    labels: ['12/25', '12/26', '12/27', '12/28', '12/29', '12/30', '12/31', '1/1', '1/2', '1/3', '1/4', '1/5'],
    salesData: {
        amazon: [120, 135, 150, 220, 195, 190, 210, 180, 280, 250, 215, 195],
        rakuten: [80, 85, 95, 140, 125, 120, 130, 110, 180, 160, 135, 125],
        qoo10: [40, 45, 50, 75, 65, 65, 70, 60, 95, 85, 70, 65]
    },
    adData: {
        mall: [25, 28, 30, 42, 38, 38, 40, 35, 55, 48, 42, 38],
        x: [0, 0, 0, 0, 0, 0, 0, 0, 25, 22, 20, 18],
        tiktok: [0, 0, 0, 0, 0, 0, 0, 0, 18, 16, 15, 13]
    },
    events: [
        { date: '12/28', label: 'セール開始', icon: '🚩' },
        { date: '1/2', label: '広告開始', icon: '🚩' }
    ]
};

// カラーパレット定義
const colors = {
    amazon: '#ff9f40',
    rakuten: '#ff5252',
    qoo10: '#448aff',
    mallAds: '#4caf50',
    xAds: '#212121',
    tiktokAds: '#e91e63',
    eventLine: 'rgba(156, 39, 176, 0.4)',
    eventLabel: '#9c27b0'
};

// Chart.js設定
const chartConfig = {
    type: 'bar',
    data: {
        labels: sampleData.labels,
        datasets: [
            // 売上（積み上げ棒グラフ）
            {
                label: 'Amazon',
                data: sampleData.salesData.amazon,
                backgroundColor: colors.amazon,
                borderColor: colors.amazon,
                borderWidth: 0,
                borderRadius: 4,
                order: 3,
                yAxisID: 'y',
                barPercentage: 0.7,
                categoryPercentage: 0.8
            },
            {
                label: '楽天',
                data: sampleData.salesData.rakuten,
                backgroundColor: colors.rakuten,
                borderColor: colors.rakuten,
                borderWidth: 0,
                borderRadius: 4,
                order: 3,
                yAxisID: 'y',
                barPercentage: 0.7,
                categoryPercentage: 0.8
            },
            {
                label: 'Qoo10',
                data: sampleData.salesData.qoo10,
                backgroundColor: colors.qoo10,
                borderColor: colors.qoo10,
                borderWidth: 0,
                borderRadius: 4,
                order: 3,
                yAxisID: 'y',
                barPercentage: 0.7,
                categoryPercentage: 0.8
            },
            // 広告費（折れ線グラフ）
            {
                label: 'モール内広告費',
                data: sampleData.adData.mall,
                type: 'line',
                backgroundColor: 'transparent',
                borderColor: colors.mallAds,
                borderWidth: 4,
                fill: false,
                tension: 0.3,
                pointRadius: 6,
                pointHoverRadius: 8,
                pointBackgroundColor: colors.mallAds,
                pointBorderColor: '#ffffff',
                pointBorderWidth: 3,
                order: 1,
                yAxisID: 'y1'
            },
            {
                label: 'X広告費',
                data: sampleData.adData.x,
                type: 'line',
                backgroundColor: 'transparent',
                borderColor: colors.xAds,
                borderWidth: 2.5,
                fill: false,
                tension: 0.3,
                pointRadius: 5,
                pointHoverRadius: 7,
                pointBackgroundColor: colors.xAds,
                pointBorderColor: '#ffffff',
                pointBorderWidth: 2,
                order: 1,
                yAxisID: 'y1'
            },
            {
                label: 'TikTok広告費',
                data: sampleData.adData.tiktok,
                type: 'line',
                backgroundColor: 'transparent',
                borderColor: colors.tiktokAds,
                borderWidth: 2.5,
                fill: false,
                tension: 0.3,
                pointRadius: 5,
                pointHoverRadius: 7,
                pointBackgroundColor: colors.tiktokAds,
                pointBorderColor: '#ffffff',
                pointBorderWidth: 2,
                order: 1,
                yAxisID: 'y1'
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        layout: {
            padding: {
                top: 60,
                bottom: 20,
                left: 20,
                right: 20
            }
        },
        plugins: {
            title: {
                display: false
            },
            legend: {
                display: false
            },
            tooltip: {
                mode: 'index',
                intersect: false,
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                titleColor: '#1a1a2e',
                bodyColor: '#4a5568',
                borderColor: '#e2e8f0',
                borderWidth: 1,
                titleFont: {
                    size: 14,
                    weight: 600
                },
                bodyFont: {
                    size: 13,
                    weight: 500
                },
                padding: 12,
                displayColors: true,
                boxPadding: 6,
                callbacks: {
                    label: function(context) {
                        let label = context.dataset.label || '';
                        if (label) {
                            label += ': ';
                        }
                        if (context.parsed.y !== null) {
                            label += '¥' + context.parsed.y.toLocaleString() + '万';
                        }
                        return label;
                    }
                }
            },
            annotation: {
                annotations: createEventAnnotations()
            }
        },
        scales: {
            x: {
                grid: {
                    display: true,
                    color: 'rgba(0,0,0,0.05)',
                    drawBorder: false
                },
                border: {
                    display: false
                },
                ticks: {
                    font: {
                        size: 13,
                        weight: 500
                    },
                    color: '#4a5568',
                    padding: 8
                }
            },
            y: {
                type: 'linear',
                display: true,
                position: 'left',
                title: {
                    display: true,
                    text: '売上金額（万円）',
                    font: {
                        size: 14,
                        weight: 600
                    },
                    color: '#1a1a2e',
                    padding: 16
                },
                grid: {
                    display: true,
                    color: 'rgba(0,0,0,0.05)',
                    drawBorder: false
                },
                border: {
                    display: false
                },
                stacked: true,
                ticks: {
                    font: {
                        size: 13,
                        weight: 500
                    },
                    color: '#4a5568',
                    padding: 8,
                    callback: function(value) {
                        return '¥' + value.toLocaleString();
                    }
                },
                max: 600
            },
            y1: {
                type: 'linear',
                display: true,
                position: 'right',
                title: {
                    display: true,
                    text: '広告費（万円）',
                    font: {
                        size: 14,
                        weight: 600
                    },
                    color: '#1a1a2e',
                    padding: 16
                },
                grid: {
                    display: false
                },
                border: {
                    display: false
                },
                ticks: {
                    font: {
                        size: 13,
                        weight: 500
                    },
                    color: '#4a5568',
                    padding: 8,
                    callback: function(value) {
                        return '¥' + value.toLocaleString();
                    }
                },
                max: 80
            }
        },
        interaction: {
            mode: 'index',
            intersect: false
        },
        onHover: (event, activeElements) => {
            event.native.target.style.cursor = activeElements.length > 0 ? 'pointer' : 'default';
        }
    },
    plugins: [{
        id: 'customEventMarkers',
        afterDraw: function(chart) {
            const ctx = chart.ctx;
            const chartArea = chart.chartArea;
            const meta = chart.getDatasetMeta(0);
            
            sampleData.events.forEach(event => {
                const labelIndex = sampleData.labels.indexOf(event.date);
                if (labelIndex !== -1 && meta.data[labelIndex]) {
                    const x = meta.data[labelIndex].x;
                    
                    // イベントラインを描画
                    ctx.save();
                    ctx.strokeStyle = colors.eventLine;
                    ctx.lineWidth = 2;
                    ctx.setLineDash([6, 4]);
                    ctx.beginPath();
                    ctx.moveTo(x, chartArea.top);
                    ctx.lineTo(x, chartArea.bottom);
                    ctx.stroke();
                    ctx.restore();
                    
                    // イベントラベルを描画（グラフ上部の固定位置）
                    const labelY = chartArea.top - 40;
                    const labelWidth = 100;
                    
                    // ラベルの背景
                    ctx.save();
                    ctx.fillStyle = colors.eventLabel;
                    ctx.shadowColor = 'rgba(156, 39, 176, 0.3)';
                    ctx.shadowBlur = 8;
                    ctx.shadowOffsetY = 2;
                    
                    // 角丸長方形を描画
                    const radius = 12;
                    ctx.beginPath();
                    ctx.moveTo(x - labelWidth/2 + radius, labelY);
                    ctx.lineTo(x + labelWidth/2 - radius, labelY);
                    ctx.arcTo(x + labelWidth/2, labelY, x + labelWidth/2, labelY + 24, radius);
                    ctx.lineTo(x + labelWidth/2, labelY + 24 - radius);
                    ctx.arcTo(x + labelWidth/2, labelY + 24, x + labelWidth/2 - radius, labelY + 24, radius);
                    ctx.lineTo(x - labelWidth/2 + radius, labelY + 24);
                    ctx.arcTo(x - labelWidth/2, labelY + 24, x - labelWidth/2, labelY + 24 - radius, radius);
                    ctx.lineTo(x - labelWidth/2, labelY + radius);
                    ctx.arcTo(x - labelWidth/2, labelY, x - labelWidth/2 + radius, labelY, radius);
                    ctx.closePath();
                    ctx.fill();
                    ctx.restore();
                    
                    // 矢印を描画
                    ctx.save();
                    ctx.fillStyle = colors.eventLabel;
                    ctx.beginPath();
                    ctx.moveTo(x - 8, labelY + 24);
                    ctx.lineTo(x + 8, labelY + 24);
                    ctx.lineTo(x, labelY + 32);
                    ctx.closePath();
                    ctx.fill();
                    ctx.restore();
                    
                    // テキストを描画
                    ctx.save();
                    ctx.fillStyle = 'white';
                    ctx.font = '600 13px Inter';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText(event.icon + ' ' + event.label, x, labelY + 12);
                    ctx.restore();
                    
                    // イベント日の折れ線プロットを強調
                    const datasets = chart.data.datasets;
                    datasets.forEach((dataset, datasetIndex) => {
                        if (dataset.type === 'line' && dataset.data[labelIndex] > 0) {
                            const meta = chart.getDatasetMeta(datasetIndex);
                            const point = meta.data[labelIndex];
                            
                            if (point) {
                                ctx.save();
                                ctx.fillStyle = dataset.borderColor;
                                ctx.strokeStyle = '#ffffff';
                                ctx.lineWidth = 3;
                                ctx.beginPath();
                                ctx.arc(point.x, point.y, 8, 0, 2 * Math.PI);
                                ctx.fill();
                                ctx.stroke();
                                ctx.restore();
                            }
                        }
                    });
                }
            });
        }
    }]
};

// イベントアノテーション作成関数
function createEventAnnotations() {
    return {};
}

// チャート初期化
let salesChart;

document.addEventListener('DOMContentLoaded', function() {
    const ctx = document.getElementById('salesChart').getContext('2d');
    salesChart = new Chart(ctx, chartConfig);
    
    // フィルター適用ボタンのイベントリスナー
    document.getElementById('apply-filter').addEventListener('click', function() {
        updateChart();
        updateKPIs();
        showNotification('フィルターが適用されました');
    });
    
    // 初期KPI更新
    updateKPIs();
    
    // スムーズな表示アニメーション
    setTimeout(() => {
        document.querySelector('.dashboard-container').style.opacity = '1';
    }, 100);
});

// チャート更新関数
function updateChart() {
    // フィルター条件に基づいてデータを更新
    const startDate = new Date(document.getElementById('date-start').value);
    const endDate = new Date(document.getElementById('date-end').value);
    const product = document.getElementById('product-filter').value;
    const sku = document.getElementById('sku-filter').value;
    
    // ここでは簡単なアニメーション更新のみ
    salesChart.update('default');
}

// KPI更新関数
function updateKPIs() {
    const totalSales = calculateTotalSales();
    const mallAds = calculateTotalMallAds();
    const externalAds = calculateTotalExternalAds();
    
    // アニメーション付きでKPIを更新
    animateValue('total-sales', totalSales, '¥', '万');
    animateValue('mall-ads', mallAds, '¥', '万');
    animateValue('external-ads', externalAds, '¥', '万');
}

// 合計売上計算
function calculateTotalSales() {
    const amazon = sampleData.salesData.amazon.reduce((a, b) => a + b, 0);
    const rakuten = sampleData.salesData.rakuten.reduce((a, b) => a + b, 0);
    const qoo10 = sampleData.salesData.qoo10.reduce((a, b) => a + b, 0);
    return amazon + rakuten + qoo10;
}

// モール内広告費合計計算
function calculateTotalMallAds() {
    return sampleData.adData.mall.reduce((a, b) => a + b, 0);
}

// 外部広告費合計計算
function calculateTotalExternalAds() {
    const x = sampleData.adData.x.reduce((a, b) => a + b, 0);
    const tiktok = sampleData.adData.tiktok.reduce((a, b) => a + b, 0);
    return x + tiktok;
}

// 値のアニメーション関数
function animateValue(elementId, endValue, prefix = '', suffix = '') {
    const element = document.getElementById(elementId);
    const startValue = 0;
    const duration = 1000;
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const currentValue = Math.round(startValue + (endValue - startValue) * easeOutQuart);
        
        element.textContent = `${prefix}${currentValue.toLocaleString()}${suffix}`;
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}

// 通知表示関数
function showNotification(message) {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// データエクスポート関数
function exportData(format) {
    const data = {
        period: `${document.getElementById('date-start').value} - ${document.getElementById('date-end').value}`,
        sales: sampleData.salesData,
        ads: sampleData.adData,
        events: sampleData.events,
        totals: {
            sales: calculateTotalSales(),
            mallAds: calculateTotalMallAds(),
            externalAds: calculateTotalExternalAds()
        }
    };
    
    if (format === 'json') {
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        downloadFile(blob, `ec-dashboard-${Date.now()}.json`);
    } else if (format === 'csv') {
        const csv = convertToCSV(data);
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        downloadFile(blob, `ec-dashboard-${Date.now()}.csv`);
    }
}

// CSV変換関数
function convertToCSV(data) {
    const headers = ['日付', 'Amazon売上', '楽天売上', 'Qoo10売上', 'モール内広告費', 'X広告費', 'TikTok広告費'];
    const rows = sampleData.labels.map((label, index) => [
        label,
        data.sales.amazon[index],
        data.sales.rakuten[index],
        data.sales.qoo10[index],
        data.ads.mall[index],
        data.ads.x[index],
        data.ads.tiktok[index]
    ]);
    
    const csvContent = [headers, ...rows]
        .map(row => row.map(cell => `"${cell}"`).join(','))
        .join('\n');
    
    return '\ufeff' + csvContent; // UTF-8 BOM付き
}

// ファイルダウンロード関数
function downloadFile(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// ウィンドウリサイズ時のチャート更新
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        if (salesChart) {
            salesChart.resize();
        }
    }, 250);
});

// スタイル追加
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);