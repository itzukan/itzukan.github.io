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
      },
      {
        "number": 21,
        "category": "セキュリティ対策",
        "prompt": "社員に貸し出したノートPCで発生した警告について、端末ごとの活動履歴を追って調査したい。EDRを提供する製品は？",
        "choices": [
          "Microsoft Defender for Endpoint",
          "Microsoft Defender for Cloud",
          "Microsoft Defender for Office 365",
          "Microsoft Defender for Cloud Apps"
        ],
        "correct": 0,
        "reasons": [
          "端末の検出と対応（EDR）で、PC上の活動を時系列に調べられます。",
          "クラウド上のリソースの設定評価やワークロード保護が中心です。",
          "メールや共同作業を保護し、添付ファイルの安全性を確認します。",
          "クラウドアプリの利用状況を可視化し、未把握のサービスを発見できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint"
      },
      {
        "number": 22,
        "category": "セキュリティ対策",
        "prompt": "取引先から届くメールの添付ファイルに「安全な添付ファイル」機能を適用したい。どの製品に含まれますか？",
        "choices": [
          "Microsoft Defender for Endpoint",
          "Microsoft Defender for Cloud",
          "Microsoft Defender for Office 365",
          "Microsoft Defender for Cloud Apps"
        ],
        "correct": 2,
        "reasons": [
          "端末の検出と対応（EDR）で、PC上の活動を時系列に調べられます。",
          "クラウド上のリソースの設定評価やワークロード保護が中心です。",
          "メールや共同作業を保護し、添付ファイルの安全性を確認します。",
          "クラウドアプリの利用状況を可視化し、未把握のサービスを発見できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/defender-office-365/mdo-about"
      },
      {
        "number": 23,
        "category": "セキュリティ対策",
        "prompt": "社員が業務で利用している未申請のクラウドサービスを把握したい。Cloud Discoveryを使える製品は？",
        "choices": [
          "Microsoft Defender for Endpoint",
          "Microsoft Defender for Cloud",
          "Microsoft Defender for Office 365",
          "Microsoft Defender for Cloud Apps"
        ],
        "correct": 3,
        "reasons": [
          "端末の検出と対応（EDR）で、PC上の活動を時系列に調べられます。",
          "クラウド上のリソースの設定評価やワークロード保護が中心です。",
          "メールや共同作業を保護し、添付ファイルの安全性を確認します。",
          "クラウドアプリの利用状況を可視化し、未把握のサービスを発見できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/defender-cloud-apps/what-is-defender-for-cloud-apps"
      },
      {
        "number": 24,
        "category": "Microsoft Entra",
        "prompt": "社内のActive Directoryで管理する社員が、同じIDでクラウドの業務アプリも使えるようにします。この構成を何と呼びますか？",
        "choices": [
          "ゲスト招待",
          "ハイブリッドID",
          "デバイス登録",
          "匿名アクセス"
        ],
        "correct": 1,
        "reasons": [
          "外部の利用者を迎える仕組みです。",
          "社内とクラウドをまたいで一つのIDを利用します。",
          "端末を組織に関連付けます。",
          "社員のIDを使わない方式です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/entra/identity/hybrid/whatis-hybrid-identity"
      },
      {
        "number": 25,
        "category": "Microsoft Entra",
        "prompt": "普段と異なるサインインをリスク別に並べ、どの利用者を優先して確認するか決めたい。どの機能がリスクを検出しますか？",
        "choices": [
          "アクセスレビュー",
          "条件付きアクセス",
          "PIM",
          "Microsoft Entra ID Protection"
        ],
        "correct": 3,
        "reasons": [
          "参加や権限の継続が必要かを見直します。",
          "検出済みのリスクを条件にアクセスを制御します。",
          "特権ロールの有効化を管理します。",
          "ユーザーやサインインのリスクを検出し、調査に役立てます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/entra/id-protection/overview-identity-protection"
      },
      {
        "number": 26,
        "category": "Microsoft Entra",
        "prompt": "担当者にMicrosoft Entraのグループ管理を任せたい。職務に必要な操作をまとめて割り当てる単位は？",
        "choices": [
          "Microsoft Entra ロール",
          "Azureの仮想マシン共同作成者ロール",
          "秘密度ラベル",
          "認証方法"
        ],
        "correct": 0,
        "reasons": [
          "ディレクトリで実行できる操作をまとめて付与します。",
          "仮想マシンの管理に使います。",
          "文書などの機密性を示します。",
          "利用者本人であることを確認する手段です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/entra/identity/role-based-access-control/custom-overview"
      },
      {
        "number": 27,
        "category": "Microsoft Entra",
        "prompt": "社員が会社のブランド名を含む単純なパスワードを選ぶのを減らしたい。自社特有の単語をどこに登録しますか？",
        "choices": [
          "信頼済みの場所",
          "アプリの公開元ドメイン",
          "カスタム禁止パスワードリスト",
          "アクセスレビューの対象グループ"
        ],
        "correct": 2,
        "reasons": [
          "接続元の場所をアクセス判断に使います。",
          "アプリの提供元に関する情報です。",
          "組織固有の用語をパスワード評価に加えます。",
          "メンバーの継続可否を審査する範囲です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/entra/identity/authentication/concept-password-ban-bad"
      },
      {
        "number": 28,
        "category": "Microsoft Entra",
        "prompt": "複数企業が使うアプリを自社テナントでも利用します。自社内でそのアプリを表し、権限を付与する対象となるのは？",
        "choices": [
          "アプリケーション オブジェクト",
          "サービス プリンシパル",
          "ゲスト ユーザー",
          "デバイス オブジェクト"
        ],
        "correct": 1,
        "reasons": [
          "ホームテナントにあるアプリの定義です。",
          "各テナント内でアプリを表すIDです。",
          "外部の人を表します。",
          "登録された端末を表します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/entra/identity-platform/app-objects-and-service-principals"
      },
      {
        "number": 29,
        "category": "Microsoft Entra",
        "prompt": "出勤時に一度本人確認を済ませると、連携した勤怠と経費のアプリにパスワードを再入力せず入れます。この利便性を提供する仕組みは？",
        "choices": [
          "シングルサインオン",
          "多要素認証",
          "パスワードのリセット",
          "ロールの割り当て"
        ],
        "correct": 0,
        "reasons": [
          "認証済みの状態を複数のアプリで利用します。",
          "異なる種類の要素で本人確認を強化します。",
          "使えなくなったパスワードを設定し直します。",
          "担当業務に応じて許可する操作を決めます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/entra/identity/enterprise-apps/what-is-single-sign-on"
      },
      {
        "number": 30,
        "category": "コンプライアンス",
        "prompt": "部署のSharePointサイト内にある既存の文書も今後作る文書も、一律に作成日から5年保存します。場所全体を対象にできる設定は？",
        "choices": [
          "秘密度ラベル",
          "DLPポリシー",
          "監査ログの検索",
          "保持ポリシー"
        ],
        "correct": 3,
        "reasons": [
          "機密性に応じた扱いを指定します。",
          "機密情報の共有などを制御します。",
          "過去の活動を調べる操作です。",
          "サイトを対象に共通の保持条件を適用できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/purview/retention"
      },
      {
        "number": 31,
        "category": "コンプライアンス",
        "prompt": "同じフォルダー内でも契約書は7年、打合せメモは1年という社内ルールです。各ファイルに保存期間を指定するには何を付けますか？",
        "choices": [
          "秘密度ラベル",
          "保持ラベル",
          "閲覧権限",
          "ファイルの拡張子"
        ],
        "correct": 1,
        "reasons": [
          "分類や暗号化などの保護に使います。",
          "個々の文書に異なる保存期間を設定できます。",
          "読める人を決めます。",
          "ファイル形式を示す情報です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/purview/retention"
      },
      {
        "number": 32,
        "category": "コンプライアンス",
        "prompt": "顧客番号を含むと分類されたファイルが、現在どのサイトに何件あるかを知りたい。分類済みの項目をたどれる画面は？",
        "choices": [
          "アクティビティ エクスプローラー",
          "コンプライアンス マネージャー",
          "コンテンツ エクスプローラー",
          "サービス正常性"
        ],
        "correct": 2,
        "reasons": [
          "ラベル変更などの活動を時系列で確認します。",
          "対策の進み具合を管理します。",
          "分類された項目の現在の分布を場所別に確認できます。",
          "サービス障害などを調べます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/purview/data-classification-content-explorer"
      },
      {
        "number": 33,
        "category": "コンプライアンス",
        "prompt": "新しい秘密度ラベルを導入しました。先週ラベルを付けた操作と外した操作を、活動の種類で絞って比較する専用画面は？",
        "choices": [
          "アクティビティ エクスプローラー",
          "コンテンツ エクスプローラー",
          "アクセスレビュー",
          "Service Trust Portal"
        ],
        "correct": 0,
        "reasons": [
          "ラベルの適用や削除などの活動を絞り込めます。",
          "現在の分類状況だけでは外した操作を数えられません。",
          "グループ参加などの継続可否を審査します。",
          "Microsoftの監査資料を入手します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/purview/data-classification-activity-explorer"
      },
      {
        "number": 34,
        "category": "コンプライアンス",
        "prompt": "法務部が特定の案件に関係するメールと文書を集め、案件単位で保全・レビューしたい。どの機能を使いますか？",
        "choices": [
          "監査",
          "秘密度ラベル",
          "eDiscovery",
          "コンプライアンス スコア"
        ],
        "correct": 2,
        "reasons": [
          "主に誰が何をしたかの記録を検索します。",
          "機密性に応じて資料を分類します。",
          "案件を作成し、関連資料を保全して検索・確認できます。",
          "改善アクションの進捗を表します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/purview/ediscovery"
      },
      {
        "number": 35,
        "category": "コンプライアンス",
        "prompt": "共有ファイルが削除されました。記録が保存されている期間内に、誰がいつ削除したかを調べるには？",
        "choices": [
          "Microsoft Entra サインインログ",
          "保持ラベル",
          "アクセスレビュー",
          "Microsoft Purview 監査"
        ],
        "correct": 3,
        "reasons": [
          "ログイン履歴だけではファイルの削除を特定できません。",
          "保存期間を指定する設定です。",
          "権限の必要性を確認する仕組みです。",
          "対象期間と操作で監査ログを検索し、実行者を確認できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/purview/audit-solutions-overview"
      },
      {
        "number": 36,
        "category": "コンプライアンス",
        "prompt": "組織のルールに沿って複数の社内活動の兆候を組み合わせ、個人のプライバシーに配慮しながら内部リスクを調査したい。適した機能は？",
        "choices": [
          "Service Trust Portal",
          "インサイダー リスク管理",
          "コンプライアンス マネージャー",
          "保持ポリシー"
        ],
        "correct": 1,
        "reasons": [
          "提供者の監査資料を参照します。",
          "複数の兆候を関連付けて確認できます。通知だけで故意とは判断できません。",
          "組織の改善アクションを管理します。",
          "データを残す期間などを制御します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/purview/insider-risk-management"
      },
      {
        "number": 37,
        "category": "セキュリティ対策",
        "prompt": "メールと端末に別々の警告が出ています。Microsoft Defender製品間で関連する警告を一つのインシデントとして把握する統合機能は？",
        "choices": [
          "Microsoft Defender XDR",
          "Azure DNS",
          "Microsoft Purview 監査",
          "Azure Bastion"
        ],
        "correct": 0,
        "reasons": [
          "複数のDefender製品の信号を関連付けます。",
          "ドメイン名のレコードを管理します。",
          "利用者などの操作記録を検索します。",
          "仮想マシンへの管理接続を提供します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/defender-xdr/microsoft-365-defender"
      },
      {
        "number": 38,
        "category": "セキュリティ対策",
        "prompt": "複数の仮想ネットワークから外部への通信を中央で管理します。接続状態を追跡し、宛先の完全修飾ドメイン名でWeb通信を制御できるAzureのマネージドサービスは？",
        "choices": [
          "ネットワーク セキュリティ グループ",
          "Azure DNS",
          "Azure Load Balancer",
          "Azure Firewall"
        ],
        "correct": 3,
        "reasons": [
          "IPやポートで制御し、宛先のドメイン名は直接指定できません。",
          "ドメイン名をIPアドレスに対応付けます。",
          "通信を複数の接続先に分散します。",
          "アプリケーション規則でWeb通信の宛先を指定できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/firewall/overview"
      },
      {
        "number": 39,
        "category": "セキュリティ対策",
        "prompt": "公開サービスの回線やネットワーク資源に大量の通信が集中する事態に備えます。Azureの対象パブリックIPでネットワーク層のDDoS対策を強化するサービスは？",
        "choices": [
          "Azure Web Application Firewall",
          "Azure Key Vault",
          "Azure DDoS Protection",
          "Azure Backup"
        ],
        "correct": 2,
        "reasons": [
          "HTTPなどアプリケーション層の検査が中心です。",
          "シークレットや鍵を管理します。",
          "大量のネットワーク通信によるサービスへの影響を軽減します。",
          "保存したデータの復旧に備えます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ddos-protection/ddos-protection-overview"
      },
      {
        "number": 40,
        "category": "セキュリティ対策",
        "prompt": "社内のActive Directoryドメインコントローラーから得られる情報に基づき、オンプレミスのIDに関する異常な活動を監視したい。専用の製品は？",
        "choices": [
          "Microsoft Defender for Office 365",
          "Microsoft Defender for Identity",
          "Microsoft Purview DLP",
          "Azure Firewall"
        ],
        "correct": 1,
        "reasons": [
          "メールなどの共同作業環境を保護します。",
          "オンプレミスのディレクトリに関する活動を分析します。",
          "機密情報の不適切な共有を制限します。",
          "ネットワークの通信規則を管理します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/defender-for-identity/what-is"
      }
    ]
  }
};
