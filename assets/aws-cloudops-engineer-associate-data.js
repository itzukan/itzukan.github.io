window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "監視・ログ・分析・修復・性能最適化",
        "prompt": "エラー発生時だけ値を送る指標に CloudWatch アラームを設定します。監視経路の健全性は別に確認しています。評価で不足分を補う際、値がない期間を正常として扱う設定は？",
        "choices": [
          "breaching",
          "ignore",
          "notBreaching",
          "missing"
        ],
        "correct": 2,
        "reasons": [
          "データがない期間をしきい値違反として扱います。",
          "直前の状態を維持するため、直前がアラーム状態なら正常には戻りません。",
          "不足分をしきい値内として評価します。正常時に値を送らない指標に適しています。",
          "評価範囲の全データが欠けた場合にデータ不足の状態になるため、正常とする指定ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarms-and-missing-data.html"
      },
      {
        "number": 2,
        "category": "監視・ログ・分析・修復・性能最適化",
        "prompt": "EC2 上の注文アプリが遅くなります。標準のCPU指標に加え、ゲストOS内のメモリ使用率とファイルシステムの使用率を継続的に収集する方法は？",
        "choices": [
          "EC2 の詳細モニタリングだけを有効にする",
          "CloudWatch エージェントで必要なOS指標を設定する",
          "CloudTrail で管理イベントを記録する",
          "EBS の読み取り回数だけを調べる"
        ],
        "correct": 1,
        "reasons": [
          "標準指標の頻度を上げてもOS内のメモリ使用率は追加されません。",
          "OS内でメモリやディスク使用率を収集して送信できます。",
          "API操作の履歴はOSの使用率ではありません。",
          "入出力の回数ではファイルシステムの空き容量は分かりません。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Install-CloudWatch-Agent.html"
      },
      {
        "number": 3,
        "category": "監視・ログ・分析・修復・性能最適化",
        "prompt": "応答遅延とエラー率の二つの CloudWatch アラームがあります。個別の監視は残し、両方が同時に異常のときだけ当番に通知するには？",
        "choices": [
          "二つを OR で結んで通知",
          "両方の個別アラームから同じ宛先に通知",
          "遅延のしきい値を上げるだけ",
          "二つの異常状態を AND で結ぶ複合アラームだけに当番通知を設定"
        ],
        "correct": 3,
        "reasons": [
          "片方だけでも通知されます。",
          "それぞれ単独で通知されます。",
          "エラー率との同時発生を判断できません。",
          "両方の状態を条件にでき、個別の重複通知も避けられます。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Create_Composite_Alarm.html"
      },
      {
        "number": 4,
        "category": "監視・ログ・分析・修復・性能最適化",
        "prompt": "EC2 のステータスチェックでシステム側だけが失敗しました。障害調査でまず切り分ける範囲は？",
        "choices": [
          "インスタンスを支えるAWS側のホストや接続基盤",
          "アプリの注文番号の採番規則",
          "ゲストOSの設定ミスと断定する",
          "利用者のブラウザ設定だけを調べる"
        ],
        "correct": 0,
        "reasons": [
          "システムチェックは物理ホストなど基盤の問題を検出します。",
          "業務データの妥当性を検査する機能ではありません。",
          "インスタンス側のチェックと基盤側のチェックを区別する必要があります。",
          "個人の端末設定はシステムチェックの対象外です。"
        ],
        "reference": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html"
      },
      {
        "number": 5,
        "category": "監視・ログ・分析・修復・性能最適化",
        "prompt": "通販サイトへのアクセスは毎週末に増え、深夜は減ります。固定値による誤報を減らして、曜日や時刻に応じた通常範囲からの逸脱を検出するには？",
        "choices": [
          "全時間帯の固定上限を週末の最大値まで上げる",
          "月間合計だけで監視する",
          "CloudWatch の異常検出バンドを使う",
          "グラフの色だけを変更する"
        ],
        "correct": 2,
        "reasons": [
          "深夜の異常な増加を見逃しやすくなります。",
          "時間帯ごとの変化を捉えられません。",
          "履歴から周期的な傾向を考慮した期待範囲を作れます。",
          "判定の条件は変わりません。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Anomaly_Detection.html"
      },
      {
        "number": 6,
        "category": "信頼性と事業継続",
        "prompt": "バックアップの成功記録に加え、対象リソースを実際に復元できるか定期的に確認したいです。対応リソースで復元の実行を自動化する仕組みは？",
        "choices": [
          "AWS Backup の復元テストプラン",
          "バックアップの取得回数だけを増やす",
          "保存容量を毎月記録する",
          "バックアップジョブの成功通知だけを保存する"
        ],
        "correct": 0,
        "reasons": [
          "復旧ポイントを選んで定期的に復元を試し、必要な検証を組み合わせられます。",
          "復元が成功するかは試していません。",
          "容量だけでは復元の可否は判断できません。",
          "取得の成功と復元の成功は別です。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
      },
      {
        "number": 7,
        "category": "信頼性と事業継続",
        "prompt": "Amazon RDS のDBインスタンスを昨夜の指定時点へ復元します。復元後に内容を検証してからアプリを切り替えるため、接続先をどう計画しますか？",
        "choices": [
          "元のDBが自動的に巻き戻るのを待つ",
          "アプリの接続が自動で新しいDBへ移るとみなす",
          "復元開始前に必ず元のDBを削除する",
          "新しいDBインスタンスの接続先を確認し、検証後に切り替える"
        ],
        "correct": 3,
        "reasons": [
          "元のインスタンスを直接書き換える操作ではありません。",
          "復元だけではアプリの接続設定は変更されません。",
          "元と復元先を並べて検証できなくなります。",
          "指定時点への復元で新規インスタンスが作成され、元のDBはそのまま残ります。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html"
      },
      {
        "number": 8,
        "category": "信頼性と事業継続",
        "prompt": "スナップショットから標準的な方法で作った EBS ボリュームで、未読の領域を初めて読むときだけ遅延します。公開前の準備時間を取れる場合の対策は？",
        "choices": [
          "ファイル名だけを一覧表示する",
          "提供開始前に全ブロックを読み取って初期化する",
          "EC2 の名前タグを変更する",
          "新しく空のボリュームを作って差し替える"
        ],
        "correct": 1,
        "reasons": [
          "データ領域全体の読み込みにはなりません。",
          "スナップショットからの初回読み込みを事前に済ませられます。",
          "ボリュームの初期化は進みません。",
          "復元したデータが利用できません。"
        ],
        "reference": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-initialize.html"
      },
      {
        "number": 9,
        "category": "信頼性と事業継続",
        "prompt": "Auto Scaling グループのEC2は起動していますが、ロードバランサのアプリ検査は失敗し続けています。猶予期間後にこの異常もインスタンス交換の判断に使うには？",
        "choices": [
          "EC2 の標準チェックだけを使い続ける",
          "ロードバランサのアクセスログだけを増やす",
          "グループで Elastic Load Balancing のヘルスチェックを有効にする",
          "希望台数を固定するだけ"
        ],
        "correct": 2,
        "reasons": [
          "アプリの応答失敗がEC2の異常になるとは限りません。",
          "記録を増やしても交換条件に追加されません。",
          "関連付けたロードバランサの異常判定を交換に利用できます。",
          "台数指定だけではアプリの異常を判定できません。"
        ],
        "reference": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-checks-overview.html"
      },
      {
        "number": 10,
        "category": "デプロイ・プロビジョニング・自動化",
        "prompt": "管理対象のサーバーで、承認済みパッチのうち未適用のものを調べます。今回はインストールを行わない条件でどれを選びますか？",
        "choices": [
          "Install を指定する",
          "Patch Manager で基準に対する Scan を実行",
          "保守時間だけを登録する",
          "サーバーの台数だけを集計する"
        ],
        "correct": 1,
        "reasons": [
          "不足分のインストールまで行う操作です。",
          "パッチの適合状況を調べ、適用を別の段階にできます。",
          "時間枠の定義だけでは不足分は分かりません。",
          "対象台数と各端末のパッチ状況は別です。"
        ],
        "reference": "https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager.html"
      },
      {
        "number": 11,
        "category": "デプロイ・プロビジョニング・自動化",
        "prompt": "毎月の保守は日曜の2時から4時までです。終了1時間前から新しいタスクのスケジュールを止めたい場合、Systems Manager のメンテナンスウィンドウで使う設定は？",
        "choices": [
          "カットオフを終了1時間前に指定する",
          "開始時刻を30分早めるだけ",
          "対象サーバーを半数に減らすだけ",
          "実行結果の保存先を変更する"
        ],
        "correct": 0,
        "reasons": [
          "終了前に新規の作業を入れないための設定です。",
          "終了前の新規スケジュールは制限されません。",
          "終了時刻までの残り時間に基づく制御になりません。",
          "タスクの開始条件は変わりません。"
        ],
        "reference": "https://docs.aws.amazon.com/systems-manager/latest/APIReference/API_CreateMaintenanceWindow.html"
      },
      {
        "number": 12,
        "category": "デプロイ・プロビジョニング・自動化",
        "prompt": "CloudFormation の親スタックでドリフト検出を実施しました。入れ子のスタック内にある対応リソースの差分も調べるには？",
        "choices": [
          "親で差分なしなら全階層も同じと判断する",
          "親のテンプレートをダウンロードするだけ",
          "子のスタック名を親と同じ接頭辞にする",
          "各ネストされたスタックでもドリフト検出を行う"
        ],
        "correct": 3,
        "reasons": [
          "親だけの結果では子の内部は確認できません。",
          "実際の子の設定との比較になりません。",
          "名前で検査範囲は変わりません。",
          "親の検査では子スタック内部まで再帰的に検査されません。"
        ],
        "reference": "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html"
      },
      {
        "number": 13,
        "category": "デプロイ・プロビジョニング・自動化",
        "prompt": "新しい起動テンプレートに切り替えた Auto Scaling グループで、稼働中の旧版インスタンスも段階的に更新したいです。どれを使いますか？",
        "choices": [
          "起動テンプレートの変更だけで待つ",
          "全台を一度に停止する",
          "スケーリング履歴を確認するだけ",
          "インスタンスの更新を実行し、健全な台数の割合とウォームアップを設定"
        ],
        "correct": 3,
        "reasons": [
          "すでに動く全インスタンスが直ちに置き換わるわけではありません。",
          "段階的な移行になりません。",
          "記録を見ても更新は開始されません。",
          "稼働台数や起動後の待機を考慮しながら既存インスタンスを置き換えられます。"
        ],
        "reference": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-overview.html"
      },
      {
        "number": 14,
        "category": "セキュリティとコンプライアンス",
        "prompt": "CloudTrail が S3 に配信したログの変更や削除を、配信後に検証できるようにしたいです。事前に有効にする機能は？",
        "choices": [
          "ログの圧縮だけ",
          "ログファイルの整合性検証",
          "ログの保存先の暗号化だけ",
          "管理イベントの表示期間を短縮"
        ],
        "correct": 1,
        "reasons": [
          "圧縮だけでは配信後の変更を検証できません。",
          "署名付きダイジェストが配信され、後からログとの整合性を検証できます。",
          "保存内容を保護しますが、配信されたファイル一式の照合とは別です。",
          "検証に使う記録は生成されません。"
        ],
        "reference": "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-log-file-validation-intro.html"
      },
      {
        "number": 15,
        "category": "セキュリティとコンプライアンス",
        "prompt": "複数のアカウントとリージョンで AWS Config が記録した構成と準拠状況を、監査担当が一か所で読み取りたいです。何を用意しますか？",
        "choices": [
          "AWS Config のアグリゲーター",
          "各アカウントの予算通知",
          "単一リージョンの記録を停止する",
          "一つのアカウントのEC2一覧だけ"
        ],
        "correct": 0,
        "reasons": [
          "許可された収集元の構成と準拠データを集約して参照できます。",
          "費用の通知で、リソース構成の集約はできません。",
          "必要な記録が欠けます。",
          "ほかのアカウントや各ルールの準拠状況が分かりません。"
        ],
        "reference": "https://docs.aws.amazon.com/config/latest/developerguide/aggregate-data.html"
      },
      {
        "number": 16,
        "category": "セキュリティとコンプライアンス",
        "prompt": "AWS Backup Vault Lock で最短保持期間を30日にした保管庫へ、保持期間7日の新しいバックアップジョブを送ります。どうなりますか？",
        "choices": [
          "自動で30日に延長される",
          "最初の7日間だけ保存される",
          "最短保持期間を満たさないためジョブは失敗する",
          "別の保管庫へ自動で転送される"
        ],
        "correct": 2,
        "reasons": [
          "ジョブの設定を自動補正する仕組みではありません。",
          "最短期間より短い指定は受け入れられません。",
          "新しいジョブの保持期間は保管庫の制約に適合させる必要があります。",
          "保持期間の不一致で宛先は自動変更されません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-backup/latest/devguide/vault-lock.html"
      },
      {
        "number": 17,
        "category": "ネットワークとコンテンツ配信",
        "prompt": "Application Load Balancer のターゲットが異常で、理由が Target.ResponseCodeMismatch です。まず何を照合しますか？",
        "choices": [
          "検査パスが返すHTTPコードと成功コードの設定",
          "応答が一切返っていないと断定する",
          "ドメイン登録の更新日だけを調べる",
          "請求先の通貨を調べる"
        ],
        "correct": 0,
        "reasons": [
          "応答が成功と見なされる範囲に入っていないことを示します。",
          "タイムアウトと応答コードの不一致は別です。",
          "検査先が返すコードの判定とは異なります。",
          "ヘルスチェックには影響しません。"
        ],
        "reference": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html"
      },
      {
        "number": 18,
        "category": "ネットワークとコンテンツ配信",
        "prompt": "Route 53 のフェイルオーバーで、通常は主系だけを案内し、主系の異常時に健全な待機系を案内します。主系の状態をDNS応答に反映する構成は？",
        "choices": [
          "主系のTTLだけを短くする",
          "主系のIPだけを登録する",
          "常に両方を均等に案内する",
          "主系と待機系のフェイルオーバーレコードを作り、主系の健全性を評価する"
        ],
        "correct": 3,
        "reasons": [
          "キャッシュ時間を変えても待機系を選ぶ条件は作れません。",
          "異常時の代替先がありません。",
          "通常は主系だけという要件を満たしません。",
          "ヘルスチェックに応じて応答先を選べます。既存のDNSキャッシュには注意が必要です。"
        ],
        "reference": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-simple-configs.html"
      },
      {
        "number": 19,
        "category": "ネットワークとコンテンツ配信",
        "prompt": "CloudFront で配信中の案内画像を同じURLのまま修正しました。オリジンは更新済みです。通常の有効期限前にエッジ側の古い画像を取り除くには？",
        "choices": [
          "オリジンのファイル名だけを変えて既存URLは放置する",
          "対象のパスを指定してキャッシュを無効化する",
          "配信ログを削除する",
          "DNSのTTLを下げる"
        ],
        "correct": 1,
        "reasons": [
          "既存パスのキャッシュは残ります。",
          "処理完了後の次の取得で新しい内容を取り込めます。端末側のキャッシュは別です。",
          "ログとキャッシュは別に管理されます。",
          "名前解決の保持期間は画像の有効期間を変えません。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html"
      },
      {
        "number": 20,
        "category": "ネットワークとコンテンツ配信",
        "prompt": "VPC 内の二つのネットワークインターフェース間で、構成上の通信経路を実際のパケットを送らずに調べたいです。どれを使いますか？",
        "choices": [
          "VPC フローログだけ",
          "アプリへの定期的なリクエスト",
          "Reachability Analyzer",
          "EC2のCPU使用率"
        ],
        "correct": 2,
        "reasons": [
          "観測された通信の記録で、指定経路の静的な判定とは異なります。",
          "実際に通信が発生します。",
          "経路上のリソースや設定を静的に分析できます。アプリの実応答は別途確認します。",
          "ネットワーク経路の構成は判定できません。"
        ],
        "reference": "https://docs.aws.amazon.com/vpc/latest/reachability/what-is-reachability-analyzer.html"
      },
      {
        "number": 21,
        "category": "信頼性と事業継続",
        "prompt": "AWS Backup の復旧ポイントが保持期間を過ぎても一覧に残り、状態は EXPIRED です。運用担当者はどう解釈しますか？",
        "choices": [
          "復元テストに合格した",
          "保持期間を過ぎたが削除できていないので、権限などを確認する",
          "削除が完了した",
          "バックアップがまだ作成中である"
        ],
        "correct": 1,
        "reasons": [
          "復元テストの結果を示す状態ではありません。",
          "権限不足などで期限後の削除が完了していない可能性があります。",
          "期限到来と削除完了は異なります。",
          "取得処理の進行状況を示すものではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-backup/latest/APIReference/API_DescribeRecoveryPoint.html"
      },
      {
        "number": 22,
        "category": "監視・ログ・分析・修復・性能最適化",
        "prompt": "同じリージョンの複数のAWSアカウントを運用しています。担当者が監視用アカウントから各環境のメトリクス、ログ、トレースをまとめて調べるには？",
        "choices": [
          "請求を一括化するだけ",
          "全アカウントのロググループを同名にする",
          "CloudWatch のクロスアカウントオブザーバビリティで各ソースをリンクする",
          "各環境で個別にアラームを作るだけ"
        ],
        "correct": 2,
        "reasons": [
          "費用をまとめても監視データは共有されません。",
          "名前をそろえても参照権限や連携は設定されません。",
          "共有するテレメトリを選び、監視アカウントから参照できます。",
          "通知はできてもログやトレースの横断調査はできません。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Cross-Account-Methods.html"
      },
      {
        "number": 23,
        "category": "監視・ログ・分析・修復・性能最適化",
        "prompt": "CloudWatch Logs で同じアプリの複数のログストリームに共通の保存期間を適用します。ストリームを増やしても同じ方針が適用される設定単位は？",
        "choices": [
          "個々のログイベント",
          "ダッシュボード",
          "アラームの評価期間",
          "ロググループ"
        ],
        "correct": 3,
        "reasons": [
          "記録ごとに保存期間を付ける仕組みではありません。",
          "表示をまとめる単位です。",
          "異常判定で参照する期間と保存期間は別です。",
          "配下のストリームに共通の保持期間を適用できます。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html"
      },
      {
        "number": 24,
        "category": "監視・ログ・分析・修復・性能最適化",
        "prompt": "多数の CloudWatch メトリクスを外部分析用の Amazon Data Firehose に低遅延で継続配信します。定期的な取得処理を自作しない方法は？",
        "choices": [
          "CloudWatch メトリクスストリーム",
          "ロググループの保存期間を延長する",
          "ダッシュボードを共有する",
          "予算アラートを設定する"
        ],
        "correct": 0,
        "reasons": [
          "対象メトリクスを選択し、Firehose に継続配信できます。",
          "既存のメトリクスは転送されません。",
          "グラフの閲覧とデータの連続配信は異なります。",
          "費用の通知用で、性能指標の転送ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Metric-Streams.html"
      },
      {
        "number": 25,
        "category": "監視・ログ・分析・修復・性能最適化",
        "prompt": "毎分のリクエスト数と失敗数を同じ粒度で記録しています。リクエストがある時間帯の失敗率を、新たな送信処理なしでグラフ化するには？",
        "choices": [
          "失敗数の合計だけを表示する",
          "要求数から失敗数を引く",
          "要求数と失敗数を足す",
          "メトリクス数式で同じ期間の失敗数の合計を要求数の合計で割り100倍する"
        ],
        "correct": 3,
        "reasons": [
          "総要求数の変動が反映されません。",
          "成功件数になり、失敗率ではありません。",
          "失敗が総要求数に含まれるため二重計上です。",
          "件数の比を計算し、百分率で表示できます。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/using-metric-math.html"
      },
      {
        "number": 26,
        "category": "信頼性と事業継続",
        "prompt": "AWS Backup で対応するデータを初めて別リージョンへコピーします。初回の転送時間と容量はどう見積もりますか？",
        "choices": [
          "初回も前日からの差分だけとする",
          "初回はフルコピーを前提にする",
          "管理情報だけを送ると考える",
          "すべてのサービスで毎回必ず増分とする"
        ],
        "correct": 1,
        "reasons": [
          "コピー先に前回の基準がありません。",
          "新しいリージョンへの初回は全体がコピーされます。以後の増分対応はサービスや条件によります。",
          "コピー先で復元するためのバックアップデータが必要です。",
          "増分コピーの対応条件は一律ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-backup/latest/devguide/cross-region-backup.html"
      },
      {
        "number": 27,
        "category": "信頼性と事業継続",
        "prompt": "RDS のマルチAZ DBインスタンスで計画的なフェイルオーバーを実施しました。新しい接続は成功しますが、既存の接続プールでエラーが続きます。何を確認しますか？",
        "choices": [
          "切り替え前のIPに固定する",
          "バックアップの保存期間だけを延長する",
          "古い接続を破棄し、DBエンドポイントを再解決して再接続する処理",
          "接続プールの上限だけを増やす"
        ],
        "correct": 2,
        "reasons": [
          "旧接続先を参照し続ける原因になります。",
          "既存接続の復旧には影響しません。",
          "切り替え時にDNSの参照先が変わるため、既存接続の再確立が必要です。",
          "古い接続や名前解決の問題は解消されません。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_RebootInstance.html"
      },
      {
        "number": 28,
        "category": "信頼性と事業継続",
        "prompt": "Linux の EC2 で EBS ボリュームを拡張しました。OSは新しいディスク容量を認識していますが、パーティションとファイルシステムの容量は元のままです。次の作業は？",
        "choices": [
          "バックアップを確認し、パーティション、ファイルシステムの順に拡張する",
          "EBSの性能設定だけを変更する",
          "空の別ボリュームを作るだけ",
          "既存領域を初期化する"
        ],
        "correct": 0,
        "reasons": [
          "ディスク上の領域とその中のファイルシステムにも拡張を反映します。",
          "入出力性能と利用できる領域の広さは別です。",
          "既存のマウント先は広がりません。",
          "データを維持した容量拡張には不適切です。"
        ],
        "reference": "https://docs.aws.amazon.com/ebs/latest/userguide/recognize-expanded-volume-linux.html"
      },
      {
        "number": 29,
        "category": "信頼性と事業継続",
        "prompt": "バージョニングが有効な S3 バケットで、誤削除により最新が削除マーカー、直前が必要なファイルです。過去のファイル版を残して通常の読み取りを戻すには？",
        "choices": [
          "最新の削除マーカーだけをバージョンIDで指定して取り除く",
          "バージョンIDなしで同じキーをもう一度削除する",
          "直前のファイル版を削除する",
          "同じキーに空のファイルを保存する"
        ],
        "correct": 0,
        "reasons": [
          "直前のファイル版が再び最新になります。",
          "さらに削除マーカーが作られます。",
          "復元したい版が失われます。",
          "最新として読めるのは空の内容です。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/ManagingDelMarkers.html"
      },
      {
        "number": 30,
        "category": "デプロイ・プロビジョニング・自動化",
        "prompt": "タグで指定した管理対象ノードで、監視エージェントが動く状態を定期的に維持します。新しく対象になったノードにも設定を適用する方法は？",
        "choices": [
          "現時点のノードに一度だけ手動設定する",
          "Inventory で一覧を収集するだけ",
          "費用配分タグを有効にするだけ",
          "Systems Manager State Manager の関連付けで対象タグと実行内容を指定"
        ],
        "correct": 3,
        "reasons": [
          "将来の追加や設定のずれに対応できません。",
          "状態の収集だけでは設定は適用されません。",
          "コストの分類はエージェントの状態を維持しません。",
          "望ましい設定を定義し、対象に繰り返し適用できます。"
        ],
        "reference": "https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-state.html"
      },
      {
        "number": 31,
        "category": "デプロイ・プロビジョニング・自動化",
        "prompt": "Systems Manager Automation を多数の対象へ段階的に実行します。同時実行数を抑え、失敗が一定数を超えたら新しい対象への実行を止めるには？",
        "choices": [
          "同時実行数だけを絞る",
          "同時実行数とエラーしきい値を組み合わせる",
          "エラーしきい値だけを設定する",
          "出力の保存先だけを変える"
        ],
        "correct": 1,
        "reasons": [
          "失敗数に応じた停止条件がありません。",
          "並行度と追加実行の停止条件を別々に制御できます。",
          "必要な並行度の上限を明示できません。",
          "実行の制御条件は変わりません。"
        ],
        "reference": "https://docs.aws.amazon.com/systems-manager/latest/userguide/running-automations-scale-controls.html"
      },
      {
        "number": 32,
        "category": "デプロイ・プロビジョニング・自動化",
        "prompt": "社内の管理対象ノードについて、インストール済みソフトウェアの名称とバージョンを定期的に棚卸しします。適した収集機能は？",
        "choices": [
          "S3 Inventory",
          "CloudTrail の管理イベントだけ",
          "Systems Manager Inventory",
          "EC2 のCPU使用率"
        ],
        "correct": 2,
        "reasons": [
          "S3オブジェクトの棚卸し用です。",
          "APIの操作履歴だけではOS内の全ソフトを把握できません。",
          "管理対象ノードからアプリケーションなどのメタデータを収集できます。",
          "負荷からソフトのバージョンは分かりません。"
        ],
        "reference": "https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-inventory.html"
      },
      {
        "number": 33,
        "category": "デプロイ・プロビジョニング・自動化",
        "prompt": "各部門のAWSアカウントと複数リージョンへ同じ監視基盤を展開し、後の変更も共通テンプレートから配布します。何を使いますか？",
        "choices": [
          "単一スタックの変更セットだけ",
          "CloudFormation StackSets",
          "一つのスタックの出力を表示するだけ",
          "AWS Config の集約だけ"
        ],
        "correct": 1,
        "reasons": [
          "更新案を確認する機能で、複数環境の一括展開を管理しません。",
          "複数のアカウントとリージョンを対象にスタックをまとめて管理できます。",
          "出力の参照で他の環境にリソースは作られません。",
          "設定を参照できますが、基盤を展開しません。"
        ],
        "reference": "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/what-is-cfnstacksets.html"
      },
      {
        "number": 34,
        "category": "デプロイ・プロビジョニング・自動化",
        "prompt": "CloudFormation で外部の初期設定が終わるまでスタック作成を待機させます。期限内に必要数の成功シグナルが届かなかった WaitCondition はどうなりますか？",
        "choices": [
          "失敗となり、標準の設定ではスタック作成がロールバックされる",
          "無期限に待つ",
          "成功として次へ進む",
          "外部処理が自動で再実行される"
        ],
        "correct": 0,
        "reasons": [
          "待機条件を満たさないと作成が失敗し、通常のロールバック処理に進みます。",
          "設定されたタイムアウトがあります。",
          "成功には期限内の必要数のシグナルが必要です。",
          "待機条件自体が外部の処理をやり直すわけではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-waitcondition.html"
      },
      {
        "number": 35,
        "category": "セキュリティとコンプライアンス",
        "prompt": "監査対象の S3 バケットで、今後、誰がどのオブジェクトを読み取ったか記録したいです。CloudTrail の証跡に追加する対象は？",
        "choices": [
          "バケットの管理イベントだけ",
          "書き込みデータイベントだけ",
          "コスト配分情報だけ",
          "対象オブジェクトの読み取りデータイベント"
        ],
        "correct": 3,
        "reasons": [
          "バケットの設定変更とオブジェクトの読み取りは別です。",
          "読み取り操作が含まれません。",
          "請求用の集計から操作主体は分かりません。",
          "GetObject などのオブジェクト操作を記録できます。"
        ],
        "reference": "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html"
      },
      {
        "number": 36,
        "category": "セキュリティとコンプライアンス",
        "prompt": "GuardDuty の同じ検出結果が繰り返し更新されています。初回の発生と直近の発生を区別して担当者へ引き継ぐには？",
        "choices": [
          "重大度だけを見る",
          "検出結果のIDだけを記録する",
          "最初と最後に観測された時刻と発生回数を確認する",
          "コンソールを開いた時刻だけを残す"
        ],
        "correct": 2,
        "reasons": [
          "重要性の目安で、発生の時間幅を示しません。",
          "識別には使えても時間経過は分かりません。",
          "集約された事象の時間幅と繰り返しを把握できます。",
          "担当者の確認時刻と事象の発生時刻は異なります。"
        ],
        "reference": "https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_findings-summary.html"
      },
      {
        "number": 37,
        "category": "セキュリティとコンプライアンス",
        "prompt": "アカウントとバケットの両方に S3 ブロックパブリックアクセス設定があります。アカウント側で有効な制限をバケット側で無効にした場合、どのように評価されますか？",
        "choices": [
          "常にバケット側だけが優先される",
          "最後に保存した設定だけが有効になる",
          "両方の指定が異なるとすべて解除される",
          "適用対象の設定を組み合わせ、より厳しい制限が効く"
        ],
        "correct": 3,
        "reasons": [
          "アカウントの保護設定も評価されます。",
          "更新時刻による優先順位ではありません。",
          "不一致によって保護が消えることはありません。",
          "バケット側だけでアカウントの制限を緩めることはできません。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html"
      },
      {
        "number": 38,
        "category": "ネットワークとコンテンツ配信",
        "prompt": "CloudFront で短時間しか保持したくない案内ページがあります。オリジンに max-age を設定しても、その値より長くキャッシュされる場合、まずどの下限を確認しますか？",
        "choices": [
          "キャッシュポリシーの最小TTL",
          "DNSレコードのTTL",
          "オリジンの接続タイムアウト",
          "アクセスログの保存期間"
        ],
        "correct": 0,
        "reasons": [
          "最小TTLが指定した有効時間より長いと、下限が優先されます。",
          "名前解決の保存期間です。",
          "接続を待つ時間で、応答の保持時間ではありません。",
          "記録の保持期間はページのキャッシュを変えません。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html"
      },
      {
        "number": 39,
        "category": "ネットワークとコンテンツ配信",
        "prompt": "Route 53 の同名・同種の加重レコードが2件あり、重みは1と3で両方正常です。重み1の宛先に対する期待値として適切なのは？",
        "choices": [
          "HTTP要求4件ごとに必ず1件届く",
          "対象のDNS応答の約4分の1で選ばれる",
          "重み3の宛先が停止した場合だけ選ばれる",
          "重みの差に関係なく常に半分になる"
        ],
        "correct": 1,
        "reasons": [
          "DNS応答と個々のHTTP要求は一対一ではありません。",
          "重みの合計に対する比率です。キャッシュなどで実際のHTTP要求比率は変わります。",
          "待機系に限定する方式ではありません。",
          "同じ割合になるのは重みが等しい場合です。"
        ],
        "reference": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-values-weighted.html"
      },
      {
        "number": 40,
        "category": "ネットワークとコンテンツ配信",
        "prompt": "VPC フローログで接続先ポートへの通信が ACCEPT ですが、利用者にはアプリのエラーが表示されます。報告できる範囲は？",
        "choices": [
          "注文の保存まで成功した",
          "HTTP 200 が返ったと断定できる",
          "記録した通信は許可されており、アプリの処理結果は別途確認が必要",
          "利用者のログインが成功した"
        ],
        "correct": 2,
        "reasons": [
          "データベース処理の結果は含まれません。",
          "ACCEPT はHTTPの応答コードではありません。",
          "ネットワークの許可と業務処理の成功は異なります。",
          "アプリの認証結果はフローログから判断できません。"
        ],
        "reference": "https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-records-examples.html"
      },
      {
        "number": 41,
        "category": "セキュリティとコンプライアンス",
        "prompt": "小売会社が、店舗用のAWSアカウントに複数のAWS Configルールと対応する修復アクションを一組で配布したい。AWS Configのどの機能を使うか。",
        "choices": [
          "設定アグリゲーター",
          "コンフォーマンスパック",
          "設定レコーダー",
          "配信チャネル"
        ],
        "correct": 1,
        "reasons": [
          "アグリゲーターは複数のアカウントやリージョンから設定と準拠状況を集約する。",
          "ルールと修復アクションをまとめて一つの単位として展開できる。",
          "レコーダーは対象リソースの設定変更を記録する。",
          "配信チャネルは設定履歴などの配信先を指定する。"
        ],
        "reference": "https://docs.aws.amazon.com/config/latest/developerguide/conformance-packs.html"
      },
      {
        "number": 42,
        "category": "監視・ログ・分析・修復・性能最適化",
        "prompt": "深夜は利用者がいない予約サイトで、検索から空席表示までを定期的に試し、画面の異常を検知したい。どれを使うか。",
        "choices": [
          "CloudWatch RUM",
          "ALB のアクセスログ",
          "CloudWatch Synthetics のカナリア",
          "EC2 のステータスチェック"
        ],
        "correct": 2,
        "reasons": [
          "実際の利用者のブラウザーから情報を集めるため、無人時の操作を生成できない。",
          "届いたリクエストの記録であり、検索操作は実行しない。",
          "利用者の操作をスクリプトで模擬し、定期的に画面を確認できる。",
          "インスタンスの状態だけでは検索結果の表示を確認できない。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries.html"
      },
      {
        "number": 43,
        "category": "監視・ログ・分析・修復・性能最適化",
        "prompt": "注文処理のログが CloudWatch Logs に届いている。今後、決まったエラー文字列を含む行を1行につき1件としてグラフ化したい。何を設定するか。",
        "choices": [
          "ログの保持期間",
          "ロググループのタグ",
          "メトリクスの表示単位",
          "一致時の値が1のメトリクスフィルター"
        ],
        "correct": 3,
        "reasons": [
          "保存する日数を指定しても行数は集計されない。",
          "分類用の情報で、行の内容を判定しない。",
          "単位を変えても元のログから数値は生成されない。",
          "一致するイベントごとに1を記録し、期間の合計で件数が分かる。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/FilterAndPatternSyntaxForMetricFilters.html"
      },
      {
        "number": 44,
        "category": "監視・ログ・分析・修復・性能最適化",
        "prompt": "アクセスログの店舗IDは数万種類ある。リクエスト数の上位店舗を継続的に把握したい。店舗別のカスタムメトリクスを個別に作らずに済むのはどれか。",
        "choices": [
          "CloudWatch Contributor Insights",
          "全店合計の単一アラーム",
          "ログの暗号化",
          "サービス全体の平均応答時間"
        ],
        "correct": 0,
        "reasons": [
          "店舗IDをキーにログを集計し、件数の多い順に寄与元を確認できる。",
          "合計からは店舗ごとの順位を取り出せない。",
          "保存時の保護であり順位を計算しない。",
          "件数の内訳も店舗IDも含まれない。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContributorInsights.html"
      },
      {
        "number": 45,
        "category": "監視・ログ・分析・修復・性能最適化",
        "prompt": "工場の端末から毎秒送る待ち行列の長さを、CloudWatch で直近の1秒ごとの値として確認したい。カスタムメトリクスの設定はどれか。",
        "choices": [
          "標準解像度のまま毎秒送る",
          "グラフの横幅を広げる",
          "単位を Seconds にする",
          "StorageResolution を1にする"
        ],
        "correct": 3,
        "reasons": [
          "送信頻度を増やしても標準解像度の粒度は1分である。",
          "表示領域は保存時の解像度に影響しない。",
          "測定値の意味を示す指定であり、記録間隔ではない。",
          "高解像度として発行すると秒単位のデータを扱える。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html"
      },
      {
        "number": 46,
        "category": "信頼性と事業継続",
        "prompt": "S3 のライブレプリケーションを今日有効にした。昨日までの写真も同じルールに従って複製したい。元の写真を再アップロードしない場合はどうするか。",
        "choices": [
          "ライブレプリケーションのまま待つ",
          "S3 バッチレプリケーションを実行する",
          "ライフサイクルで低頻度アクセスへ移す",
          "S3 Inventory の一覧を作るだけにする"
        ],
        "correct": 1,
        "reasons": [
          "有効化前からある写真は自動的に遡って複製されない。",
          "既存オブジェクトを対象にまとめて複製できる。",
          "保存クラスの変更であり別バケットにコピーしない。",
          "対象の把握には使えるが、一覧作成だけでは複製されない。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication.html"
      },
      {
        "number": 47,
        "category": "信頼性と事業継続",
        "prompt": "開発用の EBS スナップショットを誤って削除しても、7日間は元のスナップショットを復元できるようにしたい。削除前に何を用意するか。",
        "choices": [
          "高速スナップショット復元",
          "EC2 の終了保護",
          "Recycle Bin の保持ルール",
          "EBS のデフォルト暗号化"
        ],
        "correct": 2,
        "reasons": [
          "ボリューム作成時の性能を高める機能で、削除済みデータを保持しない。",
          "インスタンスの終了を防ぐ設定で、スナップショットの削除には適用されない。",
          "対象と保持期間を事前に指定すると、期間内に削除を取り消せる。",
          "新規データの暗号化を管理するが、削除後の保持期間は設けない。"
        ],
        "reference": "https://docs.aws.amazon.com/ebs/latest/userguide/recycle-bin.html"
      },
      {
        "number": 48,
        "category": "信頼性と事業継続",
        "prompt": "暗号化されていない RDS の手動 DB スナップショットを残したまま、同じリージョンに暗号化済みの復旧用スナップショットを作りたい。どの方法が適切か。",
        "choices": [
          "コピー時に KMS キーを指定する",
          "元のスナップショットを改名する",
          "自動バックアップ期間を延ばす",
          "コピー後に暗号化済みというタグを付ける"
        ],
        "correct": 0,
        "reasons": [
          "暗号化してコピーでき、元のスナップショットも残る。",
          "名前を変更しても暗号化状態は変化しない。",
          "保持期間は既存の手動スナップショットの暗号化に影響しない。",
          "タグは管理用の情報であり、データを暗号化しない。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_CopySnapshot.html"
      },
      {
        "number": 49,
        "category": "信頼性と事業継続",
        "prompt": "AWS Backup で午前1時の予定から2時間以内に開始できなかったジョブはキャンセルしたい。実行に要する時間とは別にどの値を120分にするか。",
        "choices": [
          "StartWindowMinutes",
          "CompletionWindowMinutes",
          "DeleteAfterDays",
          "MoveToColdStorageAfterDays"
        ],
        "correct": 0,
        "reasons": [
          "予定時刻から開始を待てる時間を分単位で定める。",
          "開始した処理が完了するまでの制限に使う。",
          "復旧ポイントを削除するまでの日数を表す。",
          "低コストの保管先へ移すまでの日数を指定する。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-backup/latest/APIReference/API_BackupRule.html"
      },
      {
        "number": 50,
        "category": "デプロイ・プロビジョニング・自動化",
        "prompt": "CloudFormation の更新で、既存DBが置換される可能性を承認前に確認したい。まだ変更は反映しない。どれが適切か。",
        "choices": [
          "テンプレートの構文だけを検証する",
          "過去のスタックイベントだけを見る",
          "ドリフトを検出する",
          "変更セットを作成して置換の欄を見る"
        ],
        "correct": 3,
        "reasons": [
          "構文が正しくても既存リソースへの影響は分からない。",
          "前回の処理記録には今回の変更案が含まれない。",
          "現在の実体と期待する構成との差を調べるもので、次の更新の予測ではない。",
          "実行前に追加・変更・削除や置換の見込みを確認できる。"
        ],
        "reference": "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html"
      },
      {
        "number": 51,
        "category": "デプロイ・プロビジョニング・自動化",
        "prompt": "同一スタック内でアプリは通常どおり更新し、特定のDBだけは CloudFormation の更新操作による置換を禁止したい。何を使うか。",
        "choices": [
          "スタックの終了保護",
          "スタックポリシーで対象の Update:Replace を拒否する",
          "変更セットの説明欄",
          "リソースへの保護用タグの追加だけ"
        ],
        "correct": 1,
        "reasons": [
          "スタック全体の削除を防ぐ機能で、更新中の置換を制御しない。",
          "他の必要な更新を許可しながら、論理IDを指定して置換を制限できる。",
          "意図の共有には使えるが置換を強制的に制限しない。",
          "タグ自体はスタックの更新可否を決定しない。"
        ],
        "reference": "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html"
      },
      {
        "number": 52,
        "category": "デプロイ・プロビジョニング・自動化",
        "prompt": "アプリは Parameter Store で同じパラメータの stable ラベルを指定して設定を取得する。第8版から第7版に次回取得時の参照先を戻したい。新しい版は作らない。",
        "choices": [
          "両方の版に stable を同時に付ける",
          "第7版に別名のラベルを付ける",
          "stable を第7版に移す",
          "第7版の値で上書き保存する"
        ],
        "correct": 2,
        "reasons": [
          "同一パラメータで一つのラベルは同時に二つの版を指せない。",
          "アプリは stable を指定するため別名を参照しない。",
          "同じパラメータ内でラベルの参照先を既存の別バージョンに移せる。",
          "新しいバージョンが作られ、既存版を指定する条件に合わない。"
        ],
        "reference": "https://docs.aws.amazon.com/systems-manager/latest/APIReference/API_LabelParameterVersion.html"
      },
      {
        "number": 53,
        "category": "デプロイ・プロビジョニング・自動化",
        "prompt": "平日9時に受注が急増し、EC2 の起動には約10分かかる。需要が発生する前の8時40分に毎平日、Auto Scaling グループの希望容量を増やしたい。",
        "choices": [
          "CPUが上昇した後のステップスケーリング",
          "定期的なスケジュールに基づくスケーリング",
          "インスタンスの更新",
          "ヘルスチェック猶予期間の延長"
        ],
        "correct": 1,
        "reasons": [
          "負荷発生後の対応となり事前の増強には遅い。",
          "曜日と時刻を決めて事前に容量を変更できる。",
          "既存インスタンスの入れ替えが目的で、平日の容量を指定しない。",
          "起動後の判定を遅らせても予定時刻に台数は増えない。"
        ],
        "reference": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html"
      },
      {
        "number": 54,
        "category": "セキュリティとコンプライアンス",
        "prompt": "AWS KMS で作成した対称暗号化用のカスタマーマネージドキーを自動ローテーションする。過去の暗号文とキーIDはどうなるか。",
        "choices": [
          "キーIDは維持され、以前の鍵素材で暗号化したデータも復号できる",
          "毎回キーIDが変わる",
          "以前の鍵素材はすぐ消える",
          "保存済みデータがすべて自動で再暗号化される"
        ],
        "correct": 0,
        "reasons": [
          "KMS は以前の鍵素材を保持し、復号時に対応するものを使う。",
          "同じ論理キーの内部で鍵素材が更新される。",
          "既存の暗号文を復号できるよう古い鍵素材は保持される。",
          "鍵素材の更新だけでは既存の暗号文を書き換えない。"
        ],
        "reference": "https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html"
      },
      {
        "number": 55,
        "category": "セキュリティとコンプライアンス",
        "prompt": "DBのパスワードを定期更新する。Secrets Manager のシークレットと実際のDBで値がずれないために、ローテーションで必要な処理は何か。",
        "choices": [
          "保存値だけを新しくする",
          "DBだけを更新する",
          "暗号化用の KMS キーだけを更新する",
          "保存値と接続先DBの認証情報をともに更新する"
        ],
        "correct": 3,
        "reasons": [
          "DBが新しいパスワードを受け付けない。",
          "アプリが取得する保存値が古いまま残る。",
          "保存時の暗号化を管理してもDBのパスワードは変わらない。",
          "両方の値を連携して更新すると新しい値で接続できる。"
        ],
        "reference": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets.html"
      },
      {
        "number": 56,
        "category": "セキュリティとコンプライアンス",
        "prompt": "DNS 検証で発行した ACM のパブリック証明書を ALB で継続利用する。自動更新のために公開DNSで維持すべきものは何か。",
        "choices": [
          "ALB 向けの A レコードだけ",
          "メール配送用の MX レコードだけ",
          "各対象ドメインの検証用 CNAME",
          "プライベートゾーン内だけの検証用 CNAME"
        ],
        "correct": 2,
        "reasons": [
          "利用者の接続先は示せるがドメイン検証用の値を代替しない。",
          "メールの配送先はDNS検証に使われない。",
          "ACM は更新時も公開DNSから検証レコードを確認する。",
          "公開DNSから確認できず更新条件を満たさない。"
        ],
        "reference": "https://docs.aws.amazon.com/acm/latest/userguide/dns-renewal-validation.html"
      },
      {
        "number": 57,
        "category": "ネットワークとコンテンツ配信",
        "prompt": "プライベートサブネットの EC2 から同一リージョンの S3 へアクセスする。NAT を使わず、ルートテーブルに S3 宛ての経路を追加する方式はどれか。",
        "choices": [
          "S3 インターフェイスエンドポイント",
          "VPC ピアリングだけ",
          "インターネットゲートウェイだけ",
          "S3 ゲートウェイエンドポイント"
        ],
        "correct": 3,
        "reasons": [
          "プライベートIPを持つネットワークインターフェイスを使う方式で、指定の経路追加方式とは異なる。",
          "別のVPCと接続する機能で S3 への専用経路は作られない。",
          "パブリックIPv4のない端末に対してアドレス変換付きの送信経路にはならない。",
          "関連付けたルートテーブルに S3 のプレフィックスリスト宛ての経路が入る。"
        ],
        "reference": "https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html"
      },
      {
        "number": 58,
        "category": "ネットワークとコンテンツ配信",
        "prompt": "VPC のアプリから社内ドメインだけをオンプレミスのDNSサーバーに問い合わせたい。ネットワーク接続は確立済み。Route 53 Resolver の構成はどれか。",
        "choices": [
          "アウトバウンドエンドポイントと対象ドメインの転送ルール",
          "インバウンドエンドポイントだけ",
          "公開ホストゾーンの作成だけ",
          "DNSクエリログの有効化だけ"
        ],
        "correct": 0,
        "reasons": [
          "VPCから社内DNSへ送る方向で、該当する名前の問い合わせだけを転送する。",
          "社内側からVPCへ問い合わせる逆方向に使う。",
          "社内DNSへの条件付き転送は設定されない。",
          "問い合わせを記録しても転送先は変わらない。"
        ],
        "reference": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-forwarding-outbound-queries.html"
      },
      {
        "number": 59,
        "category": "ネットワークとコンテンツ配信",
        "prompt": "CloudFront で古い HTTP の商品ページへの GET を受けたとき、ブラウザーに同じページの HTTPS での再要求を促したい。何を選ぶか。",
        "choices": [
          "ビューワー側で HTTPS のみ許可",
          "ビューワープロトコルポリシーで HTTP を HTTPS にリダイレクト",
          "オリジン側だけ HTTPS を指定",
          "キャッシュの最小 TTL を0にする"
        ],
        "correct": 1,
        "reasons": [
          "HTTP は拒否され、転送先を案内しない。",
          "HTTP の GET に転送先を返し、ブラウザーが HTTPS で要求し直せる。",
          "CloudFront と配信元の区間のみを制御する。",
          "保持時間の調整では通信方式を変更できない。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https-viewers-to-cloudfront.html"
      },
      {
        "number": 60,
        "category": "ネットワークとコンテンツ配信",
        "prompt": "ALB 配下でターゲットを登録解除するとき、処理中の長い要求が終わるまで待てる時間を調整したい。どの属性を見直すか。",
        "choices": [
          "ヘルスチェック間隔",
          "スロースタート期間",
          "登録解除の遅延",
          "スティッキーセッションの有効期間"
        ],
        "correct": 2,
        "reasons": [
          "正常性を調べる頻度であり、登録解除時の待ち時間ではない。",
          "新たに正常になったターゲットへ徐々に負荷を移す期間である。",
          "登録解除中に進行中の要求を完了させるための待ち時間を制御する。",
          "同じ利用者を同じターゲットに振り分ける設定で、解除時の猶予とは異なる。"
        ],
        "reference": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html"
      },
      {
        "number": 61,
        "category": "監視・ログ・分析・修復・性能最適化",
        "prompt": "CloudWatch で1分ごとの応答時間を監視する。欠損はなく、直近5分のうち連続しなくても3回以上しきい値を超えたら通知したい。評価期間数とアラームを実行するデータポイント数の組合せはどれか。",
        "choices": [
          "評価期間5、必要数3",
          "評価期間3、必要数3",
          "評価期間5、必要数5",
          "評価期間5、必要数1"
        ],
        "correct": 0,
        "reasons": [
          "直近5点のうち3点以上が超過すれば、間に正常な点があっても条件を満たす。",
          "直近3点すべてが超過する必要があり、間に正常な点が入ると見逃す。",
          "5点すべての超過が必要になる。",
          "単発の超過でも条件を満たしてしまう。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarm-evaluation.html"
      },
      {
        "number": 62,
        "category": "セキュリティとコンプライアンス",
        "prompt": "監査中の請求書を S3 Object Lock が有効なバケットで保管する。対象バージョンの削除を、終了日を決めずに担当者が解除するまで防ぐには何を使うか。",
        "choices": [
          "バージョニングだけ",
          "リーガルホールド",
          "ライフサイクルの有効期限",
          "デフォルト暗号化"
        ],
        "correct": 1,
        "reasons": [
          "過去の版は残せるが、特定の版の完全削除までは防げない。",
          "特定の版に期限を設けず、権限を持つ担当者が解除するまで保護できる。",
          "期限に従って削除する仕組みで、解除まで保護する指定ではない。",
          "保存データを暗号化しても削除を制限しない。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html"
      },
      {
        "number": 63,
        "category": "デプロイ・プロビジョニング・自動化",
        "prompt": "注文サイトの CloudFormation 更新で、リソースの変更完了後も10分間、注文失敗率を監視したい。その間に既存の CloudWatch アラームが ALARM になったら自動で更新前に戻すにはどうするか。",
        "choices": [
          "変更セットのプレビューを保存する",
          "終了保護を有効にする",
          "ロールバックトリガーにアラームを登録し監視時間を10分にする",
          "SNS で担当者にメールを送るだけにする"
        ],
        "correct": 2,
        "reasons": [
          "実行前の変更内容は確認できるが、更新後の失敗率には反応しない。",
          "スタックの削除を防ぐ設定で、アプリの異常時に変更を戻さない。",
          "変更完了後の監視時間を設定でき、対象アラームが発報するとスタックをロールバックする。",
          "通知だけでは更新前の状態に戻す処理は始まらない。"
        ],
        "reference": "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html"
      },
      {
        "number": 64,
        "category": "ネットワークとコンテンツ配信",
        "prompt": "2つのアベイラビリティーゾーンにある集計サーバーが、ゾーンAのゾーン型 NAT ゲートウェイを共用している。Aの障害時もBから外部の公開APIへ通信できるようにするにはどうするか。引き続きゾーン型を使う。",
        "choices": [
          "Aのゲートウェイに送信元IPを追加する",
          "Aの別サブネットに予備を置く",
          "Bの経路も引き続きAに向ける",
          "Bにもゲートウェイを設け、各ゾーンから同じゾーンのゲートウェイへ送る"
        ],
        "correct": 3,
        "reasons": [
          "通信に使うIPが増えてもAへの依存は残る。",
          "同じゾーン内の予備はゾーン全体の障害に巻き込まれる。",
          "Bのサーバーが正常でもAを経由する通信は影響を受ける。",
          "Bの外向き通信がAのゲートウェイを経由しなくなる。"
        ],
        "reference": "https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-basics.html"
      },
      {
        "number": 65,
        "category": "監視・ログ・分析・修復・性能最適化",
        "prompt": "注文ログに今後届く配送エラーだけを、ほぼリアルタイムで Lambda に渡したい。CloudWatch Logs で何を設定するか。",
        "choices": [
          "メトリクスフィルター",
          "保存期間",
          "サブスクリプションフィルター",
          "ダッシュボード"
        ],
        "correct": 2,
        "reasons": [
          "件数などの数値を作る機能で、ログ本文を関数に届けない。",
          "ログを残す日数を決めても転送先は設定されない。",
          "条件に一致した新着イベントを処理先に転送できる。",
          "グラフを表示してもイベントごとに関数は呼び出されない。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Subscriptions.html"
      },
      {
        "number": 66,
        "category": "監視・ログ・分析・修復・性能最適化",
        "prompt": "月次監査のため、CloudWatch Logs に保存済みの先月分のログを一度だけ同じリージョンの S3 に書き出す。対象期間を直接指定できる操作はどれか。",
        "choices": [
          "CreateLogStream",
          "PutRetentionPolicy",
          "PutMetricAlarm",
          "CreateExportTask"
        ],
        "correct": 3,
        "reasons": [
          "ログの格納先をグループ内に新設するだけで過去分を転送しない。",
          "保存期間を定める操作で、期限切れの前に自動コピーするものではない。",
          "メトリクスの監視条件を作る操作でログ本文は出力しない。",
          "ロググループ、開始・終了時刻、出力先バケットを指定して書き出せる。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_CreateExportTask.html"
      },
      {
        "number": 67,
        "category": "監視・ログ・分析・修復・性能最適化",
        "prompt": "CPU 使用率の CloudWatch アラームで、ALARM になったときのアクションを SNS 通知だけにした。発報後も10回連続で評価結果が ALARM のままだった。追加通知が来ない理由はどれか。",
        "choices": [
          "SNS 通知は通常、アラームの状態が変わるときに実行される",
          "SNS は最初の配信後に購読を解除する",
          "発報後にメトリクスの収集が停止する",
          "発報したアラームは自動で削除される"
        ],
        "correct": 0,
        "reasons": [
          "同じ ALARM 状態が続いても、評価のたびに通知アクションは繰り返されない。",
          "通常の通知で購読は解除されない。",
          "アラームの状態が変わっても収集は継続できる。",
          "アラームは残り、引き続き状態が評価される。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html"
      },
      {
        "number": 68,
        "category": "監視・ログ・分析・修復・性能最適化",
        "prompt": "複数のレジ端末のログを同じ CloudWatch Logs ロググループに保存する。保持期間は共通にして、発生元ごとにイベントの系列を分けたい。何を端末ごとに作るか。",
        "choices": [
          "保持ポリシー",
          "ログストリーム",
          "CloudWatch アラーム",
          "ダッシュボード"
        ],
        "correct": 1,
        "reasons": [
          "グループ単位の保存期間であり、発生元を分ける入れ物ではない。",
          "同一グループ内で端末ごとに名前を分け、各端末のイベントをまとめられる。",
          "しきい値の監視に使い、ログの保存先にはならない。",
          "表示を分けてもイベントの格納単位は変わらない。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_CreateLogStream.html"
      },
      {
        "number": 69,
        "category": "信頼性と事業継続",
        "prompt": "研修用の RDS for MySQL DB インスタンスを10日間使わない。通常の停止操作だけで期間中ずっと停止する計画の注意点は何か。",
        "choices": [
          "7日後にインスタンスが自動削除される",
          "停止した瞬間にデータが消える",
          "手動起動までは必ず停止し続ける",
          "連続7日間の停止後に RDS が自動起動する"
        ],
        "correct": 3,
        "reasons": [
          "停止期間の上限で起こるのは起動であり、削除ではない。",
          "停止操作ではデータを保持する。",
          "RDS には連続停止期間の上限がある。",
          "必要なメンテナンスを適用できるよう自動で起動するため、10日間の停止は保証されない。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_StopInstance.html"
      },
      {
        "number": 70,
        "category": "信頼性と事業継続",
        "prompt": "S3 Glacier Deep Archive の映像を3日間だけ閲覧するために復元した。復元期間が終わった後も元の保管物を残したい。削除ルールがない場合の動作はどれか。",
        "choices": [
          "元の映像も同時に消える",
          "一時コピーが消え、アーカイブは残る",
          "元の映像が恒久的に S3 Standard へ移る",
          "再度の閲覧には必ず再アップロードが必要になる"
        ],
        "correct": 1,
        "reasons": [
          "復元期限は元のオブジェクトの有効期限ではない。",
          "指定期間は復元したコピーの利用期間であり、元のオブジェクトは引き続き保管される。",
          "復元だけでは元のストレージクラスは変わらない。",
          "残ったアーカイブに対して再び復元を依頼できる。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/restoring-objects.html"
      },
      {
        "number": 71,
        "category": "信頼性と事業継続",
        "prompt": "データ用 EBS ボリュームをスナップショットに残す。アプリに未書き込みのデータがあり、短時間なら更新を止められる。整合性を高める操作はどれか。",
        "choices": [
          "更新を一時停止し、バッファをディスクに書き出してから取得を開始する",
          "取得後に初めてバッファを書き出す",
          "ボリュームの容量だけ増やす",
          "取得後に別リージョンへコピーする"
        ],
        "correct": 0,
        "reasons": [
          "メモリだけに残る更新を減らし、取得時点のディスク上の状態をそろえられる。",
          "取得開始時点で未反映の内容は後から追加されない。",
          "空き容量が増えてもアプリのバッファは同期されない。",
          "コピー先でも取得時点の内容が維持され、未書き込み分は補えない。"
        ],
        "reference": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-creating-snapshot.html"
      },
      {
        "number": 72,
        "category": "信頼性と事業継続",
        "prompt": "EC2 Auto Scaling で長時間の集計中だけ特定の正常なインスタンスを通常のスケールイン対象から外したい。他の台数調整は継続する。何を使うか。",
        "choices": [
          "EC2 の API 終了保護だけを使う",
          "グループ全体の最小容量を現在台数に固定する",
          "対象のインスタンスにスケールイン保護を設定する",
          "ヘルスチェック間隔を長くする"
        ],
        "correct": 2,
        "reasons": [
          "手動の終了操作への保護だけでは Auto Scaling の縮小を防げない。",
          "他のインスタンスまで縮小できなくなる。",
          "保護対象を通常の縮小時の終了候補から外せる。集計後は解除する。",
          "正常なインスタンスも縮小候補になるため、間隔では対象を指定できない。"
        ],
        "reference": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-instance-protection.html"
      },
      {
        "number": 73,
        "category": "デプロイ・プロビジョニング・自動化",
        "prompt": "CloudFormation のネットワークスタックの出力を、別スタックが Fn::ImportValue で参照している。既存のエクスポート値を変更する前に必要な対応は何か。",
        "choices": [
          "参照側を新しい出力などに移し、旧値へのインポートをすべて解消する",
          "出力の説明だけを書き換える",
          "参照元のスタックにタグを付ける",
          "更新する時刻を深夜にする"
        ],
        "correct": 0,
        "reasons": [
          "他のスタックから参照されている間はそのエクスポート値を変更できない。",
          "説明を変更しても参照関係は残る。",
          "タグは依存関係を解除しない。",
          "利用者が少なくてもスタック間の制約は変わらない。"
        ],
        "reference": "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-exports.html"
      },
      {
        "number": 74,
        "category": "デプロイ・プロビジョニング・自動化",
        "prompt": "各店舗のシステムで監視部分の CloudFormation テンプレートを再利用したい。店舗スタックの作成時に監視部分も子スタックとして作成し、親から管理するには何を使うか。",
        "choices": [
          "変更セット",
          "ドリフト検出",
          "スタックポリシー",
          "ネストされたスタック"
        ],
        "correct": 3,
        "reasons": [
          "更新の影響を確認する機能で、親子関係を作らない。",
          "実際の状態との差を調べるだけで構成を再利用しない。",
          "更新可能な操作を制御するもので子の定義ではない。",
          "共通テンプレートを親から参照して子スタックを作成できる。"
        ],
        "reference": "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html"
      },
      {
        "number": 75,
        "category": "デプロイ・プロビジョニング・自動化",
        "prompt": "画像変換用の EC2 は起動時の準備に15分かかる。突発的な増加に備え、事前に初期化したインスタンスを停止状態で待機させ、台数を増やすときに利用したい。",
        "choices": [
          "スケーリングのクールダウン",
          "ヘルスチェック猶予期間",
          "Auto Scaling のウォームプール",
          "希望容量を常に最大にする"
        ],
        "correct": 2,
        "reasons": [
          "次の調整までの時間を制御しても待機用の実体は作らない。",
          "起動後の判定を遅らせるだけで初期化を前倒ししない。",
          "初期化済みのインスタンスを待機させ、必要時の準備時間を短縮する。",
          "全台を稼働させるため停止状態での待機にならない。"
        ],
        "reference": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html"
      },
      {
        "number": 76,
        "category": "デプロイ・プロビジョニング・自動化",
        "prompt": "CloudFormation の更新が失敗し、元に戻す処理も止まって UPDATE_ROLLBACK_FAILED になった。原因だった権限設定を管理者が修正済みで、全リソースを元に戻したい。次の操作はどれか。",
        "choices": [
          "直ちに通常のスタック更新を開始する",
          "リソースをスキップせず更新のロールバックを続行する",
          "変更セットの一覧を削除する",
          "スタックを削除する"
        ],
        "correct": 1,
        "reasons": [
          "この状態では先にロールバックを完了させる必要がある。",
          "原因を解消したので中断した復元処理を再開できる。",
          "変更案を削除しても停止した復元処理は再開されない。",
          "稼働中のリソースも削除対象になり得るため、更新前に戻す目的に合わない。"
        ],
        "reference": "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html"
      },
      {
        "number": 77,
        "category": "セキュリティとコンプライアンス",
        "prompt": "昨日、特定リージョンで誰が EC2 を停止したかを調べたい。証跡を別途作っていないアカウントで、まず見る場所はどれか。",
        "choices": [
          "EC2 の CPU 使用率グラフ",
          "該当リージョンの CloudTrail イベント履歴",
          "VPC フローログ",
          "請求ダッシュボード"
        ],
        "correct": 1,
        "reasons": [
          "停止前後の負荷は分かっても API の実行者は分からない。",
          "過去90日間の管理イベントから StopInstances の実行主体を確認できる。",
          "通信の記録から管理操作の実行主体は特定できない。",
          "費用の推移は表示するが停止要求の記録ではない。"
        ],
        "reference": "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html"
      },
      {
        "number": 78,
        "category": "セキュリティとコンプライアンス",
        "prompt": "新しい問い合わせログにメールアドレスが混じる可能性がある。CloudWatch Logs への取り込み時に検出し、通常の閲覧者には該当箇所をマスクしたい。どれを使うか。",
        "choices": [
          "ログの保持期間を短くする",
          "保存時の暗号化だけを使う",
          "ロググループのデータ保護ポリシー",
          "ログストリームを日単位に分ける"
        ],
        "correct": 2,
        "reasons": [
          "削除までの期間中は表示内容が変わらない。",
          "読み取りを許可された人に対して文字列の一部を隠す機能ではない。",
          "対象のデータ識別子を指定すると新たに取り込む機密情報を検出し、通常の閲覧時にマスクできる。",
          "格納単位を変えても内容はマスクされない。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/mask-sensitive-log-data.html"
      },
      {
        "number": 79,
        "category": "ネットワークとコンテンツ配信",
        "prompt": "VPC に example.com のプライベートホストゾーンを関連付けた。公開側にだけ shop.example.com の A レコードがある。転送ルールやワイルドカードはなく、非公開側にその名前はない。VPC Resolver の応答はどうなるか。",
        "choices": [
          "名前が存在しないことを示す NXDOMAIN",
          "公開側の A レコードを返す",
          "ゾーンの頂点の IP を返す",
          "VPC 内の全端末の IP を返す"
        ],
        "correct": 0,
        "reasons": [
          "一致するプライベートゾーンで名前が見つからない場合、公開側には問い合わせ直さない。",
          "同じ名前空間の公開側への自動切り替えは行われない。",
          "親の名前のレコードを子の名前に流用しない。",
          "ホスト名が存在しなくても機器一覧の応答にはならない。"
        ],
        "reference": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/hosted-zone-private-considerations.html"
      },
      {
        "number": 80,
        "category": "ネットワークとコンテンツ配信",
        "prompt": "CloudFront が配信元から受けた 404 をキャッシュし、新しい商品画像を置いてもすぐには表示されない。配信元はキャッシュ期間を指定していない。今後の404の保持時間だけを短縮するには何を見直すか。",
        "choices": [
          "DNS レコードの TTL",
          "オリジン接続タイムアウト",
          "ログの保存期間",
          "404 のエラーキャッシュ最小 TTL"
        ],
        "correct": 3,
        "reasons": [
          "名前解決の保持時間で、HTTP エラーのキャッシュには影響しない。",
          "接続を待つ時間を変えても取得済みの404の保持期間は変わらない。",
          "アクセス記録の削除時期と応答のキャッシュ期限は別である。",
          "ステータスコード別にエラーを保持する時間を調整できる。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages-expiration.html"
      },
      {
        "number": 81,
        "category": "信頼性と事業継続",
        "prompt": "検証用の S3 バケットでバージョニングを有効にした。既存の版は残したまま、今後の書き込みで新しい固有のバージョンIDが増え続けるのを止めたい。可能な操作はどれか。",
        "choices": [
          "同じバケットを一度も有効化していない状態に戻す",
          "バケットのバージョニングを一時停止する",
          "非現行バージョンをすべて期限切れにする",
          "オブジェクトの保存クラスを変える"
        ],
        "correct": 1,
        "reasons": [
          "一度有効化したバケットは未設定の状態には戻せない。",
          "一時停止すると既存の固有ID付きの版は残り、以後の通常の書き込みには null のバージョンIDが使われる。",
          "過去の版が失われ、新しい版の生成も止まらない。",
          "保存クラスの指定はバケットのバージョニング状態を変更しない。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html"
      },
      {
        "number": 82,
        "category": "監視・ログ・分析・修復・性能最適化",
        "prompt": "2店舗が同じリージョンとアカウントで、同じ名前空間と名前のカスタムメトリクスを送っている。店舗ごとの系列を識別するには、発行時に何を変えるか。",
        "choices": [
          "グラフの色",
          "アラーム名",
          "ディメンション StoreId の値",
          "グラフの集計期間"
        ],
        "correct": 2,
        "reasons": [
          "表示色は発行された値の識別情報にならない。",
          "監視設定の名前を変えても元の系列は分かれない。",
          "ディメンションの組み合わせが異なれば店舗ごとに別系列になる。",
          "時間方向のまとめ方を変えても店舗は識別できない。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html"
      },
      {
        "number": 83,
        "category": "監視・ログ・分析・修復・性能最適化",
        "prompt": "CloudWatch Logs Insights で昨日の返品ログを抽出した。店舗コード別に件数を集計するため、次に使うコマンドはどれか。",
        "choices": [
          "sort",
          "limit",
          "fields",
          "stats"
        ],
        "correct": 3,
        "reasons": [
          "行の順序を変えるが件数は計算しない。",
          "取得する行数を制限するだけで店舗別には集約しない。",
          "表示項目を選ぶだけでは件数を集計できない。",
          "集計関数とグループ化を使って店舗ごとの件数を計算できる。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html"
      },
      {
        "number": 84,
        "category": "監視・ログ・分析・修復・性能最適化",
        "prompt": "RDS for MySQL で CPU 使用率が高い。DB インスタンス内の OS エージェントが取得するプロセス別の情報を調べたい。何を有効にするか。",
        "choices": [
          "RDS 拡張モニタリング",
          "EC2 の詳細モニタリング",
          "RDS 自動バックアップ",
          "VPC フローログ"
        ],
        "correct": 0,
        "reasons": [
          "OS 側で取得したプロセスやメモリの詳細を確認できる。",
          "利用者の EC2 の標準メトリクスを細かくしても RDS 内部のプロセスは見えない。",
          "復旧用のデータを保存する機能でプロセスを監視しない。",
          "通信の記録に OS のプロセス別 CPU 使用率は含まれない。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Monitoring.OS.html"
      },
      {
        "number": 85,
        "category": "監視・ログ・分析・修復・性能最適化",
        "prompt": "EC2 の標準 CPUUtilization を5分単位から1分単位で取得したい。独自の監視エージェントは導入しない。どれを選ぶか。",
        "choices": [
          "グラフの期間だけを1分にする",
          "CPU アラームを5個用意する",
          "アラームの欠損値を正常扱いにする",
          "EC2 詳細モニタリングを有効にする"
        ],
        "correct": 3,
        "reasons": [
          "元データの送信間隔は変わらない。",
          "同じ系列の監視を増やしても測定点は増えない。",
          "欠損時の判定が変わるだけで実測値は追加されない。",
          "EC2 が CPU 使用率を1分間隔で CloudWatch に送信する。"
        ],
        "reference": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-cloudwatch.html"
      },
      {
        "number": 86,
        "category": "信頼性と事業継続",
        "prompt": "DynamoDB の商品表で誤更新が発覚した。継続的バックアップは有効で、誤更新直前は復元可能な時刻に含まれる。現在の表も比較用に残すにはどうするか。",
        "choices": [
          "現在の表を同じ名前のまま直接巻き戻す",
          "指定時点のデータを別名の新しいテーブルへ復元する",
          "今から取得するバックアップだけを戻す",
          "読み込み容量を増やす"
        ],
        "correct": 1,
        "reasons": [
          "既存テーブルを上書きする復元方式ではない。",
          "ポイントインタイムリカバリは新規テーブルを作るため、現在の表と比較できる。",
          "取得時点ですでに誤更新が含まれている。",
          "処理能力を増やしても過去の値は戻らない。"
        ],
        "reference": "https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_RestoreTableToPointInTime.html"
      },
      {
        "number": 87,
        "category": "信頼性と事業継続",
        "prompt": "RDS for MySQL の移行で、書き込み停止と同期確認を終えた。移行先のリードレプリカを、元の DB と独立して書き込める DB に変えたい。どの操作を行うか。",
        "choices": [
          "元の DB を再起動する",
          "レプリカの容量を拡張する",
          "リードレプリカを昇格する",
          "アプリの接続先名だけを変更する"
        ],
        "correct": 2,
        "reasons": [
          "再起動だけではレプリカは独立しない。",
          "保存可能な量は増えるが複製関係は維持される。",
          "元とのレプリケーション関係を切り、独立した DB インスタンスにできる。",
          "接続先を変えてもレプリカの役割は変わらない。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.Promote.html"
      },
      {
        "number": 88,
        "category": "信頼性と事業継続",
        "prompt": "ECS のローリング更新で新しいタスクが正常にならない。直前に完了したデプロイがあり、失敗判定時にはその版へ自動で戻したい。どの設定が適切か。",
        "choices": [
          "デプロイサーキットブレーカーとロールバックを有効にする",
          "サーキットブレーカーだけを有効にしロールバックは無効にする",
          "ログ保存期間を長くする",
          "新しい版の希望タスク数だけ増やす"
        ],
        "correct": 0,
        "reasons": [
          "安定状態に到達できない更新を失敗と判定し、直近の完了版へ戻せる。",
          "失敗を検出しても以前の版への自動復帰を指定していない。",
          "調査には役立つがタスクの版は戻らない。",
          "同じ版のタスクを増やしても完了版への切り替えにはならない。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-circuit-breaker.html"
      },
      {
        "number": 89,
        "category": "信頼性と事業継続",
        "prompt": "SQS の注文キューで一部のメッセージだけ処理に繰り返し失敗する。受信回数の上限を超えたものを、後で調査する別キューへ移すにはどうするか。",
        "choices": [
          "デッドレターキューと maxReceiveCount を設定する",
          "可視性タイムアウトだけを延ばす",
          "保持期間を短くする",
          "ロングポーリングを有効にする"
        ],
        "correct": 0,
        "reasons": [
          "受信しても削除されないメッセージを指定回数に基づいて隔離できる。",
          "再受信までの時間は延びるが別キューへ移動しない。",
          "期限が来ると削除され、別キューには残らない。",
          "受信時の待ち方を変えるだけで失敗回数は判定しない。"
        ],
        "reference": "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html"
      },
      {
        "number": 90,
        "category": "デプロイ・プロビジョニング・自動化",
        "prompt": "提出された CloudFormation テンプレートを、スタックを作らずに検証し、必要な能力宣言の情報を確認したい。どの API を使うか。",
        "choices": [
          "DescribeStackEvents",
          "ListStacks",
          "GetTemplate",
          "ValidateTemplate"
        ],
        "correct": 3,
        "reasons": [
          "既存スタックの処理履歴を取得する。",
          "スタックの一覧を返し、提出されたテンプレートは検証しない。",
          "既存スタックなどのテンプレート取得が目的である。",
          "テンプレートを検証し、必要な Capabilities を返す。実際の作成成功までは保証しない。"
        ],
        "reference": "https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ValidateTemplate.html"
      },
      {
        "number": 91,
        "category": "デプロイ・プロビジョニング・自動化",
        "prompt": "管理対象の EC2 数十台に対し、承認済みの診断用ドキュメントを一度だけ実行し結果を集める。各端末への対話ログインを省くには何を使うか。",
        "choices": [
          "Parameter Store",
          "Systems Manager Run Command",
          "CloudTrail イベント履歴",
          "EC2 のステータスチェック"
        ],
        "correct": 1,
        "reasons": [
          "設定値を保存するだけで診断処理は実行しない。",
          "複数の管理対象ノードにコマンド用ドキュメントを送って実行結果を確認できる。",
          "過去の操作を調べる機能で新たな診断を実行しない。",
          "標準の状態確認であり任意の診断用ドキュメントは指定できない。"
        ],
        "reference": "https://docs.aws.amazon.com/systems-manager/latest/userguide/run-command.html"
      },
      {
        "number": 92,
        "category": "デプロイ・プロビジョニング・自動化",
        "prompt": "Auto Scaling の新規 EC2 で、初期データの読み込みが終わった合図を受けてから InService に進めたい。起動時に待機状態を設ける機能はどれか。",
        "choices": [
          "ヘルスチェック猶予期間",
          "スケールイン保護",
          "起動時のライフサイクルフック",
          "終了時のライフサイクルフック"
        ],
        "correct": 2,
        "reasons": [
          "正常性判定の猶予であり InService への移行は保留しない。",
          "縮小時の終了対象を制御する設定である。",
          "起動処理を一時停止し、完了通知またはタイムアウトまで待機できる。",
          "終了処理で待つため起動時の準備には使えない。"
        ],
        "reference": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/lifecycle-hooks.html"
      },
      {
        "number": 93,
        "category": "デプロイ・プロビジョニング・自動化",
        "prompt": "親と子で構成された CloudFormation スタック全体を誤削除から守りたい。通常の更新は続ける。終了保護はどこに設定するか。",
        "choices": [
          "子スタックだけに直接設定する",
          "ルートスタックに設定する",
          "テンプレートの説明欄に削除禁止と書く",
          "更新時のロールバックを無効にする"
        ],
        "correct": 1,
        "reasons": [
          "ネストされたスタックの終了保護はルートから管理する。",
          "親の終了保護がネストされたスタックにも適用される。",
          "記載だけでは削除操作を制限できない。",
          "更新の失敗時の挙動を変えてもスタック削除は防げない。"
        ],
        "reference": "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-protect-stacks.html"
      },
      {
        "number": 94,
        "category": "セキュリティとコンプライアンス",
        "prompt": "アカウント内の IAM ユーザーについて、MFA の有効状況とアクセスキーの最終ローテーション日時をまとめて棚卸ししたい。どのレポートが適切か。",
        "choices": [
          "IAM 認証情報レポート",
          "Cost Explorer の利用額レポート",
          "S3 Inventory",
          "IAM ポリシーの JSON"
        ],
        "correct": 0,
        "reasons": [
          "ユーザーごとの MFA 状態やアクセスキーの更新日時を一覧で確認できる。",
          "費用の集計から個々の認証情報の状態は分からない。",
          "オブジェクトの一覧であり IAM ユーザーの一覧ではない。",
          "許可する操作の定義であり各ユーザーの MFA 状態は記載されない。"
        ],
        "reference": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_getting-report.html"
      },
      {
        "number": 95,
        "category": "セキュリティとコンプライアンス",
        "prompt": "AWS Organizations の全アカウントに共通の CloudTrail 証跡を作る。必要な連携と管理権限は整っている。適用対象を組織全体にする指定はどれか。",
        "choices": [
          "IsMultiRegionTrail だけを有効にする",
          "ログファイルの検証だけを有効にする",
          "証跡の名前に組織名を入れる",
          "IsOrganizationTrail を有効にする"
        ],
        "correct": 3,
        "reasons": [
          "リージョンの範囲は広がるがアカウントの範囲は広がらない。",
          "整合性を検証する設定で適用範囲は変わらない。",
          "名前だけで組織への適用は指定できない。",
          "組織のアカウントを対象にする証跡を作成できる。"
        ],
        "reference": "https://docs.aws.amazon.com/awscloudtrail/latest/APIReference/API_CreateTrail.html"
      },
      {
        "number": 96,
        "category": "セキュリティとコンプライアンス",
        "prompt": "S3 の汎用バケットに大量の小さなファイルを保存する。SSE-KMS を維持しながら新規オブジェクトの暗号化に伴う KMS へのリクエストを減らしたい。",
        "choices": [
          "SSE-S3 に切り替える",
          "KMS キーの説明を短くする",
          "S3 バケットキーを有効にする",
          "S3 のアクセスログを有効にする"
        ],
        "correct": 2,
        "reasons": [
          "指定された SSE-KMS を維持できない。",
          "説明の文字数は暗号化要求の回数に影響しない。",
          "バケットレベルのキーを利用して KMS への呼び出し頻度を下げられる。",
          "アクセスの記録だけでは暗号化処理は変わらない。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-key.html"
      },
      {
        "number": 97,
        "category": "ネットワークとコンテンツ配信",
        "prompt": "東京とシンガポールで同じサービスを提供している。Route 53 が利用者との通信遅延をもとに、より低遅延と見込むリージョンを返す方式はどれか。",
        "choices": [
          "加重ルーティング",
          "フェイルオーバー",
          "位置情報ルーティング",
          "レイテンシーベース"
        ],
        "correct": 3,
        "reasons": [
          "設定した重みで配分し、遅延によって選ばない。",
          "プライマリの正常性に応じた切り替えが目的である。",
          "地域と応答先の対応で決めるため最小遅延の選択とは異なる。",
          "リージョン別の遅延データに基づいて応答先を選ぶ。"
        ],
        "reference": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-latency.html"
      },
      {
        "number": 98,
        "category": "ネットワークとコンテンツ配信",
        "prompt": "CloudFront の商品ページで、クエリ文字列の lang だけが本文の言語を変える。広告用の campaign が違っても同じ言語のキャッシュを共有したい。キャッシュポリシーはどうするか。",
        "choices": [
          "クエリ文字列のうち lang だけをキーに含める",
          "すべてのクエリ文字列を含める",
          "クエリ文字列を一切含めない",
          "campaign だけを含める"
        ],
        "correct": 0,
        "reasons": [
          "言語別にキャッシュを分離し、広告の違いでは分けずに済む。",
          "campaign ごとに別のキャッシュができる。",
          "言語が違っても同じキャッシュが使われ得る。",
          "広告で分かれる一方、言語の違いが反映されない。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html"
      },
      {
        "number": 99,
        "category": "ネットワークとコンテンツ配信",
        "prompt": "ALB の同じリスナーで、優先度20の /shop/* と優先度5の /shop/sale/* が別々のターゲットグループを指す。/shop/sale/today はどこへ送られるか。",
        "choices": [
          "優先度20の転送先",
          "優先度5の転送先",
          "両方に同じ要求を送る",
          "デフォルトの転送先"
        ],
        "correct": 1,
        "reasons": [
          "数値の大きいルールが先に評価されるわけではない。",
          "小さい番号から評価し、最初に条件が一致したルールで処理する。",
          "複数の条件に一致してもルールごとに複製されない。",
          "既に一致するルールがあるためデフォルトには進まない。"
        ],
        "reference": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/listener-rules.html"
      },
      {
        "number": 100,
        "category": "ネットワークとコンテンツ配信",
        "prompt": "サブネットの経路表に 0.0.0.0/0 宛ての NAT ゲートウェイと、社内の 10.20.0.0/16 宛ての仮想プライベートゲートウェイがある。ほかに一致する経路がないとき 10.20.5.8 宛てに使うのはどれか。",
        "choices": [
          "NAT ゲートウェイ",
          "登録日時が古い方",
          "仮想プライベートゲートウェイ",
          "2経路に交互に送る"
        ],
        "correct": 2,
        "reasons": [
          "デフォルト経路より具体的な一致がある。",
          "作成順で経路を決める仕組みではない。",
          "両方に一致するが、より長いプレフィックスの /16 が優先される。",
          "プレフィックス長が違うため同じ優先度で分散されない。"
        ],
        "reference": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
      }
    ]
  }
};
