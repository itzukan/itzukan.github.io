window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "クラウドの概念",
        "correct": 0,
        "prompt": "ECサイトはセールの間だけアクセスが急増します。負荷が減ればサーバーの台数も元に戻したいとき、活用するクラウドの特性はどれですか？",
        "choices": [
          "弾力性",
          "データ主権",
          "排他制御",
          "専用線接続"
        ],
        "reasons": [
          "需要に応じて資源を拡大・縮小できます。",
          "データを扱う国や地域の制度に関わる考え方です。",
          "同時処理の競合を防ぐための制御です。",
          "接続経路の選択であり、サーバー台数の調整とは異なります。"
        ]
      },
      {
        "number": 2,
        "category": "セキュリティとコンプライアンス",
        "correct": 1,
        "prompt": "自社で運用するAmazon EC2のゲストOSに、脆弱性修正パッチを適用する責任は誰にありますか？",
        "choices": [
          "AWSのデータセンター担当",
          "EC2を利用する自社",
          "インターネット接続事業者",
          "AWSと自社のどちらにもない"
        ],
        "reasons": [
          "AWSは基盤の物理設備などを保護します。",
          "EC2のゲストOSとその上のアプリは通常、利用者側が管理します。",
          "回線提供者がゲストOSを保守するわけではありません。",
          "ゲストOSの修正は利用者側の責任です。"
        ]
      },
      {
        "number": 3,
        "category": "クラウド技術とサービス",
        "correct": 2,
        "prompt": "社内の画像素材をオブジェクトとして保存し、キーを指定して取り出したい場合、最も適したサービスはどれですか？",
        "choices": [
          "Amazon EBS",
          "Amazon RDS",
          "Amazon S3",
          "Amazon Route 53"
        ],
        "reasons": [
          "EC2などに接続するブロックストレージです。",
          "リレーショナルデータベースのマネージドサービスです。",
          "S3はバケットにオブジェクトを入れ、キーで参照できます。",
          "DNSなどに使うサービスです。"
        ]
      },
      {
        "number": 4,
        "category": "請求・料金・サポート",
        "correct": 3,
        "prompt": "月額のAWS利用料が予算の80%に達したときに通知を受けたい場合、まず使うサービスはどれですか？",
        "choices": [
          "AWS Config",
          "AWS CloudTrail",
          "Amazon Route 53",
          "AWS Budgets"
        ],
        "reasons": [
          "AWSリソースの構成を記録・評価します。",
          "AWS内の操作やAPI呼び出しを記録します。",
          "ドメイン名やDNSに関わるサービスです。",
          "AWS Budgetsで予算としきい値の通知を設定できます。"
        ]
      },
      {
        "number": 5,
        "category": "クラウドの概念",
        "correct": 2,
        "prompt": "単一データセンターの障害が起きてもサービスを継続したい場合、同じAWSリージョン内で最も直接的な対策はどれですか？",
        "choices": [
          "1台のインスタンスを大きくする",
          "同じアベイラビリティーゾーンに配置を集約する",
          "複数のアベイラビリティーゾーンに分散する",
          "同一ディスク上に同じファイルを複製する"
        ],
        "reasons": [
          "サーバーの性能を上げても、配置先全体の障害には備えられません。",
          "障害の影響を分離できません。",
          "独立した障害範囲に配置を分散し、残ったゾーンでサービスを継続できるよう設計します。",
          "同じディスクの故障に備えられません。"
        ]
      },
      {
        "number": 6,
        "category": "セキュリティとコンプライアンス",
        "correct": 3,
        "prompt": "EC2上のアプリに、指定のS3バケットを読み取る権限を渡したいです。長期アクセスキーをサーバーに保存しない方法はどれですか？",
        "choices": [
          "ルートユーザーのアクセスキーを設定する",
          "アプリに長期キーを埋め込んでGitに公開する",
          "バケットをすべての利用者に公開する",
          "必要な読取り権限だけを持つIAMロールをインスタンスに割り当てる"
        ],
        "reasons": [
          "ルートの権限は必要な範囲より大きく、長期キーも残ります。",
          "キーが漏えいする可能性があります。",
          "他の利用者からのアクセスまで許可してしまいます。",
          "ロールで一時的な認証情報を使い、必要な操作だけを許可できます。"
        ]
      },
      {
        "number": 7,
        "category": "クラウド技術とサービス",
        "correct": 0,
        "prompt": "アプリがAWSで行ったAPI操作を調べ、誰がいつリソース設定を変更したかを確認したい場合、最も適したサービスはどれですか？",
        "choices": [
          "AWS CloudTrail",
          "Amazon S3 Glacier",
          "Amazon CloudFront",
          "Amazon EC2 Auto Scaling"
        ],
        "reasons": [
          "API操作などのイベントを記録し、操作の主体や時刻を確認できます。",
          "長期保存向けのストレージクラスです。",
          "コンテンツの配信サービスです。",
          "インスタンスの容量を調整する仕組みです。"
        ]
      },
      {
        "number": 8,
        "category": "請求・料金・サポート",
        "correct": 1,
        "prompt": "EC2で1日だけ試験環境を使います。長期契約を避け、試験中に中断されてもよいという前提がない場合、最も適した購入オプションはどれですか？",
        "choices": [
          "Spot Instances",
          "オンデマンドインスタンス",
          "1年契約のSavings Plans",
          "3年契約のReserved Instances"
        ],
        "reasons": [
          "空き容量を利用しますが、AWS都合で中断されることがあります。",
          "長期コミットメントをせず、必要な期間だけ利用できます。",
          "継続的な利用量のコミットメントが前提です。",
          "長期にわたる利用を前提にした料金オプションです。"
        ]
      },
      {
        "number": 9,
        "category": "クラウド技術とサービス",
        "prompt": "EC2のCPU使用率が高い状態が続いたら、運用担当者へ通知したい。どの機能を使うか。",
        "choices": [
          "AWS CloudTrailのイベント履歴",
          "Amazon CloudWatchのメトリクスアラーム",
          "AWS Budgetsの予算通知",
          "AWS Configの構成履歴"
        ],
        "correct": 1,
        "reasons": [
          "API操作の履歴を調べる機能です。CPU使用率の推移にはEC2のメトリクスを使います。",
          "EC2のCPU使用率をCloudWatchで監視し、設定した期間としきい値の条件を満たすと通知できます。",
          "予算に対する利用料などを監視する機能です。",
          "リソースの設定がいつ変わったかを調べる機能です。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/US_AlarmAtThresholdEC2.html"
      },
      {
        "number": 10,
        "category": "セキュリティとコンプライアンス",
        "prompt": "AWS Organizationsですべての機能を有効にしている。複数のメンバーアカウントで、管理者がIAMで許可しても指定の操作を実行できないように、組織単位（OU）で上限を設けたい。どの機能を使うか。",
        "choices": [
          "AWS Configルール",
          "IAMユーザーグループ",
          "AWS Organizationsの一括請求",
          "サービスコントロールポリシー（SCP）"
        ],
        "correct": 3,
        "reasons": [
          "設定の評価に使う機能です。OU全体でIAM権限の上限を定める仕組みではありません。",
          "IAMユーザーに共通の権限を付ける機能です。メンバーアカウント一帯の権限上限は設定できません。",
          "複数アカウントの請求をまとめます。操作の許可や拒否は制御しません。",
          "OUに適用したSCPで、配下のメンバーアカウントのIAMユーザーやロールに対する権限の上限を定められます。権限を与えるには別途IAMなどの許可が必要です。"
        ],
        "reference": "https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html"
      },
      {
        "number": 11,
        "category": "クラウド技術とサービス",
        "prompt": "複数のLinux EC2で、既存アプリがNFSで読み書きする添付ファイルを共有したい。ファイルサーバーの運用をAWSに任せるには、どのサービスが適切か。",
        "choices": [
          "Amazon S3",
          "Amazon EFS",
          "Amazon EBS",
          "Amazon DynamoDB"
        ],
        "correct": 1,
        "reasons": [
          "S3はオブジェクトストレージです。既存アプリにNFSの共有ファイルシステムを提供する用途にはEFSが適しています。",
          "EFSはマネージドファイルストレージです。複数のLinux EC2からNFSで同じファイルシステムをマウントできます。",
          "EBSはブロックストレージです。EBSボリュームだけではNFS共有を提供しません。",
          "DynamoDBはキー・バリューやドキュメントを保存するデータベースです。NFSの共有領域にはなりません。"
        ],
        "reference": "https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html"
      },
      {
        "number": 12,
        "category": "請求・料金・サポート",
        "prompt": "先月のAWS利用料が増えた。過去数か月の実績をサービス別に見比べ、どのサービスの費用が増えたか調べたい。何を使うか。",
        "choices": [
          "AWS Budgetsのしきい値通知",
          "Amazon CloudWatchのCPU使用率グラフ",
          "AWS Cost Explorerのコストと使用状況レポート",
          "AWS CloudTrailのイベント履歴"
        ],
        "correct": 2,
        "reasons": [
          "予算に対する超過や超過見込みを通知する用途です。この場面では過去の費用をサービス別に比較します。",
          "CPU使用率は稼働状況の指標です。AWS全体の費用内訳は示しません。",
          "対象期間を選び、サービス別にグループ化して、費用の推移と増加したサービスを確認できます。",
          "リソースへのAPI操作を調べる機能です。請求額の推移はコストと使用状況レポートで調べます。"
        ],
        "reference": "https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html"
      },
      {
        "number": 13,
        "category": "クラウド技術とサービス",
        "prompt": "開発環境と検証環境に、同じ構成のAWSリソースを繰り返し作りたい。テンプレートに構成を書き、まとめて作成・更新するには何を使うか。",
        "choices": [
          "AWS CloudFormation",
          "AWS Config",
          "AWS CloudTrail",
          "AWS Budgets"
        ],
        "correct": 0,
        "reasons": [
          "テンプレートに必要なリソースを宣言し、スタックとして作成や更新を管理できます。",
          "リソースの設定を記録し、ルールに適合するか評価します。この場面ではリソース自体を作る必要があります。",
          "AWSに対する操作履歴を確認するサービスです。テンプレートからリソースを構築する機能ではありません。",
          "利用料金などの予算を管理します。環境の作成・更新には使いません。"
        ],
        "reference": "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html"
      },
      {
        "number": 14,
        "category": "クラウドの概念",
        "prompt": "需要が分からない新サービスの検証を始める。サーバーの購入を先に決めず、小さく始めて利用量に合わせて支出を変えたい。クラウド利用による費用面の利点はどれか。",
        "choices": [
          "利用状況が分かる前に、数年分の最大需要を前提に設備を買う",
          "利用したリソース量に応じて費用を支払う",
          "利用が増えても毎月の費用は必ず一定になる",
          "クラウド上ではデータ転送に料金がかからない"
        ],
        "correct": 1,
        "reasons": [
          "機器の先行投資が必要で、需要が少ない場合にも購入費は発生します。",
          "利用量に応じた支払いなら、初期の設備購入を避け、小さな構成から始められます。",
          "利用量に応じるので、支出が増える場合もあります。",
          "データ転送には、経路や使うサービスなどに応じて費用が発生する場合があります。"
        ],
        "reference": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
      },
      {
        "number": 15,
        "category": "クラウド技術とサービス",
        "prompt": "EBSとRDSのバックアップを毎日取り、保存期間と実行履歴を一か所で管理したい。どのサービスが適切か。",
        "choices": [
          "AWS Backup",
          "AWS Config",
          "AWS CloudTrail",
          "Amazon CloudWatch"
        ],
        "correct": 0,
        "reasons": [
          "バックアップ計画で実行頻度や保存期間を定め、対応する複数のサービスのバックアップをまとめて管理できます。",
          "リソース設定を記録してルールに沿っているかを評価します。バックアップ計画を実行するサービスではありません。",
          "AWS APIの操作履歴を確認できます。バックアップの実行や保持期間の管理は担いません。",
          "メトリクスやログを監視します。バックアップの実行頻度と保持期間の設定にはAWS Backupを使います。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html"
      },
      {
        "number": 16,
        "category": "セキュリティとコンプライアンス",
        "prompt": "Lambda関数に、業務用S3バケット内の特定の文書を読み取らせたい。関数の実行ロールにどの文書への読み取りを許可するか決めるのは誰か。",
        "choices": [
          "AWSのLambda基盤を運用する担当者",
          "関数の結果を受け取る利用者",
          "関数を運用する利用組織の管理者",
          "AWSのS3基盤を運用する担当者"
        ],
        "correct": 2,
        "reasons": [
          "AWSは基盤を運用しますが、個別の関数でどの業務データを読めるかは利用組織の設定です。",
          "アクセスした利用者が関数の実行ロールを変更する必要はありません。",
          "利用組織が実行ロールを設定し、関数の処理に必要なオブジェクトへのアクセスだけを許可します。",
          "同じS3でも、必要な権限は関数の用途に応じて異なります。AWSが一律に付与する権限ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/lambda/latest/dg/lambda-security.html"
      },
      {
        "number": 17,
        "category": "クラウドの概念",
        "prompt": "多数の企業が使うクラウドでは、事業者がサーバーなどを大規模に調達・運用する。企業がそれぞれ小規模に設備を管理する場合に比べ、単位当たりの費用を下げやすくなることを何というか。",
        "choices": [
          "可用性",
          "垂直スケーリング",
          "規模の経済",
          "最小権限"
        ],
        "correct": 2,
        "reasons": [
          "必要なときにサービスを利用できる性質です。",
          "個々のサーバーのCPUやメモリを増減する方法です。",
          "多くの顧客の需要を集めることで、調達・運用を大規模化し、単位当たりの費用を抑えやすくなります。",
          "作業に必要な権限だけを付与する考え方です。"
        ],
        "reference": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
      },
      {
        "number": 18,
        "category": "セキュリティとコンプライアンス",
        "prompt": "従業員が、開発・検証など複数のAWSアカウントを使う。アカウントごとに従業員のIAMユーザーを作らず、組織としてアクセスをまとめて管理したい。どのサービスが適切か。",
        "choices": [
          "Amazon Cognito",
          "AWS IAM Identity Center",
          "AWS Secrets Manager",
          "AWS CloudTrail"
        ],
        "correct": 1,
        "reasons": [
          "アプリケーション利用者の認証などに使います。この場面は従業員のAWSアカウントへのアクセス管理です。",
          "従業員やグループが利用するAWSアカウントへのアクセスを一元管理できます。",
          "認証情報などのシークレットを保管・管理します。複数アカウントに対する従業員のアクセスを割り当てるサービスではありません。",
          "AWSアカウントで行われた操作を記録します。アクセスの割り当ては行いません。"
        ],
        "reference": "https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html"
      },
      {
        "number": 19,
        "category": "セキュリティとコンプライアンス",
        "prompt": "監査担当者が、変更前のEC2セキュリティグループにどの通信が許可されていたかを調べたい。あらかじめ対象を記録しておき、リソースの構成を時系列で確認できるサービスはどれか。",
        "choices": [
          "AWS CloudTrail",
          "Amazon CloudWatch",
          "AWS Config",
          "AWS Budgets"
        ],
        "correct": 2,
        "reasons": [
          "誰がいつどの操作を行ったかを調べるときに使います。この設問では指定時点のリソース構成を確認します。",
          "メトリクスやログを監視します。セキュリティグループの構成履歴にはAWS Configを使います。",
          "記録対象の構成変更を追跡できます。記録していた期間について、過去に許可されていた通信のルールを確認できます。",
          "予算と実績の比較や通知に使います。リソース設定の履歴を記録する機能ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html"
      },
      {
        "number": 20,
        "category": "クラウド技術とサービス",
        "prompt": "AWS側で予定されているメンテナンスが、自社アカウントのEC2に影響するか確認したい。AWSからのイベント情報と対象リソースを確認する場所はどれか。",
        "choices": [
          "AWS CloudTrailのイベント履歴",
          "AWS Health Dashboard",
          "Amazon CloudWatchのメトリクス",
          "AWS Configのリソースタイムライン"
        ],
        "correct": 1,
        "reasons": [
          "アカウント内で誰がどの操作を行ったかを調べる履歴です。",
          "サインインしたアカウントに関連するAWSのイベントや、影響するリソースを確認できます。",
          "CPU使用率などの測定値を監視する機能です。対象リソースへのメンテナンス通知はAWS Healthで確認します。",
          "記録対象となったリソースの構成変更を確認する機能です。"
        ],
        "reference": "https://docs.aws.amazon.com/health/latest/ug/what-is-aws-health.html"
      },
      {
        "number": 21,
        "category": "クラウド技術とサービス",
        "prompt": "新しいAWSリージョンでEC2を増やす計画がある。対象アカウントの利用枠を調べ、引き上げ可能なら申請したい。どのサービスを使うか。",
        "choices": [
          "AWS Budgets",
          "Amazon CloudWatch",
          "AWS Compute Optimizer",
          "Service Quotas"
        ],
        "correct": 3,
        "reasons": [
          "予算と費用や使用量を比較し、しきい値で通知する機能です。",
          "CPU使用率などを監視できます。利用枠の照会と引き上げ申請はService Quotasで行います。",
          "既存リソースの使用状況から適切なサイズなどを提案します。",
          "対象サービスのクォータを確認でき、調整可能なクォータは引き上げを申請できます。申請には審査があります。"
        ],
        "reference": "https://docs.aws.amazon.com/servicequotas/latest/userguide/intro.html"
      },
      {
        "number": 22,
        "category": "セキュリティとコンプライアンス",
        "prompt": "監査担当者から、利用しているAWSサービスについてAWS側の第三者監査報告書を確認したいと言われた。AWSのSOC報告書を入手するサービスはどれか。",
        "choices": [
          "AWS Artifact",
          "AWS CloudTrail",
          "AWS Config",
          "Amazon CloudWatch"
        ],
        "correct": 0,
        "reasons": [
          "AWSのSOC報告書などのセキュリティ・コンプライアンス文書を取得できます。自社が行った運用の証跡は別途用意します。",
          "自社アカウントで誰がどの操作を行ったかを調べる記録を扱います。",
          "AWSリソースの構成履歴や設定ルールへの適合状況を確認するサービスです。",
          "メトリクスやログをもとに、リソースやアプリケーションの動作を監視します。"
        ],
        "reference": "https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html"
      },
      {
        "number": 23,
        "category": "セキュリティとコンプライアンス",
        "prompt": "管理者が、S3バケットのポリシーで会社のAWS組織の外へ意図せずアクセスを許可していないか確認したい。実際にアクセスがあったかに関係なく、ポリシーが許可する外部アクセスを検出する機能はどれか。",
        "choices": [
          "AWS CloudTrailのイベント履歴",
          "AWS IAM Identity Centerのアクセス割り当て",
          "IAM Access Analyzerの外部アクセス分析",
          "AWS Artifactの監査報告書"
        ],
        "correct": 2,
        "reasons": [
          "実際に記録された操作を調べる機能です。ポリシー上は許可されているものの、まだ行われていないアクセスはイベント履歴から判定できません。",
          "従業員などにAWSアカウントやアプリケーションへのアクセスを割り当てます。S3バケットの外部共有を分析する機能ではありません。",
          "組織を信頼範囲に設定した外部アクセス分析で、ポリシー上その外に許可されたアクセスを検出できます。結果を見て共有が意図どおりか確認します。",
          "AWS側の監査報告書などを確認するサービスです。自社バケットのポリシーは分析しません。"
        ],
        "reference": "https://docs.aws.amazon.com/IAM/latest/UserGuide/what-is-access-analyzer.html"
      },
      {
        "number": 24,
        "category": "請求・料金・サポート",
        "prompt": "複数の部署が同じAWSアカウントでEC2とS3を利用している。タグを付けられる各リソースは1つの部署が所有しており、今後、対応する利用料を部署別にCost Explorerで集計したい。何をするか。",
        "choices": [
          "部署別の予算アラートを作り、予算名を部署名にする",
          "Cost Explorerでサービス別に集計し、サービス名を部署名として使う",
          "リソースに部署タグを付け、そのタグをコスト配分タグとして有効化する",
          "CloudWatchのダッシュボードを部署別に作り、CPU使用率から利用料を集計する"
        ],
        "correct": 2,
        "reasons": [
          "予算名はリソース利用料を部署へ割り当てる情報になりません。",
          "同じサービスを複数部署が使うため、サービス別集計だけでは部署を区別できません。",
          "部署タグを付けたうえでコスト配分タグとして有効化すると、タグの値で対応する利用料をグループ化できます。",
          "CPU使用率は動作の測定値です。EC2やS3の請求額を部署別に分けるラベルにはなりません。"
        ],
        "reference": "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html"
      },
      {
        "number": 25,
        "category": "セキュリティとコンプライアンス",
        "prompt": "社内アプリがRDSに接続するときに使うデータベースのパスワードを、ソースコードに書かずに管理したい。対応するデータベースの認証情報を保管し、自動で定期更新できるサービスはどれか。",
        "choices": [
          "AWS IAM Identity Center",
          "AWS Secrets Manager",
          "Amazon CloudWatch",
          "AWS Key Management Service"
        ],
        "correct": 1,
        "reasons": [
          "従業員などがAWSアカウントやアプリケーションにサインインするためのアクセスを管理します。",
          "アプリのDB認証情報を保管し、対応する構成では定期的なローテーションを設定できます。アプリは実行時に認証情報を取得します。",
          "アプリの動作をメトリクスやログで監視します。DB認証情報の保管・更新には使いません。",
          "主に暗号化キーを管理します。KMSのキーを更新してもDBのパスワードは更新されません。"
        ],
        "reference": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"
      },
      {
        "number": 26,
        "category": "クラウド技術とサービス",
        "prompt": "S3に保存したCSVのアクセスログを、障害の調査時だけSQLで集計したい。ログの元データをS3に置いたまま、専用DBを構築せずに分析するサービスはどれか。",
        "choices": [
          "Amazon RDS",
          "Amazon Athena",
          "Amazon DynamoDB",
          "AWS Database Migration Service"
        ],
        "correct": 1,
        "reasons": [
          "リレーショナルDBを提供します。この用途ではデータをS3に置いたまま分析するAthenaが適しています。",
          "S3上のデータに対して標準SQLで必要なときだけクエリを実行できます。分析用サーバーの管理は不要です。",
          "アプリなどがキーを指定してデータを読み書きするNoSQLデータベースです。S3にあるCSVの直接分析を目的とするサービスではありません。",
          "データベースの移行・複製に使うサービスです。SQLでログを集計するクエリエンジンではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/athena/latest/ug/what-is.html"
      },
      {
        "number": 27,
        "category": "クラウドの概念",
        "prompt": "運用チームは、変更作業を小さく分けて戻せる形にし、毎回のふりかえりから手順を改良することにした。AWS Well-Architected Frameworkのどの柱と特に関係が深いか。",
        "choices": [
          "コスト最適化",
          "パフォーマンス効率",
          "持続可能性",
          "運用上の優秀性"
        ],
        "correct": 3,
        "reasons": [
          "サービスの利用や支出を見直し、事業の価値に対する費用を最適化します。",
          "要件を満たすようにコンピューティングなどのリソースを効率よく使います。",
          "ワークロードが環境に与える影響を減らします。",
          "小さく元に戻せる変更と、運用から学んだことを手順に反映する継続的な改善は、この柱の考え方です。"
        ],
        "reference": "https://docs.aws.amazon.com/wellarchitected/latest/framework/operational-excellence.html"
      },
      {
        "number": 28,
        "category": "セキュリティとコンプライアンス",
        "prompt": "運用チームは、AWS環境のログなどを継続的に分析し、普段と異なるAPI利用が潜在的な脅威を示すときに検出結果を受け取りたい。どのサービスを使うか。",
        "choices": [
          "AWS Artifact",
          "Amazon GuardDuty",
          "AWS Config",
          "AWS CloudTrailのイベント履歴"
        ],
        "correct": 1,
        "reasons": [
          "AWSの第三者監査報告書などを入手するサービスです。",
          "ログやその他のデータソースを分析し、潜在的な脅威を検出結果として通知できるサービスです。",
          "リソースの構成履歴や設定ルールへの適合状況の確認に使います。",
          "記録された管理イベントを検索できます。潜在的な脅威の検出結果を生成する役割はGuardDutyが担います。"
        ],
        "reference": "https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html"
      },
      {
        "number": 29,
        "category": "セキュリティとコンプライアンス",
        "prompt": "保守担当者が、Amazon ECRに保管したコンテナイメージのパッケージを、対応する拡張スキャンで継続的に点検したい。既知のソフトウェア脆弱性を見つけ、修正の優先順位を付けるために使うサービスはどれか。",
        "choices": [
          "Amazon GuardDuty",
          "AWS Artifact",
          "Amazon Inspector",
          "AWS CloudTrail"
        ],
        "correct": 2,
        "reasons": [
          "クラウド環境で観測した活動を分析して潜在的な脅威を検知します。ECRの拡張スキャンによるパッケージの脆弱性管理はInspectorが担います。",
          "AWSのセキュリティ・コンプライアンス文書を確認できます。自社のコンテナイメージは点検しません。",
          "ECRの拡張スキャンではInspectorが対応するイメージをスキャンして、見つけた脆弱性を報告します。",
          "AWSアカウントで行われた操作を調べるサービスです。イメージ内のパッケージを点検する機能ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html"
      },
      {
        "number": 30,
        "category": "請求・料金・サポート",
        "prompt": "利用中のAWSサポートプランではすべてのチェックを利用できる。支出の推移を確認した後、コストや可用性の観点からAWS環境の改善候補をまとめて確認したい。どの機能が適切か。",
        "choices": [
          "AWS Cost Explorerで月別の利用料を見る",
          "AWS Budgetsで予算超過の通知を設定する",
          "AWS Cost and Usage Reportで明細を出力する",
          "AWS Trusted Advisorでチェック結果と推奨事項を見る"
        ],
        "correct": 3,
        "reasons": [
          "費用や使用量の実績を分析します。構成を点検して改善候補を示すのはTrusted Advisorです。",
          "予算に対して実績や予測がしきい値に達したときなどに通知できます。",
          "詳細な費用・使用量データを取得します。AWS環境の構成について推奨事項は出しません。",
          "AWS環境をチェックし、コスト削減や可用性向上などの改善候補を示します。利用できるチェックはサポートプランによって異なります。"
        ],
        "reference": "https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor.html"
      },
      {
        "number": 31,
        "category": "クラウド技術とサービス",
        "prompt": "作成済みのコンテナをAmazon ECSで実行したい。使用するCPUとメモリは指定するが、コンテナを載せるEC2インスタンスの選定やパッチ適用はチームで行いたくない。どの方式を選ぶか。",
        "choices": [
          "Amazon ECSでAWS Fargateを使う",
          "Amazon ECSで自社管理のEC2起動タイプを使う",
          "Amazon ECRにコンテナイメージを保存するだけにする",
          "Amazon EC2でコンテナを直接起動する"
        ],
        "correct": 0,
        "reasons": [
          "Fargateではホストとなるサーバーをチームで管理せずに、ECSタスクを実行できます。",
          "自社管理のEC2を使うと、ホストを用意し、更新する作業がチームに残ります。",
          "ECRはイメージを保管するレジストリです。保存だけではコンテナは起動しません。",
          "直接起動する場合は、EC2インスタンスの選定やOS管理を行います。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html"
      },
      {
        "number": 32,
        "category": "セキュリティとコンプライアンス",
        "prompt": "CloudFrontで配信しているWebサイトについて、アプリのコードを変更せず、指定したURLパスや送信元IPアドレスに基づいてHTTPリクエストの許可・ブロックを決めたい。どのサービスが適切か。",
        "choices": [
          "AWS Shield",
          "AWS WAF",
          "Amazon GuardDuty",
          "AWS CloudTrail"
        ],
        "correct": 1,
        "reasons": [
          "DDoSからの保護を担います。URLパスなどで個別のHTTPリクエストを制御する用途にはAWS WAFを使います。",
          "CloudFrontなどの対象リソースに届くWebリクエストを、指定したルールに基づいて許可・ブロックできます。",
          "環境内の活動を分析して潜在的な脅威を検出します。Webリクエストの許可・ブロックを行うサービスではありません。",
          "AWSアカウントで行われた操作の記録を確認するサービスです。受信したWebリクエストは制御しません。"
        ],
        "reference": "https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html"
      },
      {
        "number": 33,
        "category": "クラウド技術とサービス",
        "prompt": "複数台のEC2をAWS Systems Managerのマネージドノードとして登録している。ゲストOSに対する更新のルールをそろえ、計画した時間帯に対象サーバーへパッチを適用したい。どの機能を使うか。",
        "choices": [
          "Amazon Inspectorのスキャン",
          "AWS Configの構成履歴",
          "Amazon CloudWatchのメトリクス",
          "AWS Systems Manager Patch Manager"
        ],
        "correct": 3,
        "reasons": [
          "脆弱性を見つけて対応の判断に使えますが、パッチの適用はPatch Managerなどで行います。",
          "記録対象のリソース設定がどう変わったかを確認します。ゲストOSの更新を適用する機能ではありません。",
          "測定値を集めて状態を監視する機能です。パッチを適用しません。",
          "パッチベースラインで適用する更新を決め、マネージドノードへのパッチ適用をスケジュールできます。"
        ],
        "reference": "https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager.html"
      },
      {
        "number": 34,
        "category": "請求・料金・サポート",
        "prompt": "同じ契約販売者の下にある複数のAWSアカウントを、開発部門ごとに分けて使っている。アカウントは分けたまま、会社の管理アカウントでメンバーアカウントの料金をまとめて支払いたい。どの機能を使うか。",
        "choices": [
          "AWS Organizationsの一括請求",
          "AWS Budgetsの予算アラート",
          "Cost Explorerのアカウント別グループ化",
          "コスト配分タグの有効化"
        ],
        "correct": 0,
        "reasons": [
          "AWS Organizationsの管理アカウントが、組織内のメンバーアカウントの利用料をまとめて支払えます。",
          "予算を超えそうなときなどに通知します。アカウント間の支払いをまとめる機能ではありません。",
          "アカウント別の費用を集計・分析します。支払いを集約する仕組みは一括請求です。",
          "タグが付いた利用料を部署などで分類できます。請求先や支払いを変える機能ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/consolidated-billing.html"
      },
      {
        "number": 35,
        "category": "請求・料金・サポート",
        "prompt": "これからAWSへ移す社内サービスについて、実際にリソースを起動する前に、想定台数や保存容量を変えたときの月額費用を比較したい。どのツールが適切か。",
        "choices": [
          "AWS Cost Explorer",
          "AWS Budgets",
          "AWS Pricing Calculator",
          "AWS CloudTrail"
        ],
        "correct": 2,
        "reasons": [
          "利用実績の分析や既存の利用傾向にもとづく予測に使います。この場面では構成案の条件を入力して見積もるツールを使います。",
          "予算と実績・予測の比較や通知に使います。複数の構成案を積み上げて見積もる用途にはPricing Calculatorが適しています。",
          "予定するサービスや台数、使用量などを入力して、構築前に費用を見積もれます。実際の請求額は使用状況で変わります。",
          "AWSアカウントで行われた操作を記録します。構成案の料金は計算しません。"
        ],
        "reference": "https://docs.aws.amazon.com/pricing-calculator/latest/userguide/what-is-pricing-calculator.html"
      },
      {
        "number": 36,
        "category": "クラウド技術とサービス",
        "prompt": "障害通知を1回発行すると、運用担当のメールと、別システムが処理するSQSキューの両方へ同じ通知が届くようにしたい。どの構成が適切か。",
        "choices": [
          "1つのSQSキューに送り、メール受信者と別システムが同じキューを取り合う",
          "Amazon SNSトピックを作り、メールとSQSキューを購読先にする",
          "CloudWatch Logsに通知を保存するだけにする",
          "AWS Health Dashboardに独自の障害通知を登録する"
        ],
        "correct": 1,
        "reasons": [
          "通常のキューは登録した全員へ同じメッセージを配るための仕組みではありません。",
          "SNSトピックに1回発行したメッセージを、購読しているメールとSQSキューのそれぞれへ送れます。",
          "ログへの保存だけでは、指定したメールとキューへの配信は行いません。",
          "AWS側のサービスやリソースに関係するイベントを確認する画面です。アプリ独自の通知を配信する機能ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/sns/latest/dg/welcome.html"
      },
      {
        "number": 37,
        "category": "セキュリティとコンプライアンス",
        "prompt": "部門で共有しているS3バケットのファイルに、顧客の個人情報が含まれていないか点検したい。ファイルの内容を分析して機密データを見つけるサービスはどれか。",
        "choices": [
          "AWS CloudTrail",
          "IAM Access Analyzer",
          "Amazon Macie",
          "Amazon Inspector"
        ],
        "correct": 2,
        "reasons": [
          "記録されたAWS操作を調べます。ファイル本文に含まれる情報を分類するサービスではありません。",
          "ポリシーから誰にアクセスが許可されるかを調べます。ファイルの内容は分類しません。",
          "S3に保存されているファイルなどを分析し、個人情報などの機密データが含まれる場合に検出結果を報告できます。",
          "コンテナイメージなど、対応するワークロードのソフトウェア脆弱性を点検します。S3の共有資料から個人情報を見つける用途にはMacieを使います。"
        ],
        "reference": "https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html"
      },
      {
        "number": 38,
        "category": "セキュリティとコンプライアンス",
        "prompt": "S3に保存する業務資料を暗号化する。管理者は、暗号化に使うキーを作成し、どのIAMロールにそのキーの使用を許可するか設定したい。どのサービスが適切か。",
        "choices": [
          "AWS Key Management Service",
          "AWS Secrets Manager",
          "AWS Certificate Manager",
          "IAM Identity Center"
        ],
        "correct": 0,
        "reasons": [
          "KMSキーの作成と管理を行えます。キーポリシーなどで使用できる主体を制御できます。",
          "パスワードなどのシークレットを保管・更新するサービスです。S3の暗号化で使うKMSキーの管理はKMSが担います。",
          "HTTPSなどで使う証明書を管理します。S3に保存した資料の暗号化で使うKMSキーは管理しません。",
          "従業員などのサインインやアカウントへのアクセス割り当てを管理します。暗号化キーを作る機能ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/kms/latest/developerguide/overview.html"
      },
      {
        "number": 39,
        "category": "請求・料金・サポート",
        "prompt": "稼働中のEC2を見直したい。最近のリソース使用率をもとに、性能要件を満たしつつ、今より適したインスタンスタイプの候補を比較したい。どの機能が適切か。",
        "choices": [
          "AWS Budgetsの予算アラート",
          "AWS Compute Optimizerのサイズ推奨",
          "AWS Pricing Calculatorの事前見積もり",
          "AWS Cost Explorerの月別利用料グラフ"
        ],
        "correct": 1,
        "reasons": [
          "予算に対する実績や予測を監視します。使用率からインスタンスタイプを推奨する機能ではありません。",
          "リソースの構成と利用状況を分析し、適切と見込まれるインスタンスタイプなどを提案します。変更前にアプリ側の性能要件も確認します。",
          "予定する構成や使用量を入力して費用を見積もります。稼働中のEC2の使用率を分析する機能ではありません。",
          "AWSの費用実績を月別などで確認できます。この選択肢のグラフはサイズの候補を比較する機能ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/compute-optimizer/latest/ug/what-is-compute-optimizer.html"
      },
      {
        "number": 40,
        "category": "クラウド技術とサービス",
        "prompt": "社内データセンターからAWSへ継続的にデータを送る。今回は公共インターネットを経由する接続に加えて、社内ネットワークをAWSの接続拠点へ専用接続する選択肢を検討している。どのサービスが該当するか。",
        "choices": [
          "公共インターネット経由のAWS Site-to-Site VPN",
          "Amazon CloudFront",
          "AWS Direct Connect",
          "Amazon Route 53"
        ],
        "correct": 2,
        "reasons": [
          "この選択肢は公共インターネット上に暗号化されたトンネルを作ります。専用接続そのものはDirect Connectです。",
          "利用者へWebコンテンツなどを配信するサービスです。社内ネットワークの専用接続は提供しません。",
          "社内ネットワークをDirect Connectの拠点に接続し、公共インターネットを経由せずAWSへ接続できます。",
          "ドメイン名から接続先を調べるDNSなどの機能を提供します。専用回線のサービスではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/directconnect/latest/UserGuide/Welcome.html"
      },
      {
        "number": 41,
        "category": "クラウド技術とサービス",
        "prompt": "AWSマネジメントコンソールにサインイン済みの担当者が、手元のPCへツールを追加せず、ブラウザー内でAWS CLIを使ってアカウントのリソースを確認したい。どの機能が適切か。",
        "choices": [
          "AWS Systems Manager Session Managerで既存のEC2に接続する",
          "AWS CloudShellをマネジメントコンソールから開く",
          "AWS CloudFormationで環境のテンプレートを書く",
          "AWS CloudTrailで操作履歴を検索する"
        ],
        "correct": 1,
        "reasons": [
          "管理対象のサーバーへ接続する機能です。AWS CLIを使えるブラウザー内の環境を開く目的ではCloudShellが適しています。",
          "ブラウザーで認証済みのシェルを開き、あらかじめ入っているAWS CLIを利用できます。操作できる範囲はサインインした権限に従います。",
          "テンプレートに沿ってリソースを構築するサービスです。コマンドを対話的に実行する環境ではありません。",
          "記録されたAWSの操作履歴を調べます。AWS CLIを実行する環境ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/cloudshell/latest/userguide/welcome.html"
      },
      {
        "number": 42,
        "category": "セキュリティとコンプライアンス",
        "prompt": "複数部門で新しいAWSアカウントが増えている。初期設定を共通化し、監査ログの集約や組織のルールを適用したマルチアカウント環境を設けたい。どのサービスがこの目的に適しているか。",
        "choices": [
          "AWS Cost Explorer",
          "AWS IAM Identity Centerだけを使う",
          "AWS Service Quotas",
          "AWS Control Tower"
        ],
        "correct": 3,
        "reasons": [
          "コストや使用量を分析します。新規アカウントへの共通設定は行いません。",
          "従業員のサインインとアカウントへのアクセスを管理できます。監査ログや統制も備えた環境全体はControl Towerを使って整備できます。",
          "サービスの利用上限を確認し、調整できる上限の引き上げを申請します。",
          "複数アカウントを利用するための標準環境を構築し、組織のルールを適用・確認するためのコントロールを管理できます。"
        ],
        "reference": "https://docs.aws.amazon.com/controltower/latest/userguide/what-is-control-tower.html"
      },
      {
        "number": 43,
        "category": "セキュリティとコンプライアンス",
        "prompt": "Application Load Balancerで公開するWebサイトをHTTPSにしたい。サイトのドメイン名に対応するTLS証明書を取得し、対応するAWSサービスに関連付けて管理するには何を使うか。",
        "choices": [
          "AWS Key Management Service",
          "AWS Secrets Manager",
          "AWS Certificate Manager",
          "Amazon Route 53だけを使う"
        ],
        "correct": 2,
        "reasons": [
          "データの暗号化などに使うKMSキーを作成・管理します。WebサイトのTLS証明書の取得・関連付けはACMが適しています。",
          "DBパスワードなどのシークレットを管理します。公開サイトへTLS証明書を発行してALBに関連付ける機能ではありません。",
          "TLS証明書を発行・管理し、ALBなど対応するサービスに関連付けられます。",
          "DNS設定は証明書の検証やサイトへの案内に使えますが、DNSだけでTLS証明書を管理することはできません。"
        ],
        "reference": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
      },
      {
        "number": 44,
        "category": "クラウドの概念",
        "prompt": "会社全体で初めてクラウドを導入する。個々のシステム設計に入る前に、人材・運用・事業側などの準備状況を整理し、どの改善から進めるかロードマップにしたい。どの枠組みが適切か。",
        "choices": [
          "AWS Cloud Adoption Framework（AWS CAF）",
          "AWS Well-Architected Frameworkのワークロードレビュー",
          "AWS Pricing Calculatorの構成別見積もり",
          "AWS Organizationsの一括請求"
        ],
        "correct": 0,
        "reasons": [
          "組織のクラウド導入準備を複数の観点から評価し、変革の機会や優先順位、ロードマップを整理するための枠組みです。",
          "ワークロードの設計や運用を点検する枠組みです。会社全体の変革と準備状況を整理する場面にはAWS CAFが合っています。",
          "予定するサービス構成の料金を見積もるツールです。人材や組織の準備状況は評価しません。",
          "複数アカウントの利用料をまとめて支払う機能です。会社全体の導入計画は作りません。"
        ],
        "reference": "https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/welcome.html"
      },
      {
        "number": 45,
        "category": "セキュリティとコンプライアンス",
        "prompt": "一般のお客さまが予約アプリで会員登録し、次回からサインインできるようにしたい。お客さまにAWSの管理画面を使わせる必要はない。アプリの利用者を登録・認証する機能として何を使うか。",
        "choices": [
          "AWS IAM Identity Center",
          "Amazon Cognitoユーザープール",
          "AWS KMS",
          "AWS Organizations"
        ],
        "correct": 1,
        "reasons": [
          "従業員などがAWSアカウントや業務アプリケーションへアクセスする仕組みを整えます。この場面では予約アプリの顧客向けにユーザープールを使います。",
          "Webやモバイルアプリの利用者を登録し、サインイン時に認証できます。",
          "暗号化キーなどを管理するサービスです。アプリの会員登録は行いません。",
          "会社の複数AWSアカウントをまとめて管理します。予約アプリ利用者の登録・認証は行いません。"
        ],
        "reference": "https://docs.aws.amazon.com/cognito/latest/developerguide/what-is-amazon-cognito.html"
      }
    ]
  }
};
