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
      }
    ]
  }
};
