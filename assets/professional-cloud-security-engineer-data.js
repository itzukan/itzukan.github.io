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
      }
    ]
  }
};
