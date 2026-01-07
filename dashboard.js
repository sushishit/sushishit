// グローバル設定
Chart.defaults.font.family = "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif";
Chart.defaults.font.size = 12;
Chart.defaults.color = '#666';

// データ定義
const chartData = {
    labels: ['12/25', '12/26', '12/27', '12/28', '12/29', '12/30', '12/31', '1/1', '1/2', '1/3', '1/4', '1/5'],
    sales: {
        amazon: [120, 135, 150, 220, 195, 190, 210, 180, 280, 250, 215, 195],
        rakuten: [80, 85, 95, 140, 125, 120, 130, 110, 180, 160, 135, 125],
        qoo10: [40, 45, 50, 75, 65, 65, 70, 60, 95, 85, 70, 65]
    },
    advertising: {
        mall: [25, 28, 30, 42, 38, 38, 40, 35, 55, 48, 42, 38],
        x: [0, 0, 0, 0, 0, 0, 0, 0, 25, 22, 20, 18],
        tiktok: [0, 0, 0, 0, 0, 0, 0, 0, 18, 16, 15, 13]
    },
    events: [
        { date: '12/28', label: 'セール開始' },
        { date: '1/2', label: '広告開始' }
    ]
};

// カラーパレット（ビジネス向け・彩度控えめ）
const colors = {
    amazon: '#FF8C00',
    rakuten: '#BF0000',
    qoo10: '#0066CC',
    mallAds: '#00A550',
    xAds: '#333333',
    tiktokAds: '#DC143C'
};

// Chart.js設定
const chartConfig = {
    type: 'bar',
    data: {
        labels: chartData.labels,
        datasets: [
            // 売上データ（積み上げ棒グラフ）
            {
                label: 'Amazon',
                data: chartData.sales.amazon,
                backgroundColor: colors.amazon,
                borderWidth: 0,
                stack: 'sales',
                yAxisID: 'y-sales',
                barPercentage: 0.85
            },
            {
                label: '楽天',
                data: chartData.sales.rakuten,
                backgroundColor: colors.rakuten,
                borderWidth: 0,
                stack: 'sales',
                yAxisID: 'y-sales',
                barPercentage: 0.85
            },
            {
                label: 'Qoo10',
                data: chartData.sales.qoo10,
                backgroundColor: colors.qoo10,
                borderWidth: 0,
                stack: 'sales',
                yAxisID: 'y-sales',
                barPercentage: 0.85
            },
            // 広告費データ（折れ線グラフ）
            {
                label: 'モール内広告費',
                data: chartData.advertising.mall,
                type: 'line',
                borderColor: colors.mallAds,
                backgroundColor: 'transparent',
                borderWidth: 2.5,
                pointRadius: 3,
                pointHoverRadius: 4,
                pointBackgroundColor: colors.mallAds,
                pointBorderWidth: 0,
                tension: 0,
                yAxisID: 'y-ads',
                order: 0  // 最前面に表示
            },
            {
                label: 'X広告費',
                data: chartData.advertising.x,
                type: 'line',
                borderColor: colors.xAds,
                backgroundColor: 'transparent',
                borderWidth: 2,
                pointRadius: 3,
                pointHoverRadius: 4,
                pointBackgroundColor: colors.xAds,
                pointBorderWidth: 0,
                tension: 0,
                yAxisID: 'y-ads',
                order: 0  // 最前面に表示
            },
            {
                label: 'TikTok広告費',
                data: chartData.advertising.tiktok,
                type: 'line',
                borderColor: colors.tiktokAds,
                backgroundColor: 'transparent',
                borderWidth: 2,
                pointRadius: 3,
                pointHoverRadius: 4,
                pointBackgroundColor: colors.tiktokAds,
                pointBorderWidth: 0,
                tension: 0,
                yAxisID: 'y-ads',
                order: 0  // 最前面に表示
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
            mode: 'index',
            intersect: false
        },
        layout: {
            padding: {
                top: 30,
                bottom: 10,
                left: 0,
                right: 0
            }
        },
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                titleColor: '#1a1a1a',
                bodyColor: '#666',
                borderColor: '#e5e5e5',
                borderWidth: 1,
                titleFont: {
                    size: 13,
                    weight: 600
                },
                bodyFont: {
                    size: 12
                },
                padding: 12,
                displayColors: true,
                boxPadding: 4,
                callbacks: {
                    label: function(context) {
                        const label = context.dataset.label || '';
                        const value = context.parsed.y;
                        if (value !== null) {
                            return label + ': ' + value.toLocaleString() + '万円';
                        }
                        return label;
                    }
                }
            }
        },
        scales: {
            x: {
                grid: {
                    color: '#f0f0f0',
                    drawBorder: true,
                    borderColor: '#e5e5e5'
                },
                ticks: {
                    font: {
                        size: 11
                    },
                    color: '#666'
                }
            },
            'y-sales': {
                type: 'linear',
                display: true,
                position: 'left',
                stacked: true,
                title: {
                    display: true,
                    text: '売上（万円）',
                    font: {
                        size: 12,
                        weight: 600
                    },
                    color: '#1a1a1a'
                },
                grid: {
                    color: '#f0f0f0',
                    drawBorder: true,
                    borderColor: '#e5e5e5'
                },
                ticks: {
                    font: {
                        size: 11
                    },
                    color: '#666',
                    callback: function(value) {
                        return value.toLocaleString();
                    }
                },
                min: 0,
                max: 600
            },
            'y-ads': {
                type: 'linear',
                display: true,
                position: 'right',
                title: {
                    display: true,
                    text: '広告費（万円）',
                    font: {
                        size: 12,
                        weight: 600
                    },
                    color: '#1a1a1a'
                },
                grid: {
                    display: false
                },
                ticks: {
                    font: {
                        size: 11
                    },
                    color: '#666',
                    callback: function(value) {
                        return value.toLocaleString();
                    }
                },
                min: 0,
                max: 80
            }
        }
    },
    plugins: [{
        id: 'eventAnnotations',
        afterDraw: function(chart) {
            const ctx = chart.ctx;
            const chartArea = chart.chartArea;
            const xScale = chart.scales.x;
            
            ctx.save();
            
            chartData.events.forEach(event => {
                const index = chartData.labels.indexOf(event.date);
                if (index !== -1) {
                    const x = xScale.getPixelForValue(index);
                    
                    // イベントライン（点線）
                    ctx.strokeStyle = '#ccc';
                    ctx.lineWidth = 1;
                    ctx.setLineDash([3, 3]);
                    ctx.beginPath();
                    ctx.moveTo(x, chartArea.top);
                    ctx.lineTo(x, chartArea.bottom);
                    ctx.stroke();
                    
                    // イベントラベル
                    ctx.fillStyle = '#666';
                    ctx.font = '500 11px -apple-system, sans-serif';
                    ctx.textAlign = 'left';
                    ctx.textBaseline = 'bottom';
                    ctx.setLineDash([]);
                    
                    // 縦棒記号
                    ctx.fillText('│', x - 2, chartArea.top - 5);
                    
                    // ラベルテキスト
                    ctx.fillText(event.date + ' ' + event.label, x + 5, chartArea.top - 5);
                }
            });
            
            ctx.restore();
        }
    }]
};

