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
      },
      {
        "number": 46,
        "category": "クラウドの概念",
        "prompt": "開発チームは新機能の案を試すたびに、従来はサーバー購入の承認を何週間も待っていた。クラウドで検証環境をすぐに作り、試し終わったら片付けられるようになった。主に得られた利点はどれか。",
        "choices": [
          "規模の経済",
          "アジリティ（俊敏性）",
          "データの耐久性",
          "マルチAZ構成"
        ],
        "correct": 1,
        "reasons": [
          "大規模な調達などで単位コストを下げる効果を指します。",
          "必要な時に環境を素早く準備できるため、試行や改善のサイクルを短縮できます。",
          "データを失いにくくする性質であり、検証環境の準備時間とは別です。",
          "同一リージョンで複数の可用性ゾーンに配置する設計であり、環境の立ち上げ速度そのものではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain1.html"
      },
      {
        "number": 47,
        "category": "クラウドの概念",
        "prompt": "北米にあるサービスを日本にも展開する。日本の利用者から処理先までのネットワーク遅延を減らすため、アプリと主要データを利用者に近い場所にも配置したい。AWSのどの単位を選ぶか。",
        "choices": [
          "北米の同じリージョン内にある別のAZ",
          "請求の管理アカウント",
          "利用者に近いAWSリージョン",
          "IAMロール"
        ],
        "correct": 2,
        "reasons": [
          "AZが別でも同じ北米リージョン内にあるため、日本の利用者に近い運用場所にはなりません。",
          "複数アカウントの請求を管理する単位で、処理の地理的な場所を変えません。",
          "リージョンはサービスを展開する地理的な単位です。利用者に近いリージョンを選ぶと物理的な距離を縮められます。",
          "権限を表す仕組みで、処理の場所を選ぶものではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain1.html"
      },
      {
        "number": 48,
        "category": "クラウドの概念",
        "prompt": "障害訓練で、担当者がバックアップからデータを所定時間内に復元できるか定期的に確認する。AWS Well-Architected Frameworkのどの柱に最も直接関係するか。",
        "choices": [
          "信頼性",
          "パフォーマンス効率",
          "コスト最適化",
          "持続可能性"
        ],
        "correct": 0,
        "reasons": [
          "障害に備えて回復手順を検証し、障害後にサービスを復旧できるようにするのは信頼性の取り組みです。",
          "負荷に対して適切なリソースの種類やサイズを使うことが主眼です。",
          "支出に見合った価値を得ることが主眼で、今回は復旧能力を評価しています。",
          "ワークロードの環境負荷を減らすことが主眼です。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain1.html"
      },
      {
        "number": 49,
        "category": "クラウドの概念",
        "prompt": "同じ処理件数と応答時間を満たしたまま、消費する計算資源を減らして環境負荷を下げたい。重視するWell-Architectedの柱はどれか。",
        "choices": [
          "セキュリティ",
          "運用上の優秀性",
          "信頼性",
          "持続可能性"
        ],
        "correct": 3,
        "reasons": [
          "情報やシステムを保護することが主眼です。",
          "運用を支え、手順やプロセスを改善して価値を届けることが主眼です。",
          "システムが正しく動作し、障害から回復できることが主眼です。",
          "同じ仕事をより少ないリソースで行うなど、ワークロードの環境負荷を減らすことが持続可能性の目的です。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain1.html"
      },
      {
        "number": 50,
        "category": "クラウドの概念",
        "prompt": "社内で購入済みのソフトウェアライセンスを、契約条件が許す範囲でAWS上でも使う方針を何というか。",
        "choices": [
          "BYOL（Bring Your Own License）",
          "ライセンス込みの料金モデル",
          "オンデマンド容量予約",
          "AWSの一括請求"
        ],
        "correct": 0,
        "reasons": [
          "利用者が既に保有しているライセンスを持ち込む方式です。利用できる条件は契約や製品に依存します。",
          "ソフトウェアライセンス費用がサービス料金に含まれる方式で、手持ちのライセンスを持ち込む方式とは異なります。",
          "必要なEC2キャパシティを確保する仕組みで、ソフトウェアライセンスの方式ではありません。",
          "複数AWSアカウントの請求をまとめるもので、製品の使用許諾とは別の話です。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain1.html"
      },
      {
        "number": 51,
        "category": "クラウドの概念",
        "prompt": "顧客DBのAWS移行で、システムを止められるのは短時間だけ。切り替えの直前に全件を一度にコピーする代わりに、どの方針が切り替え時のデータ転送を抑えやすいか。",
        "choices": [
          "切り替え後に最初のバックアップを取る",
          "先に初期コピーし、運用を続けながら変更分を宛先へ同期する",
          "移行先DBの構成だけ作ってデータを移さない",
          "切り替え当日に元DBの削除を先に行う"
        ],
        "correct": 1,
        "reasons": [
          "データが移っていないと切り替えられず、停止中の作業時間を減らせません。",
          "初期コピー後に変更を繰り返し同期することで、切り替え時に残った差分を小さくできます。",
          "構成だけでは既存データを参照できず、移行は完了しません。",
          "復旧できないおそれがあり、停止時間の短縮策ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain1.html"
      },
      {
        "number": 52,
        "category": "セキュリティとコンプライアンス",
        "prompt": "初期設定を終えたAWSアカウントで、ルートユーザーしかできない例外作業を除き、ルート認証情報のリスクを最小化したい。適切な運用はどれか。",
        "choices": [
          "全担当者にルートパスワードを配布する",
          "自動処理用にルートアクセスキーを発行する",
          "ルートにMFAを設定し、日常は適切な権限の別IDを使う",
          "ルートの認証要素をパスワードだけにする"
        ],
        "correct": 2,
        "reasons": [
          "共有すると誰が操作したかわかりにくくなり、漏えい時の影響も大きくなります。",
          "広い権限を持つルート認証情報を長期間使わず、自動処理には用途に合う権限を使います。",
          "ルートを多要素認証で保護し、日常作業を別のIDへ分けることで露出を抑えられます。",
          "パスワードだけでは、漏えい時に別の認証要素で防御できません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain2.html"
      },
      {
        "number": 53,
        "category": "セキュリティとコンプライアンス",
        "prompt": "Webアプリに大量のトラフィックを送りつけるDDoSへのマネージド保護を検討している。DDoS対策を主目的とするAWSサービスはどれか。",
        "choices": [
          "AWS Shield",
          "AWS Artifact",
          "AWS Secrets Manager",
          "Amazon Macie"
        ],
        "correct": 0,
        "reasons": [
          "AWS上のアプリケーションに対するDDoS保護を提供します。",
          "AWSのコンプライアンスに関する資料などを取得するサービスです。",
          "DB認証情報などのシークレットを管理します。",
          "S3に保存された機密データの検出を支援します。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain2.html"
      },
      {
        "number": 54,
        "category": "セキュリティとコンプライアンス",
        "prompt": "複数のAWSセキュリティサービスから届く検出結果を共通の画面に集め、まとまった形で優先度を確認したい。どのサービスが適切か。",
        "choices": [
          "AWS Health Dashboard",
          "Amazon Route 53",
          "AWS Certificate Manager",
          "AWS Security Hub"
        ],
        "correct": 3,
        "reasons": [
          "利用しているAWSサービスの障害や予定メンテナンスを確認します。",
          "DNSなどを提供するネットワークサービスで、セキュリティの検出結果をまとめる用途ではありません。",
          "TLS証明書を発行・管理するサービスです。",
          "複数サービスのセキュリティ検出結果を集約し、確認や対応の優先づけを支援します。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain2.html"
      },
      {
        "number": 55,
        "category": "セキュリティとコンプライアンス",
        "prompt": "利用者のブラウザーからWebサイトへ送る情報が、ネットワークの途中で読まれにくくなるようにしたい。どの対策が直接対応するか。",
        "choices": [
          "利用者とWebサイトの間をHTTPS（TLS）にする",
          "バックアップファイルだけを暗号化する",
          "Webサーバーのディスクだけを暗号化する",
          "S3のオブジェクトを保管するストレージクラスを変える"
        ],
        "correct": 0,
        "reasons": [
          "TLSはブラウザーとWebサイトの間を通る通信データを暗号化します。",
          "保存されたコピーの保護であり、ブラウザーとの通信を暗号化しません。",
          "保管中のデータの暗号化であり、データをネットワークで送るときの対策ではありません。",
          "ストレージクラスはアクセス頻度やコストなどの区分であり、Web通信の暗号方式ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain2.html"
      },
      {
        "number": 56,
        "category": "クラウド技術とサービス",
        "prompt": "既存の社内アプリがPostgreSQLを使用している。SQLとトランザクションを使い続けながら、DBインスタンスのバックアップなどの運用をAWSに任せたい。どれが適切か。",
        "choices": [
          "Amazon DynamoDB",
          "Amazon RDS for PostgreSQL",
          "Amazon ElastiCache",
          "Amazon SQS"
        ],
        "correct": 1,
        "reasons": [
          "キーバリューやドキュメントのNoSQLデータベースで、PostgreSQLエンジンは提供しません。",
          "PostgreSQLのマネージド リレーショナルデータベースを利用できます。",
          "インメモリのキャッシュ向けで、PostgreSQLエンジンを運用するサービスではありません。",
          "メッセージキューであり、リレーショナルデータベースではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain3.html"
      },
      {
        "number": 57,
        "category": "クラウド技術とサービス",
        "prompt": "ゲームのスコアをプレイヤーIDで検索する。複雑な結合は不要で、キーバリューのデータをマネージドNoSQLに保管したい。どれが適切か。",
        "choices": [
          "Amazon EFS",
          "Amazon CloudFront",
          "Amazon DynamoDB",
          "AWS CloudTrail"
        ],
        "correct": 2,
        "reasons": [
          "共有のファイルストレージで、アプリのNoSQLデータベースとして提供されるものではありません。",
          "コンテンツ配信を高速化するサービスで、データベースではありません。",
          "キーバリューおよびドキュメント型のマネージドNoSQLデータベースです。",
          "AWSアカウント内の操作履歴などを記録するサービスです。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain3.html"
      },
      {
        "number": 58,
        "category": "クラウド技術とサービス",
        "prompt": "写真のアップロード受付と、時間のかかる画像変換を分けたい。受付側は変換依頼を保存し、変換側は空いた時に取り出せるようにするには何を使うか。",
        "choices": [
          "Amazon SQS",
          "Amazon Route 53",
          "AWS Artifact",
          "Amazon EBS"
        ],
        "correct": 0,
        "reasons": [
          "キューに依頼メッセージを入れ、処理側が取得できます。受付側と処理側を緩く結合できます。",
          "DNSのサービスであり、画像変換の依頼を蓄えるものではありません。",
          "監査資料などを確認するサービスです。",
          "EC2向けのブロックストレージで、マネージド メッセージキューではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain3.html"
      },
      {
        "number": 59,
        "category": "クラウド技術とサービス",
        "prompt": "全世界に公開している静的ファイルを利用者の近くでキャッシュし、元のWebサーバーへ戻る通信を減らしたい。どのAWSサービスを使うか。",
        "choices": [
          "Amazon Inspector",
          "Amazon SQS",
          "AWS Budgets",
          "Amazon CloudFront"
        ],
        "correct": 3,
        "reasons": [
          "ワークロードの脆弱性などを検出するサービスです。",
          "システム間のメッセージをたくわえるキューを提供します。",
          "利用額の予算などを設定し、しきい値の通知を受けるサービスです。",
          "エッジロケーションでコンテンツをキャッシュし、利用者の近くから配信できます。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain3.html"
      },
      {
        "number": 60,
        "category": "クラウド技術とサービス",
        "prompt": "example.comの名前でサイトにアクセスした人を、AWS上のサイトの公開先へ案内するためにDNSレコードを管理したい。どのAWSサービスを使うか。",
        "choices": [
          "Amazon ElastiCache",
          "Amazon Route 53",
          "AWS CloudShell",
          "Amazon Macie"
        ],
        "correct": 1,
        "reasons": [
          "アプリケーション向けのインメモリキャッシュで、権威DNSの提供サービスではありません。",
          "ホストゾーンでDNSレコードを管理し、ドメイン名からサービスの公開先へ案内できます。",
          "ブラウザーでAWS CLIを使う環境で、DNSレコードの管理サービスとは別です。",
          "S3の機密データの検出を支援するサービスです。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain3.html"
      },
      {
        "number": 61,
        "category": "クラウド技術とサービス",
        "prompt": "EC2で動く業務アプリに、ファイルシステムを作ってマウントできる永続的なディスクを追加したい。EC2にアタッチするブロックストレージはどれか。",
        "choices": [
          "Amazon S3",
          "Amazon SQS",
          "Amazon EBS",
          "Amazon CloudFront"
        ],
        "correct": 2,
        "reasons": [
          "オブジェクトストレージで、EC2用のブロックデバイスではありません。",
          "メッセージキューであり、ファイルシステム用のディスクにはなりません。",
          "EC2にアタッチできる永続的なブロックストレージを提供します。",
          "コンテンツを利用者の近くから配信するCDNです。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain3.html"
      },
      {
        "number": 62,
        "category": "クラウド技術とサービス",
        "prompt": "人気ランキングが何度も読み込まれ、データベースの負荷が高い。元データとは別に、短時間だけ同じ集計結果をメモリに置いて使い回したい。どのサービスが適切か。",
        "choices": [
          "Amazon ElastiCache",
          "AWS Direct Connect",
          "AWS Certificate Manager",
          "AWS CloudTrail"
        ],
        "correct": 0,
        "reasons": [
          "インメモリキャッシュをマネージドで利用でき、同じ読み込みが繰り返されるときのDB負荷を減らせます。",
          "AWSへの専用ネットワーク接続で、結果のキャッシュ機能ではありません。",
          "Webサービス等に使う証明書を発行・管理します。",
          "AWS APIなどの操作履歴を調べるためのサービスです。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain3.html"
      },
      {
        "number": 63,
        "category": "クラウド技術とサービス",
        "prompt": "同じWebアプリを動かす複数のEC2に受信リクエストを振り分け、正常なサーバーへだけ流したい。どの機能を使うか。",
        "choices": [
          "AWS Pricing Calculator",
          "Amazon Cognito",
          "AWS Artifact",
          "Elastic Load Balancing"
        ],
        "correct": 3,
        "reasons": [
          "AWS利用料を見積もる機能で、通信は振り分けません。",
          "アプリの利用者認証などを提供し、EC2への通信の振り分けは行いません。",
          "AWSサービスのコンプライアンス資料などを確認します。",
          "バックエンドの正常性を確認しながら、受信した通信を複数のターゲットに分散します。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain3.html"
      },
      {
        "number": 64,
        "category": "請求・料金・サポート",
        "prompt": "定常的にコンピューティングを利用する見込みがある。対象サービスへの1時間あたりの利用額を一定期間コミットし、該当する使用分の料金を抑える方法はどれか。",
        "choices": [
          "EC2スポットインスタンス",
          "Savings Plans",
          "AWS Budgets",
          "オンデマンド利用のみ"
        ],
        "correct": 1,
        "reasons": [
          "空き容量を安価に利用する方式で、一定利用額へのコミットとは異なります。",
          "対象コンピューティングの1時間あたりの利用額について期間を決めて約束し、対象利用の割引を受ける仕組みです。",
          "予算や通知の機能です。利用の単価を割引する仕組みではありません。",
          "長期コミットなしで利用する方式で、この設問の割引方式ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain4.html"
      },
      {
        "number": 65,
        "category": "請求・料金・サポート",
        "prompt": "バッチ処理は途中停止しても再実行でき、処理の開始時刻も柔軟に選べる。AWSの空きEC2容量を使い、コストを抑える選択肢はどれか。",
        "choices": [
          "EC2 Dedicated Hosts",
          "キャパシティ予約",
          "EC2スポットインスタンス",
          "S3 Intelligent-Tiering"
        ],
        "correct": 2,
        "reasons": [
          "物理サーバーを専有するための仕組みで、空き容量を低料金で利用する方式ではありません。",
          "指定場所でEC2を起動するキャパシティの確保が目的です。",
          "AWSの空きEC2容量を利用できますが中断される場合があり、再実行できる処理に向いています。",
          "S3のストレージクラスで、EC2の調達方法ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain4.html"
      },
      {
        "number": 66,
        "category": "請求・料金・サポート",
        "prompt": "S3の画像を公開する新サービス。画像を保存する量は同じだが、AWSからインターネット利用者へ送る量が大きく増える。見積もりで別に確認すべきものはどれか。",
        "choices": [
          "インターネット向けデータ転送（送信）の料金",
          "IAMロール数に比例する画像配信料金",
          "利用端末のバッテリー容量",
          "ルートユーザーのMFA登録件数"
        ],
        "correct": 0,
        "reasons": [
          "保管容量とは別に、AWSからインターネットへのデータ転送に料金が発生する場合があるので、対象サービスの条件を確認します。",
          "IAMロール数によって外部へのデータ転送料が決まるわけではありません。",
          "利用端末の仕様は、AWSの該当データ転送の料金項目ではありません。",
          "MFAを保有する数は画像配信に伴うデータ転送量と関係ありません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain4.html"
      },
      {
        "number": 67,
        "category": "請求・料金・サポート",
        "prompt": "各サービスの料金や利用明細を取り込み、社内の分析基盤で月別・アカウント別に集計したい。詳細なコストと使用量の明細をエクスポートする仕組みはどれか。",
        "choices": [
          "AWS Pricing Calculator",
          "AWS Config",
          "AWS Budgetsの通知メール",
          "AWS Cost and Usage Reports（CUR）"
        ],
        "correct": 3,
        "reasons": [
          "想定する構成の料金を見積もるもので、実際の使用量明細を定期出力しません。",
          "リソースの構成変更やルール準拠状況を記録・評価します。",
          "予算との比較結果などの通知で、詳細な利用明細の継続エクスポートとは異なります。",
          "実際のコスト・使用量データを詳細に出力でき、他の基盤での分析に使えます。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain4.html"
      },
      {
        "number": 68,
        "category": "請求・料金・サポート",
        "prompt": "AWSで稼働する第三者製の監視ソフトを探し、製品ごとの利用条件を確認してAWS経由で契約したい。どのサービスが入口になるか。",
        "choices": [
          "AWS Artifact",
          "AWS Marketplace",
          "Amazon Route 53",
          "AWS Health Dashboard"
        ],
        "correct": 1,
        "reasons": [
          "AWSの監査報告書などが対象で、第三者製ソフトウェアの購入サービスではありません。",
          "ソフトウェアやサービスを検索し、製品条件を確認してサブスクライブできるマーケットプレイスです。",
          "DNSなどを提供するサービスで、ソフトウェアを契約する場所ではありません。",
          "影響のあるAWS運用イベントなどを確認するサービスで、製品の契約は行いません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain4.html"
      },
      {
        "number": 69,
        "category": "請求・料金・サポート",
        "prompt": "AWSからの請求に不明な項目があり、一般公開の掲示板ではなく、自分のアカウントの問い合わせとしてAWSにケースを作成したい。何を使うか。",
        "choices": [
          "Amazon CloudWatch Logs",
          "AWS re:Postの公開質問",
          "AWS Support Center",
          "AWS Pricing Calculator"
        ],
        "correct": 2,
        "reasons": [
          "ログを収集・閲覧するサービスで、AWSへの問い合わせ窓口ではありません。",
          "一般的な技術情報やコミュニティの回答を得る場所で、個別請求のケースを作る場所ではありません。",
          "AWSアカウントのサポートケースを作成し、対応状況や回答を確認できます。",
          "今後の利用料を見積もるツールで、個別請求の問い合わせは作成できません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain4.html"
      },
      {
        "number": 70,
        "category": "クラウドの概念",
        "prompt": "AWSへの移行費用を比較している。現状の自社運用費をサーバー購入代だけで見積もった。比較漏れを減らすには？",
        "choices": [
          "クラウドの料金も初月だけにする",
          "購入価格に利用者数を掛ける",
          "同じ期間の電力・冷却・保守・運用費も含める",
          "購入済みなので現状の運用費はゼロとする"
        ],
        "correct": 2,
        "reasons": [
          "長期で発生する費用が抜け、比較期間がそろいません。",
          "共用サーバーの購入費を人数分重複して数えることになります。",
          "設備を使い続けるための支出も含め、両案で対象期間と費用の範囲をそろえます。",
          "購入後も電力や保守などの費用は発生します。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain1.html"
      },
      {
        "number": 71,
        "category": "クラウドの概念",
        "prompt": "月末を含む利用実績を見ると、仮想マシンのメモリやCPUには大幅な余裕がある。必要な性能を維持してサイズを適正化するには？",
        "choices": [
          "小さいタイプでピーク時の負荷を再現し、要件を満たせば変更する",
          "同じサイズのまま長期の利用契約をする",
          "毎月の予算を低く設定する",
          "利用の少ない深夜のCPUだけで最小サイズを選ぶ"
        ],
        "correct": 0,
        "reasons": [
          "利用実績と必要性能の両方を基にサイズを見直すのがライトサイジングです。",
          "単価の割引は期待できますが、余分な容量は残ります。",
          "予算を変えても仮想マシンの容量は変わりません。",
          "月末の負荷やメモリ不足を見落とす可能性があります。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain1.html"
      },
      {
        "number": 72,
        "category": "クラウドの概念",
        "prompt": "画像処理でCPUとGPUの候補を比較し、同じ時間内に処理できる画像数を測って適切な計算資源を選ぶ。最も直接関係する設計の柱は？",
        "choices": [
          "信頼性",
          "セキュリティ",
          "運用上の優秀性",
          "パフォーマンス効率"
        ],
        "correct": 3,
        "reasons": [
          "障害が起きても処理を継続・復旧できるかが主な関心です。",
          "データやシステムを保護するための柱です。",
          "日々の運用や手順を改善する視点です。ここでの比較軸は処理能力です。",
          "処理の特性に合うリソースを選び、求める性能を効率よく実現します。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain1.html"
      },
      {
        "number": 73,
        "category": "クラウドの概念",
        "prompt": "事業部ごとに注文1件あたりのクラウド費用を集計し、同じ品質で費用を下げる案を検討する。主な評価軸に合う設計の柱は？",
        "choices": [
          "持続可能性",
          "コスト最適化",
          "信頼性",
          "セキュリティ"
        ],
        "correct": 1,
        "reasons": [
          "環境への影響が評価の中心です。今回は注文ごとの金額を比べています。",
          "業務で得られる成果と支出の関係を測り、不要な費用を減らします。",
          "障害への備えや復旧を扱います。評価指標は復旧時間などです。",
          "権限や情報の保護を扱います。注文単価を評価する柱ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain1.html"
      },
      {
        "number": 74,
        "category": "クラウドの概念",
        "prompt": "クラウドへの移行前に棚卸しをしたところ、利用者がいなくなった旧集計システムが見つかった。依存先がなく必要な記録も保管済みなら、不要な運用をなくす方針は？",
        "choices": [
          "現状維持（Retain）",
          "そのまま移行（Rehost）",
          "廃止（Retire）",
          "再設計（Refactor）"
        ],
        "correct": 2,
        "reasons": [
          "現在の環境に残すため保守は続きます。",
          "置き場所が変わってもシステムは動き続けます。",
          "不要と確認したシステムを停止し、移行と継続運用の対象から外します。",
          "構造を変えて使い続けるための開発が必要になります。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain1.html"
      },
      {
        "number": 75,
        "category": "クラウドの概念",
        "prompt": "新しい業務ソフトをEC2上で試す。既存ライセンスはなく、対応する製品の使用料をインスタンス料金に含めたい。どの選択が適切か？",
        "choices": [
          "ライセンス込みのイメージを選ぶ",
          "自社ライセンスの持ち込みを選ぶ",
          "空の追加ディスクを購入する",
          "料金アラートを設定する"
        ],
        "correct": 0,
        "reasons": [
          "対象ソフトの使用料を含む料金で利用でき、対象分を別途持ち込む必要がありません。",
          "持ち込める契約を既に持っていることが前提です。",
          "容量を増やしてもソフトウェアの使用権は得られません。",
          "支出を把握する機能で、ライセンス条件は変わりません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain1.html"
      },
      {
        "number": 76,
        "category": "クラウドの概念",
        "prompt": "毎週作る研修環境で、手作業の設定漏れが繰り返されている。環境構築の自動化で直接期待できる改善は？",
        "choices": [
          "研修参加者の通信回線が速くなる",
          "同じ定義を繰り返し使い、手順のばらつきを減らせる",
          "研修中の利用料が無料になる",
          "すべての障害が契約上の補償対象になる"
        ],
        "correct": 1,
        "reasons": [
          "構築手順は参加者の回線容量を変更しません。",
          "検証済みの定義を再利用できます。定義自体の誤りにはテストが必要です。",
          "自動構築しても、作成したリソースには料金が発生し得ます。",
          "構築方法とサービスの補償条件は別です。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain1.html"
      },
      {
        "number": 77,
        "category": "クラウド技術とサービス",
        "prompt": "工場で装置の制御は自社設備に残し、AWSに送った稼働データを分析する。両環境を連携させた構成を何と呼ぶか。",
        "choices": [
          "全面的なクラウド移行",
          "オンプレミスのみ",
          "マルチリージョン構成",
          "ハイブリッド構成"
        ],
        "correct": 3,
        "reasons": [
          "工場側の制御機能は自社設備で動いています。",
          "分析処理がAWSで実行されています。",
          "複数のAWSリージョンを利用する条件は示されていません。",
          "自社環境とクラウドの役割を分け、連携して一つの業務を支えています。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain3.html"
      },
      {
        "number": 78,
        "category": "クラウド技術とサービス",
        "prompt": "録音済みの問い合わせ音声から、検索できる文字起こしを作りたい。音声を直接入力できるサービスは？",
        "choices": [
          "Amazon Transcribe",
          "Amazon Polly",
          "Amazon Translate",
          "Amazon Comprehend"
        ],
        "correct": 0,
        "reasons": [
          "音声を認識してテキストに変換します。",
          "文章を読み上げ音声にするので変換の向きが逆です。",
          "テキストを別の言語に翻訳します。音声の書き起こしは前段で行います。",
          "テキストを分析するため、録音のままでは使えません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain3.html"
      },
      {
        "number": 79,
        "category": "クラウド技術とサービス",
        "prompt": "大量のアンケートの英文コメントを、肯定的・否定的などに分類したい。学習コードを書かずに感情分析を使えるサービスは？",
        "choices": [
          "Amazon Textract",
          "Amazon Polly",
          "Amazon Comprehend",
          "Amazon Rekognition"
        ],
        "correct": 2,
        "reasons": [
          "書類画像から文字や表を読み取ります。既に文字になった意見の感情は判定しません。",
          "文字列を音声に変換します。",
          "自然言語処理で文章の感情を分析し、判定結果とスコアを返せます。",
          "画像や動画の分析を行います。文章の感情分析とは入力が異なります。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain3.html"
      },
      {
        "number": 80,
        "category": "クラウド技術とサービス",
        "prompt": "小売店が領収書のスキャン画像から、品目や合計額などを構造化して抽出したい。経費書類の解析機能があるのは？",
        "choices": [
          "Amazon Translate",
          "Amazon Textract",
          "Amazon Transcribe",
          "Amazon S3"
        ],
        "correct": 1,
        "reasons": [
          "文章を翻訳しますが、画像の項目と金額の関係は抽出しません。",
          "経費書類の画像から明細や合計などの項目と値を抽出できます。",
          "音声をテキストに変換するため、領収書画像は対象外です。",
          "画像を保管できますが、保管だけで明細には分解されません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain3.html"
      },
      {
        "number": 81,
        "category": "クラウド技術とサービス",
        "prompt": "通販サイトで同じ商品情報が短時間に何度も読み出される。元のDBは残し、よく使う検索結果をメモリ上に一時保存したい。何を追加するか？",
        "choices": [
          "Amazon Redshift",
          "Amazon EBS",
          "Amazon SQS",
          "Amazon ElastiCache"
        ],
        "correct": 3,
        "reasons": [
          "大量データを分析するデータウェアハウスです。アプリの一時キャッシュとは用途が異なります。",
          "仮想マシン向けのブロックストレージで、キャッシュサービスではありません。",
          "処理依頼をキューにためます。同じキーで検索結果を繰り返し読み出す用途には向きません。",
          "メモリ上のキャッシュに検索結果を置き、ヒットしたときのDBへの問い合わせを減らせます。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain3.html"
      },
      {
        "number": 82,
        "category": "請求・料金・サポート",
        "prompt": "市販ソフトの契約で、物理サーバーのソケット数を把握し、使うホストを自社で指定する必要がある。EC2で最も適した選択は？",
        "choices": [
          "Dedicated Instances",
          "Dedicated Hosts",
          "スポットインスタンス",
          "Compute Savings Plans"
        ],
        "correct": 1,
        "reasons": [
          "他社と物理機器を共有しない構成ですが、ホスト単位の配置管理には制約があります。",
          "専用の物理サーバーを割り当て、ソケット数やコア数を把握しながら配置を管理できます。",
          "余剰キャパシティを使う選択で、物理ホストを指定する仕組みではありません。",
          "利用額の約束による割引であり、物理ホストの可視性は変わりません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain4.html"
      },
      {
        "number": 83,
        "category": "請求・料金・サポート",
        "prompt": "来月のイベント当日、特定のアベイラビリティーゾーンで指定タイプのEC2を確実に起動したい。料金の割引より、そのゾーンで必要台数分の枠を先に確保することが目的だ。何を使うか？",
        "choices": [
          "リージョン指定のリザーブドインスタンス",
          "AWS Budgets",
          "スポットインスタンス",
          "オンデマンドキャパシティ予約"
        ],
        "correct": 3,
        "reasons": [
          "リージョン単位の割引が目的で、特定ゾーンに枠は確保されません。",
          "支出を監視します。サーバーの起動枠は確保しません。",
          "空き状況に左右されるため、必要な枠の保証には使えません。",
          "指定ゾーンの条件に合う容量を確保します。予約中は使っていない枠も費用の対象です。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain4.html"
      },
      {
        "number": 84,
        "category": "請求・料金・サポート",
        "prompt": "毎月、複数アカウントで同じサービスを利用している。AWS Organizationsの一括請求で、対象サービスの数量割引にどのような利点があるか？",
        "choices": [
          "対象の利用量をまとめて料金階層の判定に使える場合がある",
          "全サービスが一律に半額になる",
          "利用量が最も少ないアカウントだけが課金される",
          "参加アカウントごとにすべての無料枠が増える"
        ],
        "correct": 0,
        "reasons": [
          "個別では届かなかった数量区分に、組織全体で届くことがあります。対象サービスの条件に従います。",
          "割引の対象や段階はサービスによって異なります。",
          "ほかのアカウントの利用分も請求に含まれます。",
          "一括請求はアカウント数だけ無料枠を増やす機能ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain4.html"
      },
      {
        "number": 85,
        "category": "請求・料金・サポート",
        "prompt": "クラウド移行の設計から実装までを委託できる、業界経験のあるAWSパートナー企業を探したい。候補を専門分野から探す入口は？",
        "choices": [
          "AWS Artifact",
          "AWS Health Dashboard",
          "AWS Partner Solutions Finder",
          "AWS Pricing Calculator"
        ],
        "correct": 2,
        "reasons": [
          "監査報告書などの取得に使います。委託先の検索画面ではありません。",
          "自社に影響するサービス障害や保守情報を確認できます。",
          "AWSパートナーの専門分野や提供サービスから候補を調べられます。",
          "想定する構成の費用を見積もるツールです。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain4.html"
      },
      {
        "number": 86,
        "category": "請求・料金・サポート",
        "prompt": "社内の設計チームが、AWSへの移行で繰り返し使える具体的なパターンや段階的な手順をまとめた公式資料を探している。どれが適切か？",
        "choices": [
          "AWSの請求書",
          "AWS Prescriptive Guidance",
          "AWS Service Health",
          "Service Quotas"
        ],
        "correct": 1,
        "reasons": [
          "費用の内訳が中心で、移行の進め方は説明しません。",
          "移行やシステムの現代化などに関する実践的なガイドやパターンを提供します。",
          "サービスの稼働状況を調べる情報源です。",
          "サービスの利用上限を確認する機能です。移行パターン集ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain4.html"
      },
      {
        "number": 87,
        "category": "請求・料金・サポート",
        "prompt": "個人情報や社内情報を含まない一般的なAWSの疑問について、ほかの利用者の公開回答を検索し、自分でも質問できる場所は？",
        "choices": [
          "AWS Support Centerの個別ケース",
          "AWS Cost Explorer",
          "AWS CloudTrail",
          "AWS re:Post"
        ],
        "correct": 3,
        "reasons": [
          "アカウントの問い合わせをサポート担当者とやり取りする場所です。",
          "利用額を分析する画面で、公開の質疑応答は行いません。",
          "アカウントの操作履歴を記録します。他の利用者の回答を検索する機能はありません。",
          "公開の技術質問と回答を共有できます。アカウント固有の情報は書き込まないようにします。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain4.html"
      },
      {
        "number": 88,
        "category": "請求・料金・サポート",
        "prompt": "機器の検査記録をS3に置く。元データから再作成でき、低頻度の参照時にはすぐ読めればよい。単一AZに保存することを許容する低頻度アクセス向けクラスは？",
        "choices": [
          "S3 One Zone-IA",
          "S3 Standard-IA",
          "S3 Glacier Deep Archive",
          "S3 Standard"
        ],
        "correct": 0,
        "reasons": [
          "一つのAZに保管する低頻度アクセス向けのクラスです。AZを失った場合に再作成できるデータ向けです。",
          "低頻度アクセス向けですが、複数のAZにまたがって保管します。",
          "取り出す前に復元を待つため、すぐ読める条件に合いません。",
          "頻繁なアクセスを想定した複数AZのクラスです。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain4.html"
      },
      {
        "number": 89,
        "category": "請求・料金・サポート",
        "prompt": "社内から毎日1GBずつS3 Standardへ通常のインターネット経由でアップロードする。ダウンロードは行わない。保存料以外に、ファイルを細かく分けて送るほど増えやすい費用は？",
        "choices": [
          "利用者ごとのS3ログイン料金",
          "ファイルごとに確保する仮想マシン料金",
          "PUTリクエスト料金",
          "S3からインターネットへのデータ転送料"
        ],
        "correct": 2,
        "reasons": [
          "S3の通常の料金は、ログイン利用者の人数で決まりません。",
          "S3に直接保存するために自社のEC2を起動する必要はありません。",
          "1ファイルを1回のPUTで送る場合、同じ合計容量でもファイル数が増えればリクエスト数が増えます。",
          "今回の転送方向はS3へのアップロードです。利用者への配信は行っていません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain4.html"
      },
      {
        "number": 90,
        "category": "クラウドの概念",
        "prompt": "工場の制御システムは現地の専用機器との接続が欠かせない。今回は移さず、機器の更新時に改めて検討する。どの移行戦略か？",
        "choices": [
          "廃止（Retire）",
          "現状維持（Retain）",
          "再購入（Repurchase）",
          "そのまま移行（Rehost）"
        ],
        "correct": 1,
        "reasons": [
          "業務で引き続き使うため、利用をやめる廃止とは異なります。",
          "現行の環境で稼働させたまま、今回の移行対象から外します。",
          "別の製品やサービスに切り替える計画ではありません。",
          "構成を変えなくても、Rehostでは稼働場所を移します。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain1.html"
      },
      {
        "number": 91,
        "category": "クラウドの概念",
        "prompt": "自社で運用してきた勤怠ソフトをやめ、別会社のクラウド勤怠サービスを契約する。過去の打刻データは移すが、旧ソフト自体は移さない。業務の移行戦略は？",
        "choices": [
          "基盤の変更（Replatform）",
          "再設計（Refactor）",
          "再購入（Repurchase）",
          "現状維持（Retain）"
        ],
        "correct": 2,
        "reasons": [
          "同じアプリの基盤を調整するのではなく、製品自体が変わります。",
          "既存ソフトの設計を作り直す計画ではありません。",
          "同じ業務を別の製品に切り替える例です。データの引き継ぎは可能です。",
          "今後は旧ソフトを利用しません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain1.html"
      },
      {
        "number": 92,
        "category": "クラウドの概念",
        "prompt": "社内の仮想サーバーで動く会計アプリを、OSとアプリの構成を変えずに個別にAmazon EC2へ移す。どの戦略に当たる？",
        "choices": [
          "そのまま移行（Rehost）",
          "現状維持（Retain）",
          "再購入（Repurchase）",
          "再設計（Refactor）"
        ],
        "correct": 0,
        "reasons": [
          "個々のサーバーを大きく変更せずクラウドに移す、リフトアンドシフトの例です。",
          "元の社内環境に残すのではなく、EC2へ移しています。",
          "別の会計製品に乗り換えていません。",
          "アプリの構造を組み替えていません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain1.html"
      },
      {
        "number": 93,
        "category": "クラウドの概念",
        "prompt": "予約システムをAWSへ移す際、アプリの基本設計は維持し、自己管理のデータベースだけを同じエンジンのAmazon RDSに切り替える。どの戦略が最も近い？",
        "choices": [
          "再設計（Refactor）",
          "そのまま移行（Rehost）",
          "再購入（Repurchase）",
          "基盤の変更（Replatform）"
        ],
        "correct": 3,
        "reasons": [
          "アプリの構成を根本から見直す移行ではありません。",
          "データベースの管理方式を変更するため、サーバーをそのまま移す作業とは異なります。",
          "予約システム自体を別の製品に置き換えるわけではありません。",
          "既存の設計を生かしながら、基盤の一部をマネージドサービスに変更しています。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain1.html"
      },
      {
        "number": 94,
        "category": "請求・料金・サポート",
        "prompt": "月末の予算には余裕があるが、週末だけ画像処理の費用が普段の数倍に増えた。固定の予算額とは別に、過去の支出パターンから異常な増加を検出して通知したい。何を使う？",
        "choices": [
          "AWS Budgetsの実績通知",
          "AWS Pricing Calculator",
          "AWS Cost Anomaly Detection",
          "AWSの一括請求"
        ],
        "correct": 2,
        "reasons": [
          "決めた予算のしきい値と比べます。普段の変動から異常を学習する仕組みではありません。",
          "想定した構成の料金を見積もるためのツールです。",
          "機械学習で通常の支出パターンからのずれを検出します。請求データの処理後に評価するため、即時通知とは限りません。",
          "複数アカウントの請求をまとめる機能です。"
        ],
        "reference": "https://docs.aws.amazon.com/cost-management/latest/userguide/manage-ad.html"
      },
      {
        "number": 95,
        "category": "請求・料金・サポート",
        "prompt": "店舗別に運用するAWSアカウントがある。複数店舗を「東日本」「西日本」という社内区分にまとめ、同じ区分を費用分析で繰り返し使いたい。アカウントを移動せず、所属先をルールで定義できる機能は？",
        "choices": [
          "AWS Cost Categories",
          "AWS Budgets",
          "AWS Cost Anomaly Detection",
          "AWS Pricing Calculator"
        ],
        "correct": 0,
        "reasons": [
          "アカウントなどを条件に、会社独自の分類を費用データに適用できます。",
          "予算に対して支出を追跡します。店舗を分類する共通ルールを定義する機能ではありません。",
          "普段と異なる支出を検出する機能で、社内区分の作成は担いません。",
          "将来の構成案を見積もる機能で、実際の費用を再分類しません。"
        ],
        "reference": "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/create-cost-categories.html"
      },
      {
        "number": 96,
        "category": "請求・料金・サポート",
        "prompt": "月間予算は1,000ドル。現時点の実績は650ドルだが、月末の予測は1,100ドルになった。実績の額にかかわらず、月末の見込みが予算を超えた段階で知らせるAWS Budgetsの通知条件は？",
        "choices": [
          "実績が予算の100%を超える",
          "実績が予算の60%を超える",
          "予測が予算の120%を超える",
          "予測が予算の100%を超える"
        ],
        "correct": 3,
        "reasons": [
          "実績は65%なので、まだ通知の条件を満たしません。",
          "今は該当しますが、月末予測が予算内でも実績が600ドルを超えれば通知されます。",
          "予測は110%です。120%では予算を超える見込みでも通知が遅れます。",
          "予測額を予算と比較します。実績が650ドルでも、予測が1,000ドルを超えれば通知の対象です。"
        ],
        "reference": "https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html"
      },
      {
        "number": 97,
        "category": "請求・料金・サポート",
        "prompt": "EC2のリザーブドインスタンス（RI）を購入する。割引に加えて、指定した一つのアベイラビリティーゾーンで対象の実行容量も確保したい。選ぶ範囲は？",
        "choices": [
          "リージョン指定のRI",
          "ゾーン指定のRI",
          "Compute Savings Plans",
          "EC2スポットインスタンス"
        ],
        "correct": 1,
        "reasons": [
          "同じリージョン内で割引を適用できますが、容量の予約は含みません。",
          "指定したゾーンで条件に合う容量を予約でき、割引も受けられます。",
          "利用額の約束による割引で、特定ゾーンの容量は確保しません。",
          "余剰能力を利用するため、中断される場合があります。"
        ],
        "reference": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/reserved-instances-scope.html"
      },
      {
        "number": 98,
        "category": "請求・料金・サポート",
        "prompt": "リージョン指定のEC2 RIを持つ。対象のVMを同じリージョンの別のアベイラビリティーゾーンへ移した。他の適用条件は変わらない。割引はどうなる？",
        "choices": [
          "元のゾーンでしか適用されない",
          "移動先で別のRIを買うまで割引が止まる",
          "移動した時点で契約が解約される",
          "移動先でも適用される"
        ],
        "correct": 3,
        "reasons": [
          "特定ゾーンに限定されるのはゾーン指定のRIです。",
          "同一リージョン内のゾーン変更だけで買い直す必要はありません。",
          "実行場所の変更は購入した契約の解約ではありません。",
          "リージョン指定なら、同じリージョンのどのゾーンで使っても条件に合えば対象です。"
        ],
        "reference": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/reserved-instances-scope.html"
      },
      {
        "number": 99,
        "category": "請求・料金・サポート",
        "prompt": "今はEC2を使うが、来年は処理の一部をLambdaとFargateに移す。対象となる計算処理の支出は安定している。これらにまたがって適用できる割引契約は？",
        "choices": [
          "Compute Savings Plans",
          "EC2 Instance Savings Plans",
          "EC2のリージョン指定RI",
          "EC2のゾーン指定RI"
        ],
        "correct": 0,
        "reasons": [
          "対象のEC2、Fargate、Lambdaの利用を横断して適用できます。",
          "特定リージョンのEC2インスタンスファミリーが対象です。",
          "EC2向けのため、LambdaやFargateの料金には適用されません。",
          "特定ゾーンのEC2向けです。サービスをまたぐ割引にはなりません。"
        ],
        "reference": "https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html"
      },
      {
        "number": 100,
        "category": "請求・料金・サポート",
        "prompt": "複数の可用性ゾーンに保存したい1GBの写真を、年に数回だけ読み出す。読み出しにはミリ秒単位のアクセスが必要。どのストレージクラスが合う？",
        "choices": [
          "S3 One Zone-IA",
          "S3 Glacier Flexible Retrieval",
          "S3 Standard-IA",
          "S3 Glacier Deep Archive"
        ],
        "correct": 2,
        "reasons": [
          "低頻度向けですが、保存先は一つのゾーンです。",
          "取り出し処理が必要で、即時の読み取りに向きません。",
          "低頻度の読み取りに対応し、複数のゾーンに保存します。",
          "長期保管向けで、読み出すまでに時間がかかります。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html"
      },
      {
        "number": 101,
        "category": "請求・料金・サポート",
        "prompt": "公開から何日後に人気が落ちるか分からず、過去の大きな動画が再び頻繁に見られることもある。S3でアクセス状況に応じて階層を自動で行き来させたい。どれを選ぶ？",
        "choices": [
          "S3 Standardに固定する",
          "S3 Intelligent-Tiering",
          "作成後30日で一律にStandard-IAへ移す",
          "S3 One Zone-IAに固定する"
        ],
        "correct": 1,
        "reasons": [
          "頻繁に読めますが、利用が減っても自動で低頻度の階層に変わりません。",
          "アクセスの変化を監視して、自動で適した階層へ移します。",
          "経過日数で決まるため、再び人気になった動画を自動で戻す条件にはなりません。",
          "低頻度向けの保存先に固定され、頻度の変化で階層を行き来しません。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/intelligent-tiering-overview.html"
      },
      {
        "number": 102,
        "category": "請求・料金・サポート",
        "prompt": "取り出し料金のあるS3 Standard-IAへ移す案を検討中。保存量とリクエスト数を一定にしたとき、月々の取り出し料金を見積もるため追加で必要な情報は？",
        "choices": [
          "毎月読み出すデータの合計容量",
          "保存しているファイルの総数",
          "毎月新しく書き込む容量",
          "一番古いファイルの保存日数"
        ],
        "correct": 0,
        "reasons": [
          "取り出し料金は読み出したデータ量に応じます。同じ回数でもファイルの大きさで変わります。",
          "同じ数を保存していても、どれを何回取得するかで読み出し容量が変わります。",
          "書き込み量と読み出し量は別です。過去のファイルも読み出せます。",
          "保管期間と毎月の取り出し量は別です。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html"
      },
      {
        "number": 103,
        "category": "請求・料金・サポート",
        "prompt": "Savings Plansを契約した。約束した支出額に対し、実際に使えた分が何%かを確認し、余らせていないかを調べたい。どのレポートを見る？",
        "choices": [
          "Savings Plansのカバレッジレポート",
          "RIの使用率レポート",
          "Savings Plansの使用率レポート",
          "料金計算ツールの見積書"
        ],
        "correct": 2,
        "reasons": [
          "対象利用のうちどれだけを契約でカバーできたかを見ます。分母が異なります。",
          "リザーブドインスタンスの利用が対象で、Savings Plansの契約は対象外です。",
          "購入したコミットメントをどの程度使い切ったかを確認できます。",
          "構成案からの予想で、過去の契約消化実績は分かりません。"
        ],
        "reference": "https://docs.aws.amazon.com/savingsplans/latest/userguide/ce-sp-usingPR.html"
      },
      {
        "number": 104,
        "category": "請求・料金・サポート",
        "prompt": "先月のSavings Plans使用率は100%だった。さらに、対象利用額のうち契約でカバーされずに残った割合を知りたい。何を確認する？",
        "choices": [
          "使用率が100%なので未適用は0%とする",
          "契約の残り月数を12で割る",
          "予算に対する実績の割合を見る",
          "カバレッジを確認し、100%から引く"
        ],
        "correct": 3,
        "reasons": [
          "契約を使い切っても、契約額を超える利用があり得ます。",
          "契約期間の残りから先月の利用の内訳は分かりません。",
          "社内予算の消化率と割引が適用された範囲は別です。",
          "対象利用額のうち適用された割合の残りが、カバーされなかった割合です。"
        ],
        "reference": "https://docs.aws.amazon.com/savingsplans/latest/userguide/ce-sp-usingCR.html"
      },
      {
        "number": 105,
        "category": "請求・料金・サポート",
        "prompt": "1年分のRI料金を前払いした。支払月だけ費用が膨らむ表示を避け、契約期間に配分して月ごとのコストを比較したい。Cost Explorerで選ぶ表示は？",
        "choices": [
          "非ブレンドコストで支払月の請求額をそのまま表示",
          "償却コスト",
          "利用量を時間単位で表示",
          "翌月以降の予測コスト"
        ],
        "correct": 1,
        "reasons": [
          "前払い分が購入時に計上され、月をまたいだ配分になりません。",
          "前払いを対象期間に配分するため、利用月ごとの費用を比較しやすくなります。",
          "稼働時間は分かっても、前払いを配分した金額は出ません。",
          "今後の見込みを示す機能で、過去の前払いの見せ方とは別です。"
        ],
        "reference": "https://docs.aws.amazon.com/cost-management/latest/userguide/ce-advanced.html"
      },
      {
        "number": 106,
        "category": "請求・料金・サポート",
        "prompt": "あるアカウントのEC2の費用だけを調べたい。複数リージョンの金額を同じグラフで比較するには、Cost Explorerでどう設定する？",
        "choices": [
          "リージョンを一つに絞り、サービス別に分ける",
          "全アカウントのままEC2で絞り、月別合計だけを見る",
          "アカウントとEC2で絞り、リージョン別にグループ化する",
          "対象アカウントだけに絞り、全サービスを地域別に合算する"
        ],
        "correct": 2,
        "reasons": [
          "他のリージョンが除かれ、地域間で比較できません。",
          "他のアカウントが含まれ、地域の内訳も分かりません。",
          "対象を限定する条件と、比較する切り口を分けて設定します。",
          "EC2以外の費用が混ざります。"
        ],
        "reference": "https://docs.aws.amazon.com/cost-management/latest/userguide/ce-filtering.html"
      },
      {
        "number": 107,
        "category": "請求・料金・サポート",
        "prompt": "月間予算を超えたら、管理者が内容を確認して承認した場合だけ、準備済みの予算アクションを実行したい。AWS Budgetsの設定は？",
        "choices": [
          "予算アクションを手動承認にする",
          "予算アクションを自動実行にする",
          "予算の通知だけを作り、アクションを定義しない",
          "Cost Explorerのレポートを保存する"
        ],
        "correct": 0,
        "reasons": [
          "条件に達した後、実行するかを担当者が判断できます。",
          "条件を満たすと承認を待たずに実行されます。",
          "知らせることはできますが、承認して実行する対象がありません。",
          "分析条件の保存は予算アクションの承認設定ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-controls.html"
      },
      {
        "number": 108,
        "category": "請求・料金・サポート",
        "prompt": "数年稼働しているサイトで、構成案を入力せず、過去の利用傾向から来月の費用の見込みと予測区間を見たい。何を使う？",
        "choices": [
          "AWS Pricing Calculatorの新規見積もり",
          "当月の確定済み請求書",
          "AWS Cost Anomaly Detectionの異常通知",
          "AWS Cost Explorerの予測"
        ],
        "correct": 3,
        "reasons": [
          "想定する構成や使用量を入力して試算する用途です。",
          "請求済みの内訳を示し、将来の予測区間はありません。",
          "普段と異なる支出を検出する機能で、来月の見積もりが目的ではありません。",
          "過去の実績から将来の費用を予測します。予測区間は確定した請求額ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/cost-management/latest/userguide/ce-forecast.html"
      },
      {
        "number": 109,
        "category": "請求・料金・サポート",
        "prompt": "社内の運用画面から、AWSの障害イベントと影響を受ける自社リソースの一覧をプログラムで取得したい。対応するサポート契約はある。どのAPIを使う？",
        "choices": [
          "AWS Support APIの問い合わせ履歴取得",
          "AWS Health API",
          "Cost Explorer API",
          "Service Quotas API"
        ],
        "correct": 1,
        "reasons": [
          "サポートケースの履歴と、AWS側の障害イベントは別の情報です。",
          "イベントや影響を受けたリソースの情報を自社の仕組みに取り込めます。",
          "利用料金や使用量の分析が中心で、影響を受けたリソース一覧は取得できません。",
          "サービスの利用上限を確認するためのAPIです。"
        ],
        "reference": "https://docs.aws.amazon.com/health/latest/ug/health-api.html"
      },
      {
        "number": 110,
        "category": "請求・料金・サポート",
        "prompt": "AWS Marketplaceの販売者と自社専用の料金と使用許諾条件を交渉した。公開価格のまま購入せず、合意した条件を対象アカウントで確認する仕組みは？",
        "choices": [
          "公開製品ページにある標準オファー",
          "AWS Organizationsの一括請求",
          "コスト配分タグ",
          "プライベートオファー"
        ],
        "correct": 3,
        "reasons": [
          "一般向けの条件なので、個別交渉の結果とは限りません。",
          "請求をまとめる機能で、販売者と合意した使用許諾を提示する仕組みではありません。",
          "支出の分類に使う情報で、商品の購入条件は変更しません。",
          "販売者が対象の購入者に、一般公開されていない価格や契約条件を提示できます。"
        ],
        "reference": "https://docs.aws.amazon.com/marketplace/latest/buyerguide/buyer-private-offers.html"
      },
      {
        "number": 111,
        "category": "請求・料金・サポート",
        "prompt": "複数部門にまたがる移行プロジェクトで、AWS自身の専門チームと計画を立て、実装や人材育成も一緒に進めたい。相談先として最も合うのは？",
        "choices": [
          "AWS Professional Services",
          "AWS Trusted Advisor",
          "AWS re:Post",
          "AWS Prescriptive Guidance"
        ],
        "correct": 0,
        "reasons": [
          "顧客と連携してクラウド導入や移行を実行する専門サービスです。",
          "環境をチェックして推奨事項を示しますが、移行を一緒に実行するチームではありません。",
          "技術的な知識の共有に向きます。プロジェクトの実行を依頼する窓口とは異なります。",
          "移行の進め方を学べる資料です。自社の移行を担当する人員は含まれません。"
        ],
        "reference": "https://aws.amazon.com/professional-services/"
      },
      {
        "number": 112,
        "category": "請求・料金・サポート",
        "prompt": "AWSの基本サポートだけを使っている。深夜の本番トラブルでAWSの技術担当者に電話で相談できる体制を整えたい。計画時に確認すべきことは？",
        "choices": [
          "基本サポートの請求窓口が24時間使えることだけ",
          "AWS Healthの通知先の登録だけ",
          "24時間の技術サポートと電話対応を含むプランへの加入",
          "AWS re:Postの利用登録だけ"
        ],
        "correct": 2,
        "reasons": [
          "請求の問い合わせが可能でも、技術相談の電話対応は保証されません。",
          "イベントの通知を受け取れても、技術サポートの契約内容は変わりません。",
          "アカウントや請求の相談と、技術担当者への問い合わせは別です。必要な方法と時間帯を満たすプランを確認します。",
          "コミュニティへの質問は、技術担当者との電話対応の契約にはなりません。"
        ],
        "reference": "https://aws.amazon.com/premiumsupport/plans/"
      },
      {
        "number": 113,
        "category": "請求・料金・サポート",
        "prompt": "自社製の会計ソフトを開発し、複数の顧客へライセンスを販売するAWSパートナーを探している。この役割に最も合う呼び方は？",
        "choices": [
          "システムインテグレーター（SI）",
          "独立系ソフトウェアベンダー（ISV）",
          "マネージドサービスプロバイダー（MSP）",
          "販売代理店としてのリセラー"
        ],
        "correct": 1,
        "reasons": [
          "顧客に合わせて複数のシステムを組み合わせる役割です。ここでは製品を開発・販売する側を問うています。",
          "自社でソフトウェア製品を開発し、顧客に提供する役割を指します。",
          "継続的な運用管理を引き受ける役割が中心です。",
          "他社の製品を再販売する役割で、自社製品の開発元を指す言葉とは違います。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain4.html"
      },
      {
        "number": 114,
        "category": "セキュリティとコンプライアンス",
        "prompt": "月次点検で、一つのAWSアカウント内のIAMユーザーごとに、MFAの利用状況とアクセスキーの最終使用日をまとめて確認したい。どの資料が最も直接的ですか？",
        "choices": [
          "AWSの請求明細",
          "IAM認証情報レポート",
          "AWS Artifactの監査報告書",
          "AWS Healthのイベント一覧"
        ],
        "correct": 1,
        "reasons": [
          "利用料金の内訳が中心です。",
          "IAMユーザーごとにMFAやアクセスキーの利用状況を一覧で確認できます。",
          "AWS側の統制などを示す資料で、自社のユーザー別の一覧ではありません。",
          "サービスの障害や保守などを確認する情報です。"
        ],
        "reference": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_getting-report.html"
      },
      {
        "number": 115,
        "category": "セキュリティとコンプライアンス",
        "prompt": "同じAWSアカウント内で、あるIAMユーザーには資料の読み取りを許可しています。一方、その資料には同じユーザーによる同じ読み取りを明示的に拒否するリソースポリシーも適用されます。両方の条件に一致すると結果はどうなりますか？",
        "choices": [
          "ユーザー側の許可が優先される",
          "後で登録された設定が優先される",
          "読み取り操作に限って許可される",
          "明示的な拒否が優先される"
        ],
        "correct": 3,
        "reasons": [
          "ユーザーに付いた許可が常に最優先になるわけではありません。",
          "設定した時刻で優先順位は決まりません。",
          "読み取りでも対象の拒否が適用されます。",
          "同じ要求に該当する明示的な拒否があれば、許可があっても拒否されます。"
        ],
        "reference": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
      },
      {
        "number": 116,
        "category": "セキュリティとコンプライアンス",
        "prompt": "既存のIAMユーザー12人が同じ経理業務を担当します。担当替えのたびに個別のポリシーを付け直さず、所属を変えて共通の権限を管理したい。何を使いますか？",
        "choices": [
          "リソースのコスト配分タグ",
          "セキュリティグループ",
          "IAMユーザーグループ",
          "AWS Organizationsの組織単位（OU）"
        ],
        "correct": 2,
        "reasons": [
          "費用の分類だけでは担当者の権限は変わりません。",
          "ネットワーク通信を制御する機能です。",
          "グループに共通のポリシーを付け、利用者の所属で管理できます。",
          "OUはAWSアカウントをまとめる単位です。"
        ],
        "reference": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_groups.html"
      },
      {
        "number": 117,
        "category": "セキュリティとコンプライアンス",
        "prompt": "社内で定めた読み取り権限を複数のIAMロールに再利用します。権限の内容は自社で一元的に改訂したい。適切な種類は？",
        "choices": [
          "カスタマー管理ポリシー",
          "AWS管理ポリシー",
          "ロールごとのインラインポリシー",
          "IAMロールの信頼ポリシー"
        ],
        "correct": 0,
        "reasons": [
          "自社で編集でき、同じポリシーを複数のロールに付けられます。",
          "内容を更新するのはAWSです。",
          "各ロールに埋め込むため、改訂のたびに個別変更が必要です。",
          "誰がロールを引き受けられるかを決めます。"
        ],
        "reference": "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_managed-vs-inline.html"
      },
      {
        "number": 118,
        "category": "セキュリティとコンプライアンス",
        "prompt": "特定の一つのIAMロールだけに使う権限定義があります。ロールを削除したら、その定義自体も一緒に削除される形にしたい。どれを選びますか？",
        "choices": [
          "組織のサービスコントロールポリシー",
          "インラインポリシー",
          "カスタマー管理ポリシー",
          "AWS管理ポリシー"
        ],
        "correct": 1,
        "reasons": [
          "組織側で管理する権限の上限です。",
          "ロールに直接埋め込まれ、ロールと一緒に削除されます。",
          "独立した定義なのでロールとは別に管理します。",
          "AWSが管理する共有可能な定義です。"
        ],
        "reference": "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_managed-vs-inline.html"
      },
      {
        "number": 119,
        "category": "セキュリティとコンプライアンス",
        "prompt": "開発アカウントの担当者が、別の監査アカウントで報告書を読むロールを引き受けます。監査側で、そのロールを引き受けてよい相手を指定するのは？",
        "choices": [
          "ロールの権限ポリシー",
          "IAMのパスワードポリシー",
          "請求アラート",
          "ロールの信頼ポリシー"
        ],
        "correct": 3,
        "reasons": [
          "引き受けた後に実行できる操作を定めます。",
          "パスワードの要件を設定します。",
          "費用の通知であり、信頼関係は管理しません。",
          "信頼する相手を定義します。依頼元の権限も別途必要です。"
        ],
        "reference": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_aws-accounts.html"
      },
      {
        "number": 120,
        "category": "セキュリティとコンプライアンス",
        "prompt": "IAMロールに許可の境界（Permissions boundary）を設定しました。境界の中で読み取りが認められていますが、ほかに許可を与えるポリシーはありません。読み取れますか？",
        "choices": [
          "境界だけでは読み取れない",
          "境界に含まれる操作は全て実行できる",
          "最初の一回だけ実行できる",
          "境界を設定した本人だけ実行できる"
        ],
        "correct": 0,
        "reasons": [
          "境界は付与できる権限の上限です。権限を与える許可が別に必要です。",
          "上限の設定と権限の付与は異なります。",
          "初回だけ許可する機能ではありません。",
          "設定者に特別な実行権限は発生しません。"
        ],
        "reference": "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html"
      },
      {
        "number": 121,
        "category": "セキュリティとコンプライアンス",
        "prompt": "権限の棚卸しで、あるIAMロールがどのAWSサービスへのアクセスを最後に試みたかを調べ、見直し候補を絞ります。まず役立つ情報は？",
        "choices": [
          "AWSの月別請求額",
          "アカウントの連絡先一覧",
          "IAMの最終アクセス情報",
          "IAM認証情報レポート"
        ],
        "correct": 2,
        "reasons": [
          "費用だけではどのロールが使ったかは分かりません。",
          "連絡先は利用履歴を示しません。",
          "サービス別の利用状況を確認できます。試行には失敗も含まれるため、業務上の必要性も確認します。",
          "ユーザーの認証情報が中心で、ロールのサービス別履歴ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_last-accessed.html"
      },
      {
        "number": 122,
        "category": "セキュリティとコンプライアンス",
        "prompt": "社内の従業員がロールを引き受けて一時的な認証情報で作業しています。長期アクセスキーとの違いとして正しいものは？",
        "choices": [
          "使えるAWSサービスは一つだけ",
          "一度のリクエストで必ず失効する",
          "ロールの権限に関係なく管理者になる",
          "有効期限があり、期限後は新しい認証情報が必要"
        ],
        "correct": 3,
        "reasons": [
          "対象サービスは権限によって変わります。",
          "有効期間内なら複数回の操作に利用できます。",
          "実行できる操作は与えられた権限の範囲です。",
          "一時的な認証情報は期限付きで発行されます。"
        ],
        "reference": "https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction_identity-management.html"
      },
      {
        "number": 123,
        "category": "セキュリティとコンプライアンス",
        "prompt": "Amazon RDSを利用します。業務担当者にDBインスタンスの設定を変更する権限を与えるかどうかを決めるのは誰ですか？",
        "choices": [
          "AWSの請求処理担当者",
          "利用企業の権限管理者",
          "AWSの施設管理担当者",
          "AWSの物理サーバー保守担当者"
        ],
        "correct": 1,
        "reasons": [
          "請求処理では業務権限を決定しません。",
          "利用企業がIAMポリシーで自社のRDSリソースの管理権限を設定します。",
          "データセンターの管理と業務上の権限付与は別です。",
          "物理機器の保守に社内担当者の選定は含まれません。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.html"
      },
      {
        "number": 124,
        "category": "セキュリティとコンプライアンス",
        "prompt": "Amazon S3にアップロードする前に、自社アプリ内でファイルを暗号化したい。データが端末を離れる時点ですでに暗号文であることが要件です。何を選びますか？",
        "choices": [
          "クライアント側の暗号化",
          "S3のサーバー側の暗号化だけ",
          "S3バージョニングだけ",
          "オブジェクトのタグ付けだけ"
        ],
        "correct": 0,
        "reasons": [
          "送信する前にアプリ側で内容を暗号化します。",
          "S3がデータを受け取ってから保管時に暗号化します。",
          "旧版を残すための機能です。",
          "属性を追加しても内容は暗号化されません。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingEncryption.html"
      },
      {
        "number": 125,
        "category": "セキュリティとコンプライアンス",
        "prompt": "同じファイル名で毎週S3に在庫表を保存します。誤って上書きしても、同じバケットから前の版を取り出したい。事前に有効にする機能は？",
        "choices": [
          "S3のアクセスログだけ",
          "ストレージクラスの変更",
          "S3バージョニング",
          "サーバー側の暗号化"
        ],
        "correct": 2,
        "reasons": [
          "アクセスの記録からファイルの中身は復元できません。",
          "保存先の料金や取り出し特性を変えても履歴は作られません。",
          "同じキーに複数のバージョンを残せます。旧版を削除する設定にも注意します。",
          "暗号化だけでは前の内容は残りません。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html"
      },
      {
        "number": 126,
        "category": "セキュリティとコンプライアンス",
        "prompt": "昨日、東京リージョンで行われた管理操作を調べます。CloudTrailの証跡を独自に作成していません。標準のイベント履歴で確認できる範囲は？",
        "choices": [
          "証跡作成後の操作だけ",
          "選んだリージョンの直近90日間の管理イベント",
          "全リージョンの全操作を無期限",
          "直近90日間のS3ファイルの中身"
        ],
        "correct": 1,
        "reasons": [
          "標準のイベント履歴には独自の証跡作成は不要です。",
          "イベント履歴はリージョンごとに直近90日間の管理イベントを確認できます。",
          "期間とイベントの種類に制限があります。",
          "操作記録はファイルのバックアップとは異なります。"
        ],
        "reference": "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html"
      },
      {
        "number": 127,
        "category": "セキュリティとコンプライアンス",
        "prompt": "CloudTrailで、IAMロールの作成やVPCの構成変更など、AWSリソースを管理する操作をまとめて分類すると？",
        "choices": [
          "管理イベント",
          "データイベント",
          "請求明細",
          "アプリケーションの例外ログ"
        ],
        "correct": 0,
        "reasons": [
          "リソースを作成・設定する管理操作に該当します。",
          "オブジェクトの読み取りなど、データに対する操作が代表例です。",
          "請求明細は費用を示します。",
          "アプリ内のエラーを記録するものです。"
        ],
        "reference": "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-management-events-with-cloudtrail.html"
      },
      {
        "number": 128,
        "category": "セキュリティとコンプライアンス",
        "prompt": "監査で、指定したS3バケット内のオブジェクトに対するGetObject操作を今後記録したい。CloudTrailで追加の記録対象にするものは？",
        "choices": [
          "AWS Configの構成履歴だけ",
          "月別の利用料金だけ",
          "S3オブジェクトのデータイベント",
          "管理イベントだけ"
        ],
        "correct": 2,
        "reasons": [
          "構成の変化だけでは個々の読み取りを追えません。",
          "金額では個別の操作を特定できません。",
          "オブジェクトの取得はデータ操作です。データイベントの記録には追加料金がかかる場合があります。",
          "バケットの設定変更とオブジェクト取得は別の種類です。"
        ],
        "reference": "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html"
      },
      {
        "number": 129,
        "category": "セキュリティとコンプライアンス",
        "prompt": "社内で権限を持つ担当者が、AWSとの対象の契約を確認し、受諾状況を管理します。AWS Artifactのどの機能を開きますか？",
        "choices": [
          "Reports",
          "AWS Configルール",
          "IAMアクセスアドバイザー",
          "Agreements"
        ],
        "correct": 3,
        "reasons": [
          "AWS側の監査報告書などを取得する機能です。",
          "リソース設定が基準に合うかを評価します。",
          "権限の利用状況を確認します。",
          "対象の契約内容や受諾状況を管理できます。"
        ],
        "reference": "https://docs.aws.amazon.com/artifact/latest/ug/managing-agreements.html"
      },
      {
        "number": 130,
        "category": "セキュリティとコンプライアンス",
        "prompt": "同じサブネット内に、Web用と集計用のEC2インスタンスがあります。役割ごとに異なる通信許可をインスタンスのネットワークインターフェイスに関連付けたい。何を使いますか？",
        "choices": [
          "IAMユーザーグループ",
          "セキュリティグループ",
          "サブネットのネットワークACLだけ",
          "ルートテーブルだけ"
        ],
        "correct": 1,
        "reasons": [
          "利用者のAWS操作権限をまとめる機能です。",
          "リソースごとに異なる通信許可を割り当てられます。",
          "同じサブネット内の対象に共通して適用されます。",
          "通信の経路を決める設定です。"
        ],
        "reference": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html"
      },
      {
        "number": 131,
        "category": "セキュリティとコンプライアンス",
        "prompt": "VPC内で、サブネット境界に共通の通信ルールを置き、許可と拒否を明示的に区別します。どの機能が該当しますか？",
        "choices": [
          "インターネットゲートウェイ",
          "VPCのタグ",
          "ネットワークACL",
          "セキュリティグループ"
        ],
        "correct": 2,
        "reasons": [
          "インターネットとの接続を担います。",
          "管理用の属性で、通信を制御しません。",
          "サブネットに関連付け、許可と拒否のルールを設定できます。",
          "リソース側で許可する通信を指定する仕組みです。"
        ],
        "reference": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html"
      },
      {
        "number": 132,
        "category": "セキュリティとコンプライアンス",
        "prompt": "AWS KMSで、暗号鍵の利用者を自社のキーポリシーで指定し、鍵のライフサイクルも自社で管理します。適する種類は？",
        "choices": [
          "AWSマネージドキー",
          "AWS所有キー",
          "IAMアクセスキー",
          "カスタマーマネージドキー"
        ],
        "correct": 3,
        "reasons": [
          "AWSサービスが管理し、自社ではキーポリシーを変更できません。",
          "AWSが所有し、利用者は直接管理しません。",
          "AWSへのリクエストに使う認証情報です。",
          "利用企業が作成し、権限や有効状態などを管理できます。"
        ],
        "reference": "https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html"
      },
      {
        "number": 133,
        "category": "クラウド技術とサービス",
        "prompt": "CloudFormationで既存の環境を更新します。実行前に、どのリソースが追加・変更・削除される予定かを一覧で確認したい。何を作成しますか？",
        "choices": [
          "変更セット",
          "新しい請求予算",
          "CloudTrailのイベント履歴",
          "S3のライフサイクルルール"
        ],
        "correct": 0,
        "reasons": [
          "更新案と現在のスタックの差を事前に確認できます。更新の成功を保証するものではありません。",
          "費用を監視するための設定です。",
          "過去の操作記録で、更新案の比較ではありません。",
          "オブジェクトの保管や削除を管理します。"
        ],
        "reference": "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html"
      },
      {
        "number": 134,
        "category": "クラウド技術とサービス",
        "prompt": "全国の店舗の売上履歴を集め、数年分の明細をSQLで集計したい。分析専用のデータウェアハウスを提供するサービスはどれですか？",
        "choices": [
          "Amazon EBS",
          "Amazon Redshift",
          "Amazon QuickSight",
          "Amazon ElastiCache"
        ],
        "correct": 1,
        "reasons": [
          "EBSは仮想サーバーに接続するブロックストレージです。",
          "Redshiftは大量の履歴データをSQLで分析できるデータウェアハウスです。",
          "QuickSightは集計結果の可視化やダッシュボード作成に使います。",
          "ElastiCacheは頻繁に使うデータをメモリに置いて応答を速めます。"
        ],
        "reference": "https://docs.aws.amazon.com/redshift/latest/mgmt/welcome.html"
      },
      {
        "number": 135,
        "category": "クラウド技術とサービス",
        "prompt": "配送車の位置情報を連続して取り込み、地図表示と遅延集計のアプリがそれぞれ独立して同じ記録を読み直せるようにしたい。保持期間内のストリームを再読できるサービスはどれですか？",
        "choices": [
          "Amazon SNS",
          "Amazon SQS 標準キュー",
          "Amazon EFS",
          "Amazon Kinesis Data Streams"
        ],
        "correct": 3,
        "reasons": [
          "SNSの標準トピックは通知を配信します。各アプリが過去の位置から読み直すストリームではありません。",
          "同じキューでは処理済みのメッセージを削除すると別のアプリは再読できません。",
          "EFSは共有ファイルを保存します。ストリームの読み取り位置は自前で管理する必要があります。",
          "Kinesis Data Streamsではアプリごとに読み取り位置を決め、保持期間内の記録を再処理できます。"
        ],
        "reference": "https://docs.aws.amazon.com/streams/latest/dev/introduction.html"
      },
      {
        "number": 136,
        "category": "クラウド技術とサービス",
        "prompt": "社内のKubernetes用の設定ファイルを活用してアプリを移す。クラスタの制御部分の運用をAWSに任せたい。どれを選びますか？",
        "choices": [
          "Amazon ECR",
          "Amazon EC2単体",
          "Amazon EKS",
          "Amazon ECS"
        ],
        "correct": 2,
        "reasons": [
          "コンテナイメージの保管場所です。",
          "仮想マシン上で制御部分を自分で管理する必要があります。",
          "Kubernetesの制御部分をAWSが運用するので、既存の設定を活用できます。",
          "コンテナを管理しますが、Kubernetesとは異なる仕組みです。"
        ],
        "reference": "https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html"
      },
      {
        "number": 137,
        "category": "クラウド技術とサービス",
        "prompt": "S3に写真が届くたびに数秒だけ縮小処理をする。サーバーを用意せず、通知から直接コードを動かせるのはどれですか？",
        "choices": [
          "AWS Lambda",
          "Amazon SNS",
          "Amazon SQS",
          "Amazon EBS"
        ],
        "correct": 0,
        "reasons": [
          "S3のイベントで関数を起動し、画像を加工できます。",
          "通知を配信しますが、画像加工のコードは実行しません。",
          "処理待ちのメッセージを保持します。別に処理役が必要です。",
          "仮想マシンに取り付ける記憶領域です。"
        ],
        "reference": "https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html"
      },
      {
        "number": 138,
        "category": "クラウド技術とサービス",
        "prompt": "店舗のデータベースをAWSに移す。初回のデータコピー中にも注文が入るため、切り替え前まで更新分も複製したい。どれが適していますか？",
        "choices": [
          "AWS DataSync",
          "AWS DMS",
          "AWS Backup",
          "Amazon EFS"
        ],
        "correct": 1,
        "reasons": [
          "ファイルやオブジェクトを転送します。データベースの変更履歴の処理には向きません。",
          "対応するデータベースで初回移行と変更データの継続的な複製を組み合わせられます。",
          "復元用のコピーを管理します。移行先に更新を反映し続ける用途とは異なります。",
          "共有ファイルを保存します。注文の更新を追跡しません。"
        ],
        "reference": "https://docs.aws.amazon.com/dms/latest/userguide/Welcome.html"
      },
      {
        "number": 139,
        "category": "クラウド技術とサービス",
        "prompt": "社内のWindows共有フォルダーを移す。SMBとActive Directoryによるアクセス管理を維持し、Windowsファイルサーバーの管理はAWSに任せたい。どれを使いますか？",
        "choices": [
          "Amazon EFS",
          "Amazon EBS",
          "Amazon S3単体",
          "Amazon FSx for Windows File Server"
        ],
        "correct": 3,
        "reasons": [
          "NFSを利用する共有ファイルシステムです。",
          "ブロックストレージのため、共有サーバーは別途必要です。",
          "オブジェクトを格納します。単体ではSMBの共有先になりません。",
          "Windowsの共有機能を提供し、SMBとActive Directoryに対応します。"
        ],
        "reference": "https://docs.aws.amazon.com/fsx/latest/WindowsGuide/what-is.html"
      },
      {
        "number": 140,
        "category": "クラウド技術とサービス",
        "prompt": "工場の機器はNFSでしかファイルを書き出せない。保存先をS3にして、よく読むデータを工場内にキャッシュしたい。どれが適していますか？",
        "choices": [
          "Amazon S3 File Gateway",
          "AWS Direct Connect",
          "Amazon CloudFront",
          "Amazon EFS"
        ],
        "correct": 0,
        "reasons": [
          "工場側でNFS共有を提供し、データをS3に保存してローカルにもキャッシュできます。",
          "専用の接続経路を提供します。ファイルをS3のオブジェクトに変換しません。",
          "利用者の近くでコンテンツを配信します。NFSの書き込み先にはなりません。",
          "NFSには対応しますが、保存したファイルがそのままS3のオブジェクトになるわけではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/filegateway/latest/files3/what-is-file-s3.html"
      },
      {
        "number": 141,
        "category": "クラウド技術とサービス",
        "prompt": "各支店のCSVを毎晩集め、列の型をそろえて分析用に変換する。サーバー管理なしでデータ統合ジョブを実行し、表の定義もカタログで管理できるのはどれですか？",
        "choices": [
          "Amazon Kinesis Data Streams",
          "Amazon CloudWatch",
          "AWS Glue",
          "Amazon Athena"
        ],
        "correct": 2,
        "reasons": [
          "連続する記録の取り込みに使います。表定義の管理は別に必要です。",
          "メトリクスやログを使ってシステムを監視します。",
          "データの抽出・変換・読み込みを実行でき、Data Catalogも提供します。",
          "SQLでデータを調べるサービスです。外部のGlueカタログを利用できます。"
        ],
        "reference": "https://docs.aws.amazon.com/glue/latest/dg/what-is-glue.html"
      },
      {
        "number": 142,
        "category": "クラウド技術とサービス",
        "prompt": "予約窓口で「金曜に泊まりたい」と話すと、宿泊予約の意図を判断し、不足する人数を聞き返すボットを作りたい。対話を組み立てるのはどれですか？",
        "choices": [
          "Amazon Transcribe",
          "Amazon Polly",
          "Amazon Translate",
          "Amazon Lex"
        ],
        "correct": 3,
        "reasons": [
          "音声を文字に変換しますが、予約に必要な項目を順に聞く役割は持ちません。",
          "文章を音声で読み上げます。",
          "ある言語の文章を別の言語に翻訳します。",
          "利用者の意図を特定し、必要な情報を対話で集められます。"
        ],
        "reference": "https://docs.aws.amazon.com/lexv2/latest/dg/what-is.html"
      },
      {
        "number": 143,
        "category": "クラウド技術とサービス",
        "prompt": "複数の業務アプリのイベントを共通のバスに集約し、種類に応じたルールで処理先を変えたい。どれを選びますか？",
        "choices": [
          "Amazon ECR",
          "Amazon EventBridge",
          "Amazon SQS",
          "Amazon SES"
        ],
        "correct": 1,
        "reasons": [
          "コンテナイメージを保存します。",
          "イベントバス上で内容に合うルールを評価し、対応する処理先に送れます。",
          "受け取り手が処理するまでメッセージを保持するキューです。",
          "メールの送受信に使います。"
        ],
        "reference": "https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-what-is.html"
      },
      {
        "number": 144,
        "category": "クラウド技術とサービス",
        "prompt": "電話窓口をクラウド化する。音声案内のあと、問い合わせの種類に応じて空いている担当者に通話を割り当てたい。どれを使いますか？",
        "choices": [
          "Amazon Connect",
          "Amazon Polly",
          "Amazon Transcribe",
          "Amazon SNS"
        ],
        "correct": 0,
        "reasons": [
          "コンタクトセンターで通話の流れや担当者への振り分けを管理できます。",
          "合成音声を作れますが、通話を担当者に割り当てません。",
          "話した内容の文字起こしに使います。",
          "購読先への通知に使います。通話の待ち行列を管理しません。"
        ],
        "reference": "https://docs.aws.amazon.com/connect/latest/adminguide/what-is-amazon-connect.html"
      },
      {
        "number": 145,
        "category": "クラウド技術とサービス",
        "prompt": "通販サイトから注文ごとに明細を差し込んだ確認メールを送りたい。既存のメールソフトが使うSMTPで送信でき、宛先不明による不達も把握できるのはどれですか？",
        "choices": [
          "Amazon SQS",
          "Amazon Route 53",
          "Amazon SES",
          "Amazon SNS"
        ],
        "correct": 2,
        "reasons": [
          "注文処理を順番待ちにできますが、メールは送信しません。",
          "メールの配送先を示すDNSレコードを管理できますが、送信は行いません。",
          "SMTPでメールを送信でき、不達や苦情の通知も受け取れます。",
          "購読者への通知はできますが、注文メール用のSMTPサーバーを提供しません。"
        ],
        "reference": "https://docs.aws.amazon.com/ses/latest/dg/Welcome.html"
      },
      {
        "number": 146,
        "category": "クラウド技術とサービス",
        "prompt": "開発チームはソースコードをコンパイルし、自動テストを実行して配布ファイルを作りたい。ビルド用サーバーを管理せずにこの処理を実行するサービスはどれですか？",
        "choices": [
          "AWS CloudTrail",
          "AWS CodeBuild",
          "AWS CodePipeline",
          "Amazon ECR"
        ],
        "correct": 1,
        "reasons": [
          "AWSの操作履歴を記録します。",
          "ビルド環境を用意し、コンパイルやテストを実行して成果物を作ります。",
          "各工程をつなぐ役割です。コンパイルはビルドサービスなどに任せます。",
          "完成したコンテナイメージの保管に使います。"
        ],
        "reference": "https://docs.aws.amazon.com/codebuild/latest/userguide/welcome.html"
      },
      {
        "number": 147,
        "category": "クラウド技術とサービス",
        "prompt": "コードの変更を受け取ったら、ビルド、検証環境への反映、人の承認、本番反映の順に進めたい。各工程をつなぎ、承認を待つ役割はどれですか？",
        "choices": [
          "AWS CodePipeline",
          "AWS CodeBuild",
          "Amazon CloudWatch",
          "Amazon ECR"
        ],
        "correct": 0,
        "reasons": [
          "リリース工程をステージとして定義し、途中に手動承認を置けます。",
          "コードをビルドする一工程を担います。",
          "メトリクスやログを監視します。工程全体の進行管理は行いません。",
          "コンテナイメージを管理します。リリースの承認を待つ機能ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome.html"
      },
      {
        "number": 148,
        "category": "クラウド技術とサービス",
        "prompt": "注文画面が時々遅くなる。計測済みの一件のリクエストを追い、在庫照会と配送見積もりのどちらで時間がかかったかをトレースで見たい。どれを使いますか？",
        "choices": [
          "AWS Config",
          "AWS Health Dashboard",
          "AWS X-Ray",
          "AWS CloudTrail"
        ],
        "correct": 2,
        "reasons": [
          "リソースの設定や変更履歴を調べます。",
          "AWS側の障害やメンテナンス情報を確認します。",
          "複数のサービスにまたがる処理を追跡し、各区間の所要時間を確認できます。",
          "AWSの操作記録から誰が何をしたかを調べます。"
        ],
        "reference": "https://docs.aws.amazon.com/xray/latest/devguide/aws-xray.html"
      },
      {
        "number": 149,
        "category": "クラウド技術とサービス",
        "prompt": "社員が出社日と在宅日で端末を変えても、自分専用の同じ仮想デスクトップに戻れるようにしたい。どれを選びますか？",
        "choices": [
          "Amazon WorkSpaces Secure Browser",
          "AWS CloudShell",
          "Amazon S3",
          "Amazon WorkSpaces Personal"
        ],
        "correct": 3,
        "reasons": [
          "ブラウザーでの業務向けで、個人用のデスクトップ全体は提供しません。",
          "AWSの操作に使うブラウザー上のシェルです。",
          "ファイルを保存できますが、デスクトップ環境は提供しません。",
          "利用者ごとに永続的なデスクトップ環境を割り当てられます。"
        ],
        "reference": "https://docs.aws.amazon.com/workspaces/latest/adminguide/amazon-workspaces.html"
      },
      {
        "number": 150,
        "category": "クラウド技術とサービス",
        "prompt": "各店舗の温度センサーがMQTTで値を配信する。機器の接続を受け付け、トピックを購読したアプリへメッセージを届けるマネージドサービスはどれですか？",
        "choices": [
          "AWS Glue",
          "AWS IoT Core",
          "Amazon S3",
          "Amazon Route 53"
        ],
        "correct": 1,
        "reasons": [
          "収集後のデータ整形に使えますが、機器の接続を仲介しません。",
          "メッセージブローカーがMQTTで機器とアプリの通信を仲介します。",
          "記録の保管先にはなりますが、MQTTの購読を管理しません。",
          "ドメイン名に対応する接続先を案内します。"
        ],
        "reference": "https://docs.aws.amazon.com/iot/latest/developerguide/what-is-aws-iot.html"
      },
      {
        "number": 151,
        "category": "クラウド技術とサービス",
        "prompt": "昼休みに予約が集中する。EC2の平均CPU使用率を目標に近づけるため、稼働台数を自動で増減させたい。どれが台数を調整しますか？",
        "choices": [
          "Amazon CloudWatchのダッシュボード",
          "Amazon CloudFront",
          "Amazon EC2 Auto Scaling",
          "Elastic Load Balancing"
        ],
        "correct": 2,
        "reasons": [
          "負荷を可視化しますが、画面自体が台数を変更するわけではありません。",
          "コンテンツ配信を効率化します。EC2の台数は管理しません。",
          "ターゲット追跡ポリシーで指標に応じてグループの台数を増減できます。",
          "稼働中の処理先へリクエストを分散します。"
        ],
        "reference": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html"
      },
      {
        "number": 152,
        "category": "クラウド技術とサービス",
        "prompt": "支店のネットワークとVPCを、今あるインターネット回線で結びたい。社員ごとの接続操作を必要とせず、拠点のルーターとの間に暗号化されたトンネルを作るのはどれですか？",
        "choices": [
          "AWS Client VPN",
          "AWS Direct Connect",
          "VPCピアリング",
          "AWS Site-to-Site VPN"
        ],
        "correct": 3,
        "reasons": [
          "個々の利用者の端末から接続する方式です。",
          "専用のネットワーク接続を用意する方式です。",
          "二つのVPCを接続します。支店のルーターはVPCではありません。",
          "支店側の機器とAWSの間をIPsecで接続できます。"
        ],
        "reference": "https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html"
      },
      {
        "number": 153,
        "category": "クラウド技術とサービス",
        "prompt": "既存のPythonアプリからS3内のファイル一覧を取得し、その結果をプログラム内で使いたい。別のコマンドを起動せず、Pythonのライブラリとして直接呼び出すのはどれですか？",
        "choices": [
          "AWS SDK for Python（Boto3）",
          "AWS CLI",
          "AWSマネジメントコンソール",
          "AWS CloudFormation"
        ],
        "correct": 0,
        "reasons": [
          "Pythonのメソッドを使ってAWSのAPIを呼び出し、戻り値を処理できます。",
          "コマンドとしてAWSを操作するツールです。",
          "ブラウザーで人が操作する画面です。",
          "テンプレートを使ってリソースの構成を管理します。"
        ],
        "reference": "https://docs.aws.amazon.com/boto3/latest/guide/quickstart.html"
      }
    ]
  }
};
