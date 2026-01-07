// Chart.js defaults - ビジネス向け設定
Chart.defaults.font.family = "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif";
Chart.defaults.font.size = 12;
Chart.defaults.color = '#495057';

// データ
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
        { date: '12/28', label: 'セール開始' },
        { date: '1/2', label: '広告開始' }
    ]
};

// カラーパレット - 彩度抑えめ、識別重視
const colors = {
    amazon: '#FF8C00',   // 暗めのオレンジ
    rakuten: '#BF0000',  // 暗めの赤
    qoo10: '#0066CC',    // 標準的な青
    mallAds: '#00A550',  // 標準的な緑
    xAds: '#333333',     // ほぼ黒
    tiktokAds: '#DC143C' // 暗めのピンク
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
                borderWidth: 0,
                order: 2,
                yAxisID: 'y',
                barPercentage: 0.8,
                categoryPercentage: 0.9
            },
            {
                label: '楽天',
                data: sampleData.salesData.rakuten,
                backgroundColor: colors.rakuten,
                borderWidth: 0,
                order: 2,
                yAxisID: 'y',
                barPercentage: 0.8,
                categoryPercentage: 0.9
            },
            {
                label: 'Qoo10',
                data: sampleData.salesData.qoo10,
                backgroundColor: colors.qoo10,
                borderWidth: 0,
                order: 2,
                yAxisID: 'y',
                barPercentage: 0.8,
                categoryPercentage: 0.9
            },
            // 広告費（折れ線グラフ）
            {
                label: 'モール内広告費',
                data: sampleData.adData.mall,
                type: 'line',
                borderColor: colors.mallAds,
                backgroundColor: 'transparent',
                borderWidth: 2.5,
                fill: false,
                tension: 0,
                pointRadius: 3,
                pointHoverRadius: 4,
                pointBackgroundColor: colors.mallAds,
                pointBorderWidth: 0,
                order: 1,
                yAxisID: 'y1'
            },
            {
                label: 'X広告費',
                data: sampleData.adData.x,
                type: 'line',
                borderColor: colors.xAds,
                backgroundColor: 'transparent',
                borderWidth: 2,
                fill: false,
                tension: 0,
                pointRadius: 3,
                pointHoverRadius: 4,
                pointBackgroundColor: colors.xAds,
                pointBorderWidth: 0,
                order: 1,
                yAxisID: 'y1'
            },
            {
                label: 'TikTok広告費',
                data: sampleData.adData.tiktok,
                type: 'line',
                borderColor: colors.tiktokAds,
                backgroundColor: 'transparent',
                borderWidth: 2,
                fill: false,
                tension: 0,
                pointRadius: 3,
                pointHoverRadius: 4,
                pointBackgroundColor: colors.tiktokAds,
                pointBorderWidth: 0,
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
                top: 40,
                bottom: 10,
                left: 10,
                right: 10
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
                titleColor: '#212529',
                bodyColor: '#495057',
                borderColor: '#dee2e6',
                borderWidth: 1,
                titleFont: {
                    size: 13,
                    weight: 600
                },
                bodyFont: {
                    size: 12
                },
                padding: 10,
                displayColors: true,
                boxPadding: 4,
                callbacks: {
                    label: function(context) {
                        let label = context.dataset.label || '';
                        if (context.parsed.y !== null) {
                            return label + ': ¥' + context.parsed.y.toLocaleString() + '万';
                        }
                        return label;
                    }
                }
            }
        },
        scales: {
            x: {
                grid: {
                    display: true,
                    color: '#e9ecef',
                    lineWidth: 1
                },
                border: {
                    display: true,
                    color: '#dee2e6'
                },
                ticks: {
                    font: {
                        size: 11
                    },
                    color: '#495057',
                    padding: 4
                }
            },
            y: {
                type: 'linear',
                display: true,
                position: 'left',
                title: {
                    display: true,
                    text: '売上（万円）',
                    font: {
                        size: 12,
                        weight: 600
                    },
                    color: '#212529',
                    padding: 10
                },
                grid: {
                    display: true,
                    color: '#e9ecef',
                    lineWidth: 1
                },
                border: {
                    display: true,
                    color: '#dee2e6'
                },
                stacked: true,
                ticks: {
                    font: {
                        size: 11
                    },
                    color: '#495057',
                    padding: 4,
                    callback: function(value) {
                        return value.toLocaleString();
                    }
                },
                min: 0,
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
                        size: 12,
                        weight: 600
                    },
                    color: '#212529',
                    padding: 10
                },
                grid: {
                    display: false
                },
                border: {
                    display: true,
                    color: '#dee2e6'
                },
                ticks: {
                    font: {
                        size: 11
                    },
                    color: '#495057',
                    padding: 4,
                    callback: function(value) {
                        return value.toLocaleString();
                    }
                },
                min: 0,
                max: 80
            }
        },
        interaction: {
            mode: 'index',
            intersect: false
        }
    },
    plugins: [{
        id: 'eventAnnotations',
        afterDraw: function(chart) {
            const ctx = chart.ctx;
            const chartArea = chart.chartArea;
            const meta = chart.getDatasetMeta(0);
            
            ctx.save();
            
            sampleData.events.forEach(event => {
                const labelIndex = sampleData.labels.indexOf(event.date);
                if (labelIndex !== -1 && meta.data[labelIndex]) {
                    const x = meta.data[labelIndex].x;
                    
                    // 薄い縦線
                    ctx.strokeStyle = '#dee2e6';
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(x, chartArea.top);
                    ctx.lineTo(x, chartArea.bottom);
                    ctx.stroke();
                    
                    // 注釈テキスト（グラフ上部）
                    ctx.fillStyle = '#6c757d';
                    ctx.font = '500 11px -apple-system, BlinkMacSystemFont, sans-serif';
                    ctx.textAlign = 'left';
                    ctx.textBaseline = 'bottom';
                    
                    // 縦線の先頭にマーカー
                    ctx.fillText('│', x - 2, chartArea.top - 8);
                    
                    // ラベルテキスト
                    ctx.save();
                    ctx.translate(x + 4, chartArea.top - 12);
                    ctx.fillText(event.date + ' ' + event.label, 0, 0);
                    ctx.restore();
                }
            });
            
            ctx.restore();
        }
    }]
};

