window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "アクセス管理",
        "prompt": "月次報告専用のバケットがあります。監査チームに、このバケット内の全ファイルの一覧と閲覧だけを許可するには？",
        "choices": [
          "プロジェクトで Storage Object Viewer",
          "対象バケットで Storage Object Viewer",
          "対象バケットで Storage Object Creator",
          "対象バケットで Storage Object Admin"
        ],
        "correct": 1,
        "reasons": [
          "他のバケットにも閲覧権限が及びます。",
          "一覧と読み取りを対象内に限定できます。",
          "作成用で、既存の報告を読めません。",
          "変更や削除まで許すため権限が過大です。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/access-control/iam-roles"
      },
      {
        "number": 2,
        "category": "アクセス管理",
        "prompt": "営業部の全プロジェクトを専用フォルダにまとめています。今後そこに作るプロジェクトにも同じ閲覧ロールを引き継ぐには、どこで営業部グループに付与しますか？",
        "choices": [
          "会社の組織ルート",
          "現在ある各プロジェクト",
          "請求先アカウント",
          "営業部のフォルダ"
        ],
        "correct": 3,
        "reasons": [
          "他部門も対象になります。",
          "将来のプロジェクトには引き継がれません。",
          "請求の管理単位はプロジェクトの親フォルダではありません。",
          "配下の既存・新規プロジェクトに権限が継承されます。"
        ],
        "reference": "https://docs.cloud.google.com/iam/docs/resource-hierarchy-access-control"
      },
      {
        "number": 3,
        "category": "アクセス管理",
        "prompt": "期末監査の閲覧ロールを指定日時までに限ります。他の付与経路はありません。期限後の手動解除を不要にするには？",
        "choices": [
          "IAM Conditions でリクエスト時刻に上限を設定",
          "グループ名に期限を書く",
          "ログの保持期間を監査期間に合わせる",
          "期限日に予算通知を送る"
        ],
        "correct": 0,
        "reasons": [
          "期限後は条件が成立せず、この付与は有効になりません。",
          "名称は時刻の判定に使われません。",
          "変わるのは記録の保存期間です。",
          "費用の通知に権限を解除する効果はありません。"
        ],
        "reference": "https://docs.cloud.google.com/iam/docs/conditions-overview"
      },
      {
        "number": 4,
        "category": "アクセス管理",
        "prompt": "社外の認証基盤で動く集計ジョブが Google Cloud に接続します。固定鍵を保管せず、既存の外部IDを使う方法は？",
        "choices": [
          "サービスアカウント鍵を毎月交換",
          "担当者の個人アカウントを共用",
          "Workload Identity Federation",
          "外部IDをリソースのラベルに記入"
        ],
        "correct": 2,
        "reasons": [
          "交換の間も固定鍵の保管が必要です。",
          "ジョブの外部IDを利用できず、担当者との区別も困難です。",
          "信頼した外部IDに基づき短期認証情報を取得できます。",
          "ラベルに認証情報を交換する機能はありません。"
        ],
        "reference": "https://docs.cloud.google.com/iam/docs/workload-identity-federation"
      },
      {
        "number": 5,
        "category": "アクセス管理",
        "prompt": "親の許可ポリシーで付与済みの権限について、特定チームにだけ対象操作を明示的に禁止したいです。拒否に対応する権限で使える仕組みは？",
        "choices": [
          "IAM の拒否ポリシー",
          "子で閲覧ロールを追加",
          "子の許可一覧からチーム名を省く",
          "操作ログを長期保存"
        ],
        "correct": 0,
        "reasons": [
          "該当する明示的拒否が許可より優先されます。",
          "許可は加算され、親の付与は消えません。",
          "親からの継承は止まりません。",
          "記録の保持だけでは操作を制限できません。"
        ],
        "reference": "https://docs.cloud.google.com/iam/docs/deny-overview"
      },
      {
        "number": 6,
        "category": "通信と境界保護",
        "prompt": "分析部門は IAM に加え、対応する Google Cloud サービスのデータが指定境界を越える移動を制限したいと考えています。何を設計しますか？",
        "choices": [
          "Cloud NAT の外部IP",
          "Cloud DNS のゾーン",
          "請求用のラベル",
          "VPC Service Controls のサービス境界"
        ],
        "correct": 3,
        "reasons": [
          "送信元の変換だけではサービス境界になりません。",
          "名前解決はデータ移動の許可を判定しません。",
          "費用の分類用で、境界の強制はできません。",
          "対応サービスの内外にまたがるアクセスを制御できます。"
        ],
        "reference": "https://docs.cloud.google.com/vpc-service-controls/docs/overview"
      },
      {
        "number": 7,
        "category": "通信と境界保護",
        "prompt": "外部IPを持たないVMから対応する Google API を使います。一般のインターネット向け通信は不要で、標準の経路とDNSは準備済みです。サブネットで有効にする機能は？",
        "choices": [
          "VPC フローログ",
          "プライベートゾーンのログ",
          "限定公開の Google アクセス",
          "外部ロードバランサの受信設定"
        ],
        "correct": 2,
        "reasons": [
          "通信の観測用で、到達性は変わりません。",
          "名前解決を記録しても接続は提供されません。",
          "内部IPだけのVMから対応APIに到達できます。",
          "VMからAPIへの送信経路を提供しません。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/private-google-access"
      },
      {
        "number": 8,
        "category": "通信と境界保護",
        "prompt": "小規模な支店とVPCを既存のインターネット回線で結び、拠点間のIP通信を暗号化したい場合は？",
        "choices": [
          "Cloud Router 単体",
          "Cloud VPN",
          "VPC ピアリング単体",
          "Cloud NAT 単体"
        ],
        "correct": 1,
        "reasons": [
          "経路交換を担当し、暗号化トンネルは提供しません。",
          "IPsecトンネルで拠点間の通信を保護します。",
          "VPC同士の接続用で支店の機器とは結べません。",
          "アドレス変換で拠点間暗号化は行いません。"
        ],
        "reference": "https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/overview"
      },
      {
        "number": 9,
        "category": "通信と境界保護",
        "prompt": "外部アプリケーション ロードバランサで公開する予約サイトに、HTTPリクエストの条件に応じた許可・拒否を適用するには？",
        "choices": [
          "Cloud CDN のキャッシュ期間",
          "Cloud DNS のTTL",
          "Cloud Armor のセキュリティポリシー",
          "バックエンドのヘルスチェック"
        ],
        "correct": 2,
        "reasons": [
          "応答を再利用する時間の設定です。",
          "名前解決結果の保持時間です。",
          "対応するバックエンドでリクエスト単位の判定を行えます。",
          "配信先の健全性を調べる仕組みです。"
        ],
        "reference": "https://docs.cloud.google.com/armor/docs/cloud-armor-overview"
      },
      {
        "number": 10,
        "category": "データ保護",
        "prompt": "Cloud KMS の対称鍵を自動ローテーションしました。旧バージョンで暗号化した帳票も引き続き読みたい場合、正しい理解は？",
        "choices": [
          "旧版の復号が必要な間はその版を利用可能にする",
          "旧版は即座に破棄できる",
          "新版で旧暗号文も直接復号できる",
          "ローテーションで全帳票が再暗号化される"
        ],
        "correct": 0,
        "reasons": [
          "新しい主バージョンができても既存の暗号文は自動更新されません。",
          "再暗号化前に破棄すると旧帳票を復号できなくなります。",
          "暗号化に使ったバージョンが必要です。",
          "鍵の更新と既存データの再暗号化は別の作業です。"
        ],
        "reference": "https://docs.cloud.google.com/kms/docs/key-rotation"
      },
      {
        "number": 11,
        "category": "データ保護",
        "prompt": "大容量の画像をアプリ側でエンベロープ暗号化します。Cloud KMS 内の鍵暗号鍵（KEK）とデータ暗号鍵（DEK）の役割は？",
        "choices": [
          "画像と平文DEKを同じ公開場所に保存",
          "KEKをアプリに取り出して画像を暗号化",
          "画像のハッシュだけを保存",
          "画像をDEKで暗号化し、DEKをKEKで保護"
        ],
        "correct": 3,
        "reasons": [
          "画像を解く鍵が保護されません。",
          "KMS内でKEKを管理する設計に反します。",
          "ハッシュから画像を復元できません。",
          "画像本体は手元で処理し、鍵を包む役割をKMSに任せられます。"
        ],
        "reference": "https://docs.cloud.google.com/kms/docs/envelope-encryption"
      },
      {
        "number": 12,
        "category": "データ保護",
        "prompt": "研修用の問い合わせ記録で、検出した電話番号の各文字を同じ記号に置換し、桁数は残したいです。Sensitive Data Protection のどの変換を使いますか？",
        "choices": [
          "検出部分の削除",
          "文字マスキング",
          "情報タイプ名への置換",
          "日付シフト"
        ],
        "correct": 1,
        "reasons": [
          "番号の長さも失われます。",
          "各文字を指定記号に置き換えられます。",
          "一定のラベルになり桁数を表しません。",
          "日付をずらす変換で、電話番号には適しません。"
        ],
        "reference": "https://docs.cloud.google.com/sensitive-data-protection/docs/transformations-reference"
      },
      {
        "number": 13,
        "category": "データ保護",
        "prompt": "契約書用バケットの保持期間を検証済みです。期間内の削除を防ぎ、後から保持期間を短縮できないようにする方法は？",
        "choices": [
          "オブジェクトのバージョニングだけを有効化",
          "ライフサイクルで期限後の削除を予約",
          "保持期間をラベルに記載",
          "保持ポリシーを Bucket Lock でロック"
        ],
        "correct": 3,
        "reasons": [
          "世代を残せても保持期間の短縮禁止にはなりません。",
          "期限より早い手動削除を禁止する設定ではありません。",
          "ラベルは削除制限を強制しません。",
          "短縮や解除ができなくなるため、確定後に使います。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/bucket-lock"
      },
      {
        "number": 14,
        "category": "データ保護",
        "prompt": "外部サービスの接続用シークレットを更新します。新旧の値を区別して段階的にアプリを切り替えたい場合は？",
        "choices": [
          "値をリソース名に含める",
          "Secret Manager に新しいバージョンを追加",
          "更新前に旧版を破棄",
          "Cloud KMS で暗号鍵を更新するだけ"
        ],
        "correct": 1,
        "reasons": [
          "名称は秘密の値を保護する場所ではありません。",
          "バージョンを指定して利用先ごとに切り替えられます。",
          "旧版を使うアプリが継続利用できません。",
          "外部サービスの接続用の値自体は更新されません。"
        ],
        "reference": "https://docs.cloud.google.com/secret-manager/docs/overview"
      },
      {
        "number": 15,
        "category": "セキュリティ運用",
        "prompt": "昨日、誰がプロジェクトの IAM ポリシーを変更したかを調べます。最初に確認する監査ログは？",
        "choices": [
          "管理アクティビティ",
          "データアクセス",
          "システムイベント",
          "ポリシー拒否"
        ],
        "correct": 0,
        "reasons": [
          "構成や権限の変更を記録します。",
          "データの読み書きなどを調べる用途で、今回の構成変更とは異なります。",
          "Google側のシステムによる変更が対象です。",
          "拒否された操作の調査用で、成功した変更とは異なります。"
        ],
        "reference": "https://docs.cloud.google.com/logging/docs/audit"
      },
      {
        "number": 16,
        "category": "セキュリティ運用",
        "prompt": "複数の子プロジェクトで今後発生する監査ログを、組織から中央のログバケットへまとめて転送するには？",
        "choices": [
          "組織直下だけを対象とするシンク",
          "中央でログビューだけを作成",
          "子を含む組織の集約シンク",
          "各プロジェクトの保持期間を延長"
        ],
        "correct": 2,
        "reasons": [
          "子プロジェクトの記録が対象外です。",
          "ビューは保存済みログの表示範囲を決めるものです。",
          "配下のログを条件で選び、指定した宛先へ送れます。",
          "保存先は分散したままです。"
        ],
        "reference": "https://docs.cloud.google.com/logging/docs/routing/overview"
      },
      {
        "number": 17,
        "category": "セキュリティ運用",
        "prompt": "クラウド資産の保護設定が推奨構成から外れていないかを継続的に調べ、検出結果を Security Command Center に集めたい場合は？",
        "choices": [
          "Security Health Analytics",
          "Cloud Billing の予算",
          "Cloud Trace",
          "Cloud Profiler"
        ],
        "correct": 0,
        "reasons": [
          "構成上の問題を検出して結果を報告します。",
          "費用の超過を監視する機能です。",
          "リクエストの遅延分析に使います。",
          "実行中の処理のCPUやメモリ使用状況を分析します。"
        ],
        "reference": "https://docs.cloud.google.com/security-command-center/docs/concepts-security-sources"
      },
      {
        "number": 18,
        "category": "セキュリティ運用",
        "prompt": "重要な設定変更のログが1件でも条件に一致したら、通知間隔の制限内で担当者に知らせたいです。件数の集計は不要です。どれを用意しますか？",
        "choices": [
          "ログの保存済みクエリだけ",
          "ログバケットの保持期間だけ",
          "ログベースのアラートと通知チャネル",
          "定期的な費用レポート"
        ],
        "correct": 2,
        "reasons": [
          "検索条件を再利用できますが通知しません。",
          "記録を残す長さを設定します。",
          "個別のログに条件を適用し、指定先への通知を設定できます。",
          "設定変更の発生を条件にできません。"
        ],
        "reference": "https://docs.cloud.google.com/logging/docs/alerting/log-based-alerts"
      },
      {
        "number": 19,
        "category": "コンプライアンス",
        "prompt": "規制対象の部門が、新しい環境に対応する規制要件向けの制御をまとめて適用したいです。Google Cloud で最初に検討するサービスは？",
        "choices": [
          "Cloud Monitoring の稼働時間チェック",
          "Assured Workloads",
          "請求先の分割",
          "プロジェクト名の統一"
        ],
        "correct": 1,
        "reasons": [
          "可用性を調べる機能で、規制向けの制御を適用しません。",
          "対象の要件に合う制御パッケージを選べます。適合性の最終確認は組織にも必要です。",
          "費用の管理は分けられますが、規制向け設定は強制されません。",
          "命名規則だけではリソースの制約になりません。"
        ],
        "reference": "https://docs.cloud.google.com/assured-workloads/docs/overview"
      },
      {
        "number": 20,
        "category": "コンプライアンス",
        "prompt": "組織ポリシーでリソースの作成場所を制限します。すでに許可地域外で稼働する資産がある場合の計画は？",
        "choices": [
          "全資産が自動で許可地域へ移るのを待つ",
          "既存資産はすべて自動削除されると見込む",
          "全サービスの全データの所在地が保証されると判断",
          "対応する新規作成を制限し、既存資産は別途調査・移行する"
        ],
        "correct": 3,
        "reasons": [
          "場所の制限に移行機能はありません。",
          "過去の作成にさかのぼって削除されません。",
          "制約の対応範囲はサービスやリソースによって異なります。",
          "制限は既存資産を自動で移動しないため、対象サービスも確認します。"
        ],
        "reference": "https://docs.cloud.google.com/organization-policy/restrict-locations"
      },
      {
        "number": 21,
        "category": "コンプライアンス",
        "prompt": "サポート対応の後、対象サービスで Google 担当者が顧客データにアクセスした記録と理由を確認したいです。契約と設定が対応している場合、どれを調べますか？",
        "choices": [
          "Access Approval の承認依頼",
          "VPC フローログ",
          "Access Transparency ログ",
          "Cloud Billing の費用明細"
        ],
        "correct": 2,
        "reasons": [
          "承認依頼は事前の判断用で、アクセスが実際に行われた記録とは異なります。",
          "通信の記録から担当者のアクセス理由は分かりません。",
          "対象となる Google 担当者のアクセスとその理由を事後に確認できます。",
          "料金の内訳からデータへのアクセス理由は分かりません。"
        ],
        "reference": "https://docs.cloud.google.com/assured-workloads/access-transparency/docs/overview"
      },
      {
        "number": 22,
        "category": "アクセス管理",
        "prompt": "協力会社の担当者が、自社の外部IDプロバイダで認証して Google Cloud コンソールを使います。担当者ごとの Google アカウントを新設せず、人のIDを連携する仕組みは？",
        "choices": [
          "Workload Identity Federation",
          "Workforce Identity Federation",
          "サービスアカウントの共有",
          "Cloud Directory Sync"
        ],
        "correct": 1,
        "reasons": [
          "主な対象はアプリやジョブなどのワークロードです。",
          "従業員や協力会社の人のIDを外部の認証基盤と連携できます。",
          "個人ごとの外部IDを使う要件を満たしません。",
          "ディレクトリを同期してアカウントを管理する方式で、今回の連携方式とは異なります。"
        ],
        "reference": "https://docs.cloud.google.com/iam/docs/workforce-identity-federation"
      },
      {
        "number": 23,
        "category": "アクセス管理",
        "prompt": "保守担当者は必要なときだけ理由を添えて管理権限を申請し、承認後の2時間だけ使います。この申請と失効を一元管理する機能は？",
        "choices": [
          "IAM Recommender",
          "Access Approval",
          "Policy Troubleshooter",
          "Privileged Access Manager"
        ],
        "correct": 3,
        "reasons": [
          "権限の見直しを提案しますが、都度の申請は処理しません。",
          "Google 担当者による対象データへのアクセスを審査する仕組みです。",
          "権限判定の理由を調査する機能で、一時付与は行いません。",
          "対象ロール、承認者、付与期間を定義し、一時的な権限を管理できます。"
        ],
        "reference": "https://docs.cloud.google.com/iam/docs/pam-overview"
      },
      {
        "number": 24,
        "category": "アクセス管理",
        "prompt": "専用の Compute Engine VM で毎晩、集計プログラムが動きます。利用者のログインや長期鍵ファイルに依存せず、必要な読み取りだけを許す設計は？",
        "choices": [
          "専用サービスアカウントをVMに関連付け、必要な閲覧権限を付与",
          "担当者の個人認証情報をVMに保存",
          "専用の秘密鍵ファイルをVMイメージに組み込む",
          "プロジェクトの編集者権限を持つIDを関連付ける"
        ],
        "correct": 0,
        "reasons": [
          "アプリはVMに関連付けたIDで短期の認証情報を利用できます。",
          "担当者のアカウントに処理が依存します。",
          "長期鍵をイメージごとに管理する必要が生じます。",
          "認証はできますが、読み取り以外の変更権限も持ってしまいます。"
        ],
        "reference": "https://docs.cloud.google.com/compute/docs/access/service-accounts"
      },
      {
        "number": 25,
        "category": "アクセス管理",
        "prompt": "業務に必要な権限はすべてカスタムロールに対応しています。事前定義ロールの組合せでは必ず不要な更新権限が残ります。どう設計しますか？",
        "choices": [
          "事前定義ロールの定義を直接編集する",
          "余分な権限を含むロールに閲覧ロールを追加する",
          "必要な権限だけでカスタムロールを作り、定期的に見直す",
          "同じロールをグループ経由で付与する"
        ],
        "correct": 2,
        "reasons": [
          "事前定義ロールの内容は Google が管理します。",
          "許可を追加しても更新権限は消えません。",
          "権限を個別に選べます。将来の業務変更に合わせた管理も必要です。",
          "対象者の管理は容易になりますが、ロールの権限は変わりません。"
        ],
        "reference": "https://docs.cloud.google.com/iam/docs/roles-overview"
      },
      {
        "number": 26,
        "category": "アクセス管理",
        "prompt": "異動後の社員が特定リソースを閲覧できる理由を調べます。対象者、リソース、権限を指定し、今のポリシーでの判定を変更なしで確認するには？",
        "choices": [
          "Policy Troubleshooter",
          "Policy Simulator",
          "Cloud Billing レポート",
          "監査ログで過去の閲覧だけを探す"
        ],
        "correct": 0,
        "reasons": [
          "指定した組合せにどのポリシーが影響するか調査できます。",
          "変更案の影響を事前評価する用途で、今回は変更案がありません。",
          "費用の内訳から許可の理由は分かりません。",
          "過去の実績だけでは現在の権限判定を説明できません。"
        ],
        "reference": "https://docs.cloud.google.com/policy-intelligence/docs/troubleshoot-access"
      },
      {
        "number": 27,
        "category": "通信と境界保護",
        "prompt": "移行前にVM同士の通信傾向を把握します。通信本文は不要で、送信元・宛先や通信量の傾向をサンプルから調べるには？",
        "choices": [
          "Cloud DNS のクエリログ",
          "管理アクティビティ監査ログ",
          "VMのCPU使用率",
          "VPC フローログ"
        ],
        "correct": 3,
        "reasons": [
          "名前解決の記録で、接続時の転送量は示しません。",
          "構成の変更が中心で、VM間の通信量は記録しません。",
          "処理負荷は示しますが、通信相手を区別できません。",
          "サンプリングした通信を集約し、接続先やバイト数などを確認できます。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/flow-logs"
      },
      {
        "number": 28,
        "category": "通信と境界保護",
        "prompt": "複数の事業部に共通する通信制限を組織で定義し、部門ごとのVPCに同じルールを手で複製する作業をなくしたいです。何を使いますか？",
        "choices": [
          "各VPCに個別のファイアウォール ルール",
          "組織に関連付けた階層型ファイアウォール ポリシー",
          "組織の請求先アカウント",
          "各VMのログ収集設定"
        ],
        "correct": 1,
        "reasons": [
          "個別の設定と更新が残ります。",
          "リソース階層を使い、配下のネットワークに共通ルールを適用できます。",
          "請求をまとめても通信ルールは継承されません。",
          "通信の観測と制限の適用は別の役割です。"
        ],
        "reference": "https://docs.cloud.google.com/firewall/docs/firewall-policies-overview"
      },
      {
        "number": 29,
        "category": "通信と境界保護",
        "prompt": "社内の勤怠Webアプリだけに、利用者のIDとIAMの許可を確認したうえでアクセスさせたいです。社内ネットワーク全体への接続を前提としない仕組みは？",
        "choices": [
          "Cloud VPN の拠点間接続だけ",
          "Cloud CDN",
          "Identity-Aware Proxy",
          "Cloud NAT"
        ],
        "correct": 2,
        "reasons": [
          "拠点を結んでも個々の利用者のアプリ権限は判定しません。",
          "配信の高速化が目的で、社員のIAM判定を代行しません。",
          "アプリの手前で利用者を認証し、許可を確認します。",
          "アドレス変換だけではアプリの利用者を認可できません。"
        ],
        "reference": "https://docs.cloud.google.com/iap/docs/concepts-overview"
      },
      {
        "number": 30,
        "category": "通信と境界保護",
        "prompt": "提供元が公開したサービス アタッチメントに、利用側VPCの内部IPで接続します。両社のVPC全体を接続せず、対象サービスだけを利用するには？",
        "choices": [
          "VPC ネットワーク ピアリング",
          "Private Service Connect エンドポイント",
          "外部IP付きの公開URL",
          "Cloud Router 単体"
        ],
        "correct": 1,
        "reasons": [
          "ネットワーク間の接続で、サービス アタッチメント用の接続先ではありません。",
          "利用側に内部IPの接続先を用意し、公開されたサービスに接続できます。",
          "利用側の内部IPで接続する要件と合いません。",
          "経路の交換だけではサービスの接続先を作れません。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/private-service-connect"
      },
      {
        "number": 31,
        "category": "データ保護",
        "prompt": "社内基準で、暗号処理を Google が管理するハードウェア セキュリティ モジュール内で実施する必要があります。Cloud KMS で選ぶ保護レベルは？",
        "choices": [
          "HSM",
          "SOFTWARE",
          "EXTERNAL",
          "EXTERNAL_VPC"
        ],
        "correct": 0,
        "reasons": [
          "Google が管理するハードウェア内で鍵の保護と暗号処理を行います。",
          "ソフトウェアによる保護で、専用ハードウェアの要件を満たしません。",
          "外部の鍵管理システムを使う方式です。",
          "VPC経由で外部の鍵管理システムを利用する方式です。"
        ],
        "reference": "https://docs.cloud.google.com/kms/docs/protection-levels"
      },
      {
        "number": 32,
        "category": "データ保護",
        "prompt": "鍵管理チームは鍵の作成や更新を担当し、帳票アプリだけが暗号化・復号を行います。他の権限付与はありません。職務を分離する割り当ては？",
        "choices": [
          "両者に管理と暗号化・復号の両方",
          "アプリに鍵管理ロールだけ",
          "管理チームだけに暗号化・復号ロール",
          "管理チームに鍵管理、アプリに対象鍵の暗号化・復号ロール"
        ],
        "correct": 3,
        "reasons": [
          "どちらも両方の役割を担えてしまいます。",
          "鍵の管理権限だけでは帳票を暗号化・復号できません。",
          "アプリが処理できず、管理チームの鍵管理権限も不足します。",
          "鍵のライフサイクル管理と暗号処理を別の主体に分けられます。"
        ],
        "reference": "https://docs.cloud.google.com/kms/docs/separation-of-duties"
      },
      {
        "number": 33,
        "category": "データ保護",
        "prompt": "移行先の Cloud Storage ではオブジェクトごとのACLを使わず、IAMだけでアクセスを一元管理したいです。バケットの設定は？",
        "choices": [
          "公開アクセスの防止だけ",
          "オブジェクトのバージョニング",
          "デフォルトのストレージクラス変更",
          "均一なバケットレベルのアクセス"
        ],
        "correct": 3,
        "reasons": [
          "一般公開を防ぐ設定で、個別ACLの仕組みは残ります。",
          "世代を管理する機能で、アクセス制御方式は変えません。",
          "保存コストや利用特性を選ぶ設定です。",
          "バケットとオブジェクトのACLを無効にし、IAMで管理します。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/uniform-bucket-level-access"
      },
      {
        "number": 34,
        "category": "データ保護",
        "prompt": "Secret Manager でローテーション予定と通知先を設定しました。期限が来たときに外部サービスの認証情報も更新するには、何を追加しますか？",
        "choices": [
          "次の通知を待つだけ",
          "通知を受けて外部の値を更新し、新しい版を登録する処理",
          "シークレットの表示名の変更",
          "監査ログの保存先の変更"
        ],
        "correct": 1,
        "reasons": [
          "通知自体は外部の認証情報を書き換えません。",
          "スケジュールは通知の契機です。実際の更新処理は利用側が用意します。",
          "名前を変えても認証情報の値は更新されません。",
          "記録の管理と値の更新は別です。"
        ],
        "reference": "https://docs.cloud.google.com/secret-manager/docs/rotation-recommendations"
      },
      {
        "number": 35,
        "category": "データ保護",
        "prompt": "問い合わせ文を加工する前に、メールアドレスが含まれる箇所を Sensitive Data Protection で検出します。検査対象として指定する組み込み情報タイプは？",
        "choices": [
          "EMAIL_ADDRESS",
          "IP_ADDRESS",
          "PERSON_NAME",
          "PHONE_NUMBER"
        ],
        "correct": 0,
        "reasons": [
          "メールアドレスの形式を検出する情報タイプです。",
          "ネットワーク上のIPアドレスを検出します。",
          "人名を対象にし、メールアドレスの形式は対象にしません。",
          "電話番号の検出に使います。"
        ],
        "reference": "https://docs.cloud.google.com/sensitive-data-protection/docs/infotypes-reference"
      },
      {
        "number": 36,
        "category": "セキュリティ運用",
        "prompt": "Cloud Storage のオブジェクト本文を誰が読み取ったか、今後の監査に必要です。該当のデータアクセス監査ログが無効なら、どの種類を有効にしますか？",
        "choices": [
          "ADMIN_READ",
          "DATA_WRITE",
          "DATA_READ",
          "管理アクティビティだけ"
        ],
        "correct": 2,
        "reasons": [
          "構成やメタデータなど管理情報の参照が対象です。",
          "保存データの書き込みが対象です。",
          "利用者が保存データを読み取る操作の記録に使います。",
          "管理上の変更記録だけでは本文の閲覧を追えません。"
        ],
        "reference": "https://docs.cloud.google.com/logging/docs/audit/configure-data-access"
      },
      {
        "number": 37,
        "category": "セキュリティ運用",
        "prompt": "中央ログバケットには複数部門のログがあります。保存先を分けずに、運用担当者には担当プロジェクトのログだけを見せたいです。他の閲覧権限はありません。どうしますか？",
        "choices": [
          "対象を絞ったログビューを作り、そのビューにだけ閲覧権限を付ける",
          "バケット全体を閲覧可能にして保存済みクエリを渡す",
          "ログの保持期間を短くする",
          "中央への転送を担当部門だけにする"
        ],
        "correct": 0,
        "reasons": [
          "保存済みログのうち条件に合う範囲を共有できます。",
          "検索条件を外せば他部門も閲覧できてしまいます。",
          "閲覧できる部門の範囲は変わりません。",
          "他部門のログを中央で保存できなくなります。"
        ],
        "reference": "https://docs.cloud.google.com/logging/docs/logs-views"
      },
      {
        "number": 38,
        "category": "セキュリティ運用",
        "prompt": "Security Command Center で、審査済みの例外に該当する今後の検出結果だけを通常の確認対象から外したいです。他の検出は継続します。何を設定しますか？",
        "choices": [
          "検出サービス全体の停止",
          "今ある1件だけを手動でミュート",
          "通知先をすべて削除",
          "例外条件に絞ったミュートルール"
        ],
        "correct": 3,
        "reasons": [
          "例外以外の問題も検出できなくなります。",
          "将来の別の検出結果には適用されません。",
          "他の重要な通知まで届かなくなります。",
          "一致する検出結果をミュートし、無関係な結果は引き続き確認できます。"
        ],
        "reference": "https://docs.cloud.google.com/security-command-center/docs/how-to-mute-findings"
      },
      {
        "number": 39,
        "category": "セキュリティ運用",
        "prompt": "資産台帳を更新するため、対象のクラウド資産の構成変更を Pub/Sub で継続的に受け取りたいです。どの機能を使いますか？",
        "choices": [
          "資産一覧の単発エクスポート",
          "Cloud Asset Inventory のフィード",
          "費用の予算通知",
          "稼働時間チェック"
        ],
        "correct": 1,
        "reasons": [
          "その時点の一覧なので以後の変更は届きません。",
          "対象資産の変更を指定トピックへ継続的に通知できます。",
          "費用のしきい値が契機で、資産変更ごとの通知ではありません。",
          "到達性を調べる機能で、資産設定の差分は配信しません。"
        ],
        "reference": "https://docs.cloud.google.com/asset-inventory/docs/monitoring-asset-changes"
      },
      {
        "number": 40,
        "category": "コンプライアンス",
        "prompt": "対象サービスのサポートで、Google 担当者による顧客データへのアクセス依頼を社内担当者が事前に審査します。対象となる依頼に使う仕組みは？",
        "choices": [
          "Access Transparency",
          "Privileged Access Manager",
          "Access Approval",
          "Cloud Billing の予算通知"
        ],
        "correct": 2,
        "reasons": [
          "アクセス記録の事後確認に使い、承認判断はしません。",
          "自組織の利用者などに一時的なIAM権限を付与する用途です。",
          "対象のアクセス依頼について承認または拒否を判断できます。",
          "費用に関する通知で、アクセスの審査機能はありません。"
        ],
        "reference": "https://docs.cloud.google.com/assured-workloads/access-approval/docs/overview"
      },
      {
        "number": 41,
        "category": "アクセス管理",
        "prompt": "IAM のロール推奨で、年次決算の担当者に権限の縮小が提案されました。観測期間に決算月が含まれていません。適用前に行うべき判断は？",
        "choices": [
          "未使用とされた権限をすべて不要と判定する",
          "年次処理の必要権限と推奨後の権限を照合する",
          "年次処理があるので全部門の推奨を破棄する",
          "担当者を一律にオーナーへ変更する"
        ],
        "correct": 1,
        "reasons": [
          "期間外の利用は観測結果だけでは判断できません。",
          "低頻度の業務も考慮し、必要な処理を維持しながら過剰権限を減らせます。",
          "他部門の業務と観測状況は個別に評価できます。",
          "業務に不要な管理権限まで付与されます。"
        ],
        "reference": "https://docs.cloud.google.com/policy-intelligence/docs/role-recommendations-overview"
      },
      {
        "number": 42,
        "category": "アクセス管理",
        "prompt": "経理グループの許可ポリシー変更案があります。最近のアクセス履歴を使い、変更すると許可されなくなる操作を適用前に調べるには？",
        "choices": [
          "Policy Troubleshooter で現在の判定だけを確認",
          "監査ログの保持期間を延長",
          "Policy Simulator で許可ポリシーの変更を評価",
          "本番ポリシーを変更してから集計"
        ],
        "correct": 2,
        "reasons": [
          "現状の調査だけでは変更案との差が分かりません。",
          "記録の保存期間を変えても変更案は評価されません。",
          "過去のアクセスに変更案を当てはめ、判定の違いを確認できます。",
          "事前評価という条件を満たしません。"
        ],
        "reference": "https://docs.cloud.google.com/policy-intelligence/docs/iam-simulator-overview"
      },
      {
        "number": 43,
        "category": "アクセス管理",
        "prompt": "許可を得た運用担当者が、専用サービスアカウントとして一時的に保守処理を行います。長期鍵を配らずに、そのIDで短期の認証情報を得る方式は？",
        "choices": [
          "サービスアカウント鍵のファイル共有",
          "担当者自身への閲覧ロール付与",
          "対象アカウントへのラベル付与",
          "サービスアカウントの権限借用"
        ],
        "correct": 3,
        "reasons": [
          "長期鍵の配布と管理が必要です。",
          "処理主体は担当者本人のままです。",
          "分類用の情報で、認証情報の発行にはなりません。",
          "認可された利用者が対象サービスアカウントの短期認証情報を取得できます。"
        ],
        "reference": "https://docs.cloud.google.com/iam/docs/service-account-impersonation"
      },
      {
        "number": 44,
        "category": "アクセス管理",
        "prompt": "店舗の担当者が毎月交代します。各店舗のリソースごとに個人へのロール付与を編集せず、異動時には所属の更新で対応したい場合は？",
        "choices": [
          "店舗単位の Google グループに必要なロールを付与",
          "個人ごとにカスタムロールを作成",
          "店舗用のログインIDを共用",
          "店舗名をプロジェクトのラベルに追加"
        ],
        "correct": 0,
        "reasons": [
          "異動に合わせてグループのメンバーを入れ替えられます。",
          "個人単位の付与管理が残ります。",
          "個人の所属を管理できず、利用者の識別も困難です。",
          "ラベルだけでは担当者に権限は付与されません。"
        ],
        "reference": "https://docs.cloud.google.com/iam/docs/groups-in-cloud-console"
      },
      {
        "number": 45,
        "category": "アクセス管理",
        "prompt": "アプリ担当が「許可ポリシーのどの部分で、誰にどの操作群を認めるのか」を確認しています。IAM のロールとプリンシパルの関係は？",
        "choices": [
          "プリンシパルは権限の集合を表す",
          "ロールに利用者のパスワードを格納する",
          "ロールを作れば全員に自動付与される",
          "バインディングがロールと対象のプリンシパルを結び付ける"
        ],
        "correct": 3,
        "reasons": [
          "プリンシパルはアクセスする主体です。",
          "ロールは認証用の秘密を保存する場所ではありません。",
          "ロールの定義と付与は別です。",
          "ロールは権限の集合で、付与先との対応をバインディングが表します。"
        ],
        "reference": "https://docs.cloud.google.com/iam/docs/overview"
      },
      {
        "number": 46,
        "category": "通信と境界保護",
        "prompt": "VPC Service Controls の新しい境界案で、日次集計の通信が拒否対象になるか確認します。現在の強制設定を変えずに評価するには？",
        "choices": [
          "新案をすぐ強制してから調査",
          "ドライラン構成で違反ログを確認",
          "現在の境界を削除してテスト",
          "課金データだけを確認"
        ],
        "correct": 1,
        "reasons": [
          "稼働中の集計を止める可能性があります。",
          "新案による拒否を実施せず、影響を観測できます。",
          "既存の保護を維持できません。",
          "通信が境界条件に合うかは分かりません。"
        ],
        "reference": "https://docs.cloud.google.com/vpc-service-controls/docs/dry-run-mode"
      },
      {
        "number": 47,
        "category": "通信と境界保護",
        "prompt": "社内アプリのアクセス判定で、管理端末かどうかなどの条件を複数の対応サービスで再利用したいです。Access Context Manager で定義するものは？",
        "choices": [
          "ログビュー",
          "ファイアウォールの優先度",
          "アクセスレベル",
          "サービスアカウントの表示名"
        ],
        "correct": 2,
        "reasons": [
          "保存されたログの閲覧範囲を定義します。",
          "通信ルールの評価順で、端末条件の定義ではありません。",
          "リクエストの状況に関する条件をまとめ、対応する制御で参照できます。",
          "識別用の名前に端末条件は設定できません。"
        ],
        "reference": "https://docs.cloud.google.com/access-context-manager/docs/overview"
      },
      {
        "number": 48,
        "category": "通信と境界保護",
        "prompt": "承認済みの接続試験で、特定のファイアウォール ルールが通信を許可したか確認します。該当ルールと接続の判定を対応付けるため、事前に有効にする機能は？",
        "choices": [
          "対象のファイアウォール ルールのロギング",
          "Cloud DNS のクエリログ",
          "ロードバランサの遅延計測",
          "管理操作の監査ログだけ"
        ],
        "correct": 0,
        "reasons": [
          "対象接続に適用されたルールや判定を記録できます。",
          "名前解決の結果から適用ルールは分かりません。",
          "応答時間だけではルールの判定を特定できません。",
          "ルールの編集記録と通信時の判定記録は異なります。"
        ],
        "reference": "https://docs.cloud.google.com/firewall/docs/firewall-rules-logging"
      },
      {
        "number": 49,
        "category": "通信と境界保護",
        "prompt": "外部HTTPSロードバランサでクライアントとの通信に最低TLSバージョンを指定したいです。対応するフロントエンドで何を設定しますか？",
        "choices": [
          "ターゲットHTTPSプロキシのSSLポリシー",
          "証明書の有効期限",
          "バックエンドのタイムアウト",
          "DNSレコードのTTL"
        ],
        "correct": 0,
        "reasons": [
          "クライアント接続で受け付けるTLSの最低バージョンを指定できます。",
          "証明書が使える期間と通信規格の下限は別です。",
          "配信先からの応答を待つ時間です。",
          "名前解決結果のキャッシュ時間を指定します。"
        ],
        "reference": "https://docs.cloud.google.com/load-balancing/docs/ssl-policies-concepts"
      },
      {
        "number": 50,
        "category": "通信と境界保護",
        "prompt": "Shared VPC のサービスプロジェクトで、開発チームに特定の共有サブネットだけを利用させます。VM作成権限は設定済みです。どの付与が最小限ですか？",
        "choices": [
          "ホストプロジェクト全体で Compute Network User を付与",
          "ホスト側のネットワーク管理者にする",
          "サービスプロジェクトで閲覧だけを付与",
          "対象サブネットで Compute Network User を付与"
        ],
        "correct": 3,
        "reasons": [
          "他の共有サブネットにも範囲が広がります。",
          "ネットワーク設定の変更まで許す必要はありません。",
          "ホスト側のサブネットを使う権限が不足します。",
          "共有ネットワークの利用範囲をそのサブネットに限定できます。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/shared-vpc"
      },
      {
        "number": 51,
        "category": "データ保護",
        "prompt": "旧帳票の復号に使っていた Cloud KMS の鍵バージョンを廃止する前に、必要なら再び使える状態で暗号処理だけを停止したいです。どの状態にしますか？",
        "choices": [
          "有効のまま主バージョンだけを変更",
          "無効",
          "破棄済み",
          "別の鍵にラベルを付与"
        ],
        "correct": 1,
        "reasons": [
          "旧版による復号は引き続き可能です。",
          "無効の間は暗号処理に使えず、必要なら再度有効にできます。",
          "鍵素材が失われ、再度有効にできません。",
          "対象バージョンの利用状態は変化しません。"
        ],
        "reference": "https://docs.cloud.google.com/kms/docs/key-states"
      },
      {
        "number": 52,
        "category": "データ保護",
        "prompt": "Cloud Storage で、誤って削除した写真を一定期間だけ復元可能にしたいです。通常の削除操作は許可する場合、どの設定が適していますか？",
        "choices": [
          "削除を禁止する保持ポリシーだけを設定",
          "ログの保存期間を延長",
          "復元可能な削除の保持期間を設定",
          "ストレージクラスを Archive に変更"
        ],
        "correct": 2,
        "reasons": [
          "期間内の通常削除を許す要件と異なります。",
          "操作の記録から写真本体は復元できません。",
          "削除後も指定期間内なら復元できます。",
          "保管料金などは変わりますが、削除後の復元期間を指定する設定ではありません。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/soft-delete"
      },
      {
        "number": 53,
        "category": "データ保護",
        "prompt": "月別の購買記録を突合するため、顧客番号を仮名化します。同じ番号は同じトークンにし、許可された処理で元の番号にも戻したいです。Sensitive Data Protection で選ぶ方法は？",
        "choices": [
          "一方向の暗号学的ハッシュ",
          "同じ鍵と条件による決定論的暗号化",
          "すべての番号を同じ固定文字に置換",
          "顧客番号の列を削除"
        ],
        "correct": 1,
        "reasons": [
          "同じ値の照合はできても復号できません。",
          "同一入力を一貫した値に置換し、適切な鍵で再識別できます。",
          "異なる顧客を区別できません。",
          "突合に必要な情報が残りません。"
        ],
        "reference": "https://docs.cloud.google.com/sensitive-data-protection/docs/pseudonymization"
      },
      {
        "number": 54,
        "category": "データ保護",
        "prompt": "BigQuery の売上表で、支店名は全員に、個人名の列は承認済み担当者だけに公開します。表を複製せず列ごとに閲覧を制限するには？",
        "choices": [
          "個人名の列にポリシータグを付けて列レベルの制御を適用",
          "支店名で行レベルのポリシーを設定",
          "個人名の列でクラスタ化",
          "列の説明に機密と記載"
        ],
        "correct": 0,
        "reasons": [
          "表へのアクセスに加え、保護した列の権限を確認できます。",
          "対象行を絞る機能で、同じ行の個人名だけを制限できません。",
          "データの配置を変えても閲覧者は制限できません。",
          "説明だけではアクセスを制御できません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/column-level-security-intro"
      },
      {
        "number": 55,
        "category": "セキュリティ運用",
        "prompt": "組織の監査ログを中央に送りながら、各プロジェクトでも同じ記録を既存シンクで転送し続けたいです。組織の集約シンクはどう構成しますか？",
        "choices": [
          "一致するログをインターセプトする",
          "子の既存シンクをすべて削除する",
          "組織直下だけに限定して子の記録を含めない",
          "子の転送を遮らない非インターセプト型にする"
        ],
        "correct": 3,
        "reasons": [
          "子の通常のシンクによる転送が制限されます。",
          "部門側の転送を継続できません。",
          "各プロジェクトの監査ログが中央に届きません。",
          "中央と子の両方で一致したログの転送を続けられます。"
        ],
        "reference": "https://docs.cloud.google.com/logging/docs/central-log-storage"
      },
      {
        "number": 56,
        "category": "セキュリティ運用",
        "prompt": "運用担当者が手動で変更していないのに、マネージド インスタンス グループの自動スケーリングでVMが追加されました。Google のシステムによる構成変更を調べる監査ログは？",
        "choices": [
          "データアクセス",
          "ポリシー拒否",
          "システムイベント",
          "VPC フローログ"
        ],
        "correct": 2,
        "reasons": [
          "データやメタデータの読み書きなどを調べる記録です。",
          "許可されなかった操作の記録で、今回の追加とは異なります。",
          "自動スケーリングなどシステムに起因する設定変更が対象です。",
          "ネットワーク通信の記録で、VMの追加理由は示しません。"
        ],
        "reference": "https://docs.cloud.google.com/logging/docs/audit"
      },
      {
        "number": 57,
        "category": "セキュリティ運用",
        "prompt": "四半期末のクラウド資産をその時点の台帳として残し、後からSQLで部門別に集計します。Cloud Asset Inventory で適した方法は？",
        "choices": [
          "変更通知だけを受け取り、その場で破棄",
          "請求額だけをCSVで保存",
          "毎回コンソールで現在の一覧だけを見る",
          "資産メタデータを BigQuery の期別テーブルにエクスポート"
        ],
        "correct": 3,
        "reasons": [
          "後日集計するための記録が残りません。",
          "費用の情報だけでは資産構成を把握できません。",
          "期末の状態を固定した台帳になりません。",
          "時点ごとの一覧を保存し、後からSQLで比較できます。"
        ],
        "reference": "https://docs.cloud.google.com/asset-inventory/docs/exporting-to-bigquery"
      },
      {
        "number": 58,
        "category": "コンプライアンス",
        "prompt": "組織ポリシーの新しい制約が、通常のリソース作成にどう影響するか確認します。ドライラン対応の制約で、既存の強制設定を変えない方法は？",
        "choices": [
          "組織ポリシーのドライランで違反記録を確認",
          "組織全体で直ちに強制",
          "予算通知のしきい値を下げる",
          "制約名をリソースの説明に記載"
        ],
        "correct": 0,
        "reasons": [
          "新しい制約を強制せず、違反する操作を観測できます。",
          "影響のある操作が実際に拒否されます。",
          "支出の通知で、構成の適合性は測れません。",
          "実際の作成要求を評価できません。"
        ],
        "reference": "https://docs.cloud.google.com/resource-manager/docs/organization-policy/dry-run-policy"
      },
      {
        "number": 59,
        "category": "コンプライアンス",
        "prompt": "開発者にはVMの作成権限を残しながら、会社の基準で禁止した構成だけを配下のプロジェクトで制限したいです。対応する制約が用意されている場合は？",
        "choices": [
          "開発者全員からVM作成権限を外す",
          "組織ポリシーで構成の制約を適用する",
          "新しい閲覧ロールを追加する",
          "監査ログを長期間保存するだけ"
        ],
        "correct": 1,
        "reasons": [
          "許可した構成のVMも作れなくなります。",
          "操作する人の権限とは別に、許容する構成を階層単位で制限できます。",
          "許可の追加で作成時の構成は制限できません。",
          "事後確認はできますが、禁止構成の作成を止められません。"
        ],
        "reference": "https://docs.cloud.google.com/organization-policy/overview"
      },
      {
        "number": 60,
        "category": "コンプライアンス",
        "prompt": "規制対象の Assured Workloads フォルダで、適用した制御パッケージからの逸脱を調査します。対応するリソースや組織ポリシーの違反を一覧で確認するには？",
        "choices": [
          "Access Transparency の記録",
          "予算のアラート",
          "Assured Workloads のモニタリング",
          "Cloud Trace のトレース"
        ],
        "correct": 2,
        "reasons": [
          "Google 担当者のアクセスに関する記録で、構成違反の一覧ではありません。",
          "支出の変化と制御パッケージへの適合は別です。",
          "対象フォルダで検出した違反とその詳細を調べられます。",
          "処理の遅延分析が目的で、規制要件の違反は判定しません。"
        ],
        "reference": "https://docs.cloud.google.com/assured-workloads/docs/monitor-folder?hl=en"
      },
      {
        "number": 61,
        "category": "セキュリティ運用",
        "prompt": "監査ログを保存する Cloud Logging のユーザー定義ログバケットをロックする予定です。保持期間がまだ社内審査中のとき、どの進め方が適切ですか？",
        "choices": [
          "先にロックして、審査後に解除する",
          "ログビューだけで保持期間を固定する",
          "転送先を変えればロックを取り消せると考える",
          "必要な保持期間と保存対象を確定し、影響を確認してからロックする"
        ],
        "correct": 3,
        "reasons": [
          "ロックは解除できません。",
          "ビューは閲覧範囲を管理し、保持期間は固定しません。",
          "転送設定を変えても既存バケットのロックは解除されません。",
          "ロックは不可逆なので、保持要件や保存対象を事前に検証します。"
        ],
        "reference": "https://docs.cloud.google.com/logging/docs/buckets"
      },
      {
        "number": 62,
        "category": "アクセス管理",
        "prompt": "棚卸しで、あるバケットの読み取り権限を許可ポリシーから得ている主体を一覧にしたいです。利用実績とは区別して調べるには？",
        "choices": [
          "Policy Analyzer でリソースと権限を指定",
          "データアクセス監査ログを集計",
          "Policy Simulator に変更案を入力",
          "バケットの容量を確認"
        ],
        "correct": 0,
        "reasons": [
          "許可ポリシーに基づく付与先を横断的に分析できます。",
          "実際に使わなかった主体が漏れます。",
          "変更の影響評価が目的で、現在の付与先一覧とは異なります。",
          "保存量から権限を持つ人は分かりません。"
        ],
        "reference": "https://docs.cloud.google.com/policy-intelligence/docs/policy-analyzer-overview"
      },
      {
        "number": 63,
        "category": "アクセス管理",
        "prompt": "担当者はVMの作成権限を持っています。指定のサービスアカウントをVMに関連付ける権限だけを追加し、短期トークンの直接発行権限は付けない場合は？",
        "choices": [
          "Service Account Token Creator",
          "Service Account Key Admin",
          "対象IDに対する Service Account User",
          "Service Account Viewer"
        ],
        "correct": 2,
        "reasons": [
          "認証情報の発行用で、今回の役割を超えます。",
          "鍵を管理する権限で、IDを関連付ける役割ではありません。",
          "関連付けに必要な actAs 権限を含みます。",
          "情報の閲覧だけでは関連付けられません。"
        ],
        "reference": "https://docs.cloud.google.com/iam/docs/service-account-permissions"
      },
      {
        "number": 64,
        "category": "アクセス管理",
        "prompt": "サービスアカウント鍵の利用状況を調べると、Cloud Monitoring に使用回数が記録されていました。業務処理が成功した証拠として使えますか？",
        "choices": [
          "記録が1件なら注文が1件確定した",
          "成功とは断定せず、業務側の処理記録も確認する",
          "記録があれば必要な全権限がある",
          "記録だけで利用者の氏名が確定する"
        ],
        "correct": 1,
        "reasons": [
          "認証関連の回数と注文数は一致するとは限りません。",
          "認証時の鍵の照会でも記録され得るため、処理の成否は別に確認します。",
          "認証と個別操作の認可は別です。",
          "鍵の利用指標だけで操作した本人を特定できません。"
        ],
        "reference": "https://docs.cloud.google.com/iam/docs/service-account-monitoring"
      },
      {
        "number": 65,
        "category": "アクセス管理",
        "prompt": "同じ独自の権限セットを複数のプロジェクトで使い、定義を一か所で更新したいです。すべて同じ組織に属する場合、カスタムロールはどこで定義しますか？",
        "choices": [
          "最初のプロジェクトだけ",
          "各プロジェクトで個別に定義",
          "請求先アカウント",
          "組織"
        ],
        "correct": 3,
        "reasons": [
          "プロジェクトで定義したロールは別プロジェクトで共用できません。",
          "共通の更新箇所がなくなります。",
          "カスタムロールの定義単位は組織またはプロジェクトです。",
          "組織で定義し、必要な配下のプロジェクトで付与できます。"
        ],
        "reference": "https://docs.cloud.google.com/iam/docs/understanding-custom-roles"
      },
      {
        "number": 66,
        "category": "アクセス管理",
        "prompt": "ある利用者集団がアクセス対象にできるリソースの上限を設けたいです。対応する権限について、上限内の操作には別途許可が必要な方式は？",
        "choices": [
          "閲覧ロールの追加",
          "プリンシパル アクセス境界ポリシー",
          "リソースの表示名変更",
          "監査ログの集約"
        ],
        "correct": 1,
        "reasons": [
          "許可が増えるだけで、他の付与の上限にはなりません。",
          "対象にできるリソースを制限し、それ自体は操作を許可しません。",
          "名前だけでは許可対象を制限できません。",
          "記録の集約はアクセス判定を変更しません。"
        ],
        "reference": "https://docs.cloud.google.com/iam/docs/principal-access-boundary-policies"
      },
      {
        "number": 67,
        "category": "通信と境界保護",
        "prompt": "サービス境界外の承認済み分析端末から、境界内の対応サービスを直接読み取ります。IAM権限は設定済みです。境界のどちら向きのルールを確認しますか？",
        "choices": [
          "内向きの ingress",
          "外向きの egress だけ",
          "VPCの外部IP割り当てだけ",
          "ログ転送の方向"
        ],
        "correct": 0,
        "reasons": [
          "境界外のクライアントから内側のリソースへのアクセスです。",
          "境界内から外側のリソースを利用する場合の制御です。",
          "アドレスの割り当てでは境界の許可を定義できません。",
          "アクセス要求とログ転送は別の処理です。"
        ],
        "reference": "https://docs.cloud.google.com/vpc-service-controls/docs/ingress-egress-rules"
      },
      {
        "number": 68,
        "category": "通信と境界保護",
        "prompt": "サービス境界内のVPCから利用できる Google API の範囲も絞りたいです。VPC Service Controls で境界を越える通信とは別に確認する設定は？",
        "choices": [
          "境界の表示名",
          "ログバケットのリージョン",
          "VPC でアクセス可能なサービス",
          "VMのマシンタイプ"
        ],
        "correct": 2,
        "reasons": [
          "識別用の名前で利用可能なAPIは変わりません。",
          "記録の保存場所を決めます。",
          "境界内のVPCから利用できるサービスを制限する設定です。",
          "CPUやメモリの構成でAPIの許可範囲は決まりません。"
        ],
        "reference": "https://docs.cloud.google.com/vpc-service-controls/docs/service-perimeters"
      },
      {
        "number": 69,
        "category": "通信と境界保護",
        "prompt": "Cloud Armor の同一ポリシーで、送信元IPだけを条件にする通常のルール2件が一致しました。優先度100が許可、200が拒否で、どちらも強制中です。判定は？",
        "choices": [
          "優先度200の拒否",
          "優先度に関係なく拒否",
          "デフォルトルールで決定",
          "優先度100の許可"
        ],
        "correct": 3,
        "reasons": [
          "大きい数字ほど高優先という解釈は逆です。",
          "この場合は処理の種類より評価順が決め手です。",
          "すでに上位のルールが一致しています。",
          "数字が小さい方が高優先で、先に一致した処理が適用されます。"
        ],
        "reference": "https://docs.cloud.google.com/armor/docs/security-policy-overview"
      },
      {
        "number": 70,
        "category": "通信と境界保護",
        "prompt": "公開ドメインのDNS応答について、検証するリゾルバがデータの出所と完全性を確認できるようにしたいです。何を整備しますか？",
        "choices": [
          "DNSレコードのTTL短縮",
          "WebサイトのTLS証明書だけ",
          "DNSSEC の署名と親ゾーンからの信頼の連鎖",
          "DNSクエリログの長期保存"
        ],
        "correct": 2,
        "reasons": [
          "キャッシュ時間を短くしても署名は付きません。",
          "Web通信の保護とDNS応答の検証は別です。",
          "署名を検証し、応答データの真正性を確認できます。",
          "過去の問い合わせ記録は署名検証の代わりになりません。"
        ],
        "reference": "https://docs.cloud.google.com/dns/docs/dnssec"
      },
      {
        "number": 71,
        "category": "通信と境界保護",
        "prompt": "VPCのAとB、BとCをそれぞれピアリングしました。他に接続はありません。AとCの接続設計で前提にすることは？",
        "choices": [
          "Bを経由する推移的な接続は提供されない",
          "Bが自動的に中継する",
          "同じ組織ならBが中継する",
          "同じリージョンならBが中継する"
        ],
        "correct": 0,
        "reasons": [
          "AとCの通信が必要なら、別途対応する接続設計が必要です。",
          "ピアリングは推移的ではありません。",
          "所属組織はピアリングの推移性を変えません。",
          "配置場所だけで中継経路は作られません。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/vpc-peering"
      },
      {
        "number": 72,
        "category": "データ保護",
        "prompt": "BigQuery の同じ顧客表で、窓口担当には電話番号の末尾4桁だけ、許可された責任者には元の値を表示したいです。元データを残す方法は？",
        "choices": [
          "元の電話番号を末尾4桁で上書き",
          "動的データマスキングと役割別の閲覧権限",
          "行レベルで窓口担当の行を除外",
          "表の有効期限を短縮"
        ],
        "correct": 1,
        "reasons": [
          "責任者にも元の値を表示できなくなります。",
          "クエリ時に権限に応じた表示を返せます。",
          "同じ行の値を部分的に表示する要件と異なります。",
          "保存期間は表示内容を制御しません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/column-data-masking-intro"
      },
      {
        "number": 73,
        "category": "データ保護",
        "prompt": "BigQuery の売上表を分割せず、各支店の担当者が直接クエリを実行しても自店の売上行だけを返したいです。全行を読める別の権限はありません。何を設定しますか？",
        "choices": [
          "支店コード列のマスキング",
          "支店コードでクラスタ化",
          "支店を選ぶ画面上のフィルタだけ",
          "支店ごとの行アクセスポリシー"
        ],
        "correct": 3,
        "reasons": [
          "コードを隠しても他店の売上行が残ります。",
          "格納方法の最適化で、閲覧範囲は変わりません。",
          "表への直接クエリには強制されません。",
          "担当者と行の条件を対応付けて結果を絞れます。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/row-level-security-intro"
      },
      {
        "number": 74,
        "category": "データ保護",
        "prompt": "自社で作成した対応形式の鍵素材を Cloud KMS の鍵バージョンとして取り込みます。取り込み時に鍵素材を保護するための仕組みは？",
        "choices": [
          "鍵素材を説明欄に記載",
          "新しい鍵を自動生成するだけ",
          "インポート ジョブの公開鍵を使ったラッピング",
          "鍵のローテーション期間を変更"
        ],
        "correct": 2,
        "reasons": [
          "説明欄は鍵素材を保護する場所ではありません。",
          "自社で作成済みの鍵素材を取り込めません。",
          "取り込み先のジョブに対応する鍵で素材を保護して転送します。",
          "更新間隔は既存素材の取り込み方式ではありません。"
        ],
        "reference": "https://docs.cloud.google.com/kms/docs/importing-a-key"
      },
      {
        "number": 75,
        "category": "データ保護",
        "prompt": "個人情報の検査で、対象の情報タイプと検出の最小尤度を複数ジョブから共通参照し、一元管理します。Sensitive Data Protection で何を作りますか？",
        "choices": [
          "検査テンプレート",
          "匿名化テンプレートだけ",
          "ジョブの実行間隔だけ",
          "出力先のテーブルだけ"
        ],
        "correct": 0,
        "reasons": [
          "検査条件を保存して複数の処理から参照できます。",
          "検出後の変換方法が中心で、検査条件の共有には検査テンプレートを使います。",
          "いつ処理するかを決めても検査条件は共通化されません。",
          "結果の保存先で検出条件は定義できません。"
        ],
        "reference": "https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates"
      },
      {
        "number": 76,
        "category": "セキュリティ運用",
        "prompt": "監査対象の設定変更が5分間に10回を超えたら通知します。個別の一致通知と区別して、時系列で件数を扱うには？",
        "choices": [
          "個別ログが一致するたびに通知",
          "カウンタ型のログベース指標としきい値アラート",
          "ログビューに期間を指定するだけ",
          "ログの保持期間を5分にする"
        ],
        "correct": 1,
        "reasons": [
          "10回を超えたかを集計していません。",
          "一致した件数を時間窓で集計して判定できます。",
          "閲覧範囲を絞っても自動通知にはなりません。",
          "保存期間と件数を評価する時間窓は別です。"
        ],
        "reference": "https://docs.cloud.google.com/logging/docs/logs-based-metrics"
      },
      {
        "number": 77,
        "category": "セキュリティ運用",
        "prompt": "Security Command Center で条件に合う検出結果の新規作成や更新を運用システムへ継続的に届けます。受信側が Pub/Sub に対応している場合は？",
        "choices": [
          "月末の一覧を一度だけダウンロード",
          "画面の並び順を更新日時に変更",
          "検出結果をすべてミュート",
          "フィルタ付きの Pub/Sub への継続的エクスポート"
        ],
        "correct": 3,
        "reasons": [
          "出力後の変化は配信されません。",
          "表示順の変更では別システムへ転送されません。",
          "通知対象を配信する設定ではありません。",
          "条件に合う検出結果の変化を購読側で受け取れます。"
        ],
        "reference": "https://docs.cloud.google.com/security-command-center/docs/how-to-export-data"
      },
      {
        "number": 78,
        "category": "セキュリティ運用",
        "prompt": "監査担当がプロジェクトの標準の Logs Viewer だけを持っています。記録済みの _Default バケットのデータアクセス監査ログも含めて読みたい場合、設定変更権限を渡さずに選ぶ事前定義ロールは？",
        "choices": [
          "Private Logs Viewer",
          "Logs Viewer の再付与",
          "Logs Writer",
          "Logging Admin"
        ],
        "correct": 0,
        "reasons": [
          "通常の閲覧権限に加え、対象のデータアクセス監査ログを読めます。",
          "同じ権限を重ねても対象は広がりません。",
          "ログを書き込む役割で、監査記録の閲覧用ではありません。",
          "ログ設定の管理権限まで含み、閲覧のみの要件を超えます。"
        ],
        "reference": "https://docs.cloud.google.com/logging/docs/audit"
      },
      {
        "number": 79,
        "category": "コンプライアンス",
        "prompt": "先週の審査日に、対象のクラウド資産がどの構成だったかを確認します。履歴対応の資産で保存期間内です。状態の変遷を直接調べるには？",
        "choices": [
          "現在の構成だけをエクスポート",
          "今から変更通知を登録",
          "Cloud Asset Inventory の資産履歴",
          "月間の利用金額を表示"
        ],
        "correct": 2,
        "reasons": [
          "先週から変わっている可能性があります。",
          "今後の通知だけでは過去の状態を取得できません。",
          "指定期間の対象資産の状態と変化を調べられます。",
          "請求額だけでは設定内容を確定できません。"
        ],
        "reference": "https://docs.cloud.google.com/asset-inventory/docs/get-asset-history?hl=en"
      },
      {
        "number": 80,
        "category": "コンプライアンス",
        "prompt": "Dataform の対応リソースに対し、標準の制約では表現できない社内基準を作成時に強制します。対象フィールドと操作がサポートされている場合は？",
        "choices": [
          "IAM のカスタムロールに手順を記載",
          "カスタム制約を定義し、組織ポリシーで適用",
          "審査用に資産一覧を保存",
          "費用配分用のラベルを付与"
        ],
        "correct": 1,
        "reasons": [
          "操作権限と構成値の検査は別です。",
          "対象の構成値に応じて許可または拒否する基準を設定できます。",
          "事後の確認には使えますが、作成時には制限できません。",
          "分類だけでは社内基準を強制できません。"
        ],
        "reference": "https://docs.cloud.google.com/dataform/docs/create-custom-constraints?hl=en"
      },
      {
        "number": 81,
        "category": "データ保護",
        "prompt": "Cloud KMS で破棄予定だった鍵バージョンを、猶予期間内に正規の手続きで復元しました。旧帳票の復号に再利用する前に確認することは？",
        "choices": [
          "復元した鍵が主バージョンに自動昇格したか",
          "復元後の無効状態を確認し、承認を得て有効化したか",
          "同じ名前で別の鍵を新規作成したか",
          "新しい鍵の自動ローテーションを予約したか"
        ],
        "correct": 1,
        "reasons": [
          "復元による自動昇格はなく、旧帳票の復号に主バージョンへの昇格は不要です。",
          "復元直後は無効状態です。利用には有効化が必要です。",
          "同じ名前でも異なる鍵素材は旧版の代わりになりません。",
          "今後の更新予定は復元した版を有効化しません。"
        ],
        "reference": "https://docs.cloud.google.com/kms/docs/destroy-restore"
      },
      {
        "number": 82,
        "category": "アクセス管理",
        "prompt": "長く使われていないサービスアカウントを整理します。未把握の定期処理への影響を観察し、必要なら同じIDで利用を戻したいとき、削除前に行うことは？",
        "choices": [
          "表示名だけを変更する",
          "新しい鍵を追加する",
          "一時的に無効化して業務への影響を監視する",
          "監査記録だけを削除する"
        ],
        "correct": 2,
        "reasons": [
          "認証は引き続き可能で、停止時の影響は分かりません。",
          "既存のIDの利用停止にはなりません。",
          "必要なら同じアカウントを有効に戻せます。",
          "利用を止められず、調査に必要な証跡も失います。"
        ],
        "reference": "https://docs.cloud.google.com/iam/docs/service-accounts-disable-enable"
      },
      {
        "number": 83,
        "category": "アクセス管理",
        "prompt": "業務用サービスアカウントを削除した後、同じメールアドレスで新規作成しました。以前の権限が有効か判断する際に重要なのは？",
        "choices": [
          "メールアドレスが同じなら全権限が戻る",
          "表示名を元に戻せば権限も戻る",
          "同じプロジェクト内なら旧IDが再利用される",
          "一意の数値IDが変わるため、以前とは別の主体として扱う"
        ],
        "correct": 3,
        "reasons": [
          "テキスト上の一致だけでは同一主体になりません。",
          "表示名は本人性を示す一意のIDではありません。",
          "同じプロジェクトでも新規作成時に別のIDが割り当てられます。",
          "同じアドレスでも新規作成は復元とは異なり、旧IDへの付与を引き継ぎません。"
        ],
        "reference": "https://docs.cloud.google.com/iam/docs/service-account-overview?hl=en"
      },
      {
        "number": 84,
        "category": "アクセス管理",
        "prompt": "IAM Conditions で、対応するリソースの相対リソース名に含まれる部署別の接頭辞を使って付与範囲を絞ります。種類の確認と併せて照合する属性は？",
        "choices": [
          "resource.name",
          "resource.type",
          "request.time",
          "resource.service"
        ],
        "correct": 0,
        "reasons": [
          "対象リソースの相対リソース名を調べる属性です。",
          "リソースの種類だけでは同種の部署別リソースを区別できません。",
          "アクセス要求の時刻です。",
          "サービス名だけでは同じサービス内の接頭辞を判定できません。"
        ],
        "reference": "https://docs.cloud.google.com/iam/docs/conditions-attribute-reference"
      },
      {
        "number": 85,
        "category": "アクセス管理",
        "prompt": "管理担当が同じリソースの許可ポリシーを並行編集します。先に保存された他者の変更を古い内容で上書きしないため、読み取り時の何を更新要求に含めますか？",
        "choices": [
          "担当者の表示名",
          "プロジェクト番号だけ",
          "ロール名の一覧だけ",
          "ポリシーの etag"
        ],
        "correct": 3,
        "reasons": [
          "人の名前はポリシーの更新状態を示しません。",
          "対象は識別できても編集時点の違いは分かりません。",
          "同じロールでも付与先の変更を検知できません。",
          "読み取り後にポリシーが変わっていれば競合を検出でき、再取得して変更を調整できます。"
        ],
        "reference": "https://docs.cloud.google.com/iam/docs/manage-access-other-resources"
      },
      {
        "number": 86,
        "category": "アクセス管理",
        "prompt": "社内サービスが、呼び出し元のサービスアカウントの身元と自サービス向けの宛先情報を検証します。OpenID Connect に対応した受信側へ渡すものは？",
        "choices": [
          "APIの利用量を識別するAPIキー",
          "宛先を指定したIDトークン",
          "OAuthのアクセストークンを宛先確認用のIDトークンとして扱う",
          "サービスアカウントのメールアドレスだけ"
        ],
        "correct": 1,
        "reasons": [
          "サービスアカウントの署名付き身元情報ではありません。",
          "受信側が署名や対象者情報に加え、想定する宛先かを検証できます。",
          "API利用の認可用で、指定されたIDトークンとは用途が違います。",
          "文字列だけでは身元の証明になりません。"
        ],
        "reference": "https://docs.cloud.google.com/iam/docs/service-account-creds"
      },
      {
        "number": 87,
        "category": "通信と境界保護",
        "prompt": "VPC ファイアウォール ルールで許可されたTCP接続があります。同じ接続の状態が追跡されている間、その応答通信はどう扱われますか？",
        "choices": [
          "応答用に必ず逆方向の許可ルールが必要",
          "逆方向の新規接続もすべて許可される",
          "接続に対応する応答は状態に基づいて許可される",
          "同じVPC内の全VMに許可が広がる"
        ],
        "correct": 2,
        "reasons": [
          "追跡中の接続への応答には不要です。",
          "別の接続の開始は応答とは区別されます。",
          "ステートフルな制御で、確立した通信への応答を識別します。",
          "状態は個々の通信に対応します。"
        ],
        "reference": "https://docs.cloud.google.com/firewall/docs/firewalls"
      },
      {
        "number": 88,
        "category": "通信と境界保護",
        "prompt": "社内の在庫システムのDNS名を、指定したVPCの利用者だけが名前解決できるよう管理します。公開DNSに載せない場合は？",
        "choices": [
          "限定公開ゾーンに対象VPCを関連付ける",
          "公開ゾーンでTTLを短くする",
          "公開ゾーンにDNSSECを追加する",
          "公開ゾーンのレコードを内部IPにする"
        ],
        "correct": 0,
        "reasons": [
          "許可したネットワークに対して内部の名前を提供できます。",
          "キャッシュ時間は短くなっても公開範囲は変わりません。",
          "署名検証を可能にしても公開されたままです。",
          "到達性とは別に名前とアドレスは公開されます。"
        ],
        "reference": "https://docs.cloud.google.com/dns/docs/zones/zones-overview"
      },
      {
        "number": 89,
        "category": "通信と境界保護",
        "prompt": "HA VPN ゲートウェイの片方のインターフェースに障害が起きても支店との通信を継続したいです。対向側の冗長性と経路設定も整える前提で、Google側のトンネルはどう配置しますか？",
        "choices": [
          "両方のインターフェースにトンネルを用意する",
          "全トンネルを同じインターフェースに集中する",
          "一本だけにして監視を強化する",
          "一方のトンネルの帯域だけを増やす"
        ],
        "correct": 0,
        "reasons": [
          "片側が利用できないときにもう一方の経路を使えます。",
          "そのインターフェースの障害が共通の停止要因になります。",
          "検知できても代替経路がありません。",
          "処理能力と接続先の冗長性は異なります。"
        ],
        "reference": "https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/topologies"
      },
      {
        "number": 90,
        "category": "通信と境界保護",
        "prompt": "Cloud Armor の新しいルールが予約サイトの正規利用に影響しないか、適用前に確認したいです。リクエストのロギングを有効にしたうえで何を使いますか？",
        "choices": [
          "新規ルールを直ちに強制する",
          "既存の全ルールを削除する",
          "キャッシュの有効期限を延ばす",
          "ルールのプレビューモード"
        ],
        "correct": 3,
        "reasons": [
          "確認前に利用者への影響が出る可能性があります。",
          "既存の保護まで失われ、新案を評価できません。",
          "新規ルールの一致状況は分かりません。",
          "判定結果を記録しながら、そのルールの処理を強制せずに確認できます。"
        ],
        "reference": "https://docs.cloud.google.com/armor/docs/security-policy-overview"
      },
      {
        "number": 91,
        "category": "データ保護",
        "prompt": "対応するリソースの作成時に、専用の鍵管理プロジェクトで顧客管理の暗号鍵を自動で用意します。開発担当が鍵を毎回手作業で作らずに済む機能は？",
        "choices": [
          "既存鍵の定期ローテーション",
          "Cloud KMS Autokey",
          "Secret Manager の通知",
          "鍵のインポート ジョブ"
        ],
        "correct": 1,
        "reasons": [
          "既存鍵のバージョン更新で、新たなリソース用の鍵の準備とは違います。",
          "対応リソース向けの鍵の作成と必要な権限の構成を自動化します。",
          "秘密情報の更新時期の通知で、暗号鍵を自動配備しません。",
          "外部で作った素材の取り込み用です。"
        ],
        "reference": "https://docs.cloud.google.com/kms/docs/autokey-overview"
      },
      {
        "number": 92,
        "category": "データ保護",
        "prompt": "Cloud EKM を使い、鍵素材を社外の承認済み鍵管理基盤に残します。暗号処理の可用性を設計するとき、見落としてはいけない依存先は？",
        "choices": [
          "請求レポートの作成時刻だけ",
          "利用者のブラウザの種類だけ",
          "外部の鍵管理基盤とそこまでの通信経路",
          "保存データの複製数だけ"
        ],
        "correct": 2,
        "reasons": [
          "料金集計は外部鍵への接続を保証しません。",
          "サービス間で必要な鍵への到達性とは別です。",
          "外部の鍵が必要な処理は、その基盤に到達できないと失敗する可能性があります。",
          "データを複製しても暗号処理に必要な外部鍵の可用性は保証されません。"
        ],
        "reference": "https://docs.cloud.google.com/kms/docs/ekm"
      },
      {
        "number": 93,
        "category": "データ保護",
        "prompt": "Cloud Storage のバケットに新しいデフォルトの顧客管理鍵を指定しました。以前の鍵で暗号化された既存オブジェクトも新しい鍵で保護するには？",
        "choices": [
          "デフォルト設定の反映だけを待つ",
          "対象オブジェクトを新しい鍵で書き換える計画を立てる",
          "オブジェクトの説明だけを変更する",
          "先に旧鍵を破棄する"
        ],
        "correct": 1,
        "reasons": [
          "新しい設定は既存データを自動で変換しません。",
          "デフォルトの変更だけでは既存オブジェクトは再暗号化されません。",
          "通常のメタデータ変更では暗号化に使う鍵は変わりません。",
          "書き換え前のデータを読めなくするおそれがあります。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/encryption/customer-managed-keys"
      },
      {
        "number": 94,
        "category": "データ保護",
        "prompt": "グローバルな Secret Manager のシークレットで、保存先を審査済みの2リージョンに限定したいです。新規作成時の選択は？",
        "choices": [
          "ユーザー管理のレプリケーションで対象地域を指定",
          "自動レプリケーションに任せる",
          "利用アプリだけを2地域に配置する",
          "リージョン名をシークレットのラベルに記入"
        ],
        "correct": 0,
        "reasons": [
          "シークレットの複製を保存する場所を指定できます。",
          "保存する地域をこの2か所に限定できません。",
          "アプリの場所と秘密情報の保存場所は別です。",
          "ラベルは複製先を決定しません。"
        ],
        "reference": "https://docs.cloud.google.com/secret-manager/docs/locations"
      },
      {
        "number": 95,
        "category": "セキュリティ運用",
        "prompt": "監査ログに記録した承認処理時間の数値から、遅い処理を把握するため95パーセンタイルを追いたいです。個々の値のばらつきを反映するログベース指標は？",
        "choices": [
          "全記録のカウンタだけ",
          "担当部門のラベルだけ",
          "処理時間の合計だけ",
          "数値を抽出する分布型指標"
        ],
        "correct": 3,
        "reasons": [
          "件数だけでは処理時間の違いが失われます。",
          "部門の区別だけでは時間の分布は得られません。",
          "同じ合計でも個々の処理時間の分布は異なります。",
          "値を区間ごとに集計して分布を保持し、パーセンタイルを推定できます。"
        ],
        "reference": "https://docs.cloud.google.com/logging/docs/logs-based-metrics/distribution-metrics"
      },
      {
        "number": 96,
        "category": "セキュリティ運用",
        "prompt": "Cloud Logging に昨日から保存されているログを分析します。今日新設したシンクで条件に一致するログを別の保存先へ送る場合、昨日の分はどう考えますか？",
        "choices": [
          "保存期間内なら全件が自動で再送される",
          "シンク名に昨日の日付を入れると再送される",
          "過去分は自動転送されないので別途取り扱う",
          "転送先の容量を増やせば再送される"
        ],
        "correct": 2,
        "reasons": [
          "保存期間はシンクの処理開始時点とは異なります。",
          "名前で過去分の処理は指定できません。",
          "シンクは作成後に受け取るログを処理し、保存済みの記録を自動ではさかのぼりません。",
          "空き容量を増やしても過去分の転送は始まりません。"
        ],
        "reference": "https://docs.cloud.google.com/logging/docs/routing/overview"
      },
      {
        "number": 97,
        "category": "セキュリティ運用",
        "prompt": "計画保守の1時間だけ、対象の Cloud Monitoring アラートの通知を抑え、終了後は自動で通常運用に戻したいです。ほかの監視は続けます。何を使いますか？",
        "choices": [
          "共有通知チャネルの削除",
          "アラートのしきい値を恒久的に変更",
          "ダッシュボードの非表示",
          "対象ポリシーと期間を指定したスヌーズ"
        ],
        "correct": 3,
        "reasons": [
          "ほかの監視にも影響し、自動では戻りません。",
          "保守後に元の値へ戻す作業が残ります。",
          "画面表示を変えても通知は止まりません。",
          "期間限定で対象の通知を抑制できます。"
        ],
        "reference": "https://docs.cloud.google.com/monitoring/alerts/snooze?hl=en"
      },
      {
        "number": 98,
        "category": "セキュリティ運用",
        "prompt": "Security Command Center の検出結果が Inactive になりました。監査報告で「修正完了」と結論づける前に何を確認しますか？",
        "choices": [
          "対象資産の現状と状態変更の理由",
          "状態だけで修正済みと断定する",
          "必ず資産が削除されたと報告する",
          "必ず手動で変更されたと報告する"
        ],
        "correct": 0,
        "reasons": [
          "修正のほか、資産削除や手動変更でも非アクティブになり得ます。",
          "その状態に至った経緯は一意ではありません。",
          "削除以外の理由でも状態は変わります。",
          "検出サービスが状態を更新する場合もあります。"
        ],
        "reference": "https://docs.cloud.google.com/security-command-center/docs/finding-states"
      },
      {
        "number": 99,
        "category": "コンプライアンス",
        "prompt": "部署ごとのフォルダに設定した分類を配下のリソースへ継承し、対応する組織ポリシーの条件に使いたいです。どの仕組みが適していますか？",
        "choices": [
          "費用分類用のラベルだけ",
          "リソース階層で継承できるタグ",
          "フォルダの説明欄",
          "請求書の送付先"
        ],
        "correct": 1,
        "reasons": [
          "ラベルは親から継承されるタグとは異なります。",
          "親に付けたタグを配下で有効な値としてポリシー条件に利用できます。",
          "自由記述はタグによる条件判定には使えません。",
          "リソースの分類は継承されません。"
        ],
        "reference": "https://docs.cloud.google.com/resource-manager/docs/tags/tags-overview"
      },
      {
        "number": 100,
        "category": "コンプライアンス",
        "prompt": "取引先の審査で、Google Cloud 側の第三者監査報告書や ISO 認証書の提出を求められました。入手可能な資料と対象範囲をまずどこで確認しますか？",
        "choices": [
          "自社のデータアクセス監査ログ",
          "Cloud Billing の請求明細",
          "Compliance Reports Manager",
          "自社プロジェクトの資産台帳"
        ],
        "correct": 2,
        "reasons": [
          "自社環境の操作記録で、第三者が発行する報告書ではありません。",
          "利用料金を示す資料です。",
          "Google Cloud の監査報告書や認証書を探せます。自社の運用証跡は別途必要です。",
          "自社の構成一覧で、提供者の認証書とは異なります。"
        ],
        "reference": "https://cloud.google.com/security/compliance/compliance-reports-manager"
      }
    ]
  }
};
