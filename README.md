# IT図鑑 無料サイトの共通ナビゲーション

ヘッダーは assets/materials-header.js、共通の配色と配置は assets/materials-header.css で変更します。
フッターのリンクは scripts/library-footer.html だけを編集します。JavaScript 無効時にも表示するため HTML に展開しています。
教材の出典と前後移動は data-lesson-links に置きます。アカウント、演習操作は独立しています。

新しい materials 配下の HTML は既存ページの data-library-header と共通 JS・CSS を各1回読み込み、body を閉じてください。
python scripts/prepare-free-materials.py --base origin/main で生成し、生成物もコミットします。
同じコマンドに --check を付けると、ヘッダーの不足・重複、独自フッター、未更新を検出します。
