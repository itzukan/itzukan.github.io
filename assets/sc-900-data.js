window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "prompt": "経費アプリにサインインでき、申請書も読めます。部長だけが承認ボタンを使えるようにする判断は？",
        "choices": [
          "本人の認証",
          "操作の認可",
          "通信の暗号化",
          "ファイルの圧縮"
        ],
        "correct": 1,
        "reasons": [
          "誰がサインインしたかを確かめます。",
          "その利用者に承認操作を許すか決めます。",
          "通信内容を守りますが役職は判定しません。",
          "データ量を減らす処理です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/entra/identity-platform/authentication-vs-authorization",
        "category": "セキュリティとIDの基礎"
      },
      {
        "number": 2,
        "prompt": "MicrosoftのSaaSへ移行後も利用企業が担当する仕事は？",
        "choices": [
          "ホストの故障対応",
          "データセンターの入退館管理",
          "退職者の業務アカウントの管理",
          "物理ネットワークの配線"
        ],
        "correct": 2,
        "reasons": [
          "物理ホストは提供者が保守します。",
          "施設への立ち入りは提供者が管理します。",
          "在籍状況に応じて自社のアクセス権を管理します。",
          "設備の配線は提供者の担当です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility",
        "category": "セキュリティとIDの基礎"
      },
      {
        "number": 3,
        "prompt": "応援スタッフが今日の午後だけ東店の在庫を確認します。最小権限の原則に最も合う許可は？",
        "choices": [
          "東店の在庫を午後だけ閲覧",
          "全店の在庫を午後だけ閲覧",
          "東店の在庫を期限なしで閲覧",
          "東店の在庫を午後だけ編集"
        ],
        "correct": 0,
        "reasons": [
          "対象、時間、操作を必要な範囲に絞っています。",
          "ほかの店舗まで見られます。",
          "応援が終わっても閲覧できます。",
          "確認に書き換え権限は不要です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/security/zero-trust/zero-trust-overview",
        "category": "セキュリティとIDの基礎"
      },
      {
        "number": 4,
        "prompt": "出張精算に多要素認証を導入します。異なる種類の要素を組み合わせた例は？",
        "choices": [
          "パスワードと秘密の質問",
          "社員番号と氏名",
          "指紋と顔",
          "パスワードと登録スマホでの承認"
        ],
        "reasons": [
          "どちらも知識です。",
          "どちらも利用者を識別する情報です。",
          "どちらも生体情報です。",
          "知識と所持を組み合わせます。"
        ],
        "correct": 3,
        "reference": "https://learn.microsoft.com/ja-jp/entra/identity/authentication/concept-mfa-howitworks",
        "category": "Microsoft Entra"
      },
      {
        "number": 5,
        "prompt": "給与アプリにアクセスするときだけ、会社の基準を満たした端末を必須にします。どの機能で条件を設定しますか？",
        "choices": [
          "条件付きアクセス",
          "アクセスレビュー",
          "セルフサービス パスワード リセット",
          "グループの命名ポリシー"
        ],
        "reasons": [
          "対象アプリと端末の準拠状態を使って許可を判断できます。",
          "付与済みの権限を定期的に見直します。",
          "本人によるパスワードの再設定を扱います。",
          "グループの表記を統一します。"
        ],
        "correct": 0,
        "reference": "https://learn.microsoft.com/ja-jp/entra/identity/conditional-access/overview",
        "category": "Microsoft Entra"
      },
      {
        "number": 6,
        "prompt": "取引先との共同作業が長期化しました。四半期ごとに責任者がゲストの参加継続を判断する仕組みは？",
        "choices": [
          "多要素認証",
          "シングルサインオン",
          "アクセスレビュー",
          "パスワード保護"
        ],
        "reasons": [
          "本人確認を強化しても参加の必要性は判断できません。",
          "複数アプリへのサインインの手間を減らします。",
          "定期的にメンバーの必要性を審査できます。",
          "推測されやすいパスワードの使用を防ぎます。"
        ],
        "correct": 2,
        "reference": "https://learn.microsoft.com/ja-jp/entra/id-governance/access-reviews-overview",
        "category": "Microsoft Entra"
      },
      {
        "number": 7,
        "prompt": "普段は管理権限を使えず、作業の申請が承認されたときだけ2時間有効にしたい。どれが適切ですか？",
        "choices": [
          "常時有効な管理者ロール",
          "Microsoft Entra PIM",
          "パスワードの有効期限",
          "ゲスト招待"
        ],
        "reasons": [
          "作業時間外も権限が残ります。",
          "対象ロールを必要な時間だけ有効にできます。",
          "資格情報の期限と管理権限の利用時間は別です。",
          "外部の人に参加を依頼する機能です。"
        ],
        "correct": 1,
        "reference": "https://learn.microsoft.com/ja-jp/entra/id-governance/privileged-identity-management/pim-configure",
        "category": "Microsoft Entra"
      },
      {
        "number": 8,
        "prompt": "Azure上の集計アプリがストレージを読みます。開発者がシークレットを保管・更新せずに認証する方法は？",
        "choices": [
          "担当者の個人IDを共用する",
          "接続キーを設定ファイルに置く",
          "匿名での読み取りを許す",
          "マネージドIDに読み取り権限を付ける"
        ],
        "reasons": [
          "担当者の異動や資格情報の変更に依存します。",
          "キーの保管と更新が必要です。",
          "集計アプリだけに限定できません。",
          "Azureが資格情報を管理し、アプリ自身のIDでアクセスできます。"
        ],
        "correct": 3,
        "reference": "https://learn.microsoft.com/ja-jp/entra/identity/managed-identities-azure-resources/overview",
        "category": "Microsoft Entra"
      },
      {
        "number": 9,
        "prompt": "パスワードを忘れた社員が、事前登録した方法で本人確認し、窓口を通さず再設定したい。使う機能は？",
        "choices": [
          "デバイス登録",
          "アクセスレビュー",
          "セルフサービス パスワード リセット",
          "シングルサインオン"
        ],
        "reasons": [
          "端末を組織に関連付けます。",
          "既存のアクセス権を審査します。",
          "本人確認を経て自分でパスワードを設定し直せます。",
          "サインイン後のアプリ利用を簡単にします。"
        ],
        "correct": 2,
        "reference": "https://learn.microsoft.com/ja-jp/entra/identity/authentication/concept-sspr-howitworks",
        "category": "Microsoft Entra"
      },
      {
        "number": 10,
        "prompt": "複数のアプリで使う証明書とシークレットをまとめて管理し、読み取れるアプリを制限したい。どこに保管しますか？",
        "choices": [
          "Azure Key Vault",
          "Azure DNS",
          "Azure Monitor",
          "Azure Bastion"
        ],
        "reasons": [
          "証明書やシークレットをアクセス制御付きで管理できます。",
          "ドメイン名に関するレコードを管理します。",
          "稼働状況やログを確認します。",
          "仮想マシンの管理接続に使います。"
        ],
        "correct": 0,
        "reference": "https://learn.microsoft.com/ja-jp/azure/key-vault/general/overview",
        "category": "セキュリティ対策"
      },
      {
        "number": 11,
        "prompt": "各仮想マシンにパブリックIPを付けず、管理者がAzureポータルからリモートデスクトップを使いたい。適したサービスは？",
        "choices": [
          "Azure Load Balancer",
          "Azure Key Vault",
          "Azure DNS",
          "Azure Bastion"
        ],
        "reasons": [
          "複数の接続先に通信を分散します。",
          "鍵や証明書を保管します。",
          "ドメイン名を管理します。",
          "ブラウザーから仮想マシンのプライベートIPに管理接続できます。"
        ],
        "correct": 3,
        "reference": "https://learn.microsoft.com/ja-jp/azure/bastion/bastion-overview",
        "category": "セキュリティ対策"
      },
      {
        "number": 12,
        "prompt": "部署ごとにサブネットを分けました。サブネット単位で送信元IPと宛先ポートに応じた受信許可を設定する機能は？",
        "choices": [
          "リソース グループ",
          "ネットワーク セキュリティ グループ",
          "予算アラート",
          "可用性ゾーン"
        ],
        "reasons": [
          "管理するリソースをまとめます。",
          "サブネットに関連付けて通信規則を適用できます。",
          "費用のしきい値を監視します。",
          "設備の障害に備えて配置を分けます。"
        ],
        "correct": 1,
        "reference": "https://learn.microsoft.com/ja-jp/azure/virtual-network/network-security-groups-overview",
        "category": "セキュリティ対策"
      },
      {
        "number": 13,
        "prompt": "予約サイトへのHTTPリクエストの内容を、Webアプリ向けのマネージドルールで検査したい。どれを使いますか？",
        "choices": [
          "Azure Web Application Firewall",
          "仮想ネットワーク ピアリング",
          "ネットワーク セキュリティ グループ",
          "Azure Bastion"
        ],
        "reasons": [
          "Webリクエストの内容を検査する専用機能です。",
          "ネットワーク同士を接続します。",
          "IPやポートによる制御で、HTTP本文は検査しません。",
          "管理者向けの接続を提供します。"
        ],
        "correct": 0,
        "reference": "https://learn.microsoft.com/ja-jp/azure/web-application-firewall/overview",
        "category": "セキュリティ対策"
      },
      {
        "number": 14,
        "prompt": "複数のAzureサブスクリプションの設定を評価し、改善すべきリソースを推奨事項から探したい。どれを開きますか？",
        "choices": [
          "Azure Cost Management",
          "Microsoft Entra のアクセスレビュー",
          "Microsoft Defender for Cloud",
          "Azure Service Health"
        ],
        "reasons": [
          "支出を分析します。",
          "利用者の権限を棚卸しします。",
          "クラウドのセキュリティ態勢を評価し改善案を示します。",
          "サービスの障害や保守情報を確認します。"
        ],
        "correct": 2,
        "reference": "https://learn.microsoft.com/ja-jp/azure/defender-for-cloud/defender-for-cloud-introduction",
        "category": "セキュリティ対策"
      },
      {
        "number": 15,
        "prompt": "社内サーバーと複数クラウドのセキュリティログを集め、関連する事象を一つのインシデントとして調査したい。どれが適切ですか？",
        "choices": [
          "Azure Key Vault",
          "Azure Firewall",
          "Microsoft Purview の秘密度ラベル",
          "Microsoft Sentinel"
        ],
        "reasons": [
          "鍵を管理します。",
          "ネットワーク通信を制御します。",
          "文書やメールの機密性を示します。",
          "異なる環境のログを集約し、相関分析できるSIEMです。"
        ],
        "correct": 3,
        "reference": "https://learn.microsoft.com/ja-jp/azure/sentinel/overview",
        "category": "セキュリティ対策"
      },
      {
        "number": 16,
        "prompt": "Microsoft Sentinelで重大なインシデントを検出したら、担当者への通知とチケット作成を連続して自動実行したい。処理の流れを何に定義しますか？",
        "choices": [
          "ブック",
          "プレイブック",
          "データコネクタ",
          "ウォッチリスト"
        ],
        "reasons": [
          "データを図や表で可視化します。",
          "外部サービスと連携する一連の処理を定義できます。",
          "ログの取り込みに使います。",
          "分析時に照合する参照データを保持します。"
        ],
        "correct": 1,
        "reference": "https://learn.microsoft.com/ja-jp/azure/sentinel/automation/automate-responses-with-playbooks",
        "category": "セキュリティ対策"
      },
      {
        "number": 17,
        "prompt": "取引先からMicrosoftのクラウドについて第三者監査の報告書を求められました。閲覧条件を満たした担当者が探す場所は？",
        "choices": [
          "Azureの請求書一覧",
          "Microsoft Entra のサインインログ",
          "Service Trust Portal",
          "Azure Service Health"
        ],
        "reasons": [
          "自社の利用料金を確認します。",
          "利用者の認証履歴を確認します。",
          "Microsoftの監査報告書などを提供しています。",
          "障害や予定された保守を確認します。"
        ],
        "correct": 2,
        "reference": "https://learn.microsoft.com/ja-jp/purview/get-started-with-service-trust-portal",
        "category": "コンプライアンス"
      },
      {
        "number": 18,
        "prompt": "社内のコンプライアンス対策で、未完了の改善アクションを担当者に割り当て、進捗をスコアで確認したい。どれを使いますか？",
        "choices": [
          "Microsoft Purview コンプライアンス マネージャー",
          "Microsoft Sentinel",
          "Azure Policy",
          "Service Trust Portal"
        ],
        "reasons": [
          "評価と改善作業を管理できます。スコアだけで法令順守を証明することはできません。",
          "セキュリティ事象の調査に使います。",
          "Azureリソースの設定を評価・制御します。",
          "Microsoftの監査資料などを参照します。"
        ],
        "correct": 0,
        "reference": "https://learn.microsoft.com/ja-jp/purview/compliance-manager",
        "category": "コンプライアンス"
      },
      {
        "number": 19,
        "prompt": "社外秘の企画書を別のフォルダーに移しても分類を維持し、指定メンバーだけが読めるよう暗号化したい。何を適用しますか？",
        "choices": [
          "元フォルダーの閲覧権限",
          "暗号化を設定した秘密度ラベル",
          "ファイル名の「社外秘」表記",
          "保持ラベル"
        ],
        "reasons": [
          "移動先でも同じ制限が続くとは限りません。",
          "ファイル自体に分類と保護を付けられます。",
          "注意を促せますが閲覧を制限しません。",
          "保存期間や削除を管理します。"
        ],
        "correct": 1,
        "reference": "https://learn.microsoft.com/ja-jp/purview/sensitivity-labels",
        "category": "コンプライアンス"
      },
      {
        "number": 20,
        "prompt": "メールの添付資料に顧客のカード番号が含まれる場合、社外への送信時に警告して送信を止めたい。どの機能を使いますか？",
        "choices": [
          "アクセスレビュー",
          "保持ポリシー",
          "監査ログ検索",
          "Microsoft Purview データ損失防止（DLP）"
        ],
        "reasons": [
          "付与された権限の見直しに使います。",
          "データの保存や削除の時期を管理します。",
          "実施済みの操作を調べます。",
          "情報の種類と共有先に基づいて警告や制限を適用できます。"
        ],
        "correct": 3,
        "reference": "https://learn.microsoft.com/ja-jp/purview/dlp-learn-about-dlp",
        "category": "コンプライアンス"
      }
    ]
  }
};
