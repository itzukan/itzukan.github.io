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
      },
      {
        "number": 21,
        "category": "サイト信頼性エンジニアリング",
        "prompt": "注文画面の障害で、復旧担当者が各部署への状況説明に追われています。調査を続けながら、関係者に一貫した情報を届けるには？",
        "choices": [
          "調査を止め、各部署に個別に説明する",
          "連絡担当を決め、共有記録を基に定期報告する",
          "復旧が完了するまで全ての連絡を保留する",
          "各部署が個別に調査担当者へ問い合わせる"
        ],
        "correct": 1,
        "reasons": [
          "個別対応の間は復旧が進みません。",
          "連絡窓口をまとめて同じ状況記録を参照すれば、復旧作業と報告を並行できます。",
          "影響が続く間に関係者が判断する材料を得られません。",
          "問い合わせが集中し、調査の中断を減らせません。"
        ],
        "reference": "https://sre.google/sre-book/managing-incidents/"
      },
      {
        "number": 22,
        "category": "基盤とガバナンス",
        "prompt": "日次集計と帳票配信で必要な権限が異なります。担当者が異動しても処理を継続でき、操作主体も区別できる実行IDの設計は？",
        "choices": [
          "両処理に同じ管理者アカウントを使用",
          "処理ごとに担当者本人のIDを使用",
          "一つのサービスアカウントでジョブ名だけ分ける",
          "処理別のサービスアカウントに必要な権限だけを付与"
        ],
        "correct": 3,
        "reasons": [
          "実行主体が同じになり権限も過大です。",
          "担当者の異動や退職による停止の影響を受けます。",
          "ジョブの区別はできても権限を分離できません。",
          "人事異動から独立し、処理単位で権限と記録を分けられます。"
        ],
        "reference": "https://docs.cloud.google.com/iam/docs/service-account-overview"
      },
      {
        "number": 23,
        "category": "基盤とガバナンス",
        "prompt": "本番フォルダ配下に追加するプロジェクトにも本番の区分を引き継ぎ、対応する組織ポリシーの条件に利用したい。何を使いますか？",
        "choices": [
          "フォルダに付けるResource Managerのタグ",
          "プロジェクトごとのラベル",
          "プロジェクトの説明文",
          "請求先アカウントの表示名"
        ],
        "correct": 0,
        "reasons": [
          "タグは下位へ継承され、対応するポリシーの条件に使えます。",
          "ラベルはフォルダから継承されません。",
          "説明文はタグ条件の評価対象ではありません。",
          "費用の管理先を変えても階層の分類は継承されません。"
        ],
        "reference": "https://docs.cloud.google.com/resource-manager/docs/tags/tags-overview"
      },
      {
        "number": 24,
        "category": "基盤とガバナンス",
        "prompt": "ビルド時に社内専用の依存パッケージを参照します。配布元はVPC内からのみ到達可能です。ビルド用VMの保守をGoogleに任せる構成は？",
        "choices": [
          "VPC内の自社管理VMにビルド環境を常設",
          "既定プールと配布元のリージョンだけ統一",
          "VPCとプライベート接続したCloud Buildのプライベートプール",
          "既定プールで待ち時間だけ延長"
        ],
        "correct": 2,
        "reasons": [
          "到達できますがVMの保守が残ります。",
          "同じ地域でも内部経路は自動で作られません。",
          "管理された実行基盤から内部の配布元を利用できます。",
          "経路がない問題は解消しません。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/private-pools/private-pools-overview"
      },
      {
        "number": 25,
        "category": "CI/CD",
        "prompt": "一つのCloud Buildで生成した設定ファイルを、後続の別コンテナで読みます。ビルド終了後に残す必要がないとき、追加のストレージを用意せずに渡す場所は？",
        "choices": [
          "新設のCloud Storageバケット",
          "共有の/workspaceディレクトリ",
          "最初のコンテナ固有の一時領域",
          "最初のプロセスのメモリ"
        ],
        "correct": 1,
        "reasons": [
          "受け渡せますが追加の保存先が必要です。",
          "同一ビルドのステップ間でファイルを引き継げます。",
          "後続コンテナには共有されません。",
          "プロセスが終了すると失われます。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/configuring-builds/pass-data-between-steps"
      },
      {
        "number": 26,
        "category": "CI/CD",
        "prompt": "同じCloud Build設定を複数の支店で使い、ビルドごとに支店コードだけを差し替えます。秘密情報ではありません。設定の複製を避ける方法は？",
        "choices": [
          "ユーザー定義の置換変数を使う",
          "支店ごとに設定ファイルをコピー",
          "ビルドIDを支店コードとして固定",
          "実行ログに支店コードを追記"
        ],
        "correct": 0,
        "reasons": [
          "同じ設定のまま実行時に値を指定できます。",
          "共通修正を各コピーに反映する必要があります。",
          "ビルドIDは実行ごとに割り当てられます。",
          "記録だけでは処理に値を渡せません。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/configuring-builds/substitute-variable-values"
      },
      {
        "number": 27,
        "category": "CI/CD",
        "prompt": "Cloud Buildで完成したコンテナイメージをビルド成功時に保存し、ビルド結果にもそのイメージを表示したい。どの設定を使いますか？",
        "choices": [
          "ステップ内でイメージをプッシュするだけ",
          "イメージ名をログに出力するだけ",
          "ビルド用コンテナの名前だけを指定",
          "ビルド設定のimagesに出力イメージを指定"
        ],
        "correct": 3,
        "reasons": [
          "保存できてもそれだけではビルド結果のイメージ一覧に載りません。",
          "イメージ本体は保存されません。",
          "実行に使うイメージと生成物は別です。",
          "保存対象がビルド結果に記録されます。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/building/build-containers"
      },
      {
        "number": 28,
        "category": "CI/CD",
        "prompt": "Cloud Deployで検証環境への配置は成功しましたが、配置後に画面が開かない事例があります。実際に配置したアプリへの確認テストをロールアウトの成否に反映するには？",
        "choices": [
          "リリース名に検証済みと記載",
          "配置後の検証ジョブを有効にする",
          "ビルド前の構文検査だけを追加",
          "ビルド成果物のサイズだけを比較"
        ],
        "correct": 1,
        "reasons": [
          "名称を変えても動作は検査されません。",
          "配置先に対する確認をロールアウトの一部として実行できます。",
          "配置先での動作は分かりません。",
          "画面が開くかは確認できません。"
        ],
        "reference": "https://docs.cloud.google.com/deploy/docs/verify-deployment"
      },
      {
        "number": 29,
        "category": "CI/CD",
        "prompt": "検証環境でリリースR7を確認した後に、開発ブランチには別の変更が入りました。Cloud Deployで検証済みの版を次のターゲットに進めるには？",
        "choices": [
          "検証環境のR7をもう一度配布",
          "本番の旧リリースの説明をR7に変更",
          "R7を次のターゲットへ昇格する",
          "開発ブランチの先頭から再ビルド"
        ],
        "correct": 2,
        "reasons": [
          "本番ターゲットには進みません。",
          "実際の配布内容は変わりません。",
          "既存リリースを選んで次の配布先へ進めます。",
          "未検証の変更も含まれます。"
        ],
        "reference": "https://docs.cloud.google.com/deploy/docs/deploy-app-gke"
      },
      {
        "number": 30,
        "category": "CI/CD",
        "prompt": "Artifact Registryで古い試作版を整理したい一方、保守対象のタグが付いた版は古くても残します。削除前に影響も確認したい。どの運用が適切ですか？",
        "choices": [
          "経過日数の削除規則だけで即時運用",
          "全バージョンに保持規則だけを設定",
          "新しい版を一つだけ保持して古い版を削除",
          "経過日数の削除規則と保守対象の保持規則を組み合わせてドライラン"
        ],
        "correct": 3,
        "reasons": [
          "古い保守対象も削除候補に入ります。",
          "試作版も整理されません。",
          "保守対象が最新版とは限りません。",
          "保持条件に合う版を除外し、削除候補を先に確認できます。"
        ],
        "reference": "https://docs.cloud.google.com/artifact-registry/docs/repositories/cleanup-policy"
      },
      {
        "number": 31,
        "category": "サイト信頼性エンジニアリング",
        "prompt": "長い観測窓ではエラーの消費速度がまだ高くても、直近では復旧している場合に新たな緊急通知を抑えたい。長短二つの窓をどう使いますか？",
        "choices": [
          "長い窓と短い窓の両方で基準を超えたら通知",
          "どちらか一方で超えたら通知",
          "長い窓だけを評価",
          "短い窓だけを評価"
        ],
        "correct": 0,
        "reasons": [
          "影響の大きさと現在も続いていることを併せて確認できます。",
          "長い窓の過去の障害だけでも通知されます。",
          "直近の回復を反映するまで時間がかかります。",
          "ごく短い変動でも通知されやすくなります。"
        ],
        "reference": "https://sre.google/workbook/alerting-on-slos/"
      },
      {
        "number": 32,
        "category": "サイト信頼性エンジニアリング",
        "prompt": "SREチームが反復作業を減らします。利用者数に比例して負担が増えるトイルとして、自動化を優先する作業は？",
        "choices": [
          "障害を減らすための設計変更",
          "転記を不要にする仕組みの開発",
          "申請ごとに同じ項目を手で転記する作業",
          "新サービスの信頼性要件を初めて決める会議"
        ],
        "correct": 2,
        "reasons": [
          "将来に残る改善を生む開発です。",
          "反復作業そのものを取り除く活動です。",
          "反復的で手順が決まり、件数に比例して工数が増えます。",
          "利用者の期待を踏まえた個別の判断が必要です。"
        ],
        "reference": "https://sre.google/sre-book/eliminating-toil/"
      },
      {
        "number": 33,
        "category": "可観測性と障害調査",
        "prompt": "複数プロジェクトの新しいログを、組織側で決めた条件で中央のログバケットにも送ります。各プロジェクトの既存の転送は続けます。どれを選びますか？",
        "choices": [
          "中央バケットの保持日数だけ増やす",
          "各プロジェクトの既存シンクを中央向けに置き換える",
          "組織に子を含む非インターセプト型の集約シンクを作る",
          "組織に子を含めないシンクを作る"
        ],
        "correct": 2,
        "reasons": [
          "保存期間を変えても転送経路はできません。",
          "従来の転送先を維持できません。",
          "中央へ転送しつつ子のシンクでも処理を続けられます。",
          "子プロジェクトのログをまとめられません。"
        ],
        "reference": "https://docs.cloud.google.com/logging/docs/routing/overview"
      },
      {
        "number": 34,
        "category": "可観測性と障害調査",
        "prompt": "アプリの調査ログだけを180日間保持し、ほかのログは現在の保存期間を維持します。Cloud Loggingでどう分けますか？",
        "choices": [
          "ログの重要度を上げる",
          "調査ログ用バケットに180日の保持期間を設定し該当ログを送る",
          "共通バケット全体を180日に変更",
          "ログビューで180日分を選択"
        ],
        "correct": 1,
        "reasons": [
          "重要度だけでは保持期間を指定できません。",
          "保存先を分けると保持期間を個別に管理できます。",
          "ほかのログにも影響します。",
          "表示条件では保存期間を延ばせません。"
        ],
        "reference": "https://docs.cloud.google.com/logging/docs/buckets"
      },
      {
        "number": 35,
        "category": "可観測性と障害調査",
        "prompt": "予約サイトでログイン後に空席を検索する一連の操作を、利用者がいない深夜にも定期確認します。テスト用アカウントで複数段階の処理を検証する方法は？",
        "choices": [
          "合成モニタリングで操作の流れを定期実行",
          "トップページだけのHTTP応答を確認",
          "実利用者の検索ログだけを集計",
          "サーバーの空きメモリだけを監視"
        ],
        "correct": 0,
        "reasons": [
          "実際のアクセスを待たず複数段階の動作を検査できます。",
          "ログイン後の検索までは分かりません。",
          "利用のない時間に動作を確認できません。",
          "空席検索が成功したことを示しません。"
        ],
        "reference": "https://docs.cloud.google.com/monitoring/uptime-checks/introduction"
      },
      {
        "number": 36,
        "category": "可観測性と障害調査",
        "prompt": "毎分の測定値で待ち行列が100件を超えた状態が5分続いたら通知します。1分だけの急増は除きます。欠測がない場合に合う条件は？",
        "choices": [
          "5分間の最大値が100件超",
          "5分間の平均値が100件超",
          "毎分の値が100件を超えたら即通知",
          "毎分の値に対し100件超の再テスト期間を5分にする"
        ],
        "correct": 3,
        "reasons": [
          "一度の急増でも該当します。",
          "極端な一度の急増で平均も超え得ます。",
          "継続時間を確認していません。",
          "違反が継続した場合に条件を満たします。"
        ],
        "reference": "https://docs.cloud.google.com/monitoring/alerts/using-alerting-ui"
      },
      {
        "number": 37,
        "category": "可観測性と障害調査",
        "prompt": "当番チームがリクエスト数、失敗率、待ち時間を同じ時間軸で日常的に見比べます。担当交代後も同じ配置で確認するには？",
        "choices": [
          "請求レポートを共有する",
          "Cloud Monitoringのカスタムダッシュボードに各グラフを保存",
          "毎朝グラフの画像を一度だけ保存",
          "障害が起きた時刻だけを一覧にする"
        ],
        "correct": 1,
        "reasons": [
          "利用料金から各要求の待ち時間は読み取れません。",
          "必要な指標を一つの画面で継続して比較できます。",
          "その後の変化を追えません。",
          "通常時との指標比較ができません。"
        ],
        "reference": "https://docs.cloud.google.com/monitoring/docs/monitoring-overview"
      },
      {
        "number": 38,
        "category": "性能と費用の最適化",
        "prompt": "月末の費用が予算を超えそうなら、実際に超える前に担当者が調査を始めます。課金を自動停止する予定はありません。どの通知が適切ですか？",
        "choices": [
          "実費が予算の100%に達する条件",
          "実費が予算の120%に達する条件",
          "請求書発行時の通知だけ",
          "予測費用が予算の100%に達する条件"
        ],
        "correct": 3,
        "reasons": [
          "到達前に予測で判断できません。",
          "既に超過しています。",
          "対象期間中の予測に使えません。",
          "期間末の見込みを基に注意を促せます。"
        ],
        "reference": "https://docs.cloud.google.com/billing/docs/how-to/budgets"
      },
      {
        "number": 39,
        "category": "性能と費用の最適化",
        "prompt": "夜間の画像変換を安価なSpot VMに移します。中断されても完了済みの作業をやり直さず、翌朝までの処理に余裕があります。どの設計が適切ですか？",
        "choices": [
          "全件終了まで出力を保存しない",
          "夜間は中断がない前提で実行",
          "小分けにして結果を永続化し、未完了分だけ再実行",
          "完了記録はVMのメモリだけに置く"
        ],
        "correct": 2,
        "reasons": [
          "途中で停止すると完了分も再計算になります。",
          "時間帯で容量の継続は保証されません。",
          "VMの停止後も完了分を識別できます。",
          "停止時に進捗を失います。"
        ],
        "reference": "https://docs.cloud.google.com/compute/docs/instances/spot"
      },
      {
        "number": 40,
        "category": "性能と費用の最適化",
        "prompt": "Cloud Runの社内ツールは夜間の利用がなく、翌朝の最初の起動待ちを許容します。現在はサービスの最小インスタンス数が3で、ほかに下限指定はありません。待機費用を減らすには？",
        "choices": [
          "最小インスタンス数を0にする",
          "最小インスタンス数を5にする",
          "最大数を3にして最小数も3のままにする",
          "要求のタイムアウトだけ短くする"
        ],
        "correct": 0,
        "reasons": [
          "要求がないときにゼロまで縮小できるようになります。",
          "待機させる数が増えます。",
          "待機数の下限は変わりません。",
          "設定した待機数は減りません。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/configuring/min-instances"
      },
      {
        "number": 41,
        "category": "可観測性と障害調査",
        "prompt": "注文APIでは、応答時間、毎秒のリクエスト数、エラー率を監視しています。Google SREの四つのゴールデンシグナルをそろえるため、残る一つの観点から何を加えますか？",
        "choices": [
          "地域別のリクエスト数",
          "失敗した応答の所要時間",
          "接続プールの上限に対する使用中の接続数の割合",
          "タイムアウトの発生率"
        ],
        "correct": 2,
        "reasons": [
          "地域別に分けてもトラフィックの指標です。",
          "失敗時に絞ったレイテンシの指標です。",
          "接続枠をどれだけ使い切りつつあるかを示す飽和度の指標です。",
          "エラーの種類を限定した発生率です。"
        ],
        "reference": "https://sre.google/sre-book/monitoring-distributed-systems/"
      },
      {
        "number": 42,
        "category": "基盤とガバナンス",
        "prompt": "Terraformを複数人で管理しています。担当者ごとに手元の状態ファイルが違い、計画の前提がそろいません。Cloud Storageを使って改善するには？",
        "choices": [
          "各自の計画結果を毎晩まとめる",
          "共通のリモートバックエンドに状態を保存する",
          "担当者別に異なるバケットで状態を管理する",
          "構成ファイルだけを共有する"
        ],
        "correct": 1,
        "reasons": [
          "計画の前提となる状態は統一されません。",
          "同じ環境を扱う担当者が共通の状態を参照できます。",
          "状態が分かれたままになります。",
          "意図した構成と実際のリソースの対応記録は別です。"
        ],
        "reference": "https://docs.cloud.google.com/docs/terraform/resource-management/store-state"
      },
      {
        "number": 43,
        "category": "基盤とガバナンス",
        "prompt": "開発者には対象リソースの作成を許可したまま、対応サービスの新規作成先を会社指定の地域に制限したい。どの仕組みが適切ですか？",
        "choices": [
          "組織ポリシーでリソースのロケーションを制約",
          "全開発者から作成権限を外す",
          "地域名をラベルに記録する",
          "費用レポートを地域別に分ける"
        ],
        "correct": 0,
        "reasons": [
          "対応リソースの作成時に配置先のルールを適用できます。",
          "許可された地域での作成まで止まります。",
          "分類しても作成先を強制できません。",
          "作成後の集計であり予防になりません。"
        ],
        "reference": "https://docs.cloud.google.com/resource-manager/docs/organization-policy/overview"
      },
      {
        "number": 44,
        "category": "基盤とガバナンス",
        "prompt": "社外の承認済みCI基盤からGoogle Cloudへ成果物を配布します。既存の外部IDを使い、長期のサービスアカウント鍵を保管せずに済む方法は？",
        "choices": [
          "サービスアカウント鍵を毎年更新する",
          "担当者の個人IDで毎回手動ログインする",
          "プロジェクト名をCIの変数に登録する",
          "Workload Identity連携で短期認証情報を使う"
        ],
        "correct": 3,
        "reasons": [
          "更新間も鍵の保管が必要です。",
          "CI自身の外部IDを利用できません。",
          "対象の識別だけでは実行主体を認証できません。",
          "信頼する外部IDに基づき短期間のアクセスを許可できます。"
        ],
        "reference": "https://docs.cloud.google.com/iam/docs/workload-identity-federation"
      },
      {
        "number": 45,
        "category": "基盤とガバナンス",
        "prompt": "GKEの検証クラスタでは新機能を早く評価し、本番には導入実績が増えた版を使います。どちらも自動更新を利用する場合のリリースチャンネルの組み合わせは？",
        "choices": [
          "両方ともRapid",
          "両方ともStable",
          "検証はRapid、本番はStable",
          "検証はStable、本番はRapid"
        ],
        "correct": 2,
        "reasons": [
          "本番で成熟を待つ方針を反映できません。",
          "検証側で新機能を先行評価する機会が減ります。",
          "Rapidで早めに試し、Stableでは成熟した版を利用できます。",
          "新しい版が本番側に先に届きやすくなります。"
        ],
        "reference": "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/release-channels"
      },
      {
        "number": 46,
        "category": "CI/CD",
        "prompt": "Cloud Buildでアプリのソースだけを更新しても、毎回同じ依存パッケージを再インストールしています。前回のDockerレイヤーキャッシュを利用できる場合の改善は？",
        "choices": [
          "ビルドの制限時間だけを延ばす",
          "依存定義のコピーとインストールをソース全体のコピーより先に行う",
          "最初にソース全体をコピーする",
          "依存処理の直前に毎回時刻を書き込む"
        ],
        "correct": 1,
        "reasons": [
          "処理時間を減らす工夫にはなりません。",
          "依存定義が同じなら先行レイヤーを再利用しやすくなります。",
          "ソース変更で後続の依存処理も再実行されやすくなります。",
          "毎回内容が変わり後続の再利用を妨げます。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/optimize-builds/speeding-up-builds"
      },
      {
        "number": 47,
        "category": "CI/CD",
        "prompt": "Cloud Buildの同一ステップにscript、args、entrypointを指定したところ、構成の検証で止まりました。処理をscriptにまとめる方針ならどう直しますか？",
        "choices": [
          "argsだけを外す",
          "entrypointだけを外す",
          "三つとも残し記述順を変える",
          "同じステップからargsとentrypointの両方を外す"
        ],
        "correct": 3,
        "reasons": [
          "entrypointとの競合が残ります。",
          "argsとの競合が残ります。",
          "項目の併用条件は順番に依存しません。",
          "scriptはその二つと同一ステップで併用できません。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/configuring-builds/run-bash-scripts"
      },
      {
        "number": 48,
        "category": "CI/CD",
        "prompt": "Cloud DeployからGKEへ配布します。クラスタを示すターゲットと配布順は定義済みです。どのKubernetesマニフェストを使って配置するかを記述するファイルは？",
        "choices": [
          "Skaffoldの構成ファイル",
          "Cloud Billingの予算設定",
          "ターゲットの承認履歴",
          "コンテナのDockerfile"
        ],
        "correct": 0,
        "reasons": [
          "使用するマニフェストや配置方法を定義します。",
          "費用を管理する設定です。",
          "承認の記録は配置内容を指定しません。",
          "イメージの作り方を定義するファイルです。"
        ],
        "reference": "https://docs.cloud.google.com/deploy/docs/deploy-app-gke"
      },
      {
        "number": 49,
        "category": "CI/CD",
        "prompt": "検証先へのロールアウト成功後、30分待ってから次のターゲットへ自動昇格させたい。Cloud Deployでこの条件を直接表現するには？",
        "choices": [
          "待ち時間を指定したpromoteReleaseRule",
          "手動承認を必須にするだけ",
          "ビルドのタイムアウトを30分にする",
          "同じターゲットの失敗時の再試行を設定"
        ],
        "correct": 0,
        "reasons": [
          "成功したリリースを指定の待ち時間後に次へ進められます。",
          "人の判断を待つ仕組みで時間による昇格ではありません。",
          "ビルド時間の上限と昇格の待ち時間は別です。",
          "成功後に次の環境へ進む条件になりません。"
        ],
        "reference": "https://docs.cloud.google.com/deploy/docs/automation"
      },
      {
        "number": 50,
        "category": "CI/CD",
        "prompt": "タグの付け替えが可能なArtifact Registryで、半年前の配布と同じ内容のイメージを後から特定します。イメージ本体は保管済みです。何を記録しますか？",
        "choices": [
          "配布日の年月だけ",
          "イメージサイズだけ",
          "リポジトリとイメージ名を含むダイジェスト指定の参照",
          "latestタグだけ"
        ],
        "correct": 2,
        "reasons": [
          "同じ月に複数の版が存在し得ます。",
          "内容が違っても同じサイズになり得ます。",
          "内容に対応する識別子で特定できます。",
          "後で別の版を指し得ます。"
        ],
        "reference": "https://docs.cloud.google.com/artifact-registry/docs/docker/names"
      },
      {
        "number": 51,
        "category": "CI/CD",
        "prompt": "Cloud Deployで同じリリースが検証環境では成功し、本番では失敗しました。本番への配置試行だけの状態を調べるには何を開きますか？",
        "choices": [
          "検証環境のロールアウト",
          "本番ターゲットに対するロールアウト",
          "配信パイプラインのターゲット順だけ",
          "ビルド元のコミットだけ"
        ],
        "correct": 1,
        "reasons": [
          "別のターゲットで成功した試行です。",
          "特定リリースを特定ターゲットへ配布した試行を表します。",
          "予定された経路だけでは各試行の結果は分かりません。",
          "同じコードでも配置先別の結果は異なります。"
        ],
        "reference": "https://docs.cloud.google.com/deploy/docs/overview"
      },
      {
        "number": 52,
        "category": "サイト信頼性エンジニアリング",
        "prompt": "月間の対象リクエストがちょうど50万件で、成功率の目標は99.95%以上です。すでに失敗が180件あるとき、この月に許容できる追加の失敗は最大何件ですか？",
        "choices": [
          "250件",
          "180件",
          "320件",
          "70件"
        ],
        "correct": 3,
        "reasons": [
          "月全体の許容数であり、すでに使った分が含まれます。",
          "これは発生済みの失敗数です。",
          "追加すると計500件になり、成功率は99.9%に下がります。",
          "許容数は50万件の0.05%で250件です。180件を引くと70件です。"
        ],
        "reference": "https://sre.google/workbook/implementing-slos/"
      },
      {
        "number": 53,
        "category": "サイト信頼性エンジニアリング",
        "prompt": "長時間の障害で指揮担当が交代します。誰が判断を下すか曖昧になる時間を作らないための引き継ぎは？",
        "choices": [
          "交代を当事者だけの合意にする",
          "後任と状況を確認し、引き受けの明示後に交代を全員へ知らせる",
          "記録を送って返事を待たずに離席する",
          "新旧担当が別々に指示を続ける"
        ],
        "correct": 1,
        "reasons": [
          "周囲が旧担当に判断を求め続ける可能性があります。",
          "責任の移動を当事者とチームの両方が確認できます。",
          "後任が指揮を引き受けたか不明です。",
          "判断が衝突するおそれがあります。"
        ],
        "reference": "https://sre.google/sre-book/managing-incidents/"
      },
      {
        "number": 54,
        "category": "サイト信頼性エンジニアリング",
        "prompt": "セール中に処理能力の限界が近づきました。注文確定を優先し、関連商品の推薦は一時的に省略できます。利用者への影響を抑える設計は？",
        "choices": [
          "混雑時には推薦処理を省いて注文処理を維持する",
          "全処理を無制限に待ち行列へ積む",
          "失敗した推薦を直ちに何度も再実行する",
          "推薦を優先して注文受付を停止する"
        ],
        "correct": 0,
        "reasons": [
          "重要度の低い処理を減らし主要機能の余力を確保します。",
          "待ち時間とメモリ使用量が増え続けます。",
          "混雑中の負荷をさらに増やします。",
          "守りたい機能の優先順位が逆です。"
        ],
        "reference": "https://sre.google/sre-book/addressing-cascading-failures/"
      },
      {
        "number": 55,
        "category": "サイト信頼性エンジニアリング",
        "prompt": "配送日計算の不具合を修正しました。入力となる日付と期待する結果は判明しています。同じ不具合の再発を変更のたびに早く検知するには？",
        "choices": [
          "本番のCPU使用率だけを監視する",
          "毎回異なる日付を一つだけ無作為に選ぶ",
          "その日付と期待値の組を自動回帰テストに加える",
          "障害記録に修正日を書く"
        ],
        "correct": 2,
        "reasons": [
          "計算結果が誤っても負荷は変わらない場合があります。",
          "再発条件を必ず確認できるわけではありません。",
          "過去の失敗条件で結果を継続的に照合できます。",
          "記録だけでは将来の変更を検査できません。"
        ],
        "reference": "https://sre.google/sre-book/testing-reliability/"
      },
      {
        "number": 56,
        "category": "可観測性と障害調査",
        "prompt": "同時刻に多数のリクエストが届く環境で、一つのリクエストに関連する複数のログをログエクスプローラでまとめたい。どの項目をそろえますか？",
        "choices": [
          "同じ秒に発生したログの時刻",
          "全ログの重要度",
          "同じサービスのバージョン名",
          "同じ処理に属するログのtraceフィールド"
        ],
        "correct": 3,
        "reasons": [
          "無関係のリクエストも混ざります。",
          "同じ重要度の別処理と区別できません。",
          "同じ版が処理した複数の要求が混ざります。",
          "共通のトレース識別子で関連する記録を結び付けられます。"
        ],
        "reference": "https://docs.cloud.google.com/logging/docs/view/correlate-logs"
      },
      {
        "number": 57,
        "category": "可観測性と障害調査",
        "prompt": "計画保守の2時間だけ、対象のアラートポリシーによる通知を止めたい。監視データは収集し続け、終了後の戻し忘れも避けます。どれを選びますか？",
        "choices": [
          "対象と開始・終了時刻を指定してスヌーズする",
          "監視エージェントを停止する",
          "通知先を削除して後で手動登録する",
          "全プロジェクトの通知先を停止する"
        ],
        "correct": 0,
        "reasons": [
          "期間を限定して通知を抑えられます。",
          "保守中のデータが欠けます。",
          "復元を忘れるおそれがあります。",
          "保守対象外の異常も通知されなくなります。"
        ],
        "reference": "https://docs.cloud.google.com/monitoring/alerts/snooze"
      },
      {
        "number": 58,
        "category": "可観測性と障害調査",
        "prompt": "複数プロジェクトの運用担当者が、同じCloud Monitoring画面で各プロジェクトの指標を見比べたい。元のリソースは移動しません。何を構成しますか？",
        "choices": [
          "各プロジェクトで同名のダッシュボードを作成",
          "監視の中心となるプロジェクトの指標スコープに各プロジェクトを追加",
          "請求先を一つに統一",
          "ログの保存期間を統一"
        ],
        "correct": 1,
        "reasons": [
          "名前をそろえても一画面に集まりません。",
          "複数の監視対象の指標をまとめて参照できます。",
          "費用をまとめても指標の参照範囲は変わりません。",
          "ログの保持と指標スコープは別です。"
        ],
        "reference": "https://docs.cloud.google.com/monitoring/settings/multiple-projects"
      },
      {
        "number": 59,
        "category": "性能と費用の最適化",
        "prompt": "同じリージョンで対象のCompute Engineリソースを長期間使います。常時必要な量は安定し、繁忙期だけ追加容量が必要です。利用不足のリスクを抑えながら確約利用割引を使うには？",
        "choices": [
          "最大需要を全期間分確約する",
          "毎月使った後で前月分の確約を決める",
          "割引のため全処理を常時最大台数で動かす",
          "継続して使う基礎部分を確約し、増加分は変動に合わせる"
        ],
        "correct": 3,
        "reasons": [
          "通常期に未使用分の負担が生じます。",
          "将来の利用に対する契約であり過去分に遡れません。",
          "不要な稼働が増えます。",
          "安定分に割引を適用し、通常期に余る確約を抑えます。"
        ],
        "reference": "https://docs.cloud.google.com/compute/docs/instances/committed-use-discounts-overview"
      },
      {
        "number": 60,
        "category": "性能と費用の最適化",
        "prompt": "同じ請求先を使う多数のプロジェクトを費用負担部門別に集計します。プロジェクト名を変えず、今後の集計用に統一した分類を付けるには？",
        "choices": [
          "全プロジェクトに同じ部門コードを付ける",
          "部門ごとに監視の通知先を変更する",
          "部門コードを値とする共通キーのプロジェクトラベル",
          "担当者の自由記述を説明欄に残す"
        ],
        "correct": 2,
        "reasons": [
          "負担先の違いを識別できません。",
          "通知先は費用の分類情報ではありません。",
          "同じキーで費用負担先を分類できます。",
          "表記がそろわずラベル集計に使えません。"
        ],
        "reference": "https://docs.cloud.google.com/resource-manager/docs/creating-managing-labels"
      },
      {
        "number": 61,
        "category": "可観測性と障害調査",
        "prompt": "障害が起きると失敗応答だけが数ミリ秒で返り、正常な応答は遅くなります。全体の平均応答時間が短くなった理由を調べるには？",
        "choices": [
          "応答時間を成功と失敗に分けて比較する",
          "成功と失敗をまとめた平均だけを毎月計算する",
          "最も速かった応答だけを抽出する",
          "要求の総数だけを見る"
        ],
        "correct": 0,
        "reasons": [
          "速い失敗が全体平均を下げていても正常応答の遅延を把握できます。",
          "集計期間を変えても速い失敗と正常応答が混ざります。",
          "最小値では正常な処理の遅さを把握できません。",
          "件数だけでは応答時間の違いが分かりません。"
        ],
        "reference": "https://sre.google/sre-book/monitoring-distributed-systems/"
      },
      {
        "number": 62,
        "category": "基盤とガバナンス",
        "prompt": "GKEで毎週の更新時間帯は設定済みです。年末商戦の数日間だけ、対象となる自動アップグレードを避けるには？",
        "choices": [
          "ノードの上限数を増やす",
          "通知先に販売担当を追加",
          "商戦期間にメンテナンス除外を設定",
          "毎週の時間帯を1時間ずらす"
        ],
        "correct": 2,
        "reasons": [
          "更新時期は指定できません。",
          "通知だけでは更新時期は変わりません。",
          "特定期間を通常の更新予定から除外できます。",
          "商戦期間にも更新枠が残ります。"
        ],
        "reference": "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/maintenance-windows-and-exclusions"
      },
      {
        "number": 63,
        "category": "基盤とガバナンス",
        "prompt": "小規模チームがKubernetesで業務アプリを運用します。Podの要件は指定し、基盤ノードの準備や管理をできるだけGoogleに任せたい。最も適した方式は？",
        "choices": [
          "個別VMに直接アプリを配置",
          "GKE Autopilot",
          "自社管理VMにクラスタを構築",
          "GKE Standardでノードプールを手動管理"
        ],
        "correct": 1,
        "reasons": [
          "Kubernetesで運用する要件から外れます。",
          "ワークロードに合わせたノード管理をGoogleに任せられます。",
          "基盤の準備や保守も自社が担当します。",
          "ノードの構成管理が残ります。"
        ],
        "reference": "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/autopilot-overview"
      },
      {
        "number": 64,
        "category": "基盤とガバナンス",
        "prompt": "Terraformの共通モジュールを複数環境で使います。環境ごとに異なるプロジェクトIDを指定し忘れたとき、誤った既定先が選ばれない設計は？",
        "choices": [
          "本番IDを既定値にする",
          "開発IDを既定値にする",
          "説明文にだけ対象IDを書く",
          "必須の入力変数にして既定値を設けない"
        ],
        "correct": 3,
        "reasons": [
          "省略時に本番が選ばれます。",
          "検証環境で省略しても開発が選ばれます。",
          "実際の入力を必須にできません。",
          "呼び出し側に対象の明示を求められます。"
        ],
        "reference": "https://docs.cloud.google.com/docs/terraform/best-practices/general-style-structure"
      },
      {
        "number": 65,
        "category": "CI/CD",
        "prompt": "保守担当が必要なときだけ指定ブランチのビルドを起動します。コミットがなくても実行でき、起動設定は保存したい。どれを選びますか？",
        "choices": [
          "毎朝定刻だけに起動する設定",
          "Cloud Buildの手動トリガー",
          "プッシュ時だけ起動するトリガー",
          "タグ作成時だけ起動するトリガー"
        ],
        "correct": 1,
        "reasons": [
          "任意の時刻に実行する要件を満たしません。",
          "保存した構成を担当者の判断で実行できます。",
          "変更を送らないと起動しません。",
          "毎回タグの作成が必要です。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/automating-builds/schedule-builds"
      },
      {
        "number": 66,
        "category": "CI/CD",
        "prompt": "別の処理基盤がデータ作成完了をPub/Subに通知します。ソースの変更がなくても通知を受けてCloud Buildを直接起動するには？",
        "choices": [
          "ビルド結果を送る通知先を増やす",
          "ビルド時に読み込む変数を追加",
          "完了通知のトピックを指定したPub/Subトリガー",
          "ソースの変更パスを絞る"
        ],
        "correct": 2,
        "reasons": [
          "終了後の通知であり開始条件ではありません。",
          "値を定義してもイベントは購読されません。",
          "トピックへのメッセージを起動条件にできます。",
          "ファイルの変更は発生していません。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/automating-builds/create-pubsub-triggers"
      },
      {
        "number": 67,
        "category": "CI/CD",
        "prompt": "Cloud Buildで並列コンパイル中は全CPUが埋まり、ストレージと通信には余裕があります。さらに並列化できる場合、ビルド短縮のため最初に比較する構成は？",
        "choices": [
          "vCPU数が多いビルドマシン",
          "ディスク容量だけを拡大",
          "タイムアウトだけを短縮",
          "ログの保持期間を延長"
        ],
        "correct": 0,
        "reasons": [
          "並列処理の余力が増えます。起動待ちを含む総時間で比較します。",
          "CPUの並列処理能力は増えません。",
          "完了前に打ち切る可能性があります。",
          "計算に使える資源は変わりません。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/optimize-builds/increase-vcpu-for-builds"
      },
      {
        "number": 68,
        "category": "CI/CD",
        "prompt": "Cloud Deployで同じ段階にある東西二つの環境へ、一回の配布操作で同時に展開したい。どの構成を使いますか？",
        "choices": [
          "東の次に西を置く直列パイプライン",
          "東側だけでカナリアの比率を増やす",
          "一つのターゲットに承認者を二人置く",
          "東西を子ターゲットに持つマルチターゲット"
        ],
        "correct": 3,
        "reasons": [
          "二つが別々の段階になります。",
          "西側の配布は始まりません。",
          "承認者の数は配布先の数を変えません。",
          "一つの段階から複数先へ並行して配布できます。"
        ],
        "reference": "https://docs.cloud.google.com/deploy/docs/parallel"
      },
      {
        "number": 69,
        "category": "CI/CD",
        "prompt": "需要予測の再学習で、入力の数量列が数値から文字列に変わりました。学習資源を消費する前に異常を検知する工程は？",
        "choices": [
          "学習後に予測誤差を計算",
          "推論APIの稼働率を確認",
          "学習用コンテナの起動だけを確認",
          "取り込み直後に期待するスキーマと照合"
        ],
        "correct": 3,
        "reasons": [
          "学習前に止めるには遅すぎます。",
          "入力列の型を検査できません。",
          "起動できてもデータの形式は保証されません。",
          "列名や型の不一致を学習前に判定できます。"
        ],
        "reference": "https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning"
      },
      {
        "number": 70,
        "category": "CI/CD",
        "prompt": "配送予測モデルを再学習しました。入力形式もテストも正常ですが、本番モデルより予測誤差が増えた候補は配布したくありません。どの判定を追加しますか？",
        "choices": [
          "同じ未学習の評価データで現行版と候補の誤差を比較",
          "学習時間の短い候補を採用",
          "モデルファイルが新しければ採用",
          "学習データの行数だけを比較"
        ],
        "correct": 0,
        "reasons": [
          "同じ条件で予測品質の低下を判定できます。",
          "処理時間は予測の正確さを示しません。",
          "更新日時から品質は判断できません。",
          "データ量だけでは未知の事例への誤差は分かりません。"
        ],
        "reference": "https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning"
      },
      {
        "number": 71,
        "category": "サイト信頼性エンジニアリング",
        "prompt": "午前は100件中90件、午後は900件中900件が成功しました。リクエストを同じ重みで数える一日の成功率は？",
        "choices": [
          "100%",
          "99%",
          "95%",
          "90%"
        ],
        "correct": 1,
        "reasons": [
          "午後の結果だけを使っています。",
          "成功990件を合計1000件で割ります。",
          "午前と午後の率を同じ重みで平均した値です。",
          "午前の結果だけを使っています。"
        ],
        "reference": "https://sre.google/workbook/implementing-slos/"
      },
      {
        "number": 72,
        "category": "サイト信頼性エンジニアリング",
        "prompt": "障害対応中、複数の担当者が別々の復旧変更を同時に始めようとしています。変更の衝突を防ぎ、どの操作が効いたかを追える体制は？",
        "choices": [
          "連絡担当が報告の合間に別の変更を試す",
          "復旧後に最終状態だけ保存",
          "実際の変更を運用担当班に集約し操作を記録する",
          "全員が独自に変更して最後に報告"
        ],
        "correct": 2,
        "reasons": [
          "運用担当の把握しない変更が増えます。",
          "途中の判断と結果の対応が残りません。",
          "変更の順序と結果を一か所で管理できます。",
          "同時変更の影響を切り分けにくくなります。"
        ],
        "reference": "https://sre.google/sre-book/managing-incidents/"
      },
      {
        "number": 73,
        "category": "サイト信頼性エンジニアリング",
        "prompt": "夜間の一次当番が応答できない場合に備えます。誰がいつ引き受けるかを明確にするには？",
        "choices": [
          "二次当番と応答期限を定め、未応答時の引き継ぎを取り決める",
          "一次当番だけに繰り返し通知",
          "全員に通知し担当は決めない",
          "勤務表だけを翌朝見直す"
        ],
        "correct": 0,
        "reasons": [
          "一次担当が不在でも次の担当が判断できます。",
          "応答できない状況が続くと対応が止まります。",
          "誰が引き受けるか曖昧です。",
          "その夜の未応答に対処できません。"
        ],
        "reference": "https://sre.google/sre-book/being-on-call/"
      },
      {
        "number": 74,
        "category": "可観測性と障害調査",
        "prompt": "画像処理のログに処理時間が数値で記録されています。今後の処理時間のばらつきや遅い側の傾向をログから把握したい。何を作りますか？",
        "choices": [
          "全処理のログ件数だけを数える指標",
          "最新の処理時間だけを表示する欄",
          "エラー率だけを示すグラフ",
          "処理時間を抽出する分布型のログベース指標"
        ],
        "correct": 3,
        "reasons": [
          "処理時間の大小が失われます。",
          "一件だけでは分布は分かりません。",
          "正常終了した処理の遅さを捉えられません。",
          "値を範囲ごとに集計し分布を確認できます。"
        ],
        "reference": "https://docs.cloud.google.com/logging/docs/logs-based-metrics/distribution-metrics"
      },
      {
        "number": 75,
        "category": "可観測性と障害調査",
        "prompt": "Metrics ExplorerでVMごとのリクエスト数を見ています。各ゾーンの合計を一つの線ずつ表示するには？",
        "choices": [
          "VM名ごとに線を分ける",
          "同じ時間幅にそろえ、ゾーンでグループ化して合計する",
          "全VMを一つに合計する",
          "ゾーンで分けて平均をとる"
        ],
        "correct": 1,
        "reasons": [
          "同じゾーンのVMがまとまりません。",
          "ゾーン内のVMをまとめ、ゾーン間の違いを残せます。",
          "ゾーン別の内訳が消えます。",
          "VMあたりの平均になり合計と異なります。"
        ],
        "reference": "https://docs.cloud.google.com/monitoring/charts/metrics-selector"
      },
      {
        "number": 76,
        "category": "可観測性と障害調査",
        "prompt": "稼働確認の指標を毎分送る装置があります。数値がゼロでも受信していれば正常で、10分間届かない場合だけ通知したい。どの条件が適切ですか？",
        "choices": [
          "値が前回と同じなら通知",
          "値が上限を超えたら通知",
          "10分間の指標の欠如を検知する",
          "値がゼロなら通知"
        ],
        "correct": 2,
        "reasons": [
          "同じ値の連続は欠測ではありません。",
          "データが届かない状態を直接検知できません。",
          "測定値が届かない状態を判定できます。",
          "正常に届いたゼロも異常になります。"
        ],
        "reference": "https://docs.cloud.google.com/monitoring/alerts/metric-absence"
      },
      {
        "number": 77,
        "category": "可観測性と障害調査",
        "prompt": "本番アプリで同種の例外が大量に記録されます。似た例外をまとめ、発生件数の多いものから修正したい。どの画面が適切ですか？",
        "choices": [
          "VMの台数グラフ",
          "Error Reportingのエラーグループ",
          "Cloud Traceの単一リクエスト詳細",
          "請求明細のサービス別集計"
        ],
        "correct": 1,
        "reasons": [
          "例外の内容や件数が分かりません。",
          "関連する例外をまとめて発生状況を確認できます。",
          "一回の呼び出しだけでは全体の頻度は分かりません。",
          "例外の種類を区別できません。"
        ],
        "reference": "https://docs.cloud.google.com/error-reporting/docs/grouping-errors"
      },
      {
        "number": 78,
        "category": "性能と費用の最適化",
        "prompt": "本番サービスのCPU負荷が上昇しました。どの関数がCPU時間を多く使っているかを継続的なサンプリングで把握したい。どれを使いますか？",
        "choices": [
          "Cloud Profiler",
          "稼働時間チェック",
          "インスタンス別の費用一覧",
          "ビルド履歴"
        ],
        "correct": 0,
        "reasons": [
          "実行中のコードの資源消費を関数単位で調べられます。",
          "外からの応答確認だけでは関数を特定できません。",
          "処理内部のCPU時間を示しません。",
          "本番で実行中の関数の負荷は分かりません。"
        ],
        "reference": "https://docs.cloud.google.com/profiler/docs/about-profiler"
      },
      {
        "number": 79,
        "category": "性能と費用の最適化",
        "prompt": "GKEでPodのCPUとメモリの要求量を見直します。まず実績に基づく推奨値だけを取得し、自動変更はしません。どの設定が合いますか？",
        "choices": [
          "ノード数の下限だけを変更する",
          "要求量を固定で半分にする",
          "Vertical Pod Autoscalerの更新モードをOffにする",
          "Horizontal Pod Autoscalerでレプリカ数を増やす"
        ],
        "correct": 2,
        "reasons": [
          "個々のPodの必要量は評価できません。",
          "利用実績を確認する前に変更してしまいます。",
          "推奨値を生成しながら自動適用を止められます。",
          "Pod一つあたりの要求量の推奨ではありません。"
        ],
        "reference": "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/verticalpodautoscaler"
      },
      {
        "number": 80,
        "category": "性能と費用の最適化",
        "prompt": "経理から先月の請求書と突き合わせるため、調整額や税を含めた費用の明細を取得するよう依頼されました。どのレポートが適切ですか？",
        "choices": [
          "今月の予算超過予測",
          "VMのサイズ変更推奨",
          "サービスの稼働率レポート",
          "請求書の月を指定した費用テーブル"
        ],
        "correct": 3,
        "reasons": [
          "先月確定した金額の照合には使えません。",
          "節約の候補であり請求明細ではありません。",
          "稼働状況から税や調整額は確認できません。",
          "請求書に対応する費用の内訳を確認できます。"
        ],
        "reference": "https://docs.cloud.google.com/billing/docs/how-to/cost-table"
      },
      {
        "number": 81,
        "category": "CI/CD",
        "prompt": "Cloud Deployで本番ターゲット内のカナリア配布を進めます。10%のフェーズが成功してから指定時間を待ち、同じターゲットの次のフェーズへ自動で進めるルールは？",
        "choices": [
          "promoteReleaseRule",
          "advanceRolloutRule",
          "ビルド開始前の手動承認",
          "ログの保持期間の設定"
        ],
        "correct": 1,
        "reasons": [
          "リリースを別のターゲットへ昇格するためのルールです。",
          "同じロールアウト内で指定フェーズの成功を待ち、次のフェーズへ進められます。",
          "ビルド開始の可否と配布中の段階移行は別です。",
          "ログを残す期間は配布の進行に影響しません。"
        ],
        "reference": "https://docs.cloud.google.com/deploy/docs/automation"
      },
      {
        "number": 82,
        "category": "基盤とガバナンス",
        "prompt": "複数のGKEクラスタで、承認済みのGitリポジトリを構成の正本にします。手作業で発生した設定のずれを検出し、正本に合わせ続ける仕組みは？",
        "choices": [
          "各クラスタの更新時間を統一する",
          "同じマシンタイプを採用する",
          "Gitの変更通知だけを受け取る",
          "Config Syncで対象の構成を同期する"
        ],
        "correct": 3,
        "reasons": [
          "更新時刻とアプリの設定内容は別です。",
          "計算資源をそろえても設定のずれは直りません。",
          "クラスタ側だけで発生した変更を修正できません。",
          "宣言した構成とクラスタの状態を継続的に突き合わせます。"
        ],
        "reference": "https://docs.cloud.google.com/kubernetes-engine/config-sync/docs/overview"
      },
      {
        "number": 83,
        "category": "基盤とガバナンス",
        "prompt": "Terraformによる変更を審査した後、実行直前に別の変更が入り、保存済みの計画が古くなりました。審査内容と実際の変更を一致させるには？",
        "choices": [
          "最新状態から計画を作り直して再審査する",
          "以前の審査結果で新しい計画も承認済みとする",
          "変更対象の件数だけを比較する",
          "以前の計画の作成日時だけを更新する"
        ],
        "correct": 0,
        "reasons": [
          "前提が変わった後の差分を確認できます。",
          "新たな差分は未確認です。",
          "同じ件数でも対象や変更内容は違い得ます。",
          "計画の前提となる状態は変わりません。"
        ],
        "reference": "https://docs.cloud.google.com/docs/terraform/best-practices/operations"
      },
      {
        "number": 84,
        "category": "基盤とガバナンス",
        "prompt": "異動が多い運用チームが、複数プロジェクトで同じ閲覧業務を担当します。異動のたびに各プロジェクトで個人への付与を変更せず、権限範囲を保つには？",
        "choices": [
          "個人ごとに全対象へ期限なしで付与する",
          "組織全体の管理者を交代で担当する",
          "業務グループに必要な閲覧ロールを付与し所属を管理する",
          "全社員に同じロールを付与する"
        ],
        "correct": 2,
        "reasons": [
          "異動時に各人の付与の見直しが必要です。",
          "閲覧に不要な管理権限を伴います。",
          "対象プロジェクトの付与を保ちながら人員を入れ替えられます。",
          "担当外の人にも範囲が広がります。"
        ],
        "reference": "https://docs.cloud.google.com/iam/docs/using-iam-securely"
      },
      {
        "number": 85,
        "category": "基盤とガバナンス",
        "prompt": "Cloud Workstationsで終業時に開発環境を停止します。翌日も作業途中のファイルを同じ環境で使うため、保存先に何を選びますか？",
        "choices": [
          "開発環境の構成名",
          "ワークステーションに設定した永続ストレージ",
          "実行中のプロセスのメモリ",
          "起動のたびに初期化する一時領域"
        ],
        "correct": 1,
        "reasons": [
          "構成を識別する名前はファイルの保存先ではありません。",
          "セッションをまたいでファイルを維持できます。",
          "プロセス終了時に消えます。",
          "次回の起動時に内容が失われます。"
        ],
        "reference": "https://docs.cloud.google.com/workstations/docs/overview"
      },
      {
        "number": 86,
        "category": "CI/CD",
        "prompt": "Cloud Buildのプッシュトリガーで、アプリ配下の全ファイルを対象にし、同じ配下のREADMEだけを除外しています。READMEだけを変更した場合、どうなりますか？",
        "choices": [
          "除外条件が優先され、起動しない",
          "対象条件が優先され、一度起動する",
          "両方に一致して二度起動する",
          "起動後にREADMEを削除する"
        ],
        "correct": 0,
        "reasons": [
          "対象と除外の両方に一致したファイルだけの変更では起動しません。",
          "除外条件に一致している点を見落としています。",
          "条件は独立した二つのトリガーではありません。",
          "除外条件は起動の判定に使い、ファイルを変更しません。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/automating-builds/create-manage-triggers"
      },
      {
        "number": 87,
        "category": "CI/CD",
        "prompt": "Cloud Buildの置換変数で渡した地域コードを、一つのscriptステップ内で読みたい。他のステップには追加の環境変数を設定しません。どう渡しますか？",
        "choices": [
          "スクリプト本文に置換変数が直接展開されることを期待する",
          "ステップの表示名に地域コードを含める",
          "対象ステップの環境変数に地域コードを対応付ける",
          "全ステップで自動マッピングを有効にする"
        ],
        "correct": 2,
        "reasons": [
          "scriptは置換変数を直接展開しません。",
          "名前を変えても環境変数にはなりません。",
          "スクリプトは環境変数として値を参照できます。",
          "対象外のステップにも設定されます。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/configuring-builds/run-bash-scripts"
      },
      {
        "number": 88,
        "category": "CI/CD",
        "prompt": "Cloud Deployで、一時的な失敗が起きる配布ジョブで、少し待ってから同じジョブを最大2回まで自動でやり直したい。どの機能が合いますか？",
        "choices": [
          "成功したリリースを次の環境へ昇格",
          "配布前の承認者を増やす",
          "カナリアの次のフェーズへ進める",
          "ロールアウトの修復ルールに再試行回数と待ち時間を設定"
        ],
        "correct": 3,
        "reasons": [
          "失敗したジョブの再実行ではありません。",
          "人による事前確認では自動再試行できません。",
          "現在の失敗を解消する操作ではありません。",
          "失敗したジョブに対し回数を限定した再試行を定義できます。"
        ],
        "reference": "https://docs.cloud.google.com/deploy/docs/automation"
      },
      {
        "number": 89,
        "category": "CI/CD",
        "prompt": "複数チームが同じ外部パッケージを取得します。初回だけ上流から取得し、次回からは保存した同じ版を配信するArtifact Registryの仕組みは？",
        "choices": [
          "クリーンアップポリシー",
          "パッケージ名の一覧を共有するだけ",
          "リモートリポジトリ",
          "標準リポジトリを空で用意するだけ"
        ],
        "correct": 2,
        "reasons": [
          "保存済みの版を整理する機能です。",
          "名前の共有では取得した実体を再利用できません。",
          "上流から要求に応じて取得し、取得済みのパッケージをキャッシュします。",
          "上流からの自動取得は行いません。"
        ],
        "reference": "https://docs.cloud.google.com/artifact-registry/docs/repositories/remote-overview"
      },
      {
        "number": 90,
        "category": "CI/CD",
        "prompt": "同じ学習コードで先月と今月のモデル精度が異なりました。どのデータと条件で作ったモデルか後から追跡するには、何をモデルの版と結び付けますか？",
        "choices": [
          "入力データの版、学習パラメータ、実行記録",
          "公開中のAPI名だけ",
          "最終的な精度の値だけ",
          "学習担当者の名前だけ"
        ],
        "correct": 0,
        "reasons": [
          "各実行の違いをたどり、比較の前提を確認できます。",
          "同じAPIでも配布するモデルは変わります。",
          "結果から学習条件を特定できません。",
          "同じ担当者でも入力や条件は異なります。"
        ],
        "reference": "https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning"
      },
      {
        "number": 91,
        "category": "サイト信頼性エンジニアリング",
        "prompt": "集計表の利用者は、数字が最新かどうかを重視します。更新が10分以内の状態をどれだけ維持できたかを毎分測るSLIは？",
        "choices": [
          "毎日の更新件数",
          "全観測回数に対するデータの遅れが10分以内だった回数の割合",
          "集計ジョブの成功率",
          "表を開くまでの平均時間"
        ],
        "correct": 1,
        "reasons": [
          "更新が集中すると長い空白時間を見落とします。",
          "利用者の求める鮮度を時間の観点から測れます。",
          "処理が成功しても古いデータを処理している可能性があります。",
          "表示速度とデータの鮮度は別です。"
        ],
        "reference": "https://sre.google/workbook/implementing-slos/"
      },
      {
        "number": 92,
        "category": "サイト信頼性エンジニアリング",
        "prompt": "深夜の呼び出しと翌営業日の対応を区別します。エラーバジェットの消費が緩やかで、次の勤務開始まで十分な余裕があり、直ちに介入する必要もありません。どう扱いますか？",
        "choices": [
          "一件の失敗ごとに全員を呼び出す",
          "記録を残さず無視する",
          "サービス目標をその都度緩める",
          "対応期限を決めたチケットにして調査する"
        ],
        "correct": 3,
        "reasons": [
          "緊急性に対して通知が過剰です。",
          "緩やかな消費が続く場合に対応が漏れます。",
          "利用者への影響を改善しないまま基準が変わります。",
          "緊急の呼び出しを避けつつ、継続する消費を追跡できます。"
        ],
        "reference": "https://sre.google/workbook/alerting-on-slos/"
      },
      {
        "number": 93,
        "category": "サイト信頼性エンジニアリング",
        "prompt": "新サービスを公開するたびに、依存先の容量確認や連絡先の登録が抜けます。開発チームが違っても公開前に漏れを発見するには？",
        "choices": [
          "ビルドの成功だけで公開を決める",
          "公開前チェックリストに確認項目と担当を明記する",
          "公開後のアクセス件数だけ記録する",
          "過去の担当者の記憶に任せる"
        ],
        "correct": 1,
        "reasons": [
          "依存先の容量や連絡体制は確認されません。",
          "各チームが同じ観点で準備状況を確認できます。",
          "公開前に不足を検出できません。",
          "担当が変わると確認事項が伝わりません。"
        ],
        "reference": "https://sre.google/sre-book/reliable-product-launches/"
      },
      {
        "number": 94,
        "category": "サイト信頼性エンジニアリング",
        "prompt": "注文処理と翌日用の集計が同じ下流サービスを呼びます。下流では呼び出し元だけでは用途を区別できません。混雑時に延期可能な処理から制限するには？",
        "choices": [
          "一番新しい要求から一律に拒否する",
          "集計の並列数をさらに増やす",
          "用途ごとの重要度を下流にも伝え、低い要求から制限する",
          "全要求を到着順だけで処理する"
        ],
        "correct": 2,
        "reasons": [
          "新しい注文も対象になります。",
          "下流の競合が強まります。",
          "下流で業務上の優先度を考慮できます。",
          "先に来た集計で注文が待たされる可能性があります。"
        ],
        "reference": "https://sre.google/sre-book/handling-overload/"
      },
      {
        "number": 95,
        "category": "可観測性と障害調査",
        "prompt": "ログ分析用にアップグレード済みのバケットに、先週の注文ログがあります。今から時間帯別に配送地域ごとの件数をSQLで集計したい。別の保存先へコピーせずに行うには？",
        "choices": [
          "ログ分析画面で対象ビューに対してSQLを実行",
          "新しいログベース指標を作って過去分の自動集計を待つ",
          "ログの保持期間を短くする",
          "通知先を地域ごとに分ける"
        ],
        "correct": 0,
        "reasons": [
          "保存済みのログを直接グループ化して集計できます。",
          "新規指標は先週分を遡って集計しません。",
          "分析に必要なデータを失うおそれがあります。",
          "通知設定では既存ログを集計できません。"
        ],
        "reference": "https://docs.cloud.google.com/logging/docs/log-analytics"
      },
      {
        "number": 96,
        "category": "可観測性と障害調査",
        "prompt": "稼働中のVMは常に10台で各台に一つの時系列があります。CPU使用率が基準を超えたVMが同時に3台以上になったら通知する条件は？",
        "choices": [
          "全VMの平均が基準を超える",
          "どれか1台が基準を超える",
          "全時系列が基準を超える",
          "違反した時系列の数が3以上"
        ],
        "correct": 3,
        "reasons": [
          "一部の高負荷が残りの低い値で隠れます。",
          "1台だけでも通知されます。",
          "10台すべての違反が必要になります。",
          "各VMの違反を別々に判定して台数を数えます。"
        ],
        "reference": "https://docs.cloud.google.com/monitoring/alerts/using-alerting-ui"
      },
      {
        "number": 97,
        "category": "可観測性と障害調査",
        "prompt": "監視費用が増えました。請求対象の指標ごとに取り込み量と参照状況を比べ、使われていない候補から見直すには？",
        "choices": [
          "Cloud Monitoringの指標管理画面",
          "VMの一覧",
          "エラーグループ一覧",
          "請求書の合計額だけ"
        ],
        "correct": 0,
        "reasons": [
          "取り込み量やクエリの利用状況を指標単位で確認できます。",
          "各指標の参照状況は分かりません。",
          "例外の頻度と指標の取り込み量は異なります。",
          "どの指標の利用が少ないか判断できません。"
        ],
        "reference": "https://docs.cloud.google.com/monitoring/docs/metrics-management"
      },
      {
        "number": 98,
        "category": "可観測性と障害調査",
        "prompt": "フロントと在庫サービスで個別にトレースを記録していますが、同じ注文が二つの独立したトレースに見えます。HTTP呼び出しで何を引き継ぎますか？",
        "choices": [
          "両サービスの表示名を同じにする",
          "集計グラフの時間幅を統一する",
          "traceparentなどのヘッダーでトレースの文脈を伝える",
          "各サービスで無関係なトレースIDを新規発行する"
        ],
        "correct": 2,
        "reasons": [
          "個々の要求は識別できません。",
          "集計の変更で元の呼び出し関係は生まれません。",
          "下流が同じトレースの子として処理を記録できます。",
          "親子関係がつながりません。"
        ],
        "reference": "https://docs.cloud.google.com/trace/docs/trace-context"
      },
      {
        "number": 99,
        "category": "性能と費用の最適化",
        "prompt": "平日の研修時間だけ使うCompute EngineのVMがあります。永続ディスクは保持し、夜間のVM実行料金を減らしたい。利用時刻は固定です。どの方法が適切ですか？",
        "choices": [
          "夜間だけ監視を停止する",
          "夜間のログインを禁止するだけ",
          "毎晩スナップショットだけ取る",
          "インスタンススケジュールで開始と停止を設定"
        ],
        "correct": 3,
        "reasons": [
          "VMは動き続けます。",
          "利用者がいなくてもVMは停止しません。",
          "復旧点を作っても稼働時間は減りません。",
          "不要な時間の稼働を減らせます。停止中もディスク料金は残ります。"
        ],
        "reference": "https://docs.cloud.google.com/compute/docs/instances/schedule-instance-start-stop"
      },
      {
        "number": 100,
        "category": "性能と費用の最適化",
        "prompt": "経営会議で、定価相当額から各種割引やクレジットを差し引いて最終費用になる過程を示します。効果を段階ごとに図で確認できるのは？",
        "choices": [
          "個別のサイズ変更推奨",
          "Cloud Billingの費用内訳レポート",
          "次月の予算通知設定",
          "稼働中のVM一覧"
        ],
        "correct": 1,
        "reasons": [
          "将来の節約候補と適用済みの割引は異なります。",
          "ウォーターフォール図で値引きなどの影響を順に追えます。",
          "通知条件は過去の値引きの内訳を示しません。",
          "他サービスやクレジットを含む総額を説明できません。"
        ],
        "reference": "https://docs.cloud.google.com/billing/docs/how-to/cost-breakdown"
      }
    ]
  }
};
