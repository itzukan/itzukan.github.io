window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "サイト信頼性エンジニアリング",
        "prompt": "受注APIの成功率の目標は99.9%です。直近1時間で対象となるリクエスト2万件のうち100件が失敗しました。この時間帯のエラーバジェットの消費速度は基準の何倍ですか？",
        "choices": [
          "0.5倍",
          "2倍",
          "5倍",
          "100倍"
        ],
        "correct": 2,
        "reasons": [
          "0.5は観測した失敗率をパーセントで表した値です。",
          "観測した失敗率は許容率0.1%の2倍にあたる0.2%を超えます。",
          "失敗率は100÷20000で0.5%。これを許容率0.1%で割ると5倍です。",
          "100は失敗件数で、許容率に対する倍率ではありません。"
        ],
        "reference": "https://sre.google/workbook/alerting-on-slos/"
      },
      {
        "number": 2,
        "category": "基盤とガバナンス",
        "prompt": "新設する研究部門だけに共通のアクセス権を与えたい。今後追加する研究プロジェクトにも継承させるには？",
        "choices": [
          "研究部門のフォルダに権限を付与",
          "組織の最上位に付与",
          "既存プロジェクトに個別付与",
          "部門名をプロジェクト名に付ける"
        ],
        "correct": 0,
        "reasons": [
          "配下に追加するプロジェクトにも適用されます。",
          "他部門にも対象が広がります。",
          "新設分は自動で対象になりません。",
          "命名だけでは権限が継承されません。"
        ],
        "reference": "https://docs.cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy"
      },
      {
        "number": 3,
        "category": "基盤とガバナンス",
        "prompt": "共有VPCを導入します。開発部はアプリを管理し、ネットワーク部は複数チームが使うサブネットを管理します。どの分担が合いますか？",
        "choices": [
          "各開発部が独立したVPCを管理",
          "全員がホスト側のネットワーク管理者になる",
          "サービスプロジェクトだけに共有元のVPCを置く",
          "ネットワーク部がホストプロジェクト、開発部がサービスプロジェクトを管理"
        ],
        "correct": 3,
        "reasons": [
          "サブネット管理が各部に分散します。",
          "開発部にも変更権限が広がります。",
          "共有元のネットワークはホスト側に置きます。",
          "共通ネットワークの管理と利用を分離できます。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/shared-vpc"
      },
      {
        "number": 4,
        "category": "基盤とガバナンス",
        "prompt": "Terraformで検証環境と本番の構成を管理します。共通部分の修正を一か所にまとめつつ、環境ごとに独立して変更を計画したい。どう分けますか？",
        "choices": [
          "同じ状態のまま端末だけ分ける",
          "共通モジュールと環境別のルート構成・状態に分ける",
          "全定義を環境別に複製する",
          "単一のルートと状態で両環境を一括管理"
        ],
        "correct": 1,
        "reasons": [
          "操作端末は管理対象の境界になりません。",
          "定義を再利用しつつ変更対象を環境単位で扱えます。",
          "共通修正の反映先が増えます。",
          "通常の計画に両環境が含まれます。"
        ],
        "reference": "https://docs.cloud.google.com/docs/terraform/best-practices/root-modules"
      },
      {
        "number": 5,
        "category": "基盤とガバナンス",
        "prompt": "新入社員に同じ開発ツールを用意し、ブラウザーから個別の開発環境を使わせます。Cloud Workstationsで構成のばらつきを抑えるには？",
        "choices": [
          "各自が任意のイメージを選ぶ",
          "同じリージョンだけ指定",
          "共通のワークステーション構成から各人の環境を作る",
          "全員が一つの作業環境を共用"
        ],
        "correct": 2,
        "reasons": [
          "ツールの差が生じます。",
          "場所をそろえてもツールは統一されません。",
          "環境のイメージなどを共通化できます。",
          "各人の作業を分けられません。"
        ],
        "reference": "https://docs.cloud.google.com/workstations/docs/overview"
      },
      {
        "number": 6,
        "category": "CI/CD",
        "prompt": "複数アプリのソースが同じリポジトリにあります。注文アプリのディレクトリに変更があるプッシュだけでビルドするには？",
        "choices": [
          "イメージのタグにアプリ名を付ける",
          "Cloud Buildのトリガーで対象ファイルのパスを絞る",
          "ブランチ名だけ絞る",
          "ビルドの制限時間を短縮"
        ],
        "correct": 1,
        "reasons": [
          "成果物の識別は起動条件とは別です。",
          "変更されたファイルの範囲で起動を判断できます。",
          "同じブランチで他アプリの変更も起きます。",
          "起動条件は変わりません。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/automating-builds/create-manage-triggers"
      },
      {
        "number": 7,
        "category": "CI/CD",
        "prompt": "Cloud Buildで独立したテストAとBが直列に動いています。Aを先頭に置いたまま、直後に記述したBもビルド開始時に実行するには？",
        "choices": [
          "BのwaitForを省略",
          "BのwaitForにAのIDを指定",
          "Bのタイムアウトを長くする",
          "BのwaitForに開始を表す「-」だけを指定"
        ],
        "correct": 3,
        "reasons": [
          "既定では先行工程の完了を待ちます。",
          "Aへの依存を明示することになります。",
          "開始できる条件は変わりません。",
          "先行工程の終了を待たずに開始できます。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/configuring-builds/configure-build-step-order"
      },
      {
        "number": 8,
        "category": "CI/CD",
        "prompt": "承認が必要なCloud Buildトリガーで、審査担当者がビルドを却下しました。対象のビルドはどうなりますか？",
        "choices": [
          "却下されたビルドは実行されない",
          "テストだけ実行される",
          "成果物の公開だけ止まる",
          "次のプッシュで却下分も承認される"
        ],
        "correct": 0,
        "reasons": [
          "開始前の審査で実行が見送られます。",
          "承認はテスト工程より前の判断です。",
          "ビルド全体が開始されません。",
          "新しい起動要求は過去の却下を変更しません。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/securing-builds/gate-builds-on-approval"
      },
      {
        "number": 9,
        "category": "CI/CD",
        "prompt": "配布処理だけが外部サービスの認証情報を必要とします。Cloud Buildで平文をリポジトリに置かず、利用範囲も限定する設計は？",
        "choices": [
          "全工程に共通の環境変数として渡す",
          "ソースの設定ファイルに値を書く",
          "コンテナイメージに値を含める",
          "Secret Managerを使い配布ステップだけに値を渡す"
        ],
        "correct": 3,
        "reasons": [
          "テスト工程にも値が渡ります。",
          "平文が変更履歴に残ります。",
          "イメージの配布先にも値が渡り得ます。",
          "ビルド用アカウントの参照先と利用工程を限定できます。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/securing-builds/use-secrets"
      },
      {
        "number": 10,
        "category": "CI/CD",
        "prompt": "Cloud Deployで新版の利用割合を10%、50%、100%と増やします。最初の段階で旧版と比較すべき指標は？",
        "choices": [
          "ビルドの所要時間だけ",
          "両版を合算した成功率だけ",
          "版ごとのリクエスト数に対する失敗率",
          "失敗の総数だけ"
        ],
        "correct": 2,
        "reasons": [
          "配信後の利用者への影響が分かりません。",
          "新版固有の変化が薄まります。",
          "流量差を考慮して品質を比較できます。",
          "新版の流量が少なく異常を見落とせます。"
        ],
        "reference": "https://docs.cloud.google.com/deploy/docs/deployment-strategies/canary"
      },
      {
        "number": 11,
        "category": "CI/CD",
        "prompt": "Cloud Deployで本番に新版を配布後、画面に不具合が見つかりました。データ形式は互換で、前回成功したリリースへ戻したい。どの操作が合いますか？",
        "choices": [
          "本番ターゲットに以前の正常なリリースを再展開",
          "検証ターゲットだけを戻す",
          "履歴の表示を旧版に切り替える",
          "同じ新版をもう一度配布"
        ],
        "correct": 0,
        "reasons": [
          "ロールバックでは以前のリリースを使った新しいロールアウトを作ります。",
          "本番には反映されません。",
          "表示だけでは配布先は変わりません。",
          "同じ不具合のある版が残ります。"
        ],
        "reference": "https://docs.cloud.google.com/deploy/docs/roll-back"
      },
      {
        "number": 12,
        "category": "サイト信頼性エンジニアリング",
        "prompt": "検索結果を1秒以内に正常表示できた割合をSLIにします。対象10万件のうち正常応答は9万9千件、そのうち1秒以内は9万6千件でした。SLIは？",
        "choices": [
          "4%",
          "96%",
          "99%",
          "約97%"
        ],
        "correct": 1,
        "reasons": [
          "条件を満たさなかった割合です。",
          "両条件を満たす9万6千件を対象全体で割ります。",
          "遅い正常応答も含んでいます。",
          "正常応答だけを分母にして失敗を除いています。"
        ],
        "reference": "https://sre.google/workbook/implementing-slos/"
      },
      {
        "number": 13,
        "category": "サイト信頼性エンジニアリング",
        "prompt": "チームではエラーバジェットを使い切った期間は、緊急修正を除く変更を止めると合意しています。今月分を使い切った直後、急ぎでない機能追加はどうしますか？",
        "choices": [
          "失敗した時間帯を集計から除外",
          "緊急復旧の修正も一律禁止",
          "配布を延期し信頼性の回復を優先",
          "予定どおり機能を配布"
        ],
        "correct": 2,
        "reasons": [
          "実際の利用者の影響が指標から消えます。",
          "例外として認めた復旧まで止めてしまいます。",
          "合意した基準で変更の速さと安定性を調整します。",
          "合意した停止条件に該当します。"
        ],
        "reference": "https://sre.google/workbook/error-budget-policy/"
      },
      {
        "number": 14,
        "category": "サイト信頼性エンジニアリング",
        "prompt": "障害後に担当者の判断ミスが判明しました。次の当番でも同じ障害を防げる振り返りにするには？",
        "choices": [
          "当時見えた情報を整理し、改善策に担当と期限を付ける",
          "担当者名と注意文だけを残す",
          "復旧時刻だけを記録する",
          "改善案を挙げて担当は決めない"
        ],
        "correct": 0,
        "reasons": [
          "判断の背景から仕組みの改善につなげられます。",
          "同じ状況での判断材料が変わりません。",
          "再発の条件が分かりません。",
          "実施の追跡が難しくなります。"
        ],
        "reference": "https://sre.google/sre-book/postmortem-culture/"
      },
      {
        "number": 15,
        "category": "可観測性と障害調査",
        "prompt": "購入処理が時々遅くなります。ある1回の処理で、在庫照会と決済のどちらに時間がかかったかを調べるには？",
        "choices": [
          "全体の月間平均を比較",
          "インスタンス台数だけを比較",
          "成功応答の件数だけ集計",
          "Cloud Traceでそのリクエストの各スパンを比較"
        ],
        "correct": 3,
        "reasons": [
          "特定の処理を識別できません。",
          "呼び出し別の時間は分かりません。",
          "成功しても遅い処理があります。",
          "処理区間ごとの時間と呼び出し関係を追えます。"
        ],
        "reference": "https://docs.cloud.google.com/trace/docs/overview"
      },
      {
        "number": 16,
        "category": "可観測性と障害調査",
        "prompt": "ログ本文の表記がチームごとに異なり、注文番号による検索が不安定です。Cloud Loggingで番号を同じ項目として検索するには？",
        "choices": [
          "ログの保存期間を延長",
          "構造化ログの共通フィールドに注文番号を記録",
          "本文の末尾に自由形式で追記",
          "ログの重要度に注文番号を入れる"
        ],
        "correct": 1,
        "reasons": [
          "検索用の項目は統一されません。",
          "本文の言い回しと独立して値を検索できます。",
          "表記の違いが残ります。",
          "重要度は事象の深刻さを示す項目です。"
        ],
        "reference": "https://docs.cloud.google.com/logging/docs/structured-logging"
      },
      {
        "number": 17,
        "category": "可観測性と障害調査",
        "prompt": "アプリは処理を断念するたびに専用ログを1件出します。コードを変えず、今後の断念件数を時系列にするには？",
        "choices": [
          "対象ログを数えるログベースのカウンタ指標",
          "処理時間の分布だけを記録",
          "ログのサンプルを1件保存",
          "CPU使用率を表示"
        ],
        "correct": 0,
        "reasons": [
          "フィルタに一致したエントリ数を集計できます。",
          "時間の分布は断念の発生件数を直接示しません。",
          "件数の推移は得られません。",
          "断念とCPU負荷は一対一で対応しません。"
        ],
        "reference": "https://docs.cloud.google.com/logging/docs/logs-based-metrics/counter-metrics"
      },
      {
        "number": 18,
        "category": "可観測性と障害調査",
        "prompt": "平均応答時間は変わらないのに、利用者の一部だけが極端に遅いと報告しています。遅い側の変化を追う指標は？",
        "choices": [
          "リクエスト総数",
          "応答時間の中央値だけ",
          "応答時間の99パーセンタイル",
          "応答時間の最小値"
        ],
        "correct": 2,
        "reasons": [
          "利用量だけでは待ち時間が分かりません。",
          "中央付近が同じでも遅い側は変化します。",
          "遅い側の境界を観測でき、平均に隠れる変化を捉えられます。",
          "速い側の値です。"
        ],
        "reference": "https://sre.google/sre-book/monitoring-distributed-systems/"
      },
      {
        "number": 19,
        "category": "性能と費用の最適化",
        "prompt": "月末だけ高負荷になるVMに縮小の推奨が出ました。観測期間に月末が含まれていません。性能を維持しながらサイズを見直すには？",
        "choices": [
          "料金表だけで最安の型を選ぶ",
          "月末の負荷と必要な余裕を確認して候補を試す",
          "推奨を全台に即時適用",
          "最も暇な時間だけで決定"
        ],
        "correct": 1,
        "reasons": [
          "実際の処理能力を確認できません。",
          "観測されていない繁忙期も含めて判断できます。",
          "繁忙期の性能が未確認です。",
          "必要なピーク容量を過小評価します。"
        ],
        "reference": "https://docs.cloud.google.com/compute/docs/instances/apply-machine-type-recommendations-for-instances"
      },
      {
        "number": 20,
        "category": "性能と費用の最適化",
        "prompt": "部門ごとの日次費用を社内のプロジェクト台帳とSQLで結合して分析したい。請求明細の取り込みを自動化するには？",
        "choices": [
          "予算通知を登録",
          "請求書の月間合計だけを転記",
          "CPU指標だけを保存",
          "Cloud Billingの利用料金データをBigQueryにエクスポート"
        ],
        "correct": 3,
        "reasons": [
          "通知だけでは明細テーブルを作れません。",
          "日別やプロジェクト別の内訳を失います。",
          "ストレージなどを含む実際の費用になりません。",
          "継続的に取り込んだ費用を台帳と結合できます。"
        ],
        "reference": "https://docs.cloud.google.com/billing/docs/how-to/export-data-bigquery"
      }
    ]
  }
};
