window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "Google Cloudでのデータ変革",
        "prompt": "全国の書店が5年分の販売明細を集め、SQLで地域別の売れ筋を分析します。分析用のサーバー管理をせずに、大量の明細を集計するデータウェアハウスとして使うサービスは？",
        "choices": [
          "Cloud Storage",
          "Cloud SQL",
          "BigQuery",
          "Looker Studio"
        ],
        "correct": 2,
        "reasons": [
          "元のファイルの保管には適しますが、単独ではSQLで集計するデータウェアハウスにはなりません。",
          "日々の受注処理などを支えるリレーショナルデータベースです。大規模分析向けのサーバーレスデータウェアハウスとは用途が異なります。",
          "サーバーを自分で管理せず、大規模な販売明細にSQLで集計をかけられます。",
          "集計結果の可視化には使えますが、分析データを格納するデータウェアハウスではありません。"
        ],
        "reference": "https://cloud.google.com/bigquery/docs/introduction"
      },
      {
        "number": 2,
        "category": "クラウドによるデジタル変革",
        "prompt": "母の日だけ注文が急増する花店が、繁忙期以外の余剰設備を減らしたいと考えています。クラウドの伸縮性を活かす計画は？",
        "choices": [
          "注文量に合わせて処理能力を増やし、落ち着いたら減らす",
          "年間を通して最大規模を確保する",
          "一年分の平均に固定する",
          "注文履歴を毎日別の場所へ複製する"
        ],
        "correct": 0,
        "reasons": [
          "需要に応じて規模を変え、閑散期の余剰を抑えられます。",
          "ピークには対応できますが閑散期も余ります。",
          "ピーク時に処理が追いつかない可能性があります。",
          "複製はデータ保護に役立ちますが処理能力は変わりません。"
        ],
        "reference": "https://cloud.google.com/learn/what-is-cloud-computing"
      },
      {
        "number": 3,
        "category": "クラウドによるデジタル変革",
        "prompt": "工場内の設備制御は自社のサーバーに残し、そこから集めた稼働データをGoogle Cloudで分析します。連携した環境全体の呼び方は？",
        "choices": [
          "パブリッククラウドのみ",
          "オンプレミスのみ",
          "複数のパブリッククラウドだけを使う構成",
          "ハイブリッドクラウド"
        ],
        "correct": 3,
        "reasons": [
          "工場側の設備が含まれません。",
          "クラウドでの分析を説明できません。",
          "利用するパブリッククラウドは1社です。",
          "自社環境とクラウドを組み合わせて運用しています。"
        ],
        "reference": "https://cloud.google.com/architecture/hybrid-multicloud"
      },
      {
        "number": 4,
        "category": "クラウドによるデジタル変革",
        "prompt": "小規模な会社が、完成したメールサービスをブラウザーから使います。自社でメールアプリを開発せず、サーバーのOSも管理しません。どの提供形態ですか？",
        "choices": [
          "IaaS",
          "SaaS",
          "PaaS",
          "サーバーの自社購入"
        ],
        "correct": 1,
        "reasons": [
          "仮想マシンなどの基盤を借りる形態です。",
          "利用者は提供済みのアプリを使えます。",
          "アプリを開発・実行する基盤の提供です。",
          "自社購入では機器の保守が必要です。"
        ],
        "reference": "https://cloud.google.com/learn/paas-vs-iaas-vs-saas"
      },
      {
        "number": 5,
        "category": "Google Cloudでのデータ変革",
        "prompt": "出版社が表紙の原稿画像と紹介動画を、ファイルごとに個別に保存して読み出します。共有ディスクをマウントせず、オブジェクトとして保管するサービスは？",
        "choices": [
          "BigQuery",
          "Cloud SQL",
          "Cloud Storage",
          "Cloud Monitoring"
        ],
        "correct": 2,
        "reasons": [
          "分析用のデータウェアハウスです。",
          "表と行を中心に扱うリレーショナルDBです。",
          "バケット内に画像や動画をオブジェクトとして保存できます。",
          "システムの状態を監視するサービスです。"
        ],
        "reference": "https://cloud.google.com/storage/docs/introduction"
      },
      {
        "number": 6,
        "category": "Google Cloudでのデータ変革",
        "prompt": "予約システムの既存のPostgreSQLを維持しながら、データベースのバックアップや保守作業の負担を減らしたい。Google Cloudのマネージドサービスは？",
        "choices": [
          "Cloud SQL for PostgreSQL",
          "Cloud Storage",
          "Firestore",
          "BigQuery"
        ],
        "correct": 0,
        "reasons": [
          "PostgreSQLを利用でき、自動バックアップなどの管理機能があります。",
          "ファイルの保管先でありPostgreSQLを実行しません。",
          "ドキュメント型データベースでデータモデルが異なります。",
          "大量データの分析向けでPostgreSQLの移行先という条件に合いません。"
        ],
        "reference": "https://cloud.google.com/sql/docs/introduction"
      },
      {
        "number": 7,
        "category": "AIの活用",
        "prompt": "販売分析チームはSQLに慣れています。BigQueryにある売上履歴を使い、SQLで需要予測モデルの作成と予測を行いたい。何を使いますか？",
        "choices": [
          "Cloud Translation",
          "BigQuery ML",
          "Cloud Logging",
          "Cloud SQLのバックアップ"
        ],
        "correct": 1,
        "reasons": [
          "文章を翻訳するサービスです。",
          "BigQuery上でSQLを使って機械学習モデルを作成し予測できます。",
          "実行記録を収集・検索する仕組みです。",
          "データを復旧するための機能です。"
        ],
        "reference": "https://cloud.google.com/bigquery/docs/bqml-introduction"
      },
      {
        "number": 8,
        "category": "AIの活用",
        "prompt": "書店が撮影した棚札の写真から印字された商品コードを文字列にします。独自モデルを学習させず、文字の読み取りだけを行うには？",
        "choices": [
          "Natural Language API",
          "Text-to-Speech",
          "Cloud Translation",
          "Vision APIのOCR"
        ],
        "correct": 3,
        "reasons": [
          "既に文字になった文章の分析に使います。",
          "文字から音声を作ります。",
          "言語間の翻訳が目的です。",
          "画像に写る文字を検出しテキストとして抽出できます。"
        ],
        "reference": "https://cloud.google.com/vision/docs/ocr"
      },
      {
        "number": 9,
        "category": "AIの活用",
        "prompt": "利用許可を得た会議の録音から、同じ言語で検索できる議事録の原稿を作ります。最初の音声の文字起こしに使うのは？",
        "choices": [
          "Cloud Translation",
          "Text-to-Speech",
          "Speech-to-Text",
          "Vision API"
        ],
        "correct": 2,
        "reasons": [
          "翻訳は言語を変える処理です。",
          "音声と文字の変換方向が逆です。",
          "音声を認識して文章に変換します。",
          "画像の内容を解析するサービスです。"
        ],
        "reference": "https://cloud.google.com/speech-to-text/docs/overview"
      },
      {
        "number": 10,
        "category": "インフラとアプリのモダナイゼーション",
        "prompt": "既存の会計ソフトは指定のOS上で動き、運用担当がゲストOSを直接管理する必要があります。アプリを作り直さずに移す基盤は？",
        "choices": [
          "Cloud Run",
          "Compute Engineの仮想マシン",
          "BigQuery",
          "Cloud Storage"
        ],
        "correct": 1,
        "reasons": [
          "コンテナの実行基盤でホストOSの管理は任せます。",
          "仮想マシンのOSとアプリを自社で管理できます。",
          "分析処理用で会計ソフトを導入する仮想マシンではありません。",
          "データの保管先でアプリは実行しません。"
        ],
        "reference": "https://cloud.google.com/compute/docs/overview"
      },
      {
        "number": 11,
        "category": "インフラとアプリのモダナイゼーション",
        "prompt": "イベントの受付APIをコンテナで用意しました。Kubernetesの管理をせず、リクエストがない時間は最小インスタンス数を0にできる実行サービスは？",
        "choices": [
          "Cloud Run",
          "Cloud SQL",
          "Cloud Storage",
          "Cloud DNS"
        ],
        "correct": 0,
        "reasons": [
          "コンテナを実行し、設定に応じてゼロまで縮小できます。",
          "データベースを提供します。",
          "オブジェクトの保存に使います。",
          "ドメイン名に対応するDNSレコードを管理します。"
        ],
        "reference": "https://cloud.google.com/run/docs/overview/what-is-cloud-run"
      },
      {
        "number": 12,
        "category": "インフラとアプリのモダナイゼーション",
        "prompt": "開発チームは既存のKubernetesの構成ファイルを使い続け、クラスタの制御部分の運用はGoogleに任せたい。どのサービスを選びますか？",
        "choices": [
          "Cloud Storage",
          "Cloud Runのジョブ",
          "Cloud SQL",
          "Google Kubernetes Engine（GKE）"
        ],
        "correct": 3,
        "reasons": [
          "コンテナを管理する基盤ではありません。",
          "ジョブは実行できますがKubernetesクラスタ自体の提供ではありません。",
          "リレーショナルDBの管理に使います。",
          "マネージドKubernetesで既存の運用方法を活かせます。"
        ],
        "reference": "https://cloud.google.com/kubernetes-engine/docs/concepts/kubernetes-engine-overview"
      },
      {
        "number": 13,
        "category": "インフラとアプリのモダナイゼーション",
        "prompt": "取引先に在庫照会APIを提供します。複数のAPIの利用ポリシーを一元管理し、取引先向けの利用状況を分析するための専用製品は？",
        "choices": [
          "Cloud DNS",
          "Apigee",
          "Cloud Storage",
          "Compute Engineのディスク"
        ],
        "correct": 1,
        "reasons": [
          "接続先のドメイン名を管理します。",
          "API管理のためのポリシー適用や利用分析を提供します。",
          "ファイルを保存する仕組みです。",
          "データの保存領域だけではAPIを管理できません。"
        ],
        "reference": "https://cloud.google.com/apigee/docs/api-platform/get-started/what-apigee"
      },
      {
        "number": 14,
        "category": "信頼とセキュリティ",
        "prompt": "外部の制作担当者に、特定のバケットにある画像の一覧と内容を確認してもらいます。追加や削除は不要です。最小権限に沿うのは？",
        "choices": [
          "プロジェクト全体のオーナーにする",
          "全バケットの管理者にする",
          "対象バケットだけでオブジェクト閲覧者のロールを付与する",
          "対象バケットのオブジェクト管理者にする"
        ],
        "correct": 2,
        "reasons": [
          "プロジェクト全体の管理まで許してしまいます。",
          "他の保管先にまで権限が広がります。",
          "必要な場所で一覧と読み取りに限定できます。",
          "変更や削除まで可能になり、依頼の範囲を超えます。"
        ],
        "reference": "https://cloud.google.com/storage/docs/access-control/iam-roles"
      },
      {
        "number": 15,
        "category": "信頼とセキュリティ",
        "prompt": "異動の多い部署で、全員が同じプロジェクトの同じ閲覧権限を必要とします。人事異動のたびに個人ごとのIAM設定を編集する負担を減らすには？",
        "choices": [
          "部署のGoogleグループに閲覧用ロールを付与し、所属を管理する",
          "全社員に閲覧用ロールを付与する",
          "個人別の権限設定を毎回コピーする",
          "部署全員に管理者権限を渡す"
        ],
        "correct": 0,
        "reasons": [
          "グループへの権限付与を共通にし、異動時はメンバーを更新できます。",
          "部署外にも権限が広がります。",
          "個人ごとの手作業が残ります。",
          "閲覧以外の操作まで許可してしまいます。"
        ],
        "reference": "https://cloud.google.com/iam/docs/overview"
      },
      {
        "number": 16,
        "category": "信頼とセキュリティ",
        "prompt": "社内規程で、保存データの暗号鍵を自社で管理し、鍵の世代やローテーション予定を管理する必要があります。対応サービスと組み合わせるのは？",
        "choices": [
          "Cloud Logging",
          "Cloud Monitoring",
          "Cloud Billing",
          "Cloud Key Management Service"
        ],
        "correct": 3,
        "reasons": [
          "操作記録を扱いますが鍵の世代は管理しません。",
          "指標の監視が目的です。",
          "費用を管理します。",
          "暗号鍵のバージョンやローテーションを一元管理できます。"
        ],
        "reference": "https://cloud.google.com/kms/docs/key-management-service"
      },
      {
        "number": 17,
        "category": "クラウド運用と拡大",
        "prompt": "開発部の月間予算を10万円に設定し、実際の費用が80%に達したらメールを送る設定だけを行いました。通知を受け取った時点で正しい理解は？",
        "choices": [
          "すべてのサービスが自動停止した",
          "予算額が自動的に増えた",
          "費用を確認する目安で、利用を続ければ支出は増え得る",
          "今月の請求額が8万円に確定した"
        ],
        "correct": 2,
        "reasons": [
          "予算の通知だけではサービスは停止しません。",
          "通知は予算の変更操作ではありません。",
          "しきい値の到達を知らせる機能で、支出の上限を強制しません。",
          "月末の最終額を確定する通知ではありません。"
        ],
        "reference": "https://cloud.google.com/billing/docs/how-to/budgets"
      },
      {
        "number": 18,
        "category": "クラウド運用と拡大",
        "prompt": "注文サイトの応答時間をグラフで追い、しきい値を超える状態が続いたら担当者に通知したい。既に取得している応答時間の指標をどこで監視しますか？",
        "choices": [
          "Cloud Monitoring",
          "Cloud Storage",
          "Cloud Billing",
          "Cloud Translation"
        ],
        "correct": 0,
        "reasons": [
          "時系列の指標を可視化し、条件に応じたアラートを設定できます。",
          "ファイル保管だけでは指標を監視できません。",
          "費用と予算を扱います。",
          "文章の翻訳に使います。"
        ],
        "reference": "https://cloud.google.com/monitoring/docs/monitoring-overview"
      },
      {
        "number": 19,
        "category": "クラウド運用と拡大",
        "prompt": "配送アプリの処理が午前9時ごろ失敗しました。アプリが出力した個別のエラー文を、サービス名と時刻で絞って読みたい。どこを開きますか？",
        "choices": [
          "予算の一覧",
          "Cloud Loggingのログ エクスプローラ",
          "CPU使用率だけのグラフ",
          "請求書の一覧"
        ],
        "correct": 1,
        "reasons": [
          "予算からアプリの出力は分かりません。",
          "収集したログを条件で絞り、該当する記録の本文を読めます。",
          "指標の変化だけではエラー本文は分かりません。",
          "利用料金の記録は処理のログとは異なります。"
        ],
        "reference": "https://cloud.google.com/logging/docs/overview"
      },
      {
        "number": 20,
        "category": "クラウド運用と拡大",
        "prompt": "環境報告書のため、自社のGoogle Cloud利用に伴う温室効果ガス排出量の推計をサービス別に確認します。最初に見るレポートは？",
        "choices": [
          "プロジェクトの権限一覧",
          "APIの呼び出し件数",
          "月次の請求金額だけ",
          "Carbon Footprint"
        ],
        "correct": 3,
        "reasons": [
          "アクセス権と排出量は異なる情報です。",
          "回数だけではサービスごとの排出量は分かりません。",
          "料金をそのまま排出量に換算することはできません。",
          "クラウド利用に関連する推定排出量をサービスなどの単位で確認できます。"
        ],
        "reference": "https://cloud.google.com/carbon-footprint/docs/view-carbon-data"
      }
    ]
  }
};