// メインチャート初期化
let mainChart;

// DOM読み込み完了後の処理
document.addEventListener('DOMContentLoaded', function() {
    // チャート描画
    const ctx = document.getElementById('mainChart').getContext('2d');
    mainChart = new Chart(ctx, chartConfig);
    
    // フィルター適用イベント
    document.getElementById('apply-filter').addEventListener('click', applyFilter);
    
    // 初期KPI計算
    updateKPIs();
});

// フィルター適用
function applyFilter() {
    // 実際の実装では、フィルター条件に基づいてデータを再取得
    const startDate = document.getElementById('date-start').value;
    const endDate = document.getElementById('date-end').value;
    const product = document.getElementById('product-filter').value;
    const sku = document.getElementById('sku-filter').value;
    
    console.log('フィルター適用:', { startDate, endDate, product, sku });
    
    // チャート更新
    mainChart.update('none');
    
    // KPI更新
    updateKPIs();
}

// KPI計算・更新
function updateKPIs() {
    // 売上合計
    const totalSales = calculateTotalSales();
    document.getElementById('total-sales').textContent = totalSales.toLocaleString() + '万円';
    
    // モール内広告費
    const mallAds = calculateTotalMallAds();
    document.getElementById('mall-ads').textContent = mallAds.toLocaleString() + '万円';
    
    // 外部広告費
    const externalAds = calculateTotalExternalAds();
    document.getElementById('external-ads').textContent = externalAds.toLocaleString() + '万円';
    
    // 広告費合計
    const totalAds = mallAds + externalAds;
    document.getElementById('total-ads').textContent = totalAds.toLocaleString() + '万円';
}

// 売上合計計算
function calculateTotalSales() {
    let total = 0;
    for (let key in chartData.sales) {
        total += chartData.sales[key].reduce((a, b) => a + b, 0);
    }
    return total;
}

// モール内広告費合計計算
function calculateTotalMallAds() {
    return chartData.advertising.mall.reduce((a, b) => a + b, 0);
}

// 外部広告費合計計算
function calculateTotalExternalAds() {
    const xTotal = chartData.advertising.x.reduce((a, b) => a + b, 0);
    const tiktokTotal = chartData.advertising.tiktok.reduce((a, b) => a + b, 0);
    return xTotal + tiktokTotal;
}

// データエクスポート機能（CSV）
function exportToCSV() {
    const headers = ['日付', 'Amazon売上', '楽天売上', 'Qoo10売上', '売上合計', 'モール内広告費', 'X広告費', 'TikTok広告費', '広告費合計'];
    const rows = chartData.labels.map((label, index) => {
        const amazonSales = chartData.sales.amazon[index];
        const rakutenSales = chartData.sales.rakuten[index];
        const qoo10Sales = chartData.sales.qoo10[index];
        const salesTotal = amazonSales + rakutenSales + qoo10Sales;
        
        const mallAds = chartData.advertising.mall[index];
        const xAds = chartData.advertising.x[index];
        const tiktokAds = chartData.advertising.tiktok[index];
        const adsTotal = mallAds + xAds + tiktokAds;
        
        return [
            label,
            amazonSales,
            rakutenSales,
            qoo10Sales,
            salesTotal,
            mallAds,
            xAds,
            tiktokAds,
            adsTotal
        ].join(',');
    });
    
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ec_mall_analysis_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// ウィンドウリサイズ対応
window.addEventListener('resize', function() {
    if (mainChart) {
        mainChart.resize();
    }
});