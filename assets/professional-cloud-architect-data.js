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
      },
      {
        "number": 21,
        "category": "実装管理",
        "prompt": "Cloud Run の新しいリビジョンを、通常の利用者にはまだ配信せず、呼び出し権限のある検証担当者が専用 URL から試します。通常 URL の利用者を全員旧版に残すには？",
        "choices": [
          "新版への配信を1%にする",
          "新版にトラフィックを割り当てずリビジョンタグを付ける",
          "通常 URL の配信を全て新版に切り替える",
          "新版の最大インスタンス数を1にする"
        ],
        "correct": 1,
        "reasons": [
          "少数でも利用者が新版に当たる可能性があります。",
          "タグ付き URL から新版を指定して試せます。タグ自体はアクセス権限を付与しません。",
          "通常の利用者にも新版が届きます。",
          "台数の制限では配信先を選べません。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/rollouts-rollbacks-traffic-migration"
      },
      {
        "number": 22,
        "category": "セキュリティとコンプライアンス",
        "prompt": "配送業者の API キーを定期的に更新します。アプリのイメージに埋め込まず、版を管理し、指定の実行サービスアカウントだけに値の読み取りを許可するには？",
        "choices": [
          "Secret Manager に登録し対象のシークレットに閲覧用の Secret Accessor ロールを付与",
          "Cloud KMS で暗号鍵だけを作成",
          "コンテナのラベルに値を記録",
          "アプリのソースに値を含めて管理"
        ],
        "correct": 0,
        "reasons": [
          "シークレットの版を保持し、個々のシークレットに対してアクセス権限を付与できます。",
          "暗号鍵の作成だけでは外部 API キーの値や版は保管されません。",
          "ラベルは分類用で秘密情報の管理に適しません。",
          "値がソースの履歴に残り、実行主体だけに閲覧を限定できません。"
        ],
        "reference": "https://docs.cloud.google.com/secret-manager/docs/overview"
      },
      {
        "number": 23,
        "category": "インフラの構築と管理",
        "prompt": "写真変換用の同じ構成の VM 群を一つのグループで管理し、同じリージョン内の複数ゾーンに均等に配置したい。何を選びますか？",
        "choices": [
          "ゾーン MIG に自動修復を設定",
          "単一 VM にリージョン永続ディスクを接続",
          "ゾーンごとに個別の MIG を作成",
          "リージョン MIG に均等配置の分散形態を設定"
        ],
        "correct": 3,
        "reasons": [
          "自動修復しても配置先は同じゾーンです。",
          "ディスクの冗長化だけでは VM は分散しません。",
          "複数のグループを管理する必要があります。",
          "リージョン MIG の EVEN で複数ゾーンに台数を均等に分散できます。"
        ],
        "reference": "https://docs.cloud.google.com/compute/docs/instance-groups/distributing-instances-with-regional-instance-groups"
      },
      {
        "number": 24,
        "category": "運用の改善",
        "prompt": "毎分の平均 CPU 使用率が80%を超える状態が5分続いたときだけ通知したい。欠測はありません。Cloud Monitoring のしきい値条件で適切な設定は？",
        "choices": [
          "5分平均が80%を超えたら即時通知",
          "1分平均が80%を超えたら即時通知",
          "1分平均で判定し、再テスト期間を5分に設定",
          "1分平均で通知後の再通知間隔だけを5分に設定"
        ],
        "correct": 2,
        "reasons": [
          "一部の分が80%以下でも5分平均は80%を超え得ます。",
          "1分の上昇でも通知されます。",
          "再テスト期間中に条件が継続して満たされた場合に通知できます。",
          "再通知間隔は最初の通知までの継続条件を変えません。"
        ],
        "reference": "https://docs.cloud.google.com/monitoring/alerts/concepts-indepth"
      },
      {
        "number": 25,
        "category": "クラウド構成の設計",
        "prompt": "海外拠点を含む予約システムで、座席の確保と支払い状況の更新を複数の表にまたがる一つの取引として扱います。複数リージョンで強い整合性と水平拡張を両立する主データベースは？",
        "choices": [
          "Bigtable",
          "Spanner",
          "Cloud Storage",
          "BigQuery"
        ],
        "correct": 1,
        "reasons": [
          "複数の表にまたがる取引には適しません。",
          "分散したリレーショナルデータで整合性のあるトランザクションを扱えます。",
          "オブジェクトを保管するサービスです。",
          "大規模な分析が中心で、高頻度の座席予約を処理する主データベースには向きません。"
        ],
        "reference": "https://docs.cloud.google.com/spanner/docs/overview"
      },
      {
        "number": 26,
        "category": "クラウド構成の設計",
        "prompt": "注文イベントを配送とポイント管理の両方が受け取ります。配送が保守中でもポイント管理は処理を進め、後で配送だけ追い付きたい。発行前に用意する構成は？",
        "choices": [
          "一つの購読を両方で共有する",
          "配送完了後だけポイント処理を呼ぶ",
          "一つの購読の受信台数だけを増やす",
          "同じ Pub/Sub トピックに用途別の購読を二つ作る"
        ],
        "correct": 3,
        "reasons": [
          "メッセージが両方に届く保証がありません。",
          "配送の保守中にポイント処理も止まります。",
          "処理能力は上がっても用途別の配信にはなりません。",
          "それぞれの購読で独立して確認応答を管理できます。"
        ],
        "reference": "https://docs.cloud.google.com/pubsub/docs/subscription-overview"
      },
      {
        "number": 27,
        "category": "クラウド構成の設計",
        "prompt": "Cloud Storage で国内の二つの指定リージョンにデータを冗長配置します。組み合わせはサポート済みで、アプリには一つのバケットとして見せたい。選ぶのは？",
        "choices": [
          "単一リージョン",
          "ASIA マルチリージョン",
          "デュアルリージョン",
          "別々のバケットを二つ作成"
        ],
        "correct": 2,
        "reasons": [
          "別リージョンにも保存する条件を満たしません。",
          "指定した国内2地域だけに固定できません。",
          "指定した2地域の組を一つのバケットの保存場所にできます。",
          "アプリから一つのバケットを使う条件に合いません。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/locations"
      },
      {
        "number": 28,
        "category": "クラウド構成の設計",
        "prompt": "注文後30分を過ぎてから、指定の HTTP 処理を呼び出します。呼び出しの集中を避けるため、送信レートと再試行条件もキュー単位で管理します。どれが適切ですか？",
        "choices": [
          "Cloud Tasks",
          "Cloud Scheduler に毎日1回の処理を登録",
          "Pub/Sub に即時発行するだけ",
          "リクエストを受けたまま30分待つ"
        ],
        "correct": 0,
        "reasons": [
          "タスクごとに実行予定時刻を指定し、キュー側で配信速度と再試行を制御できます。",
          "注文ごとの予定時刻を扱えません。",
          "30分後まで配信を保留する指定がありません。",
          "処理資源を占有し、キューによる速度管理もできません。"
        ],
        "reference": "https://docs.cloud.google.com/tasks/docs/dual-overview"
      },
      {
        "number": 29,
        "category": "クラウド構成の設計",
        "prompt": "同じドメイン名のサイトで /images/ 配下は画像用バックエンド、/orders/ 配下は注文用バックエンドに送ります。外部アプリケーション ロードバランサのどの機能を使いますか？",
        "choices": [
          "DNS の A レコード",
          "ヘルスチェック",
          "TLS 証明書",
          "URL マップのパスルール"
        ],
        "correct": 3,
        "reasons": [
          "ドメイン名を IP アドレスに対応させますがパスを見ません。",
          "転送先の正常性を調べる機能です。",
          "通信相手の確認に使い、パスごとの転送先は決めません。",
          "リクエストのパスで転送先を分けられます。"
        ],
        "reference": "https://docs.cloud.google.com/load-balancing/docs/url-map-concepts"
      },
      {
        "number": 30,
        "category": "インフラの構築と管理",
        "prompt": "外部 IP アドレスを持たない VM から Cloud Storage の対応 API を使います。通常の Google API 用の経路と DNS は設定済みです。一般のインターネット向けの変換を追加せずにサブネットで有効にする機能は？",
        "choices": [
          "限定公開の Google アクセス",
          "外部 IP の自動付与",
          "VPC フローログ",
          "Cloud CDN"
        ],
        "correct": 0,
        "reasons": [
          "外部 IP がない VM から対応する Google API に接続できます。",
          "外部 IP を付けない要件に反します。",
          "通信を記録しても到達性は変わりません。",
          "コンテンツの配信を高速化する機能です。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/private-google-access"
      },
      {
        "number": 31,
        "category": "インフラの構築と管理",
        "prompt": "外部 IP のない複数の VM が取引先の公開 API を呼びます。取引先に登録する送信元 IP を、予約した固定アドレスの集合に絞る構成は？",
        "choices": [
          "Public NAT の IP を自動割り当てにする",
          "Public NAT に予約済み外部 IP を手動で割り当てる",
          "外部ロードバランサの受信用 IP を予約するだけ",
          "限定公開の Google アクセスだけを有効化"
        ],
        "correct": 1,
        "reasons": [
          "登録した固定集合に限定できません。",
          "対象 VM から外部への接続で使う送信元を管理できます。",
          "VM 発の通信には適用されません。",
          "取引先の一般公開 API は対象外です。"
        ],
        "reference": "https://docs.cloud.google.com/nat/docs/overview"
      },
      {
        "number": 32,
        "category": "セキュリティとコンプライアンス",
        "prompt": "特定の部署の配下に今後作るプロジェクトでも、対応する資源の作成先を指定地域に制限したい。各プロジェクトに個別の設定を繰り返さない方法は？",
        "choices": [
          "フォルダの表示名に地域を書く",
          "担当者に既定リージョンを設定してもらう",
          "部署のフォルダで組織ポリシーのロケーション制約を設定",
          "請求アカウントを地域別に分ける"
        ],
        "correct": 2,
        "reasons": [
          "作成先は制限されません。",
          "既定値は強制する制約ではありません。",
          "配下に継承させて対応する資源の作成場所を制限できます。",
          "費用の区分と配置の制限は別です。"
        ],
        "reference": "https://docs.cloud.google.com/resource-manager/docs/organization-policy/overview"
      },
      {
        "number": 33,
        "category": "セキュリティとコンプライアンス",
        "prompt": "異動の多い分析部門で、全員が一つのプロジェクトの同じ閲覧権限を必要とします。管理者は異動時の権限変更を一か所にまとめたい。どれが適切ですか？",
        "choices": [
          "個人ごとに同じロールを直接付与",
          "部門にプロジェクトのオーナーを付与",
          "部門グループに必要な閲覧ロールを付与し、所属を管理",
          "組織全体に同じロールを付与"
        ],
        "correct": 2,
        "reasons": [
          "異動ごとの個別設定が残ります。",
          "閲覧以外の操作まで可能になります。",
          "入退部に合わせてメンバーを変更すれば、個人別の付与を減らせます。",
          "対象部門と必要な範囲を超えます。"
        ],
        "reference": "https://docs.cloud.google.com/iam/docs/using-iam-securely"
      },
      {
        "number": 34,
        "category": "セキュリティとコンプライアンス",
        "prompt": "社内資料の Cloud Storage バケットで、個別に許可した社員のアクセスを残し、一般公開用の主体への権限付与による公開を防ぎたい。何を適用しますか？",
        "choices": [
          "オブジェクトのバージョニング",
          "公開アクセスの防止",
          "均一なバケットレベルのアクセスだけ",
          "保存期間の延長"
        ],
        "correct": 1,
        "reasons": [
          "以前の世代を保持しても公開設定は制限しません。",
          "公開用の主体を通したアクセスを制限し、特定の社員への許可は維持できます。",
          "ACL を無効化しても IAM による公開を防ぐには不十分です。",
          "削除の制御と閲覧制御は別です。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/public-access-prevention"
      },
      {
        "number": 35,
        "category": "技術と業務の最適化",
        "prompt": "開発部門の月間予算は50万円です。実績40万円に達した時点で通知し、サービスは自動停止させたくありません。どの設定にしますか？",
        "choices": [
          "実際の費用が予算の80%になったら通知",
          "予測費用が80%になったら通知",
          "実際の費用が50%になったら通知",
          "実際の費用が100%になったら通知"
        ],
        "correct": 0,
        "reasons": [
          "50万円の80%は40万円で、予算通知だけでは利用は止まりません。",
          "実績が40万円未満でも通知され得ます。",
          "25万円が基準になります。",
          "50万円まで通知が遅れます。"
        ],
        "reference": "https://docs.cloud.google.com/billing/docs/how-to/budgets"
      },
      {
        "number": 36,
        "category": "技術と業務の最適化",
        "prompt": "長期間ほとんど使われていない VM の費用を見直します。利用実績に基づく候補を自動で集め、停止の可否は所有者が判断します。最初に使う機能は？",
        "choices": [
          "予算の総額通知",
          "VM 名の文字数による分類",
          "請求書の送付先変更",
          "Active Assist のアイドル状態の VM に関する推奨事項"
        ],
        "correct": 3,
        "reasons": [
          "個別の VM の稼働状況は判断できません。",
          "利用実績とは関係がありません。",
          "見直し候補は得られません。",
          "利用状況から見直し対象を絞り込めます。"
        ],
        "reference": "https://docs.cloud.google.com/recommender/docs/overview"
      },
      {
        "number": 37,
        "category": "技術と業務の最適化",
        "prompt": "通年で同じリージョンに固定の計算需要があり、繁忙期だけ追加需要があります。一定量の利用を約束する割引の対象で、中断できない処理です。使い切れない契約を抑える方針は？",
        "choices": [
          "安定して使う分だけ確約し、変動分はオンデマンドで追加",
          "年間の最大需要を全期間確約",
          "全処理を Spot VM に移す",
          "安定分も全てオンデマンドに固定"
        ],
        "correct": 0,
        "reasons": [
          "平常時の需要に合わせて割引を使えます。",
          "閑散期に使わない分の負担が残ります。",
          "中断を許容できない条件に合いません。",
          "利用量が読める部分にも確約割引を使えません。"
        ],
        "reference": "https://docs.cloud.google.com/compute/docs/instances/committed-use-discounts-overview"
      },
      {
        "number": 38,
        "category": "実装管理",
        "prompt": "Cloud Build の特定のトリガーで、変更を検知したらビルドを保留し、担当者が承認した場合だけビルドの最初のステップを実行したい。どこに承認を設定しますか？",
        "choices": [
          "ビルドの最終ステップ",
          "本番デプロイの直前だけ",
          "Cloud Build のトリガー",
          "成果物の保存期間"
        ],
        "correct": 2,
        "reasons": [
          "それ以前の処理が既に実行されています。",
          "ビルド自体は先に始まります。",
          "ビルドの実行前に承認待ちにできます。",
          "実行前の承認には関係しません。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/securing-builds/gate-builds-on-approval"
      },
      {
        "number": 39,
        "category": "実装管理",
        "prompt": "Cloud Deploy で新しい版を検証環境に配置した直後、実際のサービスに対して動作確認を実行し、その結果をロールアウトに記録したい。何を設定しますか？",
        "choices": [
          "ビルド前のコード整形だけ",
          "イメージの保存先の変更",
          "リリース名に確認済みと記載",
          "デプロイ検証のジョブ"
        ],
        "correct": 3,
        "reasons": [
          "配置先での動作は分かりません。",
          "配置後のテストは実行されません。",
          "テスト結果の証拠にはなりません。",
          "配置後に検証を実行し成否をロールアウトに反映できます。"
        ],
        "reference": "https://docs.cloud.google.com/deploy/docs/verify-deployment"
      },
      {
        "number": 40,
        "category": "運用の改善",
        "prompt": "予約画面の応答が一部の利用者だけ遅くなりました。各サービスでトレース情報は伝播済みです。遅かった1件について、在庫照会と決済照会のどちらに時間がかかったか調べるには？",
        "choices": [
          "月間の平均 CPU 使用率を比較",
          "Cloud Trace で該当リクエストの各スパンを比較",
          "利用者数の合計を確認",
          "サービスの稼働時間だけを比較"
        ],
        "correct": 1,
        "reasons": [
          "特定の1件の処理時間は分かりません。",
          "呼び出しごとの開始時刻や所要時間を追跡できます。",
          "処理経路の内訳は分かりません。",
          "稼働中でも一部の照会が遅い場合があります。"
        ],
        "reference": "https://docs.cloud.google.com/trace/docs/overview"
      },
      {
        "number": 41,
        "category": "インフラの構築と管理",
        "prompt": "来週の販売イベントで、特定ゾーンの Compute Engine VM が追加で必要です。必要な構成は確定済みです。費用が発生しても今日からその台数分の計算容量を確保し、イベント用 VM だけに使わせるには？",
        "choices": [
          "確約利用割引だけを購入する",
          "対象の VM から明示的に指定する予約を作る",
          "CPU の割り当て上限だけを増やす",
          "自動スケーリングの最大台数だけを増やす"
        ],
        "correct": 1,
        "reasons": [
          "利用量を確約しても、それだけで特定ゾーンの容量を確保できません。",
          "特定の予約を指定する構成なら、条件に合う VM が予約を明示して利用できます。",
          "割り当て上限と物理的な空き容量は別です。",
          "最大台数は拡大の上限であり、起動時の容量は確保しません。"
        ],
        "reference": "https://docs.cloud.google.com/compute/docs/instances/choose-reservation-type"
      },
      {
        "number": 42,
        "category": "クラウド構成の設計",
        "prompt": "大量の機器から毎秒届く測定値を長期保存します。機器 ID と時刻を組み合わせたキーの範囲を低遅延で読み書きし、表をまたいだ取引や結合は不要です。適したワイドカラム型の保存先は？",
        "choices": [
          "BigQuery",
          "Cloud Storage",
          "Pub/Sub",
          "Bigtable"
        ],
        "correct": 3,
        "reasons": [
          "大規模な集計向けで、個別の値を高頻度に更新する主な保存先には向きません。",
          "オブジェクト単位の操作が中心です。",
          "イベントの配送が目的で、行キーを指定するデータベースではありません。",
          "行キーによる検索や範囲読み取りを大量に処理できます。"
        ],
        "reference": "https://docs.cloud.google.com/bigtable/docs/overview"
      },
      {
        "number": 43,
        "category": "クラウド構成の設計",
        "prompt": "Cloud SQL for MySQL で、昼の売上集計が注文処理を圧迫しています。集計結果には多少の遅れを許容できます。注文の書き込み先を変えずに負荷を分けるには？",
        "choices": [
          "集計用の読み取りレプリカを作り、集計の接続先を変更する",
          "高可用性の待機系に集計を直接接続する",
          "集計用のユーザー名だけ変える",
          "バックアップの保存世代を増やす"
        ],
        "correct": 0,
        "reasons": [
          "非同期で複製したデータを別のインスタンスから読めます。",
          "待機系は通常の読み取り用接続先ではありません。",
          "同じインスタンスで処理する負荷が残ります。",
          "稼働中の読み取り処理は分散されません。"
        ],
        "reference": "https://docs.cloud.google.com/sql/docs/mysql/replication"
      },
      {
        "number": 44,
        "category": "クラウド構成の設計",
        "prompt": "同じ商品情報の参照が集中し、データベースが混雑します。数十秒の古さは許容でき、キャッシュの消失時は元のデータベースから再取得できます。複数のアプリから同じキーで共有するメモリ上の保存先は？",
        "choices": [
          "各アプリのローカルメモリだけ",
          "Cloud Logging",
          "Memorystore for Redis",
          "Cloud Scheduler"
        ],
        "correct": 2,
        "reasons": [
          "アプリ間で同じ保存先を共有できません。",
          "ログの保存と調査に使います。",
          "よく使う値をキーで共有し、有効期限を設けられます。",
          "定期実行の管理が目的です。"
        ],
        "reference": "https://docs.cloud.google.com/memorystore/docs/redis/redis-overview"
      },
      {
        "number": 45,
        "category": "クラウド構成の設計",
        "prompt": "自社設備から Google Cloud に継続的に大容量データを送ります。接続拠点に自社ルーターを設置でき、通信事業者の接続サービスを介さず自社と Google のネットワークを物理接続したい。何を選びますか？",
        "choices": [
          "Partner Interconnect",
          "インターネット経由の HA VPN",
          "Dedicated Interconnect",
          "VPC ネットワーク ピアリング"
        ],
        "correct": 2,
        "reasons": [
          "対応するサービスプロバイダを通して接続します。",
          "専用の物理接続にはなりません。",
          "対応する拠点で Google と自社のネットワークを直接接続します。",
          "VPC 同士を結ぶ仕組みです。"
        ],
        "reference": "https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/overview"
      },
      {
        "number": 46,
        "category": "クラウド構成の設計",
        "prompt": "Cloud Run の問い合わせ API で、深夜の無通信後の初回だけ起動待ちが長くなります。一定の待機費用を許容し、起動済みの処理先を残したい。どの設定を変更しますか？",
        "choices": [
          "最小インスタンス数を1以上にする",
          "最大インスタンス数を増やすだけ",
          "リクエストのタイムアウトを延長するだけ",
          "イメージのタグ名を変える"
        ],
        "correct": 0,
        "reasons": [
          "待機するインスタンスを確保し、ゼロからの起動を減らします。",
          "無通信時の台数は確保できません。",
          "待てる時間は増えますが起動時間は短くなりません。",
          "待機台数は変わりません。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/configuring/min-instances"
      },
      {
        "number": 47,
        "category": "インフラの構築と管理",
        "prompt": "VPC A と B、B と C をそれぞれピアリングしました。アドレス範囲は重複せず、他の経路はありません。A と C もピアリングだけで直接通信させるために必要な構成は？",
        "choices": [
          "B のサブネットを広げるだけ",
          "A と C の間にもピアリングを設定する",
          "A と C のプロジェクトの請求先を統一する",
          "B に双方の DNS レコードを作るだけ"
        ],
        "correct": 1,
        "reasons": [
          "経由できないという制約は変わりません。",
          "ピアリングは推移的ではなく、B 経由で自動的には接続されません。",
          "経路は作られません。",
          "IP アドレスが分かっても通信経路がありません。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/vpc-peering"
      },
      {
        "number": 48,
        "category": "インフラの構築と管理",
        "prompt": "社内サービスのドメイン名に対する内部 IP アドレスを、指定した二つの VPC からだけ Cloud DNS で引けるようにします。適した構成は？",
        "choices": [
          "公開ゾーンに内部 IP アドレスを登録する",
          "一方の VPC だけを限定公開ゾーンに指定する",
          "サブネットにラベルを付けるだけ",
          "限定公開ゾーンに両方の VPC を関連付ける"
        ],
        "correct": 3,
        "reasons": [
          "レコードが外部からも参照可能になります。",
          "もう一方は直接参照できません。",
          "ドメイン名に対応するレコードは作られません。",
          "指定したネットワークに限って内部向けレコードを提供できます。"
        ],
        "reference": "https://docs.cloud.google.com/dns/docs/zones/zones-overview"
      },
      {
        "number": 49,
        "category": "セキュリティとコンプライアンス",
        "prompt": "棚卸しの応援担当に、対象プロジェクトで必要な閲覧ロールを今月末まで付与します。同等の権限はほかにありません。担当者が手動で外し忘れても権限が期限を過ぎない方法は？",
        "choices": [
          "IAM 条件でリクエスト時刻が期限前の場合に限り付与する",
          "ロールの説明に終了日を書く",
          "管理者の予定表に解除日を登録する",
          "監査ログの保持期間を月末までにする"
        ],
        "correct": 0,
        "reasons": [
          "条件を満たさなくなるとその付与によるアクセスは認められません。",
          "説明はアクセス判定に使われません。",
          "手動操作に依存します。",
          "記録期間と権限の有効期間は別です。"
        ],
        "reference": "https://docs.cloud.google.com/iam/docs/conditions-overview"
      },
      {
        "number": 50,
        "category": "セキュリティとコンプライアンス",
        "prompt": "機密分析用のプロジェクトで、IAM の権限管理に加え、対応する Google Cloud サービスの境界を越えるデータ移動を組織の方針で制限したい。使う機能は？",
        "choices": [
          "Cloud NAT",
          "VPC Service Controls",
          "Cloud Billing の予算",
          "Cloud CDN"
        ],
        "correct": 1,
        "reasons": [
          "通信のアドレスを変換する機能です。",
          "対象サービスにサービス境界を設けてデータ移動を制限できます。",
          "費用を監視します。",
          "配信を高速化する機能です。"
        ],
        "reference": "https://docs.cloud.google.com/vpc-service-controls/docs/overview"
      },
      {
        "number": 51,
        "category": "セキュリティとコンプライアンス",
        "prompt": "あるフォルダ配下の全プロジェクトから、今後作られるものも含めて監査ログを共通のログバケットに集約します。転送先の権限は設定済みです。どこにシンクを作りますか？",
        "choices": [
          "現時点の各プロジェクトだけにシンクを作る",
          "転送先プロジェクトだけに通常のシンクを作る",
          "ログ エクスプローラで検索条件を保存する",
          "フォルダに子リソースを含む集約シンクを作る"
        ],
        "correct": 3,
        "reasons": [
          "新規プロジェクトに自動で適用されません。",
          "ほかのプロジェクトのログを集められません。",
          "検索条件の保存だけでは転送されません。",
          "配下のプロジェクトの対象ログを一括で転送できます。"
        ],
        "reference": "https://docs.cloud.google.com/logging/docs/routing/overview"
      },
      {
        "number": 52,
        "category": "セキュリティとコンプライアンス",
        "prompt": "監査記録を Cloud Storage に保管します。保管期間中の削除を防ぎ、確定した保持期間を管理者も短縮できないことが条件です。事前検証の後に適用する機能は？",
        "choices": [
          "ロックしない保持ポリシーだけを設定する",
          "バージョニングを有効にするだけ",
          "バケットの保持ポリシーをロックする",
          "Archive に移行する"
        ],
        "correct": 2,
        "reasons": [
          "権限のある管理者が期間を短縮できます。",
          "旧世代の削除まで禁止されません。",
          "ロックすると保持期間を短縮したりポリシーを削除したりできないため、事前確認が必要です。",
          "最低保存期間は料金の条件で削除禁止ではありません。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/bucket-lock"
      },
      {
        "number": 53,
        "category": "技術と業務の最適化",
        "prompt": "売上が倍増した月の処理費用について、先月は1万件で5万円、今月は2万件で8万円でした。注文1件当たりの処理費用はどう変化しましたか？",
        "choices": [
          "60%上昇",
          "25%低下",
          "変化なし",
          "20%低下"
        ],
        "correct": 3,
        "reasons": [
          "総費用の増加率で、件数を考慮していません。",
          "差を変更後の4円で割った値です。",
          "総費用の増加率は件数の増加率より小さくなっています。",
          "1件5円から4円になり、差の1円を元の5円で割ると20%です。"
        ],
        "reference": "https://docs.cloud.google.com/architecture/framework/cost-optimization/optimize-resource-usage"
      },
      {
        "number": 54,
        "category": "技術と業務の最適化",
        "prompt": "Cloud Run の各インスタンスは接続プールを最大8本使います。通常運用で DB 接続を合計80本以内に計画するとき、計算上の最大台数と安全策の組み合わせは？",
        "choices": [
          "10台に指定すれば瞬間的にも80本を超えないと保証できる",
          "最大80台を目安にする",
          "10台を目安にし、DB 側でも接続制限を設ける",
          "最小台数を10台にすれば十分"
        ],
        "correct": 2,
        "reasons": [
          "設定台数を一時的に超えることがあります。",
          "1台8本なら最大640本相当です。",
          "80を8で割ると10台です。一時的な台数超過にも備えます。",
          "下限では台数の増加を抑えられません。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/configuring/max-instances"
      },
      {
        "number": 55,
        "category": "技術と業務の最適化",
        "prompt": "月の半ばで実際の費用は予算の55%ですが、月末には予算を超えそうです。使い切る前に月末の見通しを基準に通知するには？",
        "choices": [
          "実績が100%に達した場合だけ通知",
          "予測費用が予算の100%に達した場合の通知を設定",
          "前月の請求書だけを確認",
          "実績が50%で必ず通知"
        ],
        "correct": 1,
        "reasons": [
          "予算を使い切るまで通知されません。",
          "実績が予算内でも期間終了時の予測に基づいて通知できます。",
          "今月の増加傾向を反映できません。",
          "月末の見通しにかかわらず通知されます。"
        ],
        "reference": "https://docs.cloud.google.com/billing/docs/how-to/budgets"
      },
      {
        "number": 56,
        "category": "実装管理",
        "prompt": "Cloud Deploy で本番に出した新版の不具合が判明しました。前回成功したリリースは現行データと互換性があります。再ビルドせず以前のリリースに戻し、履歴も残すには？",
        "choices": [
          "本番ターゲットを前回のリリースにロールバックする",
          "最新のソースを再ビルドする",
          "次のリリースだけを保留する",
          "リリースの説明だけを書き換える"
        ],
        "correct": 0,
        "reasons": [
          "以前のリリースを使った新しいロールアウトが作成されます。",
          "前回成功した成果物と同一とは限りません。",
          "配信中の版は戻りません。",
          "実行中の版に変化はありません。"
        ],
        "reference": "https://docs.cloud.google.com/deploy/docs/roll-back"
      },
      {
        "number": 57,
        "category": "実装管理",
        "prompt": "各開発者の端末で作ったイメージの差をなくすため、Dockerfile とソースから管理された環境でコンテナをビルドし、成果物を Artifact Registry に保存します。ビルドを実行するサービスは？",
        "choices": [
          "Artifact Registry 単体",
          "Cloud Deploy",
          "Cloud Build",
          "Cloud Logging"
        ],
        "correct": 2,
        "reasons": [
          "成果物を保管しますが、単体でソースをビルドしません。",
          "作成済みの成果物を各環境に展開します。",
          "定義したステップでイメージを作成し、レジストリに保存できます。",
          "実行ログを収集して調査します。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/building/build-containers"
      },
      {
        "number": 58,
        "category": "実装管理",
        "prompt": "検証に合格したコンテナイメージと全く同じ内容を本番で指定します。リポジトリではタグの付け替えが可能です。何をリリース記録に残して参照しますか？",
        "choices": [
          "latest タグだけ",
          "イメージのダイジェスト",
          "リポジトリ名だけ",
          "ビルドを担当したチーム名"
        ],
        "correct": 1,
        "reasons": [
          "別の版を指すように変更されることがあります。",
          "内容から決まる識別子で対象の版を固定できます。",
          "その中のどのイメージか決まりません。",
          "同じチームが複数の版を作れます。"
        ],
        "reference": "https://docs.cloud.google.com/artifact-registry/docs/docker/names"
      },
      {
        "number": 59,
        "category": "運用の改善",
        "prompt": "日曜日の定期メンテナンスで特定のアラートだけ2時間通知を抑え、終了後は自動で通常に戻します。測定データは取り続けたい。適した方法は？",
        "choices": [
          "対象ポリシーと時間帯を指定してスヌーズする",
          "監視用エージェントを停止する",
          "通知先を削除する",
          "全ポリシーのしきい値を引き上げる"
        ],
        "correct": 0,
        "reasons": [
          "測定を続けながら指定期間だけ通知を抑えられます。",
          "必要な測定データまで欠けます。",
          "メンテナンス終了後の自動復帰がありません。",
          "対象外の監視にも影響します。"
        ],
        "reference": "https://docs.cloud.google.com/monitoring/alerts/snooze"
      },
      {
        "number": 60,
        "category": "運用の改善",
        "prompt": "Cloud Logging で、業務ログだけを同じ検索画面で90日間調査できるようにします。ほかのログの保存期間は変えません。対象ログの転送先として用意するのは？",
        "choices": [
          "ログビューの検索期間だけを90日にする",
          "全ログを入れる既定バケットの保持期間を90日にする",
          "通知メールを90日保存する",
          "保持期間90日のユーザー定義ログバケット"
        ],
        "correct": 3,
        "reasons": [
          "元の保存期間は延びません。",
          "ほかのログも影響を受けます。",
          "元の業務ログを検索できるようにはなりません。",
          "対象ログをシンクで振り分け、バケット単位で保持期間を管理できます。"
        ],
        "reference": "https://docs.cloud.google.com/logging/docs/buckets"
      },
      {
        "number": 61,
        "category": "実装管理",
        "prompt": "単一ゾーンで10台の正常な VM を稼働するマネージド インスタンス グループをローリング更新します。更新中も利用可能な台数を10台に保ち、追加 VM は最大1台とします。置き換え方式は代替 VM を先に作れる設定です。どの組み合わせが適切ですか？",
        "choices": [
          "maxSurge 0、maxUnavailable 1",
          "maxSurge 1、maxUnavailable 0",
          "maxSurge 2、maxUnavailable 0",
          "maxSurge 1、maxUnavailable 1"
        ],
        "correct": 1,
        "reasons": [
          "先に1台を停止できるため、利用可能な台数が9台になり得ます。",
          "1台だけ追加でき、新しい VM が利用可能になるまで既存の10台を維持する設定です。",
          "追加を2台まで許し、容量の条件を超えます。",
          "1台の利用不可を許すので、10台を保つ条件を満たしません。"
        ],
        "reference": "https://docs.cloud.google.com/compute/docs/instance-groups/rolling-out-updates-to-managed-instance-groups"
      },
      {
        "number": 62,
        "category": "クラウド構成の設計",
        "prompt": "外回りの担当者がタブレットで訪問記録を編集します。通信が切れても入力を続け、復帰後に同期し、ほかの端末にも変更を通知したい。対応するモバイル SDK を備えたドキュメントデータベースは？",
        "choices": [
          "BigQuery",
          "Cloud Storage",
          "Pub/Sub",
          "Firestore"
        ],
        "correct": 3,
        "reasons": [
          "分析用のデータ基盤で、端末内の編集同期機能ではありません。",
          "オブジェクトの保存だけでは編集の同期を管理できません。",
          "通知の配送だけでは記録本体を管理できません。",
          "オフライン永続化とリアルタイムのリスナーを利用できます。"
        ],
        "reference": "https://docs.cloud.google.com/firestore/docs/overview"
      },
      {
        "number": 63,
        "category": "クラウド構成の設計",
        "prompt": "既存の Kubernetes マニフェストを活用して新しいアプリを稼働させます。特権アクセスは不要で、ノードの構成や管理の負担をできるだけ減らしたい。どれを選びますか？",
        "choices": [
          "GKE Autopilot",
          "自前の VM で Kubernetes を構築",
          "手動管理の GKE Standard ノードプール",
          "Artifact Registry のみ"
        ],
        "correct": 0,
        "reasons": [
          "ノードの構成や管理を Google に任せて Kubernetes を利用できます。",
          "基盤管理の範囲が広がります。",
          "ノードの選定や管理が残ります。",
          "イメージは保存できますが実行環境がありません。"
        ],
        "reference": "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/autopilot-overview"
      },
      {
        "number": 64,
        "category": "クラウド構成の設計",
        "prompt": "画像が Cloud Storage に保存されるたびに既存の Cloud Run サービスへイベントを届けます。バケットを定期巡回せず、オブジェクトの作成完了を直接条件にする仕組みは？",
        "choices": [
          "Cloud Scheduler の定期起動",
          "Cloud CDN のキャッシュ",
          "Eventarc のトリガー",
          "バケットの保持ポリシー"
        ],
        "correct": 2,
        "reasons": [
          "作成の有無と無関係に起動します。",
          "配信を速めても作成イベントは届けません。",
          "対象バケットと確定イベントを指定して配信できます。",
          "削除や置換を制限する設定です。"
        ],
        "reference": "https://docs.cloud.google.com/eventarc/docs/overview"
      },
      {
        "number": 65,
        "category": "クラウド構成の設計",
        "prompt": "宿泊の申し込みで、空室照会の結果に応じて予約か代替案の検索に進み、最後にメール API を呼びます。専用サーバーなしで呼び出し順、条件分岐、再試行を一つの定義にまとめるには？",
        "choices": [
          "Cloud DNS",
          "単一の Pub/Sub トピックだけ",
          "Workflows",
          "Cloud Scheduler だけ"
        ],
        "correct": 2,
        "reasons": [
          "ドメイン名の解決を担います。",
          "各 API の応答に応じた呼び分けは別途必要です。",
          "サービス間の処理順序や分岐、エラー処理を定義できます。",
          "開始時刻は設定できますが複数の処理の進行は管理しません。"
        ],
        "reference": "https://docs.cloud.google.com/workflows/docs/overview"
      },
      {
        "number": 66,
        "category": "クラウド構成の設計",
        "prompt": "自社拠点には Google の接続施設まで回線を引く余裕がありません。対応する通信事業者の設備を通じ、一般のインターネットを経由せずに VPC へ接続したい。候補は？",
        "choices": [
          "Partner Interconnect",
          "Dedicated Interconnect の直接接続",
          "インターネット経由の VPN",
          "共有 VPC"
        ],
        "correct": 0,
        "reasons": [
          "対応パートナーの回線を使って接続できます。",
          "自社側と Google の接続拠点を結ぶ必要があります。",
          "通信経路に関する要件を満たしません。",
          "プロジェクト間でネットワークを共有する機能です。"
        ],
        "reference": "https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/partner-overview"
      },
      {
        "number": 67,
        "category": "インフラの構築と管理",
        "prompt": "単一 VM の業務アプリでリージョン永続ディスクを使います。主ゾーンが停止した場合でも業務を再開するため、ディスク以外に必要な準備は？",
        "choices": [
          "ディスクだけで VM の移動も完了するとみなす",
          "もう一方の複製先ゾーンで代替 VM を使う切り替え手順を検証する",
          "主ゾーン内だけに予備 VM を置く",
          "ディスク容量だけ増やす"
        ],
        "correct": 1,
        "reasons": [
          "計算環境の復旧は別に必要です。",
          "ディスクは複製されても実行中の VM まで自動的に移りません。",
          "同じゾーンの停止に巻き込まれます。",
          "別ゾーンでアプリを起動する準備にはなりません。"
        ],
        "reference": "https://docs.cloud.google.com/compute/docs/disks/regional-persistent-disk"
      },
      {
        "number": 68,
        "category": "インフラの構築と管理",
        "prompt": "1枚の仮想 NIC を持つ Compute Engine VM が複数のコンテナを動かします。NIC を増やさず、同じサブネットの追加の内部 IP 範囲を VM に持たせたい。何を設定しますか？",
        "choices": [
          "外部静的 IP",
          "Cloud NAT",
          "DNS の別名だけ",
          "エイリアス IP 範囲"
        ],
        "correct": 3,
        "reasons": [
          "内部アドレスの範囲にはなりません。",
          "送信時にアドレスを変換する仕組みです。",
          "VM に IP アドレスを追加しません。",
          "1枚の NIC に追加の内部 IP 範囲を割り当てられます。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/configure-alias-ip-ranges"
      },
      {
        "number": 69,
        "category": "インフラの構築と管理",
        "prompt": "GKE Standard で Pod のレプリカ数は需要に応じて増えますが、CPU 要求量を満たすノードが不足して配置待ちになります。上限と割り当てに余裕がある場合、何を有効にしますか？",
        "choices": [
          "クラスタ オートスケーラー",
          "Pod 数の下限だけ引き上げる",
          "Service の外部 IP を固定する",
          "コンテナのログを長期保存する"
        ],
        "correct": 0,
        "reasons": [
          "配置できない Pod の要求に応じてノードを追加できます。",
          "待機する Pod が増えてもノードは増えません。",
          "計算容量は変わりません。",
          "配置できる領域を増やす設定ではありません。"
        ],
        "reference": "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/cluster-autoscaler"
      },
      {
        "number": 70,
        "category": "インフラの構築と管理",
        "prompt": "開店直後の注文急増に対し、VM の起動に5分かかります。毎日9時の開店に間に合うように、8時50分から最低12台を確保し、混雑が過ぎたら通常の負荷連動に戻すには？",
        "choices": [
          "CPU が上昇してからだけ増やす",
          "MIG のオートスケーラーに時間帯を指定したスケジュールを加える",
          "常時の最低台数を12台に固定",
          "最大台数を12台にするだけ"
        ],
        "correct": 1,
        "reasons": [
          "起動待ちが開店後に発生します。",
          "予定時刻の前に必要な最低台数を引き上げられます。",
          "閑散時も12台未満に戻せません。",
          "開店前の起動は保証されません。"
        ],
        "reference": "https://docs.cloud.google.com/compute/docs/autoscaler/scaling-schedules"
      },
      {
        "number": 71,
        "category": "セキュリティとコンプライアンス",
        "prompt": "組織から継承したロールがある状態で、特定のプロジェクトでは担当グループによる一部の操作を明示的に禁止します。対象権限が対応しており、上位ロールは変更できません。何を使いますか？",
        "choices": [
          "プロジェクト側で同じ権限を付与しないだけ",
          "閲覧用ロールも追加する",
          "予算アラートを追加する",
          "プロジェクトに IAM 拒否ポリシーを設定"
        ],
        "correct": 3,
        "reasons": [
          "上位からの許可は残ります。",
          "ほかのロールによる権限は減りません。",
          "操作を制限できません。",
          "該当する禁止は許可より優先されます。"
        ],
        "reference": "https://docs.cloud.google.com/iam/docs/deny-overview"
      },
      {
        "number": 72,
        "category": "セキュリティとコンプライアンス",
        "prompt": "部署フォルダで社員に閲覧ロールを付与し、配下の一つのプロジェクトで追加の編集ロールを付与しました。両ロールがそのプロジェクトに適用され、拒否や条件はありません。有効な許可は？",
        "choices": [
          "直接付与した許可だけ",
          "二つに共通する許可だけ",
          "継承した許可と直接付与した許可の和集合",
          "最後に付けたロールだけ"
        ],
        "correct": 2,
        "reasons": [
          "上位の許可も継承されます。",
          "共通部分に限る仕組みではありません。",
          "下位の付与は上位の許可を置き換えません。",
          "付与時刻で一つに決まりません。"
        ],
        "reference": "https://docs.cloud.google.com/iam/docs/overview"
      },
      {
        "number": 73,
        "category": "セキュリティとコンプライアンス",
        "prompt": "Cloud Storage でオブジェクト単位の ACL を廃止し、バケットの IAM で一貫して権限を管理します。必要な権限の移行は済んでいます。どの設定を使いますか？",
        "choices": [
          "公開アクセスの防止だけ",
          "バケットの保持ポリシー",
          "オブジェクトの世代管理",
          "均一なバケットレベルのアクセス"
        ],
        "correct": 3,
        "reasons": [
          "一般公開は制限しますが個別 ACL の廃止とは異なります。",
          "保存期間を管理します。",
          "旧版を保持する機能です。",
          "オブジェクトごとの ACL を無効にし、IAM で管理できます。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/uniform-bucket-level-access"
      },
      {
        "number": 74,
        "category": "技術と業務の最適化",
        "prompt": "検証用 VM 10台を毎日24時間から8時間の運転に変えます。実行時間だけに比例する計算料金は1台1時間30円です。30日間で減る計算料金はいくらですか？",
        "choices": [
          "72,000円",
          "216,000円",
          "144,000円",
          "4,800円"
        ],
        "correct": 2,
        "reasons": [
          "変更後に支払う8時間分の金額です。",
          "変更前の全額です。",
          "1日16時間の削減に10台、30円、30日を掛けます。",
          "1日分だけの削減額です。"
        ],
        "reference": "https://docs.cloud.google.com/architecture/framework/cost-optimization/optimize-resource-usage"
      },
      {
        "number": 75,
        "category": "技術と業務の最適化",
        "prompt": "一つのプロジェクトを複数部門が共有しています。ラベルに対応する VM の今後の費用を部門別に集計するため、リソース側に何を追加しますか？",
        "choices": [
          "全 VM に同じ値のラベル",
          "共通のキーと部門コードの値を持つラベル",
          "担当者の予定表に部門名を記載",
          "プロジェクトに単一の部門名を付ける"
        ],
        "correct": 1,
        "reasons": [
          "部門の違いが分かりません。",
          "請求情報で部門を区別するための分類に使えます。",
          "請求情報には連携されません。",
          "同じプロジェクト内の VM を区別できません。"
        ],
        "reference": "https://docs.cloud.google.com/resource-manager/docs/labels-overview"
      },
      {
        "number": 76,
        "category": "技術と業務の最適化",
        "prompt": "移行期限まで1か月でアプリの改修はできません。既存の OS とアプリ構成をほぼそのまま対応するクラウド VM に移し、最適化は後から進めます。移行戦略は？",
        "choices": [
          "リホスト",
          "全面的な再設計",
          "SaaS への置き換え",
          "現状維持"
        ],
        "correct": 0,
        "reasons": [
          "変更を最小限にして実行場所を移します。",
          "アプリ改修が必要になります。",
          "既存のアプリをそのまま使う条件から外れます。",
          "移行期限を満たしません。"
        ],
        "reference": "https://docs.cloud.google.com/architecture/migration-to-gcp-getting-started"
      },
      {
        "number": 77,
        "category": "実装管理",
        "prompt": "Artifact Registry で古いテストイメージを自動整理します。リリース用の版は残したいので、まず削除候補を確かめたい。最初の進め方は？",
        "choices": [
          "全ての古い版を即時削除する",
          "タグ名を一覧にするだけ",
          "削除条件と保持条件を定義してドライランで確認",
          "リポジトリを削除して作り直す"
        ],
        "correct": 2,
        "reasons": [
          "必要な版も失う可能性があります。",
          "設定した条件がどの版に適用されるかは検証できません。",
          "削除対象の見込みを実際に消す前に調べられます。",
          "残すべき版まで失われます。"
        ],
        "reference": "https://docs.cloud.google.com/artifact-registry/docs/repositories/cleanup-policy"
      },
      {
        "number": 78,
        "category": "運用の改善",
        "prompt": "毎分1件送られる監視指標が、送信処理の停止時にはゼロではなく途絶えます。10分間データが届かなければ担当者に知らせたい。適した条件は？",
        "choices": [
          "値がゼロと等しい場合だけ通知",
          "指標の欠如が10分間続いたときに通知する",
          "値が増えた場合だけ通知",
          "1日分の合計だけを翌朝に確認"
        ],
        "correct": 1,
        "reasons": [
          "ゼロという測定値は届きません。",
          "値そのものが届かない状態を検知できます。",
          "送信停止時には増加しません。",
          "10分で検知できません。"
        ],
        "reference": "https://docs.cloud.google.com/monitoring/alerts/metric-absence"
      },
      {
        "number": 79,
        "category": "運用の改善",
        "prompt": "Web アプリの例外が大量に記録されます。同じ原因と考えられるスタックトレースをまとめ、発生頻度の高いものから調査したい。どのサービスを使いますか？",
        "choices": [
          "Error Reporting",
          "Cloud Billing",
          "Cloud DNS",
          "Cloud Scheduler"
        ],
        "correct": 0,
        "reasons": [
          "類似したエラーをグループ化して発生回数を表示します。",
          "料金と使用量の集計です。",
          "ドメイン名の解決に使います。",
          "処理を定期実行する機能です。"
        ],
        "reference": "https://docs.cloud.google.com/error-reporting/docs"
      },
      {
        "number": 80,
        "category": "運用の改善",
        "prompt": "Cloud SQL for MySQL で14時に誤更新が起きました。ポイントインタイム リカバリを事前に有効化し、必要なログも残っています。現在のインスタンスを調査用に残して更新直前の状態を確認するには？",
        "choices": [
          "現在の読み取りレプリカを見るだけ",
          "現在の状態から新しいバックアップを作るだけ",
          "待機系へ自動切り替えする",
          "14時直前を指定し、新しいインスタンスに復元する"
        ],
        "correct": 3,
        "reasons": [
          "誤更新も複製されている可能性があります。",
          "更新前の状態には戻りません。",
          "可用性のための切り替えで時点を戻す機能ではありません。",
          "指定時点の内容と現在の内容を別々に確認できます。"
        ],
        "reference": "https://docs.cloud.google.com/sql/docs/mysql/backup-recovery/pitr"
      },
      {
        "number": 81,
        "category": "運用の改善",
        "prompt": "Compute Engine の業務アプリは未書き込みのデータをメモリに保持します。短時間の更新停止が可能です。整合性のあるディスクのスナップショットを取るには、取得前に何をしますか？",
        "choices": [
          "ディスク容量だけを増やす",
          "アプリの更新を一時停止し、保留中のデータをディスクに書き出す",
          "スナップショットの保存先だけを変更する",
          "VM のメモリを増やす"
        ],
        "correct": 1,
        "reasons": [
          "容量を増やしても保留中の書き込みは反映されません。",
          "更新を止めて書き出しを完了させ、アプリの整合性を保った状態をディスクに反映します。",
          "保存場所を変えても取得時のデータの状態は変わりません。",
          "ディスクのスナップショットにはメモリ上だけの変更は入りません。"
        ],
        "reference": "https://docs.cloud.google.com/compute/docs/disks/snapshot-best-practices"
      },
      {
        "number": 82,
        "category": "インフラの構築と管理",
        "prompt": "検索サービスの各 VM は異なる索引を永続ディスクに保存しています。MIG の自動修復で VM を再作成するときも、各 VM 固有の索引ディスクを引き継ぐには？",
        "choices": [
          "ステートフル MIG で索引ディスクを保持対象にする",
          "全 VM に同じ空のディスクを新規作成する",
          "自動修復の初期遅延を延ばす",
          "各 VM のメモリにだけ索引を保存する"
        ],
        "correct": 0,
        "reasons": [
          "保持対象の永続ディスクを再作成した VM に引き継げます。",
          "空のディスクに既存の索引は残りません。",
          "起動待ちの時間を変えてもディスクの保持方針は変わりません。",
          "VM を再作成するとメモリの内容は残りません。"
        ],
        "reference": "https://docs.cloud.google.com/compute/docs/instance-groups/stateful-migs"
      },
      {
        "number": 83,
        "category": "クラウド構成の設計",
        "prompt": "Cloud Run の変換アプリは同じインスタンスで2件を同時に扱うと作業ファイルが衝突します。複数インスタンスでの並列処理は維持しつつ、改修まで各インスタンスに1件ずつ配信するには？",
        "choices": [
          "サービスの最大台数を1にする",
          "最小台数を1にする",
          "タイムアウトを1秒にする",
          "インスタンスあたりの最大同時リクエスト数を1にする"
        ],
        "correct": 3,
        "reasons": [
          "台数を絞っても1台に複数件が届く可能性があります。",
          "待機台数の下限で、同時処理数とは別です。",
          "応答を待つ時間を短くしても同時処理を防げません。",
          "1台で同時に受ける数を制限し、別の台では並行して処理できます。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/configuring/concurrency"
      },
      {
        "number": 84,
        "category": "クラウド構成の設計",
        "prompt": "Cloud Storage のデュアルリージョンで、新規オブジェクトの地域間複製に15分の復旧時点目標を設定したい。対応する機能は？",
        "choices": [
          "オブジェクトのバージョニング",
          "保持ポリシーのロック",
          "ターボ レプリケーション",
          "ライフサイクル ルール"
        ],
        "correct": 2,
        "reasons": [
          "上書き前の世代を残す機能です。",
          "削除や保持期間の短縮を制限します。",
          "デュアルリージョンで新しいオブジェクトの複製に15分の RPO を提供します。",
          "経過日数に応じた削除や保存クラス変更を扱います。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/turbo-replication"
      },
      {
        "number": 85,
        "category": "クラウド構成の設計",
        "prompt": "画像の閲覧頻度は流行で変わり、古い写真が突然人気になることもあります。アクセス状況に合わせて保管クラスを自動調整するには？",
        "choices": [
          "既定クラスをStandardに固定",
          "オブジェクトのバージョニング",
          "Autoclassを有効化",
          "作成後90日で一律にクラス変更"
        ],
        "correct": 2,
        "reasons": [
          "既定値だけでは保存後に変化しません。",
          "世代を残す機能で閲覧頻度は評価しません。",
          "利用状況に応じてオブジェクトのクラスを調整します。",
          "古くても人気の画像を区別できません。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/autoclass"
      },
      {
        "number": 86,
        "category": "クラウド構成の設計",
        "prompt": "同名の価格表を毎週上書きします。Cloud Storageで過去数回分の内容を世代番号で指定して読みたいとき、上書き前に用意する仕組みは？",
        "choices": [
          "オブジェクトのバージョニング",
          "デュアルリージョン",
          "保持ポリシーだけ",
          "メタデータの更新"
        ],
        "correct": 0,
        "reasons": [
          "置き換え前の世代を非現行版として残せます。",
          "地理的な冗長化だけでは旧版を選べません。",
          "期間中の上書き自体を制限します。",
          "過去の本文を保存する仕組みではありません。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/object-versioning"
      },
      {
        "number": 87,
        "category": "クラウド構成の設計",
        "prompt": "ログは先頭30日間に集中して読まれ、その後も保存します。作成から30日を過ぎたものを順次Nearlineへ移す方法は？",
        "choices": [
          "既定クラスをNearlineに変更",
          "30日間の保持ポリシー",
          "30日後にDeleteを実行する規則",
          "経過日数を条件にSetStorageClassを設定"
        ],
        "correct": 3,
        "reasons": [
          "新規保存時から対象になります。",
          "削除を制限してもクラスは変わりません。",
          "必要なログを残せません。",
          "ライフサイクル規則で既存の対象も順次移行できます。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/lifecycle"
      },
      {
        "number": 88,
        "category": "インフラの構築と管理",
        "prompt": "同一ゾーンの対応VM間で計算結果を頻繁に交換します。物理的な近さを優先し、通信遅延を抑える配置方針は？",
        "choices": [
          "同一サブネットだけを指定",
          "コンパクト配置ポリシー",
          "分散配置ポリシー",
          "複数リージョンへの分割"
        ],
        "correct": 1,
        "reasons": [
          "論理ネットワークは物理的な近さを保証しません。",
          "VMを互いに近い場所に配置します。",
          "障害の相関を減らすため離します。",
          "距離が伸びるため目的に反します。"
        ],
        "reference": "https://docs.cloud.google.com/compute/docs/instances/placement-policies-overview"
      },
      {
        "number": 89,
        "category": "インフラの構築と管理",
        "prompt": "毎朝、同じゾーンで決まった構成の計算用VMが必要です。未使用時の費用を許容し、起動に必要な容量を事前に確保するには？",
        "choices": [
          "対応するVM構成の予約を作る",
          "利用額ベースの確約割引だけ契約",
          "割り当て上限の引き上げだけ申請",
          "Spot VMだけを指定"
        ],
        "correct": 0,
        "reasons": [
          "指定ゾーンの一致するリソースを確保します。",
          "割引だけではゾーンの容量を確保できません。",
          "利用可能な上限と物理的な空きは別です。",
          "余剰容量に依存します。"
        ],
        "reference": "https://docs.cloud.google.com/compute/docs/instances/reservations-overview"
      },
      {
        "number": 90,
        "category": "運用の改善",
        "prompt": "永続ディスクの復旧点を毎日作り、通常は14日経過後に自動削除したい。独自の定期処理を保守せずに済む方法は？",
        "choices": [
          "VMの起動時刻を設定",
          "保持期間付きスナップショットスケジュール",
          "手動スナップショットを毎日作成",
          "リージョンディスクへ変更"
        ],
        "correct": 1,
        "reasons": [
          "起動だけでは復旧点は作られません。",
          "作成周期と自動削除の方針を指定できます。",
          "担当者の操作と削除管理が残ります。",
          "複製だけでは昨日の状態を保持できません。"
        ],
        "reference": "https://docs.cloud.google.com/compute/docs/disks/scheduled-snapshots"
      },
      {
        "number": 91,
        "category": "セキュリティとコンプライアンス",
        "prompt": "複数プロジェクトで同じ独自権限セットを使います。必要な権限はすべてカスタムロール対応で、定義を一元管理し付与先は各プロジェクトに限定します。どの設計が適切ですか？",
        "choices": [
          "プロジェクトごとに別々に定義",
          "基本ロールの編集者を付与",
          "組織でカスタムロールを定義し各対象で付与",
          "組織全体にそのロールを付与"
        ],
        "correct": 2,
        "reasons": [
          "更新時に複数の定義を管理する必要があります。",
          "必要な権限以外も広く含みます。",
          "定義を共有しながらアクセス範囲を分けられます。",
          "対象外にも権限が継承されます。"
        ],
        "reference": "https://docs.cloud.google.com/iam/docs/understanding-custom-roles"
      },
      {
        "number": 92,
        "category": "セキュリティとコンプライアンス",
        "prompt": "昨日と今日でプロジェクトのIAM許可ポリシーの内容がどう違うかを調べます。変更前の定義を保存していない場合、過去の時点の内容を取得できるのは？",
        "choices": [
          "現在の許可ポリシーだけを取得",
          "現在の権限でPolicy Troubleshooterを実行",
          "請求レポートを比較",
          "Cloud Asset Inventoryのポリシー履歴"
        ],
        "correct": 3,
        "reasons": [
          "削除済みの付与を復元できません。",
          "現時点のアクセス判断だけでは過去の定義は分かりません。",
          "費用から付与内容は特定できません。",
          "指定期間内の許可ポリシーの変遷を参照できます。"
        ],
        "reference": "https://docs.cloud.google.com/iam/docs/review-iam-policy-history"
      },
      {
        "number": 93,
        "category": "セキュリティとコンプライアンス",
        "prompt": "アプリがCloud KMSの対称鍵で直接暗号化します。今後の暗号化に使う主バージョンを定期的に更新したいときの設計は？",
        "choices": [
          "鍵の説明欄に更新周期を書く",
          "鍵の自動ローテーションを設定",
          "同じ鍵のラベルを定期更新",
          "暗号文の保存先を毎月変更"
        ],
        "correct": 1,
        "reasons": [
          "説明だけでは更新は実行されません。",
          "新しいバージョンが定期的に主に切り替わります。",
          "分類情報だけが変わります。",
          "鍵の世代には影響しません。"
        ],
        "reference": "https://docs.cloud.google.com/kms/docs/key-rotation"
      },
      {
        "number": 94,
        "category": "技術と業務の最適化",
        "prompt": "BigQueryで大規模な集計を計画しています。通常のネイティブテーブルで、集計結果は不要です。実行前に処理バイト数の見積もりだけ取得するには？",
        "choices": [
          "結果にLIMITを付けて実行",
          "実行後にジョブ履歴を見る",
          "結果キャッシュを無効化して実行",
          "ドライランを行う"
        ],
        "correct": 3,
        "reasons": [
          "出力行数を絞っても読み取りは生じ得ます。",
          "見積もりを得る前に処理が発生します。",
          "実処理を伴うため要件に合いません。",
          "クエリを実行せず処理量を見積もれます。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/best-practices-costs"
      },
      {
        "number": 95,
        "category": "技術と業務の最適化",
        "prompt": "BigQueryの日別パーティション内に数百万の会員IDが混在し、特定会員の履歴を頻繁に検索します。日付に加えて読み取るブロックを減らすには？",
        "choices": [
          "会員IDでクラスタリング",
          "出力を会員ID順に並べる",
          "会員名を表示しないだけ",
          "日別から月別に変更するだけ"
        ],
        "correct": 0,
        "reasons": [
          "同じ範囲の値をまとめ、対象外のブロックを省けます。",
          "結果の並びだけでは保存配置は変わりません。",
          "列は減っても会員IDでブロックを絞れません。",
          "日付の粒度を変えても会員別にはまとまりません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/clustered-tables"
      },
      {
        "number": 96,
        "category": "技術と業務の最適化",
        "prompt": "日別の売上テーブルを分析するとき、日付条件を付け忘れて全期間を読む事故が続いています。テーブル側で有効なパーティション条件を必須にするには？",
        "choices": [
          "パーティションの有効期限を短縮",
          "分析例に日付条件を記載",
          "パーティションフィルタを必須にする",
          "日付列の名前を変更"
        ],
        "correct": 2,
        "reasons": [
          "履歴が失われ、条件の指定も強制できません。",
          "利用者が条件を書き忘れる余地が残ります。",
          "除外に使える条件のないクエリを拒否します。",
          "条件を強制する仕組みではありません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/partitioned-tables"
      },
      {
        "number": 97,
        "category": "実装管理",
        "prompt": "本番用のCloud Buildトリガーでは、変更が届いても責任者の承認までビルド自体を開始させたくありません。どこで制御しますか？",
        "choices": [
          "ビルドの最終ステップで確認",
          "デプロイ先だけに承認を設定",
          "タイムアウトを延長",
          "トリガーで承認を必須にする"
        ],
        "correct": 3,
        "reasons": [
          "それ以前の処理は既に実行されています。",
          "配信前には止まってもビルドは始まります。",
          "承認の有無を判定できません。",
          "承認待ちの間はビルドが開始されません。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/securing-builds/gate-builds-on-approval"
      },
      {
        "number": 98,
        "category": "実装管理",
        "prompt": "Cloud Buildで素材生成後に画像と音声を並行処理し、両方の成功後に配布物を作ります。不要な待ちを避けつつ依存関係を明示するには？",
        "choices": [
          "全工程を開始直後に実行",
          "配布工程で画像だけを待つ",
          "各処理にIDを付けてwaitForで依存先を指定",
          "全工程を順に書きwaitForを省略"
        ],
        "correct": 2,
        "reasons": [
          "素材が完成する前に処理が始まります。",
          "音声が未完成のまま配布され得ます。",
          "画像と音声は生成だけを待ち、配布は両方を待てます。",
          "各工程がそれ以前の完了を待ち、並行処理できません。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/configuring-builds/configure-build-step-order"
      },
      {
        "number": 99,
        "category": "セキュリティとコンプライアンス",
        "prompt": "アプリがCloud KMSで直接暗号化した保存済みの本文も、新しい鍵バージョンで暗号化する必要があります。主バージョンを変更後、移行計画に何を含めますか？",
        "choices": [
          "暗号文をそのまま別領域にコピー",
          "旧版で復号可能な間に再暗号化し確認する",
          "次回の自動更新まで待つ",
          "暗号文のファイル名に新しい版を追記"
        ],
        "correct": 1,
        "reasons": [
          "バイト列が同じなら必要な鍵も変わりません。",
          "主の切り替えだけでは既存の暗号文は変わりません。",
          "自動更新は古い本文を書き換えません。",
          "名前を変えても本文に使った鍵は同じです。"
        ],
        "reference": "https://docs.cloud.google.com/kms/docs/key-rotation"
      },
      {
        "number": 100,
        "category": "実装管理",
        "prompt": "Cloud Buildの承認待ちビルドを審査する専任者に、トリガー編集やプロジェクト管理を任せず承認と却下を許可します。最も適した事前定義ロールは？",
        "choices": [
          "Cloud Build Approver",
          "Cloud Build Viewer",
          "プロジェクトのオーナー",
          "ログ閲覧者"
        ],
        "correct": 0,
        "reasons": [
          "承認・却下を担当するためのロールです。",
          "閲覧だけでは承認できません。",
          "審査に不要な管理権限まで与えます。",
          "ログを読めてもビルドの承認権限は得られません。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/securing-builds/gate-builds-on-approval"
      }
    ]
  }
};
