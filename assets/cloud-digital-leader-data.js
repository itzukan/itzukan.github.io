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
      },
      {
        "number": 21,
        "category": "クラウドによるデジタル変革",
        "prompt": "支店から小さな在庫照会を送ると、返事が届くまで毎回時間がかかります。回線が混んでいないとき、通信の往復に何ミリ秒かかるかを調べる指標は？",
        "choices": [
          "帯域幅",
          "往復遅延時間",
          "保管容量",
          "月間の通信量"
        ],
        "correct": 1,
        "reasons": [
          "単位時間に運べるデータ量の目安です。",
          "送信から応答が戻るまでの通信時間を表します。",
          "保存できる量の指標です。",
          "ひと月の合計から個々の応答時間は分かりません。"
        ],
        "reference": "https://cloud.google.com/learn/certification/guides/cloud-digital-leader"
      },
      {
        "number": 22,
        "category": "Google Cloudでのデータ変革",
        "prompt": "通販の注文確定を倉庫とポイント管理の両方へ知らせます。各システムが別々の速度で受信できるよう、共通のトピックに通知し、それぞれ専用のサブスクリプションで受け取るサービスは？",
        "choices": [
          "Cloud SQL",
          "Cloud Storage",
          "Dataflow",
          "Pub/Sub"
        ],
        "correct": 3,
        "reasons": [
          "注文を表に保存できますがメッセージ配信が主目的ではありません。",
          "ファイルの保管に使います。",
          "データを加工する処理基盤で、通知の配信を担うサービスとは役割が違います。",
          "トピックへのメッセージを複数のサブスクリプションに配信でき、受信側ごとに処理できます。"
        ],
        "reference": "https://cloud.google.com/pubsub/docs/overview"
      },
      {
        "number": 23,
        "category": "AIの活用",
        "prompt": "日本語の観光案内文を英語とフランス語の文章に変換します。入力は既にテキストで、音声の生成は不要です。どのAPIを使いますか？",
        "choices": [
          "Cloud Translation",
          "Speech-to-Text",
          "Vision API",
          "Text-to-Speech"
        ],
        "correct": 0,
        "reasons": [
          "文章を指定した別の言語に翻訳できます。",
          "録音を文字に起こす機能です。",
          "写真の文字を読むことはできますが、今回は画像を扱いません。",
          "文章を音声に変換する機能です。"
        ],
        "reference": "https://cloud.google.com/translate/docs/overview"
      },
      {
        "number": 24,
        "category": "クラウドによるデジタル変革",
        "prompt": "印刷会社が、新しいサーバーの一括購入から、使った計算資源の料金を毎月支払う方式に変えます。費用の考え方はどう変わりますか？",
        "choices": [
          "利用量によらず毎月同額になる",
          "運用費がなくなる",
          "設備への先行投資から利用に応じた運用費へ比重が移る",
          "年間の総費用が必ず半分になる"
        ],
        "correct": 2,
        "reasons": [
          "従量課金では使った量で費用が変わります。",
          "利用料など継続的な費用が発生します。",
          "最初に設備を買う負担を抑え、利用に応じて支払います。",
          "総額は使い方や運用方法によります。"
        ],
        "reference": "https://cloud.google.com/learn/certification/guides/cloud-digital-leader"
      },
      {
        "number": 25,
        "category": "クラウドによるデジタル変革",
        "prompt": "予約システムの処理用VMを2台にします。同じリージョンに置く条件で、1つのゾーン全体が停止してももう1台が残る配置は？",
        "choices": [
          "異なるゾーンに1台ずつ配置する",
          "同じゾーンに2台置く",
          "同じゾーンでOSだけ変える",
          "同じゾーンでVMのサイズだけ変える"
        ],
        "correct": 0,
        "reasons": [
          "障害の影響範囲を分けられます。サービス継続には切り替えなどの設計も必要です。",
          "ゾーン全体が停止すると両方が影響を受けます。",
          "OSが異なっても配置先は共通です。",
          "処理能力を変えても障害の範囲は分かれません。"
        ],
        "reference": "https://cloud.google.com/compute/docs/regions-zones"
      },
      {
        "number": 26,
        "category": "クラウドによるデジタル変革",
        "prompt": "自社で管理するCompute Engineの仮想マシンに業務ソフトを導入しました。責任共有の考え方で、Google側が担当するものは？",
        "choices": [
          "業務ソフトのユーザー登録",
          "自社データの保存期間の決定",
          "自社が選んだゲストOSの更新管理",
          "データセンターの物理機器の保守"
        ],
        "correct": 3,
        "reasons": [
          "自社の業務に必要な利用者は自社で決めます。",
          "保存方針を決めるのは自社です。",
          "自主管理のVM内のOS更新は利用者側の担当です。",
          "物理サーバーなど基盤の保守はGoogleが担います。"
        ],
        "reference": "https://cloud.google.com/architecture/framework/security/shared-responsibility-shared-fate"
      },
      {
        "number": 27,
        "category": "Google Cloudでのデータ変革",
        "prompt": "配送車の位置情報がPub/Subに届いています。走行中のイベントを1分単位で集計し、同じ処理基盤で過去の記録も一括集計したい。どれを選びますか？",
        "choices": [
          "Cloud Storage",
          "Dataflow",
          "Cloud DNS",
          "Cloud Billing"
        ],
        "correct": 1,
        "reasons": [
          "データを保存できますが時間枠ごとの集計処理は別に必要です。",
          "ストリーム処理とバッチ処理に対応するマネージドサービスです。",
          "ドメイン名に対応するレコードを扱います。",
          "クラウド利用料金を管理します。"
        ],
        "reference": "https://cloud.google.com/dataflow/docs/overview"
      },
      {
        "number": 28,
        "category": "Google Cloudでのデータ変革",
        "prompt": "スマホの買い物メモを、利用者ごとにドキュメントとして保存します。項目がメモによって異なり、更新をアプリへリアルタイムで反映したい。どのデータベースが適していますか？",
        "choices": [
          "BigQuery",
          "Cloud Storage",
          "Firestore",
          "Cloud SQLのバックアップ"
        ],
        "correct": 2,
        "reasons": [
          "大量のデータの分析向けです。",
          "ファイルの保管に適していますが、ドキュメント型DBの変更通知は提供しません。",
          "柔軟なドキュメント構造を持ち、変更をリアルタイムで受け取れます。",
          "復元用のデータでありアプリの更新先には使いません。"
        ],
        "reference": "https://cloud.google.com/firestore/docs/overview"
      },
      {
        "number": 29,
        "category": "AIの活用",
        "prompt": "カフェに届いた英語の自由記述アンケートから、肯定的な感想と否定的な感想の傾向を調べます。学習用の正解データを用意せずに試せる機能は？",
        "choices": [
          "Natural Language APIの感情分析",
          "Vision APIの文字認識",
          "Speech-to-Text",
          "Cloud Translationの言語検出"
        ],
        "correct": 0,
        "reasons": [
          "文章の感情の向きや強さを数値で把握できます。",
          "入力は既にテキストです。",
          "音声の文字起こしは不要です。",
          "言語を特定しても評価の傾向は分かりません。"
        ],
        "reference": "https://cloud.google.com/natural-language/docs/basics"
      },
      {
        "number": 30,
        "category": "AIの活用",
        "prompt": "パン店の需要予測が祝日だけ大きく外れます。学習用データを調べると、祝日の売上はすべて取り込み対象外でした。まず試す改善は？",
        "choices": [
          "平日の行だけを複製する",
          "グラフの目盛りを変更する",
          "平日の精度だけで合格とする",
          "正しい祝日の実績を加えて学習し、別の祝日の実績で評価する"
        ],
        "correct": 3,
        "reasons": [
          "不足している祝日の傾向は増えません。",
          "表示を変えても予測値は変わりません。",
          "課題のある場面を評価できません。",
          "実際の利用場面を学習に含め、未使用の祝日で改善を確かめられます。"
        ],
        "reference": "https://cloud.google.com/learn/certification/guides/cloud-digital-leader"
      },
      {
        "number": 31,
        "category": "インフラとアプリのモダナイゼーション",
        "prompt": "自社のデータセンターを退去する期限が迫っています。専用アプリを作り替えず、現在のサーバー構成をほぼそのままクラウドのVMへ移す方針は？",
        "choices": [
          "廃止（Retire）",
          "リホスト（Lift and Shift）",
          "現状維持（Retain）",
          "全面的な再設計"
        ],
        "correct": 1,
        "reasons": [
          "アプリの利用をやめる方針です。",
          "大幅な変更を加えずに稼働場所を移します。",
          "現在の場所に残すため退去の条件に合いません。",
          "作り替えを伴うので今回の方針とは異なります。"
        ],
        "reference": "https://cloud.google.com/learn/certification/guides/cloud-digital-leader"
      },
      {
        "number": 32,
        "category": "インフラとアプリのモダナイゼーション",
        "prompt": "開発用と本番用でライブラリの版が違い、同じアプリが動きません。コンテナにまとめることで差を減らせる理由は？",
        "choices": [
          "物理サーバーを同じ場所に置けるから",
          "利用者のデータが自動で同期されるから",
          "アプリと依存ライブラリを同じイメージに含められるから",
          "外部サービスの設定がすべて不要になるから"
        ],
        "correct": 2,
        "reasons": [
          "配置場所をそろえてもライブラリはそろいません。",
          "データ同期は別途設計します。",
          "同じイメージを使えば実行に必要な依存関係をそろえられます。",
          "接続先など環境ごとの設定は引き続き必要です。"
        ],
        "reference": "https://cloud.google.com/learn/what-are-containers"
      },
      {
        "number": 33,
        "category": "インフラとアプリのモダナイゼーション",
        "prompt": "通販サイトの検索機能だけを頻繁に更新し、決済機能のリリース日と切り離したい。マイクロサービスの特徴を活かす設計は？",
        "choices": [
          "検索と決済を必ず同時に配布する",
          "検索専用の画面色を決める",
          "全機能を1つの実行ファイルにまとめる",
          "検索を独立して配布できるサービスに分け、APIで連携する"
        ],
        "correct": 3,
        "reasons": [
          "更新の予定を分けられません。",
          "見た目を分けても配布単位は変わりません。",
          "機能ごとの独立した更新が難しくなります。",
          "連携仕様を維持すれば検索サービスだけを更新できます。"
        ],
        "reference": "https://cloud.google.com/learn/what-is-microservices-architecture"
      },
      {
        "number": 34,
        "category": "信頼とセキュリティ",
        "prompt": "配送先の住所が、受注から発送までの間に意図せず書き換わっていないことを確かめます。重視している情報セキュリティの性質は？",
        "choices": [
          "完全性",
          "可用性",
          "機密性",
          "伸縮性"
        ],
        "correct": 0,
        "reasons": [
          "データが意図せず変更されず、正確に保たれていることを指します。",
          "必要なときに使える性質です。",
          "許可した相手だけが見られる性質です。",
          "需要に合わせて規模を変える能力です。"
        ],
        "reference": "https://cloud.google.com/learn/certification/guides/cloud-digital-leader"
      },
      {
        "number": 35,
        "category": "信頼とセキュリティ",
        "prompt": "営業所からクラウドへ顧客資料を送ります。通信区間で資料の内容を第三者に読まれにくくするために確認するのは？",
        "choices": [
          "保管済み資料の保存期間",
          "通信中の暗号化",
          "ファイルの更新日",
          "バックアップの世代数"
        ],
        "correct": 1,
        "reasons": [
          "保存期間だけでは転送中の内容は保護できません。",
          "送信元と受信先の間でやり取りする内容を暗号化します。",
          "更新日は通信の保護を示しません。",
          "復旧できる時点の数と転送中の保護は別です。"
        ],
        "reference": "https://cloud.google.com/docs/security/encryption-in-transit"
      },
      {
        "number": 36,
        "category": "信頼とセキュリティ",
        "prompt": "取引先への説明用に、Google Cloudに対する第三者監査の報告書を入手したい。閲覧条件を満たす担当者がまず確認する場所は？",
        "choices": [
          "料金計算ツール",
          "Cloud Monitoring",
          "Compliance Reports Manager",
          "Cloud Translation"
        ],
        "correct": 2,
        "reasons": [
          "利用費用の見積もりに使います。",
          "自社システムの稼働指標を確認します。",
          "対象の監査報告書や証明書を探せます。自社側の運用評価は別に必要です。",
          "文書の翻訳が目的です。"
        ],
        "reference": "https://cloud.google.com/security/compliance/compliance-reports-manager"
      },
      {
        "number": 37,
        "category": "信頼とセキュリティ",
        "prompt": "社内ポータルへのログイン時に、パスワードに加えて本人のスマホで確認する運用を導入します。目的に最も近いものは？",
        "choices": [
          "保存データの圧縮",
          "パスワード以外の要素も使って本人を確認する",
          "クラウド利用料の制限",
          "閲覧できる部署の自動決定"
        ],
        "correct": 1,
        "reasons": [
          "認証は保存容量を減らす仕組みではありません。",
          "知っている情報と所持している端末を組み合わせて本人確認を強化します。",
          "費用管理には予算などを使います。",
          "認証後に何を閲覧できるかは権限の設定で決まります。"
        ],
        "reference": "https://cloud.google.com/learn/certification/guides/cloud-digital-leader"
      },
      {
        "number": 38,
        "category": "クラウド運用と拡大",
        "prompt": "組織内で部門ごとに複数のGoogle Cloudプロジェクトを作ります。部門単位でプロジェクトをまとめ、共通のアクセス方針を親から継承させる階層は？",
        "choices": [
          "ゾーン",
          "請求書",
          "バケット",
          "フォルダ"
        ],
        "correct": 3,
        "reasons": [
          "リソースを配置する場所です。",
          "費用の記録でありプロジェクトを束ねる階層ではありません。",
          "オブジェクトを保存する入れ物です。",
          "組織とプロジェクトの間に置き、配下に共通の方針を適用できます。"
        ],
        "reference": "https://cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy"
      },
      {
        "number": 39,
        "category": "クラウド運用と拡大",
        "prompt": "予約サービスで「月間の成功率を99.9%以上にする」と決め、実際の成功率を測っています。目標値を含むこの取り決めを、社内の信頼性管理では何と呼びますか？",
        "choices": [
          "SLO",
          "SLI",
          "実際の成功件数",
          "月間の処理費用"
        ],
        "correct": 0,
        "reasons": [
          "サービスレベル目標として指標に求める水準を定めます。",
          "SLIは成功率など測定する指標そのものです。",
          "件数だけでは成功率の目標になりません。",
          "費用はこの信頼性目標とは異なります。"
        ],
        "reference": "https://cloud.google.com/monitoring/service-monitoring/concepts"
      },
      {
        "number": 40,
        "category": "クラウド運用と拡大",
        "prompt": "障害時に「失ってよい注文データは直近15分分まで」「業務の再開は2時間以内」と決めています。目標復旧時点（RPO）はどれですか？",
        "choices": [
          "2時間",
          "2時間15分",
          "15分",
          "1時間45分"
        ],
        "correct": 2,
        "reasons": [
          "2時間は再開までの目標時間です。",
          "別々の目標を足す必要はありません。",
          "どこまで過去のデータに戻ることを許容するかを表すのが15分です。",
          "復旧時間から差し引く値ではありません。"
        ],
        "reference": "https://cloud.google.com/architecture/dr-scenarios-planning-guide"
      },
      {
        "number": 41,
        "category": "クラウド運用と拡大",
        "prompt": "予約サイトの不具合についてGoogle Cloudのサポートに問い合わせました。担当者が「初回応答時間」を見て、店舗に復旧予定を伝えようとしています。この時間が示すのは？",
        "choices": [
          "サービスが完全に復旧するまでの時間",
          "サポートから最初の回答を受けるまでの時間",
          "原因調査報告書が完成するまでの時間",
          "バックアップから戻せるデータの最大損失時間"
        ],
        "correct": 1,
        "reasons": [
          "復旧には調査や修正が必要で、初回応答時点での解決は保証されません。",
          "初回応答は調査に必要な追加情報の確認などの場合もあります。店舗には復旧見込みと区別して伝えます。",
          "原因の特定や報告書の作成には初回応答の後も時間がかかり得ます。",
          "データの損失を時間で表す目標はRPOです。"
        ],
        "reference": "https://cloud.google.com/support/standard"
      },
      {
        "number": 42,
        "category": "クラウドによるデジタル変革",
        "prompt": "花屋が独自の注文アプリを開発します。自社はコードとデータを管理し、OSや実行環境の保守は提供者に任せます。最も近いサービスモデルは？",
        "choices": [
          "IaaS",
          "SaaS",
          "PaaS",
          "自社設備での運用"
        ],
        "correct": 2,
        "reasons": [
          "通常は利用者がゲストOSも管理します。",
          "完成したアプリを利用する形です。",
          "提供された実行基盤に自作アプリを配備します。",
          "自社で機器や基盤の保守まで担います。"
        ],
        "reference": "https://cloud.google.com/learn/what-is-paas"
      },
      {
        "number": 43,
        "category": "クラウドによるデジタル変革",
        "prompt": "印刷会社が特殊なドライバーを必要とする旧システムを移します。物理機器は購入せず、ゲストOSの種類や設定を自社で管理したい。適切なモデルは？",
        "choices": [
          "IaaS",
          "SaaS",
          "PaaS",
          "自社サーバーの新規購入"
        ],
        "correct": 0,
        "reasons": [
          "仮想マシンを借り、OSレベルの設定を自社で管理できます。",
          "利用者は通常、提供アプリのOSを選べません。",
          "実行基盤が管理され、任意のOS設定には向きません。",
          "機器を買わない条件に反します。"
        ],
        "reference": "https://cloud.google.com/learn/what-is-iaas"
      },
      {
        "number": 44,
        "category": "クラウドによるデジタル変革",
        "prompt": "動画制作会社が毎晩大量の映像をクラウドに送ります。小さな要求への応答は十分速いのに転送中は回線が上限に達します。単位時間に送れるデータ量を増やすため、まず見直すのは？",
        "choices": [
          "往復遅延だけ",
          "保存データの保持期間",
          "利用者のアカウント数",
          "回線の帯域幅"
        ],
        "correct": 3,
        "reasons": [
          "応答の待ち時間を短くしても回線容量の不足は残ります。",
          "保存日数は転送能力を変えません。",
          "アカウントを増やしても回線は広がりません。",
          "一度に運べるデータ量の上限に関係します。"
        ],
        "reference": "https://cloud.google.com/learn/certification/guides/cloud-digital-leader"
      },
      {
        "number": 45,
        "category": "Google Cloudでのデータ変革",
        "prompt": "海外の窓口でも同じ座席を販売します。複数リージョンで強い整合性を保つリレーショナルDBが必要で、書き込みは水平に拡張したい。どれを選びますか？",
        "choices": [
          "BigQuery",
          "Spanner",
          "Bigtable",
          "Cloud Storage"
        ],
        "correct": 1,
        "reasons": [
          "大量の売上分析に向き、座席を逐次確定する業務DBとは用途が異なります。",
          "分散したデータに対して強い整合性とリレーショナルなトランザクションを提供します。",
          "行キーで大量データを扱うNoSQLです。",
          "ファイルなどのオブジェクトを保存するサービスです。"
        ],
        "reference": "https://cloud.google.com/spanner"
      },
      {
        "number": 46,
        "category": "Google Cloudでのデータ変革",
        "prompt": "全国の自販機から毎秒大量の測定値を受け取ります。機器IDと時刻を組み合わせた行キーで高速に読み書きするワイドカラム型NoSQLは？",
        "choices": [
          "Firestore",
          "Cloud SQL",
          "Pub/Sub",
          "Bigtable"
        ],
        "correct": 3,
        "reasons": [
          "ドキュメント型のデータベースです。",
          "リレーショナルデータベースを管理するサービスです。",
          "受信イベントの配信が役割で、行キーで履歴を検索するDBではありません。",
          "大規模な時系列データを行キーで扱えます。"
        ],
        "reference": "https://cloud.google.com/bigtable"
      },
      {
        "number": 47,
        "category": "Google Cloudでのデータ変革",
        "prompt": "店舗ごとに粗利益の計算が違っていました。全店共通の指標をモデルで定義し、店長が自分で地域別のグラフを作れるようにするBI製品は？",
        "choices": [
          "Dataflow",
          "Cloud Storage",
          "Looker",
          "Pub/Sub"
        ],
        "correct": 2,
        "reasons": [
          "データ処理のパイプラインを実行します。",
          "ファイルを保存しますが、指標の定義と分析画面は提供しません。",
          "共通の指標定義を使って利用者が分析できます。",
          "メッセージを配信するサービスです。"
        ],
        "reference": "https://cloud.google.com/looker"
      },
      {
        "number": 48,
        "category": "Google Cloudでのデータ変革",
        "prompt": "飲食店が集めたデータのうち、内容自体が決まった行や列に整理されていない非構造化データの例は？",
        "choices": [
          "日付と売上金額の表",
          "お客様が録音した感想の音声",
          "商品番号と単価の一覧表",
          "店舗別の来客数を並べた数値表"
        ],
        "correct": 1,
        "reasons": [
          "各列の意味が決まっています。",
          "発話の内容は決まった列に分かれていません。",
          "商品ごとに同じ項目を持ちます。",
          "店舗と人数の対応が列で整理されています。"
        ],
        "reference": "https://cloud.google.com/learn/certification/guides/cloud-digital-leader"
      },
      {
        "number": 49,
        "category": "AIの活用",
        "prompt": "工場に自社製品特有の傷を分類した画像が十分あります。標準の画像ラベルでは区別できず、自分でモデルの構造を実装する人員もいません。どの方法が適切ですか？",
        "choices": [
          "ラベル付き画像でAutoMLの分類モデルを学習",
          "学習済みの一般ラベルだけを使う",
          "画像をOCRで文字に変える",
          "独自の学習コードを一から書く"
        ],
        "correct": 0,
        "reasons": [
          "自社の分類基準を使い、モデル構築の一部を自動化できます。",
          "固有の分類を区別できない問題が残ります。",
          "判別したいのは文字ではなく傷の種類です。",
          "開発人員の条件に合いません。"
        ],
        "reference": "https://cloud.google.com/vertex-ai/docs/start/automl-users"
      },
      {
        "number": 50,
        "category": "AIの活用",
        "prompt": "市役所が、既に文字で用意したお知らせを電話で読み上げたい。録音せずに原稿から音声を作るAPIは？",
        "choices": [
          "Speech-to-Text",
          "Text-to-Speech",
          "Cloud Translation",
          "Natural Language"
        ],
        "correct": 1,
        "reasons": [
          "音声を文字にする逆方向の処理です。",
          "文章から読み上げ音声を合成します。",
          "言語間で翻訳します。",
          "文章の感情や構造などを分析します。"
        ],
        "reference": "https://cloud.google.com/text-to-speech"
      },
      {
        "number": 51,
        "category": "AIの活用",
        "prompt": "研究チームが新しい予測手法を検証します。独自の損失関数と学習ループを実装済みで、そのコードを使うことが必須です。どの方法を選びますか？",
        "choices": [
          "汎用の学習済みAPIを呼ぶだけ",
          "AutoMLの標準設定だけで学習",
          "学習済みモデルの予測だけを実行",
          "カスタムトレーニング"
        ],
        "correct": 3,
        "reasons": [
          "用意した学習処理を実行できません。",
          "独自の学習ループをそのまま実行する要件を満たしません。",
          "予測処理では新しい損失関数で学習できません。",
          "自作の学習プログラムを実行できます。"
        ],
        "reference": "https://cloud.google.com/vertex-ai/docs/training/overview"
      },
      {
        "number": 52,
        "category": "AIの活用",
        "prompt": "過去の購入履歴から、似た購買傾向の会員をいくつかのグループに分けたい。正解となる顧客区分はまだありません。どの手法が適切ですか？",
        "choices": [
          "クラスタリング",
          "既知の会員区分を教師とする分類",
          "来月の購入金額の回帰予測",
          "商品番号の完全一致による検索"
        ],
        "correct": 0,
        "reasons": [
          "正解ラベルを用意せず、特徴の似た会員をまとめます。",
          "教師となる区分がありません。",
          "数値の予測で、グループの発見とは目的が違います。",
          "同じ番号を探すだけで購買傾向の類似性を学びません。"
        ],
        "reference": "https://cloud.google.com/learn/what-is-machine-learning"
      },
      {
        "number": 53,
        "category": "インフラとアプリのモダナイゼーション",
        "prompt": "広告会社が2社のパブリッククラウドを使い、一方で映像を処理し、もう一方で集計します。自社設備は使いません。この構成を表す用語は？",
        "choices": [
          "単一クラウドのマルチリージョン",
          "オンプレミス",
          "マルチクラウド",
          "単一リージョンのマルチゾーン"
        ],
        "correct": 2,
        "reasons": [
          "同じ事業者の複数地域を使う構成です。",
          "自社で管理する設備を使う形です。",
          "複数のクラウド事業者のサービスを組み合わせています。",
          "一つの地域内で障害の影響を分ける構成です。"
        ],
        "reference": "https://cloud.google.com/learn/what-is-multicloud"
      },
      {
        "number": 54,
        "category": "インフラとアプリのモダナイゼーション",
        "prompt": "世界中から同じ商品写真にアクセスがあります。最初の配信後は利用者に近い拠点にコピーを置き、配信元への繰り返しの要求を減らすサービスは？",
        "choices": [
          "Cloud CDN",
          "Cloud DNS",
          "Cloud VPN",
          "Cloud Logging"
        ],
        "correct": 0,
        "reasons": [
          "配信可能なコンテンツをエッジでキャッシュします。",
          "ドメイン名に対応するアドレスなどを返します。",
          "ネットワーク間の暗号化接続を提供します。",
          "ログを集めて検索するためのサービスです。"
        ],
        "reference": "https://cloud.google.com/cdn"
      },
      {
        "number": 55,
        "category": "インフラとアプリのモダナイゼーション",
        "prompt": "配送会社が注文アプリに配送状況を提供します。内部のデータベース構造を変更しても注文アプリの改修を減らす設計は？",
        "choices": [
          "内部テーブルの列名をそのままアプリで参照する",
          "画面表示の位置から文字列を読み取る",
          "公開するAPIの入出力仕様を維持し、内部で変換する",
          "内部変更のたびに応答項目名を変える"
        ],
        "correct": 2,
        "reasons": [
          "列名が変わると利用側の修正が必要です。",
          "画面の配置変更で連携が壊れます。",
          "利用側は合意した仕様に依存し、内部の変更を分離できます。",
          "変更が毎回利用側にも伝わります。"
        ],
        "reference": "https://cloud.google.com/learn/certification/guides/cloud-digital-leader"
      },
      {
        "number": 56,
        "category": "信頼とセキュリティ",
        "prompt": "通販サイトの外部アプリケーションロードバランサで、Webリクエストに対する保護ポリシーを適用したい。対応するサービスは？",
        "choices": [
          "Cloud KMS",
          "Cloud Armor",
          "Cloud CDN",
          "Cloud Monitoring"
        ],
        "correct": 1,
        "reasons": [
          "暗号鍵の管理が役割です。",
          "対応するロードバランサでWebアプリの保護ルールを適用できます。",
          "主な役割はコンテンツのキャッシュです。",
          "状態の監視や通知を行います。"
        ],
        "reference": "https://cloud.google.com/security/products/armor"
      },
      {
        "number": 57,
        "category": "信頼とセキュリティ",
        "prompt": "社員は本人確認を済ませています。経費帳票の閲覧は許可し、編集は許可しないと判断する処理を何と呼びますか？",
        "choices": [
          "認証",
          "暗号化",
          "監査",
          "認可"
        ],
        "correct": 3,
        "reasons": [
          "利用者が誰であるかを確かめます。",
          "データを鍵なしでは読みにくい形に変換します。",
          "操作記録などから実施内容を確認します。",
          "確認された利用者がどの操作を行えるかを判断します。"
        ],
        "reference": "https://cloud.google.com/security/products/iam"
      },
      {
        "number": 58,
        "category": "信頼とセキュリティ",
        "prompt": "病院の予約データは正確で、閲覧者も制限されています。しかし診療時間中にシステムが止まり、受付が使えません。直接損なわれた性質は？",
        "choices": [
          "機密性",
          "完全性",
          "可用性",
          "追跡可能性"
        ],
        "correct": 2,
        "reasons": [
          "許可のない閲覧が問題となる性質です。",
          "データの不正な変更や欠落に関する性質です。",
          "必要なときにサービスを利用できない状態です。",
          "誰が何をしたかをたどれる性質です。"
        ],
        "reference": "https://cloud.google.com/security/infrastructure/design"
      },
      {
        "number": 59,
        "category": "クラウド運用と拡大",
        "prompt": "開発部と運用部がリリース後の不具合を互いに引き渡すだけで解決が遅れています。DevOpsの考え方に沿った改善は？",
        "choices": [
          "配布後は開発部が運用情報を見ない",
          "両部門の評価を引き渡し件数だけにする",
          "障害記録を年度末だけ共有する",
          "両部門で稼働目標を共有し、配布と監視の改善を一緒に進める"
        ],
        "correct": 3,
        "reasons": [
          "利用時に発生した問題が開発に伝わりません。",
          "件数を増やしても解決の速さを評価できません。",
          "改善に必要な情報が届くまでに時間がかかります。",
          "開発と運用で責任を共有し、利用時の情報を改善に生かします。"
        ],
        "reference": "https://cloud.google.com/learn/certification/guides/cloud-digital-leader"
      },
      {
        "number": 60,
        "category": "クラウド運用と拡大",
        "prompt": "開店前のネットショップで、まだ利用実績がありません。予定するVMの台数と稼働時間を変え、月額の概算を比較するには？",
        "choices": [
          "Google Cloud料金計算ツール",
          "過去の請求書のダウンロード",
          "予算アラートの通知先設定",
          "稼働時間チェック"
        ],
        "correct": 0,
        "reasons": [
          "想定した構成と利用量で見積もれます。実際の請求額とは差が出る場合があります。",
          "実績のない新構成の見積もりには使えません。",
          "予算の監視先を決めても構成別の概算は出ません。",
          "サービスの応答を監視する機能です。"
        ],
        "reference": "https://cloud.google.com/products/calculator"
      },
      {
        "number": 61,
        "category": "クラウド運用と拡大",
        "prompt": "夜間集計の候補リージョンはどちらも費用、遅延、データ保管の要件を満たします。年間平均のCFE%がAは85%、Bは55%です。カーボンフリー電力の割合を重視するときの読み方は？",
        "choices": [
          "Aなら毎晩必ず85%になる",
          "Aのほうが年間平均の割合は高いが、夜間の値は別に確認する",
          "Bのほうがカーボンフリー電力の割合が高い",
          "Aへ移せば利用料金が30%減る"
        ],
        "correct": 1,
        "reasons": [
          "年間平均は個々の時間帯の値を保証しません。",
          "85%は55%より高く、時間帯による電源構成の違いも考慮できます。",
          "数値が高いほどカーボンフリー電力の割合が高い指標です。",
          "30ポイントは電力の割合の差で、料金の割引率ではありません。"
        ],
        "reference": "https://cloud.google.com/sustainability/region-carbon"
      },
      {
        "number": 62,
        "category": "クラウドによるデジタル変革",
        "prompt": "同じ業務を3年続けた場合の総保有コストを比較します。自社運用は機器購入90万円と年間運用費40万円、クラウドは初回移行30万円と年間利用・運用費55万円です。他の費用や残存価値がない場合は？",
        "choices": [
          "自社が15万円安い",
          "クラウドが60万円安い",
          "クラウドが15万円安い",
          "両方とも210万円"
        ],
        "correct": 2,
        "reasons": [
          "年間費用だけを比較すると初期費用の差が抜けます。",
          "初期費用の差だけで、3年間の運用費を含んでいません。",
          "自社は90＋40×3で210万円、クラウドは30＋55×3で195万円です。",
          "クラウドの初回移行費を含めても195万円です。"
        ],
        "reference": "https://cloud.google.com/learn/what-is-cloud-computing"
      },
      {
        "number": 63,
        "category": "クラウドによるデジタル変革",
        "prompt": "修理の受付票を電子化した会社が、顧客の待ち時間を短縮したいと考えています。データを使って業務の流れ自体を改善した成果を最も直接示すのは？",
        "choices": [
          "空き枠に自動で担当を割り当て、受付から訪問までの日数が減った",
          "紙の受付票をすべて画像にした",
          "保存できるファイル数が増えた",
          "導入したアプリの数が増えた"
        ],
        "correct": 0,
        "reasons": [
          "処理の変更と顧客にとっての改善が結び付いています。",
          "形式の変更だけでは訪問が早まったか分かりません。",
          "容量は待ち時間の指標ではありません。",
          "ツールの数から対応日数は判断できません。"
        ],
        "reference": "https://cloud.google.com/learn/what-is-digital-transformation"
      },
      {
        "number": 64,
        "category": "クラウドによるデジタル変革",
        "prompt": "企業グループが一つの組織だけで専用利用するクラウド基盤を構築し、各部門が必要に応じてリソースを取得します。ほかのクラウドとは連携しません。利用範囲で見た分類は？",
        "choices": [
          "パブリッククラウド",
          "ハイブリッドクラウド",
          "マルチクラウド",
          "プライベートクラウド"
        ],
        "correct": 3,
        "reasons": [
          "広く利用者向けに提供される基盤で、組織専用という前提と異なります。",
          "異なる環境を組み合わせていません。",
          "複数のクラウド事業者を使う状況ではありません。",
          "特定の組織専用のクラウド環境です。"
        ],
        "reference": "https://cloud.google.com/learn/certification/guides/cloud-digital-leader"
      },
      {
        "number": 65,
        "category": "クラウドによるデジタル変革",
        "prompt": "新しい予約画面を毎週試したいのに、検証機器の調達に1か月かかります。クラウドで開発の俊敏性が高まったか調べる指標は？",
        "choices": [
          "本番データの保存年数",
          "検証環境を依頼してから使い始めるまでの時間",
          "サーバー1台の最大メモリ",
          "契約しているサービスの数"
        ],
        "correct": 1,
        "reasons": [
          "記録を残す期間で、検証の準備時間ではありません。",
          "新しい案を試せるまでの待ち時間を直接測れます。",
          "性能の上限から調達の速さは分かりません。",
          "契約数が増えても準備が早いとは限りません。"
        ],
        "reference": "https://cloud.google.com/learn/what-is-cloud-computing"
      },
      {
        "number": 66,
        "category": "Google Cloudでのデータ変革",
        "prompt": "工場のセンサー記録、機械の写真、検査員のメモを元の形式でまとめて保管します。将来の分析方法は未定です。この保管方針に合うものは？",
        "choices": [
          "月別の集計値だけを残す表",
          "直近の計測値だけを保持するキャッシュ",
          "決められた指標だけを載せた報告書",
          "データレイク"
        ],
        "correct": 3,
        "reasons": [
          "後から画像や明細を調べられません。",
          "過去の情報を蓄積する目的に合いません。",
          "別の分析に使える原本が残りません。",
          "形式の異なるデータを蓄え、用途が決まってから加工できます。"
        ],
        "reference": "https://cloud.google.com/learn/what-is-a-data-lake"
      },
      {
        "number": 67,
        "category": "Google Cloudでのデータ変革",
        "prompt": "各店舗の会計システムは日々の伝票処理に使います。別に、会計と在庫の履歴を同じ商品コードにそろえ、全店の5年分を横断集計する分析基盤を設けます。この基盤の役割は？",
        "choices": [
          "オンライン取引処理専用のデータベース",
          "メッセージ配信基盤",
          "データウェアハウス",
          "システム復旧用のバックアップ"
        ],
        "correct": 2,
        "reasons": [
          "個々の伝票の登録や更新が主目的です。",
          "情報の受け渡しと長期履歴の横断分析は別です。",
          "複数の情報源から統合した履歴の分析に適します。",
          "復元用の複製だけでは集計用の定義を統一できません。"
        ],
        "reference": "https://cloud.google.com/learn/what-is-a-data-warehouse"
      },
      {
        "number": 68,
        "category": "Google Cloudでのデータ変革",
        "prompt": "営業部は受注時点、経理部は入金時点で「売上」を集計しています。経営会議で同じ指標を使うために最初に決めることは？",
        "choices": [
          "両方の表の列名を売上に統一するだけ",
          "指標の定義、管理責任者、変更時の承認方法",
          "集計の実行時刻をそろえるだけ",
          "金額を小数点以下まで表示する"
        ],
        "correct": 1,
        "reasons": [
          "同じ表記でも集計対象の時点は異なります。",
          "意味を共有し、後の定義変更にも対応できます。",
          "同時に処理しても売上の定義は変わりません。",
          "表示精度を上げても業務上の差は残ります。"
        ],
        "reference": "https://cloud.google.com/learn/what-is-data-governance"
      },
      {
        "number": 69,
        "category": "AIの活用",
        "prompt": "中古車の走行距離、年式、実際の成約価格を学習に使い、次の車の想定価格を円単位の数値で予測します。適した課題の種類は？",
        "choices": [
          "回帰",
          "二値分類",
          "クラスタリング",
          "音声認識"
        ],
        "correct": 0,
        "reasons": [
          "既知の価格をもとに数値を予測します。",
          "売れるかどうかなど二つの区分を選ぶ問題です。",
          "似た車をまとめるだけでは価格の予測値になりません。",
          "音声を文字に直す課題ではありません。"
        ],
        "reference": "https://cloud.google.com/learn/what-is-machine-learning"
      },
      {
        "number": 70,
        "category": "AIの活用",
        "prompt": "需要予測が昨日の見込みより大きく増えました。予測モデルの判断に気温や曜日がそれぞれどの程度寄与したかを調べたい。必要な情報は？",
        "choices": [
          "学習に使った全行数",
          "今回の予測に対する特徴量ごとの寄与度",
          "モデルの応答時間",
          "予測結果の平均値だけ"
        ],
        "correct": 1,
        "reasons": [
          "件数だけでは個々の入力の影響は分かりません。",
          "入力ごとに予測への影響を調べられます。因果関係の証明にはなりません。",
          "推論の速さを測る情報です。",
          "今回の予測に何が影響したかは分かりません。"
        ],
        "reference": "https://cloud.google.com/explainable-ai"
      },
      {
        "number": 71,
        "category": "AIの活用",
        "prompt": "音声入力の認識率は全体で95%ですが、利用者が少ない地域から誤認識の報告が続きます。提供範囲を広げる前に行う評価は？",
        "choices": [
          "利用者の多い地域の件数だけ増やす",
          "全体の認識率だけを再計算する",
          "認識できなかった音声を除いて測る",
          "各地域を代表する評価用音声をそろえ、地域別の誤りを比較する"
        ],
        "correct": 3,
        "reasons": [
          "少数の地域での精度を判断できません。",
          "地域差が平均に隠れたままです。",
          "失敗例が抜けて性能を過大評価します。",
          "全体平均に隠れた性能差を調べ、改善箇所を見つけられます。"
        ],
        "reference": "https://cloud.google.com/responsible-ai"
      },
      {
        "number": 72,
        "category": "インフラとアプリのモダナイゼーション",
        "prompt": "移行調査で、昨年終了したキャンペーン用の集計システムが見つかりました。利用者も依存先もなく、記録の保管要件も別途満たしています。不要な維持費をなくす判断は？",
        "choices": [
          "廃止する（Retire）",
          "現状のまま保持する（Retain）",
          "そのまま移す（Rehost）",
          "内部構造を改修する（Refactor）"
        ],
        "correct": 0,
        "reasons": [
          "役割を終えた仕組みは移行対象から外して停止できます。",
          "使わない仕組みの維持が続きます。",
          "移行後も稼働費用がかかります。",
          "使う予定のない機能に開発費をかけることになります。"
        ],
        "reference": "https://cloud.google.com/learn/certification/guides/cloud-digital-leader"
      },
      {
        "number": 73,
        "category": "インフラとアプリのモダナイゼーション",
        "prompt": "自社で保守するデータベースを互換性のあるマネージドサービスに移し、アプリは接続設定などの小変更にとどめます。業務機能も変えません。最も近い移行方式は？",
        "choices": [
          "リホスト",
          "廃止",
          "リプラットフォーム",
          "現状維持"
        ],
        "correct": 2,
        "reasons": [
          "従来の構成をそのまま移す方式では運用形態の変更を表せません。",
          "データベースの機能は使い続けます。",
          "大規模な再設計を避けながら実行基盤を変えて保守負担を減らします。",
          "運用先がマネージドサービスに変わります。"
        ],
        "reference": "https://cloud.google.com/learn/certification/guides/cloud-digital-leader"
      },
      {
        "number": 74,
        "category": "インフラとアプリのモダナイゼーション",
        "prompt": "複数のWebサーバーを用意しました。利用者には一つの接続先を案内し、稼働しているサーバーにリクエストを振り分けたい。中心となる機能は？",
        "choices": [
          "ヘルスチェックを使う負荷分散",
          "バックアップの定期取得",
          "サーバーの台数を増やすだけ",
          "ログの長期保存"
        ],
        "correct": 0,
        "reasons": [
          "正常と判定されたバックエンドに通信を振り分けられます。",
          "復旧用の保存であり通信を分配しません。",
          "増設だけでは一つの接続先からの振り分けは設定されません。",
          "過去の状況を調べる仕組みです。"
        ],
        "reference": "https://cloud.google.com/load-balancing/docs/load-balancing-overview"
      },
      {
        "number": 75,
        "category": "インフラとアプリのモダナイゼーション",
        "prompt": "アプリを複数のリージョンで稼働させます。Google Cloudで一つの論理ネットワークを使い、地域ごとにIPアドレス範囲を分ける基本構成は？",
        "choices": [
          "一つのサブネットを複数リージョンにまたがらせる",
          "ゾーンごとに必ず別のVPCを作る",
          "グローバルなVPCにリージョンごとのサブネットを作る",
          "各リージョンに請求先アカウントを作る"
        ],
        "correct": 2,
        "reasons": [
          "サブネットはリージョン単位です。",
          "複数ゾーンを利用するためだけにVPCを分ける必要はありません。",
          "VPCは全リージョンにまたがり、サブネットは特定のリージョンに属します。",
          "費用の管理単位はIPアドレスの割り当てを決めません。"
        ],
        "reference": "https://cloud.google.com/vpc/docs/vpc"
      },
      {
        "number": 76,
        "category": "信頼とセキュリティ",
        "prompt": "Google Cloudに保管したデータについて、独自の鍵をまだ指定していません。保存時の暗号化の標準的な扱いは？",
        "choices": [
          "自社で鍵を作るまでは平文のまま",
          "Googleが管理する鍵で既定で暗号化される",
          "通信中だけが暗号化される",
          "暗号化すれば閲覧権限の設定は不要になる"
        ],
        "correct": 1,
        "reasons": [
          "暗号化の有無と鍵の管理主体は別です。",
          "独自の鍵を指定しなくても保存時の暗号化が適用されます。",
          "保存時にも保護が適用されます。",
          "利用者のアクセス制御は別途必要です。"
        ],
        "reference": "https://cloud.google.com/security/encryption/default-encryption"
      },
      {
        "number": 77,
        "category": "信頼とセキュリティ",
        "prompt": "医療機関の架空データを扱う検証で、保存中と転送中に加えて、計算中のメモリ上のデータも保護したい。対応する仕組みは？",
        "choices": [
          "保存ディスクの暗号化だけ",
          "通信経路の暗号化だけ",
          "冗長化だけ",
          "Confidential Computing"
        ],
        "correct": 3,
        "reasons": [
          "メモリで処理している間の保護には足りません。",
          "データの送受信が保護対象です。",
          "障害対策と処理中の機密性は別の要件です。",
          "ハードウェアを利用して処理中のデータの保護を強化します。"
        ],
        "reference": "https://cloud.google.com/confidential-computing/docs/confidential-computing-overview"
      },
      {
        "number": 78,
        "category": "信頼とセキュリティ",
        "prompt": "社内のクラウド利用審査で、Google Cloudが顧客データをどう取り扱い、どのようなプライバシー上の約束をしているか調べます。最初に参照する資料は？",
        "choices": [
          "月次の請求明細",
          "サービスの稼働状況",
          "Google Cloudのプライバシー関連資料",
          "リージョン別の電力情報"
        ],
        "correct": 2,
        "reasons": [
          "支払額の情報だけではデータの取り扱いは分かりません。",
          "障害情報とプライバシー方針は別です。",
          "顧客データに関する方針や保護の取り組みを確認できます。",
          "電源構成からデータ利用方針は判断できません。"
        ],
        "reference": "https://cloud.google.com/privacy"
      },
      {
        "number": 79,
        "category": "クラウド運用と拡大",
        "prompt": "今後のクラウド費用をプロジェクト別・サービス別に自社の売上表と組み合わせ、SQLで毎月集計します。明細の手動転記を減らす仕組みは？",
        "choices": [
          "予算超過の通知だけ",
          "料金計算ツールで毎月見積もる",
          "稼働時間の監視だけ",
          "Cloud BillingからBigQueryへの費用データのエクスポート"
        ],
        "correct": 3,
        "reasons": [
          "しきい値の通知からは全明細を取得できません。",
          "見積額と実際の利用明細は異なります。",
          "処理時間だけでは全サービスの費用を集計できません。",
          "請求データを継続的に取り込み、自社の表と分析できます。"
        ],
        "reference": "https://docs.cloud.google.com/billing/docs/how-to/export-data-bigquery"
      },
      {
        "number": 80,
        "category": "クラウド運用と拡大",
        "prompt": "一つのプロジェクトを複数の製品チームが利用します。対応リソースの費用を今後チーム別に集計するため、作成時に共通化したいルールは？",
        "choices": [
          "担当チームを表すラベルのキーと値を統一する",
          "全リソースを同じリージョンに置く",
          "チームごとに異なる時刻に監視する",
          "全チームの費用を合計して均等に割る"
        ],
        "correct": 0,
        "reasons": [
          "同じ分類で請求データをまとめられます。",
          "場所が同じでも担当は識別できません。",
          "監視時刻では利用費の帰属を表せません。",
          "実際のリソース利用に応じた集計になりません。"
        ],
        "reference": "https://cloud.google.com/resource-manager/docs/labels-overview"
      },
      {
        "number": 81,
        "category": "クラウド運用と拡大",
        "prompt": "通販サイトの受注処理にかかったクラウド費用は先月10万円、今月12万円。処理件数は先月1万件、今月1万5千件でした。同じ範囲の費用で注文1件当たりのコストを比べると？",
        "choices": [
          "20％増えた",
          "20％減った",
          "50％増えた",
          "変わらない"
        ],
        "correct": 1,
        "reasons": [
          "20％増えたのは費用の総額です。",
          "先月は10円、今月は8円なので、1件当たりでは2円、つまり20％減りました。",
          "50％増えたのは注文の処理件数です。",
          "費用と処理件数の伸び率が異なるため、単価も変化しています。"
        ],
        "reference": "https://cloud.google.com/learn/what-is-finops"
      },
      {
        "number": 82,
        "category": "クラウドによるデジタル変革",
        "prompt": "予約サイトのドメイン名を変えずに、接続先の固定IPv4アドレスを切り替えたい。現在はAレコードで直接指定している。どの情報を更新する？",
        "choices": [
          "Webページのタイトル",
          "ネットワークの帯域幅",
          "請求先アカウント",
          "DNSのAレコードの値"
        ],
        "correct": 3,
        "reasons": [
          "表示される見出しを変えても接続先は変わりません。",
          "転送できる量の設定です。",
          "費用の支払い先を管理します。",
          "ドメイン名に対応するIPv4アドレスを変更できます。"
        ],
        "reference": "https://cloud.google.com/dns/docs/overview"
      },
      {
        "number": 83,
        "category": "クラウドによるデジタル変革",
        "prompt": "来店予約を処理するサーバー1台の性能には上限がある。各要求を独立に処理できるとき、水平スケーリングに当たる対応は？",
        "choices": [
          "同じ役割のサーバーを増やして要求を分散する",
          "1台のCPU数を増やす",
          "1台のメモリを増やす",
          "古い予約の保存期間を短縮する"
        ],
        "correct": 0,
        "reasons": [
          "処理を担う台数を増やす方式です。",
          "個々の性能を高める垂直スケーリングです。",
          "台数は変わりません。",
          "データ量は減っても処理する台数は増えません。"
        ],
        "reference": "https://docs.cloud.google.com/architecture/framework/reliability/horizontal-scalability"
      },
      {
        "number": 84,
        "category": "クラウドによるデジタル変革",
        "prompt": "受付、審査、発送の各担当がメール添付の台帳を別々に更新し、最新版の確認に時間がかかっています。クラウドの共同作業機能でこの手間を直接減らす方法は？",
        "choices": [
          "添付ファイルの送信回数を増やす",
          "全員の端末の容量を増やす",
          "権限を設定した共通の台帳を全担当が参照し更新する",
          "台帳を各自別の保存先に移す"
        ],
        "correct": 2,
        "reasons": [
          "各自のコピーは依然として分かれています。",
          "台帳の整合性は改善されません。",
          "同じ情報に対して作業するため、コピー同士の照合を減らせます。",
          "更新が分かれる原因が残ります。"
        ],
        "reference": "https://cloud.google.com/learn/advantages-of-cloud-computing"
      },
      {
        "number": 85,
        "category": "Google Cloudでのデータ変革",
        "prompt": "Cloud Storageに年1回程度読む記録を数年間保管する。読み出し時の料金は許容でき、保管単価を優先するが、必要なときにはオンラインで読みたい。どのクラスが適する？",
        "choices": [
          "Standard",
          "Nearline",
          "Archive",
          "Coldline"
        ],
        "correct": 2,
        "reasons": [
          "頻繁な読み書きに向き、保管単価を最優先する条件とは異なります。",
          "月に1回程度のアクセスが目安で、さらに低頻度向けのクラスがあります。",
          "年に1回以下のアクセスを想定し、事前の復元処理なしで読み出せます。",
          "四半期に1回程度が目安で、長期かつ年1回の保管にはさらに低単価な選択肢があります。"
        ],
        "reference": "https://cloud.google.com/storage/docs/storage-classes"
      },
      {
        "number": 86,
        "category": "Google Cloudでのデータ変革",
        "prompt": "撮影後30日間は写真をよく使うが、それ以降は月に一度程度です。Cloud Storageで作成からの日数に応じて自動でNearlineへ移したい。使う機能は？",
        "choices": [
          "オブジェクトのライフサイクル管理",
          "オブジェクトのバージョニング",
          "予算アラート",
          "アクセス権の付与"
        ],
        "correct": 0,
        "reasons": [
          "経過日数を条件にストレージクラスの変更を指定できます。",
          "過去の版を保つための仕組みです。",
          "支出状況を知らせても写真のクラスを変更しません。",
          "利用者の操作範囲を管理する機能です。"
        ],
        "reference": "https://cloud.google.com/storage/docs/lifecycle"
      },
      {
        "number": 87,
        "category": "Google Cloudでのデータ変革",
        "prompt": "顧客表には住所を1人1件だけ保存し、注文表には同じ人の注文が複数行ある。注文ごとに現在の住所を表示し、転居時は顧客表だけを直したい。どう設計する？",
        "choices": [
          "注文ごとに住所のコピーだけを保存する",
          "顧客IDで両表を関連付けて参照時に結合する",
          "両表の行番号が同じものを対応させる",
          "顧客の氏名だけで照合する"
        ],
        "correct": 1,
        "reasons": [
          "住所が変わると更新箇所が増えます。",
          "一つの顧客行を複数の注文から参照できます。",
          "一人に複数注文があると対応しません。",
          "同姓同名の顧客を区別できません。"
        ],
        "reference": "https://cloud.google.com/learn/what-is-a-relational-database"
      },
      {
        "number": 88,
        "category": "AIの活用",
        "prompt": "過去の配送に「時間内」「遅延」の正解ラベルを付けた。新しい注文がどちらに当たるかを予測する機械学習の課題は？",
        "choices": [
          "回帰",
          "クラスタリング",
          "次元削減",
          "二値分類"
        ],
        "correct": 3,
        "reasons": [
          "遅れた分数のような数値を予測するときに適します。",
          "正解ラベルを使わず類似性で分けます。",
          "特徴量を少ない次元で表すための方法です。",
          "正解が付いた二つの区分のどちらかを予測します。"
        ],
        "reference": "https://cloud.google.com/learn/what-is-machine-learning"
      },
      {
        "number": 89,
        "category": "AIの活用",
        "prompt": "観光写真の整理で「山」「海」「船」など一般的な内容を表すタグを自動で付けたい。独自の学習データはない。どの機能を試す？",
        "choices": [
          "Vision APIのラベル検出",
          "光学文字認識",
          "音声認識",
          "感情分析"
        ],
        "correct": 0,
        "reasons": [
          "画像内の一般的な物体や場面に関するラベルを取得できます。",
          "画像に写った文字を読み取る機能です。",
          "音声を文字に変換する機能です。",
          "文章の肯定的、否定的な傾向を調べます。"
        ],
        "reference": "https://cloud.google.com/vision/docs/labels"
      },
      {
        "number": 90,
        "category": "AIの活用",
        "prompt": "旅行者の感想文から地名や組織名を取り出し、どの場所が話題に上がったか調べたい。Natural Language APIのどの分析が合う？",
        "choices": [
          "文書全体の感情分析",
          "エンティティ分析",
          "構文解析だけ",
          "文書のカテゴリ分類"
        ],
        "correct": 1,
        "reasons": [
          "感想の傾向だけでは話題の地名一覧を得られません。",
          "文章中に登場する場所や組織などを抽出できます。",
          "文法的な構造と地名などの意味分類は異なります。",
          "文書全体の主題と個別の場所の抽出は異なります。"
        ],
        "reference": "https://cloud.google.com/natural-language/docs/analyzing-entities"
      },
      {
        "number": 91,
        "category": "インフラとアプリのモダナイゼーション",
        "prompt": "途中で止まっても再実行できる画像変換を大量に行う。納期には余裕があり、Compute Engineの余剰容量を割安に使いたい。どれを選ぶ？",
        "choices": [
          "通常料金のVMを常時稼働する",
          "単一テナントノードで専有する",
          "VMのマシンタイプだけを大型化する",
          "Spot VM"
        ],
        "correct": 3,
        "reasons": [
          "余剰容量の割引を使う要件に合いません。",
          "物理サーバーの専有が主目的です。",
          "性能を変えても余剰容量を使う契約にはなりません。",
          "中断を許容できる処理で余剰容量を低価格で利用できます。"
        ],
        "reference": "https://cloud.google.com/compute/docs/instances/spot"
      },
      {
        "number": 92,
        "category": "インフラとアプリのモダナイゼーション",
        "prompt": "対応言語で作ったWebアプリをソースコードから提供したい。サーバーの管理もコンテナイメージの作成も自社で行わず、Googleが用意した標準ランタイムを使う。どれが合う？",
        "choices": [
          "自社管理の物理サーバー",
          "Compute Engine上でOSから自社構築",
          "App Engineスタンダード環境",
          "Cloud Storageの静的サイト"
        ],
        "correct": 2,
        "reasons": [
          "ハードウェアを自社で維持する必要があります。",
          "OSや実行環境の管理が残ります。",
          "対応する実行環境にアプリを配置し、基盤の管理を任せられます。",
          "サーバー側でアプリのコードを実行する環境ではありません。"
        ],
        "reference": "https://docs.cloud.google.com/appengine/docs/standard/overview"
      },
      {
        "number": 93,
        "category": "インフラとアプリのモダナイゼーション",
        "prompt": "工場の制御アプリは専用機器に直接接続しており、当面は現地の設備で使い続ける。他の業務だけをクラウドへ移す場合、この制御アプリの移行方針は？",
        "choices": [
          "Retire（廃止）",
          "Rehost（移設）",
          "Refactor（再設計）",
          "Retain（現状維持）"
        ],
        "correct": 3,
        "reasons": [
          "制御アプリは引き続き使用します。",
          "実行場所も変更しない方針です。",
          "アプリの内部構造を作り直す計画ではありません。",
          "機器への依存があるため、現在の環境に残します。"
        ],
        "reference": "https://docs.cloud.google.com/docs/migration/overview/migrate-modernize-overview"
      },
      {
        "number": 94,
        "category": "信頼とセキュリティ",
        "prompt": "Google CloudのIAMで、担当者に必要な操作を毎回一つずつ列挙する代わりに、関連する権限をひとまとまりで割り当てる。このまとまりを何と呼ぶ？",
        "choices": [
          "プリンシパル",
          "リソース",
          "ロール",
          "リージョン"
        ],
        "correct": 2,
        "reasons": [
          "権限を受け取る利用者やサービスなどです。",
          "アクセスの対象です。",
          "複数の権限をまとめて付与する単位です。",
          "リソースを配置する地理的な範囲です。"
        ],
        "reference": "https://cloud.google.com/iam/docs/overview"
      },
      {
        "number": 95,
        "category": "信頼とセキュリティ",
        "prompt": "規制対象の事業部がGoogle Cloud上に新しい環境を作る。対応する制度向けに用意された制御パッケージで、データの保存場所などの要件を管理したい。どれを検討する？",
        "choices": [
          "Cloud CDN",
          "Assured Workloads",
          "料金計算ツール",
          "Cloud Translation"
        ],
        "correct": 1,
        "reasons": [
          "コンテンツの配信を高速化します。",
          "対象制度に合わせた制御を適用し、準拠に向けた管理を支援します。",
          "想定する構成の費用を見積もります。",
          "文章の言語を変換します。"
        ],
        "reference": "https://cloud.google.com/assured-workloads/docs/overview"
      },
      {
        "number": 96,
        "category": "信頼とセキュリティ",
        "prompt": "本番の設定変更について、誰がいつどのリソースを変更したかを後から説明したい。Google Cloudで管理操作の記録を確認するには？",
        "choices": [
          "Cloud Audit Logsの管理アクティビティ監査ログ",
          "CPU使用率のグラフ",
          "請求明細",
          "公開サービスのステータスページ"
        ],
        "correct": 0,
        "reasons": [
          "構成を変更する管理操作と実行主体を追跡できます。",
          "負荷の推移だけでは変更者を識別できません。",
          "使用量と費用が主な情報です。",
          "個別プロジェクトでの管理者の操作記録ではありません。"
        ],
        "reference": "https://cloud.google.com/logging/docs/audit"
      },
      {
        "number": 97,
        "category": "信頼とセキュリティ",
        "prompt": "社内ネットワークからでも、場所だけで信頼せず、利用者の本人確認や端末の状態などを基に業務アプリへのアクセスを判断する考え方は？",
        "choices": [
          "水平スケーリング",
          "データの冗長化",
          "ゼロトラスト",
          "従量課金"
        ],
        "correct": 2,
        "reasons": [
          "負荷に応じて台数を変える考え方です。",
          "障害時にもデータを使えるよう複製します。",
          "接続場所だけに依存せず、利用者や端末の情報を評価します。",
          "利用量に応じて費用を算定します。"
        ],
        "reference": "https://cloud.google.com/learn/what-is-zero-trust"
      },
      {
        "number": 98,
        "category": "クラウド運用と拡大",
        "prompt": "研修用プロジェクトで、あるリージョンに同時に確保できる仮想CPU数を抑えたい。金額の通知よりもリソース量そのものに上限を設けたい。何を見直す？",
        "choices": [
          "請求予算の通知先",
          "該当リージョンのCPU割り当て上限（クォータ）",
          "請求レポートの表示期間",
          "費用集計用のラベル"
        ],
        "correct": 1,
        "reasons": [
          "通知先を変えてもCPU数は制限されません。",
          "対象のリソース量を制限できます。費用全体の上限とは別です。",
          "集計範囲の変更であり、割り当て上限には影響しません。",
          "用途別に分類できますが数量を制限しません。"
        ],
        "reference": "https://cloud.google.com/docs/quotas/overview"
      },
      {
        "number": 99,
        "category": "クラウド運用と拡大",
        "prompt": "予約APIで「正常に応答できたリクエストの割合」を毎日実測している。目標と比較するために使うこの指標は？",
        "choices": [
          "SLI",
          "SLO",
          "SLA",
          "RTO"
        ],
        "correct": 0,
        "reasons": [
          "実際のサービス水準を測定する指標です。",
          "指標について目指す水準です。",
          "利用者と合意したサービス水準などを定めます。",
          "障害から復旧するまでの目標時間です。"
        ],
        "reference": "https://cloud.google.com/stackdriver/docs/solutions/slo-monitoring"
      },
      {
        "number": 100,
        "category": "クラウド運用と拡大",
        "prompt": "月間10万件のリクエストのうち99.9％以上を成功させる目標がある。既に60件失敗した。月間件数が確定した場合、目標を守れる残りの失敗許容件数は？",
        "choices": [
          "60件",
          "100件",
          "940件",
          "40件"
        ],
        "correct": 3,
        "reasons": [
          "既に発生した失敗件数です。",
          "月全体の許容件数であり使用分を引いていません。",
          "許容割合を1％とした場合の残りです。",
          "許容できる失敗は10万件の0.1％で100件です。既に60件を使ったので残り40件です。"
        ],
        "reference": "https://cloud.google.com/stackdriver/docs/solutions/slo-monitoring"
      }
    ]
  }
};
