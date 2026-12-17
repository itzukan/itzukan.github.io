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
      }
    ]
  }
};
