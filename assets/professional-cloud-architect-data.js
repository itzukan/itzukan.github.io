window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "クラウド構成の設計",
        "prompt": "店舗の注文受付を東京リージョン内だけで運用します。1ゾーンが停止しても、ピーク時の毎秒900件を残りのゾーンだけですぐに処理したい。データ層は対応済みです。負荷分散と自動切り替えを前提に、条件を満たす最小の合計処理能力はどれですか？",
        "choices": [
          "1ゾーンに毎秒900件",
          "2ゾーンに各毎秒450件",
          "3ゾーンに各毎秒450件",
          "2ゾーンに各毎秒900件"
        ],
        "correct": 2,
        "reasons": [
          "そのゾーンの停止時に受付が止まります。",
          "1ゾーン停止時は毎秒450件しか残りません。",
          "2ゾーンが残り合計毎秒900件を処理できます。平常時の合計は毎秒1,350件です。",
          "障害時の条件は満たしますが、平常時の合計は毎秒1,800件で選択肢の中の最小構成ではありません。"
        ],
        "reference": "https://docs.cloud.google.com/architecture/deployment-archetypes/regional"
      },
      {
        "number": 2,
        "category": "クラウド構成の設計",
        "prompt": "受注データのバックアップを15分間隔で取得しています。復元には最短でも2時間かかります。データ損失は30分まで、業務停止は1時間まで許容できます。取得に失敗しない前提で優先すべき改善は？",
        "choices": [
          "取得間隔を5分にするだけ",
          "保存世代数だけを増やす",
          "毎日1回の取得に減らす",
          "待機環境を整えて復旧時間を短縮する"
        ],
        "correct": 3,
        "reasons": [
          "データ損失は減っても復元の2時間は残ります。",
          "過去に戻れる期間と復旧の速さは別です。",
          "許容できる損失時間まで超えるおそれがあります。",
          "データの間隔は許容内ですが、復元だけで停止時間の上限を超えます。"
        ],
        "reference": "https://docs.cloud.google.com/architecture/dr-scenarios-planning-guide"
      },
      {
        "number": 3,
        "category": "クラウド構成の設計",
        "prompt": "毎晩、店舗ごとに独立した集計コンテナを並列に実行し、終わったら計算資源を解放します。HTTP の待ち受けやクラスタ管理をせず、タスクの再試行も設定したい。何を実行先にしますか？",
        "choices": [
          "Cloud Run ジョブ",
          "Cloud Scheduler 単体",
          "常時起動の専用 VM",
          "Artifact Registry"
        ],
        "correct": 0,
        "reasons": [
          "終了する処理を複数のタスクに分け、並列度や再試行を設定できます。",
          "実行のきっかけは作れますがコンテナを実行しません。",
          "終了後も起動し続け、OS 管理も残ります。",
          "コンテナイメージの保管先です。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/create-jobs"
      },
      {
        "number": 4,
        "category": "クラウド構成の設計",
        "prompt": "Cloud SQL for MySQL で、同じリージョンの別ゾーンへ書き込みを同期し、ゾーン障害時には同じ接続先で業務を再開したい。アプリは再接続に対応しています。どの構成が合いますか？",
        "choices": [
          "通常の読み取りレプリカだけ",
          "リージョンの高可用性構成",
          "毎晩のバックアップだけ",
          "単一ゾーンで CPU を倍増"
        ],
        "correct": 1,
        "reasons": [
          "読み取り分散用で同じ接続先への自動切り替えを保証しません。",
          "別ゾーンに同期し、切り替え後も同じ接続先に再接続できます。",
          "復元作業が必要で同期複製にもなりません。",
          "ゾーンが停止すると増やした資源も使えません。"
        ],
        "reference": "https://docs.cloud.google.com/sql/docs/mysql/high-availability"
      },
      {
        "number": 5,
        "category": "クラウド構成の設計",
        "prompt": "世界各地から同じ公開商品画像にアクセスが集中します。画像は更新ごとに URL が変わり、長時間のキャッシュが可能です。元サーバーへの取得回数と遠方の待ち時間をともに減らすには？",
        "choices": [
          "元サーバーの CPU だけ増強",
          "DNS の応答だけ長く保存",
          "Cloud CDN で利用者に近い場所に画像をキャッシュ",
          "アクセスログの保存日数を短縮"
        ],
        "correct": 2,
        "reasons": [
          "遠方からの通信距離も取得回数も変わりません。",
          "画像本体は毎回取得します。",
          "ヒット時は元サーバーまで取得に行かずに済みます。",
          "画像の配信経路は変わりません。"
        ],
        "reference": "https://docs.cloud.google.com/cdn/docs/overview"
      },
      {
        "number": 6,
        "category": "インフラの構築と管理",
        "prompt": "開発部ごとに独立したプロジェクトと費用管理を維持し、ネットワーク部門が一つの VPC とサブネットを集中管理します。組織内での構成は？",
        "choices": [
          "共有 VPC のホストに各部のサービスプロジェクトを接続",
          "各部で独自 VPC を作り相互接続",
          "全資源を一つのプロジェクトに移す",
          "共通の請求先だけを設定"
        ],
        "correct": 0,
        "reasons": [
          "各部が自分のプロジェクトの資源から共通ネットワークを使えます。",
          "ネットワークが複数になり一つの VPC にはなりません。",
          "部門別プロジェクトの要件を満たしません。",
          "請求を集めてもサブネットは共有されません。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/shared-vpc"
      },
      {
        "number": 7,
        "category": "インフラの構築と管理",
        "prompt": "社内拠点と Google Cloud を HA VPN で接続しました。拠点のサブネット追加のたびに静的経路を手で直さず、BGP で経路を交換する役割は？",
        "choices": [
          "Cloud NAT",
          "Cloud Router",
          "Cloud DNS",
          "Cloud CDN"
        ],
        "correct": 1,
        "reasons": [
          "アドレス変換を担当します。",
          "相手のルーターと経路情報を動的に交換します。",
          "ドメイン名に対応するレコードを返します。",
          "コンテンツのキャッシュに使います。"
        ],
        "reference": "https://docs.cloud.google.com/network-connectivity/docs/router/concepts/overview"
      },
      {
        "number": 8,
        "category": "インフラの構築と管理",
        "prompt": "マネージド インスタンス グループの VM は起動中ですが、アプリが応答しなくなることがあります。起動直後は待ち、応答しない状態が続く VM を自動で作り直すには？",
        "choices": [
          "ロードバランサの配信除外だけ",
          "CPU 使用率で台数だけ増減",
          "ディスクの定期バックアップ",
          "アプリのヘルスチェックと初期遅延を指定して自動修復"
        ],
        "correct": 3,
        "reasons": [
          "配信は止められますが VM は再作成されません。",
          "アプリの応答を直接判定しません。",
          "応答停止を検知して置き換える機能ではありません。",
          "起動時間を考慮し、不健全な VM を再作成します。"
        ],
        "reference": "https://docs.cloud.google.com/compute/docs/instance-groups/autohealing-instances-in-migs"
      },
      {
        "number": 9,
        "category": "インフラの構築と管理",
        "prompt": "複数の Linux VM から既存の NFS クライアントを使い、同じディレクトリを同時に読み書きします。ファイルサーバーの OS 管理を減らすには？",
        "choices": [
          "Filestore",
          "Local SSD",
          "Cloud Storage の API を直接使う",
          "VM ごとに独立したディスクを追加"
        ],
        "correct": 0,
        "reasons": [
          "マネージドの NFS ファイル共有を提供します。",
          "接続先のホストに属する一時領域です。",
          "既存の NFS クライアントでは利用できません。",
          "同じファイル群を共有できません。"
        ],
        "reference": "https://docs.cloud.google.com/filestore/docs/overview"
      },
      {
        "number": 10,
        "category": "セキュリティとコンプライアンス",
        "prompt": "社内の処理基盤から Google Cloud の許可済みデータを読みます。既存の外部 ID を使い、長期のサービスアカウント鍵ファイルを配布しない設計は？",
        "choices": [
          "共通の鍵ファイルを全端末に配置",
          "Workload Identity 連携",
          "鍵ファイルを毎月メールで交換",
          "API キーだけで閲覧権限を割り当てる"
        ],
        "correct": 1,
        "reasons": [
          "長期鍵の配布が必要です。",
          "信頼する外部 ID に基づき短期の認証情報を利用できます。",
          "更新してもファイルの配布は残ります。",
          "対象のワークロードに IAM 権限を付与する仕組みではありません。"
        ],
        "reference": "https://docs.cloud.google.com/iam/docs/best-practices-for-using-workload-identity-federation"
      },
      {
        "number": 11,
        "category": "セキュリティとコンプライアンス",
        "prompt": "保存データの暗号化に使う鍵のローテーションと利用権限を自社の管理部門が管理します。対応サービスで Cloud KMS と連携する方式は？",
        "choices": [
          "Google 管理の既定の鍵",
          "通信時の TLS だけ",
          "データの圧縮",
          "顧客管理の暗号鍵（CMEK）"
        ],
        "correct": 3,
        "reasons": [
          "利用企業が個別に鍵の更新を管理する方式ではありません。",
          "通信路と保存データの暗号化は別です。",
          "容量を減らす処理で鍵を管理できません。",
          "鍵のライフサイクルや使用権限を管理できます。"
        ],
        "reference": "https://docs.cloud.google.com/kms/docs/cmek"
      },
      {
        "number": 12,
        "category": "セキュリティとコンプライアンス",
        "prompt": "監査担当が、昨日プロジェクトの IAM ポリシーを変更した主体と時刻を調べます。最初に見る記録は？",
        "choices": [
          "請求明細",
          "稼働時間チェック",
          "管理アクティビティ監査ログ",
          "VPC フローログ"
        ],
        "correct": 2,
        "reasons": [
          "料金と使用量だけでは変更者を特定できません。",
          "サービスの応答を調べるものです。",
          "構成変更の操作と実行主体を追跡できます。",
          "通信の記録であり、ポリシー変更の操作履歴ではありません。"
        ],
        "reference": "https://docs.cloud.google.com/logging/docs/audit"
      },
      {
        "number": 13,
        "category": "技術と業務の最適化",
        "prompt": "大量の動画を小分けで変換します。途中結果は別の保存先に残り、中断した分は再実行できます。完了期限に余裕があり、VM の利用費を優先して減らしたい。適した計算資源は？",
        "choices": [
          "最大需要分の通常 VM を常時維持",
          "中断不可の専用環境を固定確保",
          "常時稼働の予備 VM を同数追加",
          "Spot VM"
        ],
        "correct": 3,
        "reasons": [
          "待機中の費用も発生します。",
          "中断可能という条件を費用削減に生かせません。",
          "確保する資源が増えます。",
          "中断の可能性を許容できる処理で割引を活用できます。"
        ],
        "reference": "https://docs.cloud.google.com/compute/docs/instances/create-use-spot"
      },
      {
        "number": 14,
        "category": "技術と業務の最適化",
        "prompt": "複数部門のクラウド利用費を、経理の部門マスターと毎月照合します。プロジェクト ID をキーに SQL で集計し、今後の手動ダウンロードを減らすには？",
        "choices": [
          "予算通知を月末まで保存",
          "単価表だけを保存",
          "Cloud Billing の使用料金を BigQuery に自動出力",
          "画面を毎月撮影"
        ],
        "correct": 2,
        "reasons": [
          "通知だけでは使用料金の明細を再構成できません。",
          "実際の利用量がありません。",
          "利用明細と部門マスターを結合して集計できます。",
          "手作業が残り SQL で直接照合できません。"
        ],
        "reference": "https://docs.cloud.google.com/billing/docs/how-to/export-data-bigquery"
      },
      {
        "number": 15,
        "category": "技術と業務の最適化",
        "prompt": "社内の複数システムを段階的に移行します。どのアプリが同じデータベースや夜間処理に依存しているかが不明です。移行順序を決める前に行うことは？",
        "choices": [
          "サーバー名順に移行日を決定",
          "資産と依存関係を調査し、一緒に移す単位を決める",
          "全データベースを先に停止",
          "新環境の費用だけで移行順を決定"
        ],
        "correct": 1,
        "reasons": [
          "名称から依存先は判断できません。",
          "連携が途切れるリスクを把握できます。",
          "接続する既存アプリへの影響が未評価です。",
          "連携先との整合は確認できません。"
        ],
        "reference": "https://docs.cloud.google.com/architecture/migration-to-gcp-getting-started"
      },
      {
        "number": 16,
        "category": "実装管理",
        "prompt": "Cloud Deploy で新しいリリースをまず利用者の一部に配信し、エラー率を確認してから配信割合を増やしたい。どの方式が合いますか？",
        "choices": [
          "カナリア デプロイ",
          "全利用者を一度に切り替える",
          "新しいイメージの保管だけ",
          "旧版の台数だけ増やす"
        ],
        "correct": 0,
        "reasons": [
          "新旧に送るトラフィックの割合を段階的に変えられます。",
          "少数での確認期間がありません。",
          "利用者の通信が新しい版に届きません。",
          "新しい版の動作を評価できません。"
        ],
        "reference": "https://docs.cloud.google.com/deploy/docs/deployment-strategies/canary"
      },
      {
        "number": 17,
        "category": "実装管理",
        "prompt": "Terraform で管理する構成の変更を審査します。実際の変更前に、追加や置き換え、削除の予定を確認するには？",
        "choices": [
          "書式を統一するだけ",
          "現状の資源一覧だけを見る",
          "実行計画を作成して差分をレビュー",
          "適用完了後に結果を確認"
        ],
        "correct": 2,
        "reasons": [
          "資源の置き換え予定は分かりません。",
          "変更後との差が分かりません。",
          "現状と望ましい構成から予定される操作を確認できます。",
          "事前審査になりません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cli/commands/plan"
      },
      {
        "number": 18,
        "category": "運用の改善",
        "prompt": "成功率の目標が99.95%のサービスで、評価期間の対象リクエストは20万件でした。失敗は既に70件です。この総件数で目標を満たせる失敗数の残りは？",
        "choices": [
          "70件",
          "30件",
          "100件",
          "130件"
        ],
        "correct": 1,
        "reasons": [
          "既に発生した失敗数です。",
          "許容される失敗は20万件の0.05%で100件です。70件を引くと30件です。",
          "期間全体の許容量です。",
          "既に使った分を差し引く必要があります。"
        ],
        "reference": "https://docs.cloud.google.com/stackdriver/docs/solutions/slo-monitoring"
      },
      {
        "number": 19,
        "category": "運用の改善",
        "prompt": "公開サイトが正常な HTTP ステータスを返していても、本文がメンテナンス表示になった場合に気付きたい。外部から定期的に確認する方法は？",
        "choices": [
          "稼働時間チェックに通常画面の文字列との一致条件を追加",
          "応答コードの確認だけ",
          "VM の CPU 使用率だけ監視",
          "証明書の期限だけ監視"
        ],
        "correct": 0,
        "reasons": [
          "通信の成功に加えて期待する内容も検証できます。",
          "どちらも同じ成功コードを返します。",
          "表示された文章を確認できません。",
          "ページ内容の変化は分かりません。"
        ],
        "reference": "https://docs.cloud.google.com/monitoring/uptime-checks"
      },
      {
        "number": 20,
        "category": "運用の改善",
        "prompt": "出荷処理が失敗すると毎回1行の特定ログが残ります。アプリを変更せず、今後5分ごとの失敗件数がしきい値を超えたら通知するには？",
        "choices": [
          "ログの保存期間を延ばすだけ",
          "全ログを月末にまとめて読む",
          "直近1行を表示するだけ",
          "ログベースのカウンタ指標とアラートを組み合わせる"
        ],
        "correct": 3,
        "reasons": [
          "保存しても件数を監視できません。",
          "5分単位での通知が間に合いません。",
          "期間中の合計件数が分かりません。",
          "該当行を数え、時間ごとの件数を判定できます。"
        ],
        "reference": "https://docs.cloud.google.com/logging/docs/logs-based-metrics"
      }
    ]
  }
};