// チャート初期化
let salesChart;

document.addEventListener('DOMContentLoaded', function() {
    const ctx = document.getElementById('salesChart').getContext('2d');
    salesChart = new Chart(ctx, chartConfig);
    
    // フィルター適用
    document.getElementById('apply-filter').addEventListener('click', function() {
        updateChart();
        updateKPIs();
        showNotification('フィルターを適用しました');
    });
    
    // 初期KPI更新
    updateKPIs();
});

// チャート更新
function updateChart() {
    salesChart.update('none');
}

// KPI更新
function updateKPIs() {
    const totalSales = calculateTotalSales();
    const mallAds = calculateTotalMallAds();
    const externalAds = calculateTotalExternalAds();
    
    document.getElementById('total-sales').textContent = `¥${totalSales.toLocaleString()}万`;
    document.getElementById('mall-ads').textContent = `¥${mallAds.toLocaleString()}万`;
    document.getElementById('external-ads').textContent = `¥${externalAds.toLocaleString()}万`;
}

// 合計売上計算
function calculateTotalSales() {
    const amazon = sampleData.salesData.amazon.reduce((a, b) => a + b, 0);
    const rakuten = sampleData.salesData.rakuten.reduce((a, b) => a + b, 0);
    const qoo10 = sampleData.salesData.qoo10.reduce((a, b) => a + b, 0);
    return amazon + rakuten + qoo10;
}

// モール内広告費合計
function calculateTotalMallAds() {
    return sampleData.adData.mall.reduce((a, b) => a + b, 0);
}

// 外部広告費合計
function calculateTotalExternalAds() {
    const x = sampleData.adData.x.reduce((a, b) => a + b, 0);
    const tiktok = sampleData.adData.tiktok.reduce((a, b) => a + b, 0);
    return x + tiktok;
}

// 通知表示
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
        notification.remove();
    }, 2000);
}

// データエクスポート
function exportData(format) {
    const data = {
        period: `${document.getElementById('date-start').value} 〜 ${document.getElementById('date-end').value}`,
        sales: sampleData.salesData,
        ads: sampleData.adData,
        events: sampleData.events,
        totals: {
            sales: calculateTotalSales(),
            mallAds: calculateTotalMallAds(),
            externalAds: calculateTotalExternalAds()
        }
    };
    
    if (format === 'csv') {
        const csv = convertToCSV(data);
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        downloadFile(blob, `ec_dashboard_${formatDate(new Date())}.csv`);
    }
}

// CSV変換
function convertToCSV(data) {
    const headers = ['日付', 'Amazon売上', '楽天売上', 'Qoo10売上', '売上合計', 'モール内広告費', 'X広告費', 'TikTok広告費', '広告費合計'];
    const rows = sampleData.labels.map((label, index) => {
        const salesTotal = data.sales.amazon[index] + data.sales.rakuten[index] + data.sales.qoo10[index];
        const adTotal = data.ads.mall[index] + data.ads.x[index] + data.ads.tiktok[index];
        return [
            label,
            data.sales.amazon[index],
            data.sales.rakuten[index],
            data.sales.qoo10[index],
            salesTotal,
            data.ads.mall[index],
            data.ads.x[index],
            data.ads.tiktok[index],
            adTotal
        ];
    });
    
    const csvContent = [headers, ...rows]
        .map(row => row.join(','))
        .join('\n');
    
    return '\ufeff' + csvContent;
}

// ファイルダウンロード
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

// 日付フォーマット
function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}${month}${day}`;
}

// ウィンドウリサイズ対応
window.addEventListener('resize', () => {
    if (salesChart) {
        salesChart.resize();
    }
});