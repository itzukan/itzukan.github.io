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
      }
    ]
  }
};
