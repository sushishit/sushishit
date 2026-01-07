# TikTok Video Analytics Dashboard

TikTok動画の分析とモニタリングのための包括的なダッシュボードです。

## 📊 機能

### EC Mall Dashboard
- Amazon、Rakuten、Qoo10の売上データ可視化
- 広告費の推移グラフ
- 日次・月次の売上比較

### TikTok Analytics Dashboard v3.0
- **日次パフォーマンス追跡**: 投稿数と再生数の複合グラフ
- **アカウント管理**: 複数アカウントのフィルタリング機能
- **エンゲージメント分析**: いいね、コメント、シェアの詳細分析
- **サムネイル表示**: 動画サムネイルとホバープレビュー
- **データエクスポート**: CSV形式でのデータ出力
- **レスポンシブデザイン**: モバイル・デスクトップ対応

## 🚀 クイックスタート

1. リポジトリをクローン
```bash
git clone https://github.com/sushishit/tiktok-dashboard.git
cd tiktok-dashboard
```

2. ブラウザでHTMLファイルを開く
```bash
# EC Mall Dashboard
open dashboard-final.html

# TikTok Dashboard v3.0 (最新版)
open tiktok-dashboard-v3.html
```

## 📁 ファイル構成

```
mall_tool/
├── README.md
├── dashboard-final.html          # EC Mall 統合ダッシュボード
├── dashboard.css
├── dashboard.html
├── dashboard.js
├── tiktok-dashboard-v3.html      # TikTok ダッシュボード v3.0
├── tiktok-dashboard-v3.css
├── tiktok-dashboard-v3.js
├── tiktok-dashboard-v2.html      # TikTok ダッシュボード v2.0
├── tiktok-dashboard-v2.css
├── tiktok-dashboard-v2.js
└── ...
```

## 🔧 技術スタック

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Charts**: Chart.js
- **Design**: レスポンシブデザイン、モバイルファースト
- **Mock Data**: 現実的なデータパターンを使用

## 📈 TikTok Dashboard v3.0 の新機能

### サムネイル表示機能
- ✅ 動画テーブルにサムネイル表示
- ✅ 画像読み込みエラー時のプレースホルダー
- ✅ マウスホバーでの拡大プレビュー
- ✅ レスポンシブ対応

### データ可視化
- 📊 日次パフォーマンス複合グラフ（棒グラフ + 折れ線グラフ）
- 📋 アカウント別累計パフォーマンス
- 🥧 エンゲージメント率分布
- 📄 詳細データテーブル

### インタラクション
- 🔍 日付範囲フィルター
- 👥 アカウント選択フィルター
- 📥 CSV エクスポート機能
- 🔗 TikTokリンクボタン

## 💡 使用方法

### フィルター機能
1. 期間選択で分析したい日付範囲を設定
2. アカウント選択で対象アカウントを選択
3. 「フィルター適用」ボタンをクリック

### データ操作
- テーブルヘッダーをクリックでソート
- ページあたりの表示数を調整可能
- CSVボタンでデータをダウンロード

### サムネイル機能
- 動画タイトルの隣にサムネイルが表示
- サムネイルにマウスオーバーで拡大プレビュー
- 画像が読み込めない場合は動画アイコンを表示

## 🎨 デザインシステム

- **カラーパレット**: TikTokブランドカラー（#FE2C55, #25F4EE）
- **タイポグラフィ**: システムフォント使用
- **レイアウト**: CSS Grid + Flexbox
- **インタラクション**: スムーズなアニメーション

## 📱 レスポンシブ対応

- デスクトップ (1440px+)
- タブレット (768px - 1024px)
- モバイル (〜768px)

## 🔄 更新履歴

### v3.0 (2025-01-07)
- サムネイル表示機能を追加
- ホバープレビュー機能実装
- エラーハンドリング強化

### v2.0
- 複合グラフの実装
- TikTokリンク機能追加
- レイアウト改善

### v1.0
- 基本ダッシュボード機能
- データ可視化とフィルタリング

## 🤝 貢献

プルリクエストやイシューの作成を歓迎します。

## 📄 ライセンス

MIT License

---
🚀 Generated with [Claude Code](https://claude.ai/code)

Co-Authored-By: Claude <noreply@anthropic.com>