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
      }
    ]
  }
};
