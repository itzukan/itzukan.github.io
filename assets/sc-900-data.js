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
      },
      {
        "number": 41,
        "category": "セキュリティとIDの基礎",
        "prompt": "本社から受け取った大きな資料が配送中に変わっていないか調べます。本社が別の信頼できる経路で知らせた値と、手元で計算した値を比較します。適した値は？",
        "choices": [
          "ハッシュ値",
          "ファイル名",
          "ページ数",
          "ファイルのバイト数"
        ],
        "correct": 0,
        "reasons": [
          "内容の変化を検出するための要約値です。",
          "同じファイル名でも中身が違うことがあります。",
          "文章が変わってもページ数が同じことがあります。",
          "文字を同じ長さの別の文字に置き換えると、容量が同じでも内容は変わります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dotnet/standard/security/ensuring-data-integrity-with-hash-codes"
      },
      {
        "number": 42,
        "category": "セキュリティとIDの基礎",
        "prompt": "大学のアカウントで提携図書館のサービスに入れます。図書館は大学が行った本人確認の結果を、両組織の信頼関係に基づいて受け入れます。この連携は？",
        "choices": [
          "端末の登録",
          "フェデレーション",
          "役割の棚卸し",
          "端末の暗号化"
        ],
        "correct": 1,
        "reasons": [
          "端末を組織に関連付けます。",
          "信頼関係に基づいて別組織の認証結果を利用します。",
          "現時点の権限が必要かを見直します。",
          "端末に保存された情報を守る方法で、組織間の認証を連携するものではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/whatis-fed"
      },
      {
        "number": 43,
        "category": "セキュリティとIDの基礎",
        "prompt": "保存した資料を第三者に読まれないようにし、後日、担当者が暗号化時と同じ鍵を使って元の内容を読みたい。適した方式は？",
        "choices": [
          "ハッシュ化",
          "デジタル署名だけを付ける",
          "共通鍵暗号",
          "アクセス履歴の記録"
        ],
        "correct": 2,
        "reasons": [
          "要約値から文書を復元する方式ではありません。",
          "署名だけでは内容を隠せません。",
          "同じ鍵で暗号化と復号を行えます。",
          "誰が資料を開いたかを確認するための記録で、資料そのものは読めるままです。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dotnet/standard/security/cryptographic-services"
      },
      {
        "number": 44,
        "category": "セキュリティとIDの基礎",
        "prompt": "本社の会議室から給与システムを開く場合も、社内にいるという理由だけでは許可せず、利用者と端末の状態を確かめます。どの原則を最も直接表していますか？",
        "choices": [
          "最小権限を適用する",
          "侵害を想定する",
          "責任を共有する",
          "明示的に検証する"
        ],
        "correct": 3,
        "reasons": [
          "与える権限の範囲や期間を絞る原則です。",
          "問題が起きた場合の影響を限定する考え方です。",
          "利用企業とサービス提供者の役割分担です。",
          "接続場所だけに頼らず、複数の情報を基に判断します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/security/zero-trust/zero-trust-overview"
      },
      {
        "number": 45,
        "category": "セキュリティとIDの基礎",
        "prompt": "社内アプリはパスワードを自分で照合せず、外部のサービスに本人確認を任せています。認証結果をアプリに伝える側の役割は？",
        "choices": [
          "認証を依頼するアプリ",
          "IDプロバイダー",
          "データの保管先",
          "監査ログの閲覧者"
        ],
        "correct": 1,
        "reasons": [
          "結果を受け取って利用する側です。",
          "利用者を認証し、その結果をアプリに伝えます。",
          "ファイルを保存するだけでは本人確認の結果を発行しません。",
          "記録された操作を調べる人です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/entra/fundamentals/whatis"
      },
      {
        "number": 46,
        "category": "セキュリティとIDの基礎",
        "prompt": "学校のサーバーで、生徒のアカウント、教室のPC、所属グループを一元管理します。これらの情報を整理し、検索できるようにする基盤は？",
        "choices": [
          "ディレクトリ サービス",
          "DNS",
          "ファイル共有",
          "暗号化サービス"
        ],
        "correct": 0,
        "reasons": [
          "利用者や端末などをオブジェクトとして管理します。",
          "ドメイン名に対応するレコードを検索します。",
          "文書などを共同利用する仕組みです。",
          "データの内容を保護する仕組みです。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview"
      },
      {
        "number": 47,
        "category": "Microsoft Entra",
        "prompt": "取引先の担当者が、勤務先のアカウントを使い続けながら自社の共同作業サイトに参加します。外部ユーザーとして招待する機能は？",
        "choices": [
          "マネージドID",
          "パスワード保護",
          "Microsoft Entra B2B コラボレーション",
          "デバイス登録"
        ],
        "correct": 2,
        "reasons": [
          "人ではなくアプリなどの認証に使います。",
          "推測しやすいパスワードの使用を抑えます。",
          "外部の利用者を招き、既存のIDで共同作業できます。",
          "端末を組織に関連付けます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/entra/external-id/what-is-b2b"
      },
      {
        "number": 48,
        "category": "Microsoft Entra",
        "prompt": "社員の部署属性が営業部に変わると、自動で営業部グループに入り、異動後は外れるようにします。何を設定しますか？",
        "choices": [
          "手動で割り当てるメンバーシップ",
          "アクセスレビュー",
          "条件付きアクセス",
          "動的メンバーシップ規則"
        ],
        "correct": 3,
        "reasons": [
          "異動に合わせた手作業が残ります。",
          "既存メンバーの必要性を審査します。",
          "サインイン時などのアクセス条件を指定します。",
          "属性に合う利用者をグループに自動で反映します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/entra/identity/users/groups-dynamic-membership"
      },
      {
        "number": 49,
        "category": "Microsoft Entra",
        "prompt": "社員がUSB接続の専用キーを持ち歩き、キーのPINとタッチでパスワードを入力せずにサインインします。この方法は？",
        "choices": [
          "FIDO2 セキュリティ キー",
          "SMSの確認コード",
          "一時アクセス パス",
          "音声通話による確認"
        ],
        "correct": 0,
        "reasons": [
          "物理キーに保存された資格情報で本人確認できます。",
          "携帯電話で受信するコードを使います。",
          "有効期間が限られたコードを使います。",
          "登録した電話番号への着信に応答します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/entra/identity/authentication/howto-authentication-passwordless-security-key"
      },
      {
        "number": 50,
        "category": "Microsoft Entra",
        "prompt": "新規プロジェクトで必要なグループ、アプリ、SharePointサイトをまとめ、参加者が一度の申請で利用できるようにします。何を作りますか？",
        "choices": [
          "認証方法ポリシー",
          "アクセス パッケージ",
          "アクセスレビュー",
          "サービス プリンシパル"
        ],
        "correct": 1,
        "reasons": [
          "使える本人確認手段を決めます。",
          "複数のリソースの利用権と申請ルールをまとめます。",
          "すでにある権限を見直します。",
          "テナント内のアプリなどを表します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/entra/id-governance/entitlement-management-overview"
      },
      {
        "number": 51,
        "category": "セキュリティ対策",
        "prompt": "同じ仮想ネットワークでWebサーバーとデータベースに別々のIPアドレス範囲を割り当て、通信規則を分ける準備をします。何を二つ作りますか？",
        "choices": [
          "リソース グループ",
          "可用性ゾーン",
          "タグ",
          "サブネット"
        ],
        "correct": 3,
        "reasons": [
          "管理上の分類だけではアドレス範囲を分割できません。",
          "設備障害に備えるための配置単位です。",
          "管理用の情報で、通信範囲は決まりません。",
          "仮想ネットワークのアドレス範囲を分割できます。通信制限は別途設定します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/virtual-network/virtual-networks-overview"
      },
      {
        "number": 52,
        "category": "セキュリティ対策",
        "prompt": "アプリがデータに電子署名します。秘密鍵をアプリに渡さず、Key Vault内で署名処理を行うために使うオブジェクトは？",
        "choices": [
          "シークレットとして保存した文字列",
          "アクセス許可の一覧",
          "暗号化キー",
          "署名済みデータのバックアップ"
        ],
        "correct": 2,
        "reasons": [
          "値の保存と取得が目的で、文字列自体に署名処理を依頼できません。",
          "誰に操作を許すかを決める情報です。",
          "対応する鍵を使って署名などの暗号操作を依頼できます。",
          "過去の署名を保存しても新しい署名は作れません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/key-vault/keys/about-keys"
      },
      {
        "number": 53,
        "category": "セキュリティ対策",
        "prompt": "Microsoft Sentinelを初めて使います。まず既存のサービスから監査ログを取り込むために構成するものは？",
        "choices": [
          "データ コネクタ",
          "ブック",
          "プレイブック",
          "ウォッチリスト"
        ],
        "correct": 0,
        "reasons": [
          "ログの提供元とSentinelを接続します。",
          "取り込んだ情報を図表で表示します。",
          "通知などの対応作業を自動化します。",
          "ログと照合する参照情報を保持します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/sentinel/connect-data-sources"
      },
      {
        "number": 54,
        "category": "セキュリティ対策",
        "prompt": "朝会で、Microsoft Sentinelに取り込んだ情報を拠点別のグラフと日別の推移で見たい。表示期間を切り替えられるレポートを作る機能は？",
        "choices": [
          "インシデントの担当者設定",
          "データ コネクタ",
          "オートメーション ルール",
          "ブック"
        ],
        "correct": 3,
        "reasons": [
          "誰が対応するかを指定します。",
          "情報を取り込む接続を設定します。",
          "条件に応じて作業を自動化します。",
          "クエリの結果を対話的な図表にまとめられます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/sentinel/monitor-your-data"
      },
      {
        "number": 55,
        "category": "セキュリティ対策",
        "prompt": "Microsoft Sentinelでログを調べる際、社内で管理する重要端末の一覧と照合したい。CSVの内容を繰り返し参照する機能は？",
        "choices": [
          "プレイブック",
          "インシデントのコメント",
          "ウォッチリスト",
          "秘密度ラベル"
        ],
        "correct": 2,
        "reasons": [
          "複数の対応作業を実行します。",
          "担当者が個別の対応記録を残します。",
          "CSVなどから取り込んだ参照データをログと比較できます。",
          "文書の機密性を分類します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/sentinel/watchlists"
      },
      {
        "number": 56,
        "category": "セキュリティ対策",
        "prompt": "Microsoft Defender for Cloudで、推奨事項への対応が進むにつれてクラウド環境のセキュリティ態勢がどう変化したかを数値で追います。どの指標を見ますか？",
        "choices": [
          "Purviewのコンプライアンス スコア",
          "セキュア スコア",
          "サービスの稼働率",
          "月間利用料金"
        ],
        "correct": 1,
        "reasons": [
          "コンプライアンス評価に関する改善作業を示します。",
          "セキュリティ制御の実施状況を数値化します。満点でも安全の保証ではありません。",
          "サービスが利用できた時間の割合です。",
          "利用量などに基づく費用です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/defender-for-cloud/secure-score-security-controls"
      },
      {
        "number": 57,
        "category": "セキュリティ対策",
        "prompt": "クラウド上の資産を継続的に評価し、設定の不備を優先順位付きで改善します。この取り組みを表す略称は？",
        "choices": [
          "SSO",
          "DLP",
          "CSPM",
          "MFA"
        ],
        "correct": 2,
        "reasons": [
          "一度の認証で複数のアプリに入る仕組みです。",
          "機密情報の流出を防ぐ仕組みです。",
          "クラウドの構成やリスクを継続的に評価し、改善につなげます。",
          "異なる要素で本人確認を強化します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/defender-for-cloud/concept-cloud-security-posture-management"
      },
      {
        "number": 58,
        "category": "セキュリティ対策",
        "prompt": "セキュリティ担当者が、Microsoft Defender製品のインシデントや端末の情報をブラウザー上でまとめて確認します。どの管理画面を開きますか？",
        "choices": [
          "Microsoft Purview ポータル",
          "Microsoft Defender ポータル",
          "Service Trust Portal",
          "Microsoft Entra 管理センター"
        ],
        "correct": 1,
        "reasons": [
          "データ保護やコンプライアンスの管理が中心です。",
          "複数のセキュリティ製品の調査や対応を一か所で行えます。",
          "Microsoftの監査報告書などを参照します。",
          "IDやアクセスの管理が中心です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/defender-xdr/microsoft-365-defender-portal"
      },
      {
        "number": 59,
        "category": "コンプライアンス",
        "prompt": "秘密度ラベル「社内限定」を作成しました。最初は総務部の社員だけがOfficeで選べるようにするには、何を使ってラベルを公開しますか？",
        "choices": [
          "秘密度ラベル ポリシー",
          "保持ポリシー",
          "アクセスレビュー",
          "監査ログ検索"
        ],
        "correct": 0,
        "reasons": [
          "作成したラベルをどの利用者やグループに公開するかを指定できます。",
          "保存や削除の条件を決めます。",
          "グループへの参加継続などを確認します。",
          "実施済みの操作を調べます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/purview/create-sensitivity-labels"
      },
      {
        "number": 60,
        "category": "コンプライアンス",
        "prompt": "申請書の中に特定形式の会員番号があるか、数字の並びと周囲の「会員番号」という語を組み合わせて識別したい。何を定義しますか？",
        "choices": [
          "保持ラベル",
          "コンプライアンス評価",
          "秘密度ラベルの表示色",
          "カスタムの機密情報の種類"
        ],
        "correct": 3,
        "reasons": [
          "項目の保存や削除の扱いを指定します。",
          "組織の対策の進み具合を調べます。",
          "文書の分類を見分けやすくします。",
          "パターンと補助的なキーワードを使って情報を検出できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/purview/sit-sensitive-information-type-learn-about"
      },
      {
        "number": 61,
        "category": "Microsoft Entra",
        "prompt": "人事が登録した入社日や退職日を基準に、グループへの追加やアカウント無効化などの作業をまとめて自動化します。Microsoft Entraのどの機能が適していますか？",
        "choices": [
          "アクセスレビュー",
          "ライフサイクル ワークフロー",
          "条件付きアクセス",
          "パスワード保護"
        ],
        "correct": 1,
        "reasons": [
          "付与済みの権限を見直す仕組みです。",
          "入社・異動・退職に合わせて複数の作業を実行できます。",
          "アクセス時に条件を評価します。",
          "推測されやすいパスワードの利用を制限します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/entra/id-governance/what-are-lifecycle-workflows"
      },
      {
        "number": 62,
        "category": "Microsoft Entra",
        "prompt": "本人確認を終えた新入社員が初めてパスワードレス認証を登録します。管理者が登録用に発行でき、有効期間を短く制限できるコードは？",
        "choices": [
          "グループID",
          "アプリケーションID",
          "一時アクセス パス（TAP）",
          "テナントID"
        ],
        "correct": 2,
        "reasons": [
          "グループの識別子であり本人確認用ではありません。",
          "アプリを識別する値です。",
          "時間を制限したコードで初期登録を支援できます。",
          "組織のディレクトリを識別する値です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/entra/identity/authentication/howto-authentication-temporary-access-pass"
      },
      {
        "number": 63,
        "category": "Microsoft Entra",
        "prompt": "毎月作り直す集計用仮想マシンで、同じIDと読み取り権限を引き継ぎたい。仮想マシンを削除しても残せるIDは？",
        "choices": [
          "システム割り当てマネージドID",
          "担当者の個人ID",
          "仮想マシンのリソースID",
          "ユーザー割り当てマネージドID"
        ],
        "correct": 3,
        "reasons": [
          "対象リソースと一緒に削除されます。",
          "人のアカウントを処理用に共用する必要はありません。",
          "リソースを識別する値で、認証する主体ではありません。",
          "独立したリソースとして管理し、新しい仮想マシンに割り当てられます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/entra/identity/managed-identities-azure-resources/overview"
      },
      {
        "number": 64,
        "category": "Microsoft Entra",
        "prompt": "各支店の担当者に、自分の支店の社員だけを対象としたユーザー管理を任せます。Microsoft Entraの管理ロールを適用する範囲に何を使いますか？",
        "choices": [
          "管理単位",
          "Azureリソース グループ",
          "サブネット",
          "アクセス パッケージ"
        ],
        "correct": 0,
        "reasons": [
          "対象のユーザーをまとめ、その範囲に対応するロールを割り当てます。",
          "仮想マシンなどのAzureリソースを管理する単位です。",
          "ネットワークを分割する単位です。",
          "申請できるリソースをまとめる機能です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/entra/identity/role-based-access-control/administrative-units"
      },
      {
        "number": 65,
        "category": "Microsoft Entra",
        "prompt": "新しい条件付きアクセスのルールがどのサインインに影響するか、本適用の前に実際のログで評価したい。どのモードを使いますか？",
        "choices": [
          "オン",
          "オフ",
          "レポート専用",
          "ユーザーのアクセスレビュー"
        ],
        "correct": 2,
        "reasons": [
          "該当するアクセスにルールが適用されます。",
          "無効のままではそのルールを評価できません。",
          "新しいルールの判定結果を記録し、アクセスには強制しません。",
          "すでに付与した権限を見直す仕組みです。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/entra/identity/conditional-access/concept-conditional-access-report-only"
      },
      {
        "number": 66,
        "category": "Microsoft Entra",
        "prompt": "Microsoft Entra ID Protectionで、アカウント全体の状態と、今行われた一回の認証要求を区別します。今回の要求が本人によるものではない可能性を示す指標は？",
        "choices": [
          "ユーザー リスク",
          "サインイン リスク",
          "セキュア スコア",
          "コンプライアンス スコア"
        ],
        "correct": 1,
        "reasons": [
          "アカウント自体が侵害された可能性を評価します。",
          "個々の認証要求を評価します。",
          "組織のセキュリティ対策の進み具合を表します。",
          "組織の改善作業を評価します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/entra/id-protection/concept-identity-protection-risks"
      },
      {
        "number": 67,
        "category": "Microsoft Entra",
        "prompt": "PIMで、必要なときに有効化を申請できるものの、今は管理操作を行えない担当者です。この割り当ての状態は？",
        "choices": [
          "有効（Active）",
          "期限切れ",
          "未割り当て",
          "有効化する資格がある（Eligible）"
        ],
        "correct": 3,
        "reasons": [
          "すでにそのロールを使える状態です。",
          "終了した割り当てでは新たに有効化できません。",
          "ロールを有効化する資格自体がありません。",
          "条件を満たして有効化するとロールを使えます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/entra/id-governance/privileged-identity-management/pim-configure"
      },
      {
        "number": 68,
        "category": "セキュリティとIDの基礎",
        "prompt": "社内で一つのシステムに問題が起きても、ほかの部署への影響を小さくするためにネットワークを分割します。ゼロトラストのどの原則がこの判断の出発点ですか？",
        "choices": [
          "明示的に検証する",
          "シングルサインオン",
          "侵害を想定する",
          "責任共有"
        ],
        "correct": 2,
        "reasons": [
          "アクセス要求の本人や端末の状態を確かめる原則です。",
          "認証済みの状態を複数アプリで利用します。",
          "問題が起こることを前提に影響範囲を絞ります。",
          "利用者と提供者の責任の分担です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/security/zero-trust/zero-trust-overview"
      },
      {
        "number": 69,
        "category": "セキュリティとIDの基礎",
        "prompt": "社員の認証、端末の保護、ネットワークの制御、文書の暗号化を組み合わせ、一つの対策だけに頼らない設計を何と呼びますか？",
        "choices": [
          "多層防御",
          "多要素認証",
          "冗長化",
          "フェデレーション"
        ],
        "correct": 0,
        "reasons": [
          "異なる層で対策を重ね、ほかの層でも情報を守ります。",
          "本人確認の段階で複数種類の要素を使います。",
          "機器などの故障に備えて代替を用意します。",
          "組織間などの信頼関係を基に認証を連携します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/security/fundamentals/overview"
      },
      {
        "number": 70,
        "category": "セキュリティ対策",
        "prompt": "社内端末のソフトウェアの更新を計画しています。単純に台数の多い順でなく、リスクに応じた修正の優先順位を確認する専用製品は？",
        "choices": [
          "Microsoft Purview 監査",
          "Microsoft Defender Vulnerability Management",
          "Azure Bastion",
          "Microsoft Entra PIM"
        ],
        "correct": 1,
        "reasons": [
          "過去の操作を検索します。",
          "組織のリスクを踏まえて修正作業の優先順位を示します。",
          "仮想マシンへの管理接続に使います。",
          "特権を利用する期間や承認を管理します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/defender-vulnerability-management/defender-vulnerability-management"
      },
      {
        "number": 71,
        "category": "セキュリティ対策",
        "prompt": "Sentinelで新しいインシデントが作られた時点で、重要度に応じて担当者を自動で割り当てます。外部サービスの呼び出しは不要です。どこに条件と割り当てを定義しますか？",
        "choices": [
          "ブック",
          "データ コネクタ",
          "ウォッチリスト",
          "オートメーション ルール"
        ],
        "correct": 3,
        "reasons": [
          "ログを図表で表示します。",
          "ログを収集します。",
          "照合する参照情報を保存します。",
          "作成時の条件に応じ、担当者の設定などを実行できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/sentinel/automate-incident-handling-with-automation-rules"
      },
      {
        "number": 72,
        "category": "セキュリティ対策",
        "prompt": "取り込み済みのログを一定間隔で集計し、社内で決めた条件を満たしたらアラートを作成します。Sentinelのどの機能に判定を任せますか？",
        "choices": [
          "データ コネクタ",
          "インシデントのコメント",
          "スケジュールされた分析ルール",
          "プレイブックによる通知だけ"
        ],
        "correct": 2,
        "reasons": [
          "ログを取り込むための接続です。",
          "調査内容を記録します。",
          "ログに対して定期的にクエリを実行し、結果を判定できます。",
          "すでに起きた事象への対応で、ログの定期判定ではありません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/sentinel/detect-threats-built-in"
      },
      {
        "number": 73,
        "category": "セキュリティ対策",
        "prompt": "Azureの構成を複数のセキュリティ標準に照らし、自動評価できた項目と改善が必要な項目を標準ごとに確認します。Defender for Cloudで開く画面は？",
        "choices": [
          "規制コンプライアンス ダッシュボード",
          "請求のコスト分析",
          "Service Trust Portal",
          "Entraのサインインログ"
        ],
        "correct": 0,
        "reasons": [
          "標準別の評価結果を確認できます。法令順守の証明そのものではありません。",
          "利用料金を分析します。",
          "Microsoft側の監査資料を参照します。",
          "個々の認証要求を確認します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/defender-for-cloud/concept-regulatory-compliance"
      },
      {
        "number": 74,
        "category": "セキュリティ対策",
        "prompt": "Key Vaultで論理的な削除を有効にしています。誤って削除したシークレットを保持期間中に復旧できる理由は？",
        "choices": [
          "値が自動的に別の利用者へメールされる",
          "削除操作が一切できなくなる",
          "同じ名前を付ければ以前の値が生成される",
          "削除後も一定期間は回復可能な状態で保持される"
        ],
        "correct": 3,
        "reasons": [
          "シークレットを配布する仕組みではありません。",
          "削除された後の回復を可能にする機能です。",
          "名前から元の値を再現することはできません。",
          "完全に消去される前なら必要な権限で回復できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/key-vault/general/soft-delete-overview"
      },
      {
        "number": 75,
        "category": "セキュリティ対策",
        "prompt": "複数のリージョンでAzure Firewallを運用しています。各拠点で共通の通信ポリシーをまとめて管理したい。専用の管理サービスは？",
        "choices": [
          "Azure DNS",
          "Azure Firewall Manager",
          "Azure Bastion",
          "Azure Key Vault"
        ],
        "correct": 1,
        "reasons": [
          "ドメイン名に対応する情報を管理します。",
          "複数のファイアウォールのポリシーを一元管理できます。",
          "管理者の接続を提供します。",
          "鍵や証明書を管理します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/firewall-manager/overview"
      },
      {
        "number": 76,
        "category": "セキュリティ対策",
        "prompt": "メールが届いてから時間がたっても、利用者がメール内のリンクを開く時点でURLの安全性を再確認したい。Defender for Office 365のどの機能ですか？",
        "choices": [
          "安全な添付ファイル",
          "秘密度ラベル",
          "安全なリンク（Safe Links）",
          "保持ポリシー"
        ],
        "correct": 2,
        "reasons": [
          "添付されたファイルを検査します。",
          "文書やメールの機密性を分類します。",
          "リンクをクリックした時点での確認に対応します。",
          "情報を保存する期間を決めます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/defender-office-365/safe-links-about"
      },
      {
        "number": 77,
        "category": "コンプライアンス",
        "prompt": "社内規程で、契約の終了日から7年間、契約書を残します。締結日と終了日が異なる場合、期間の起点をどう設計しますか？",
        "choices": [
          "契約終了をイベントにして保持を開始する",
          "文書の作成日から数える",
          "最後の編集日から数える",
          "担当者が初めて開いた日から数える"
        ],
        "correct": 0,
        "reasons": [
          "業務上の出来事に合わせて保存期間を数えられます。",
          "契約を作成した日は終了日とは異なります。",
          "編集が終わった日と契約終了日が一致するとは限りません。",
          "契約の終了とは関係ありません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/purview/retention-settings"
      },
      {
        "number": 78,
        "category": "コンプライアンス",
        "prompt": "保存期間を満了した記録について、すぐには削除せず、担当者が削除してよいか確認します。Purviewの保持ラベルで設定する処理は？",
        "choices": [
          "満了時に自動削除する",
          "保持期間を無期限にする",
          "秘密度ラベルの色を変更する",
          "廃棄レビューを開始する"
        ],
        "correct": 3,
        "reasons": [
          "判断を挟む機会がありません。",
          "満了によるレビューが始まりません。",
          "保存期間後の判断とは関係ありません。",
          "指定した確認者が記録の取り扱いを判断できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/purview/disposition"
      },
      {
        "number": 79,
        "category": "コンプライアンス",
        "prompt": "Excelで開いた顧客資料の秘密度を下げる場合、利用者に理由を記入してもらいたい。秘密度ラベルのポリシーで何を求めますか？",
        "choices": [
          "既定ラベルの指定だけ",
          "ラベルの格下げ時の理由の入力",
          "必須ラベルの設定だけ",
          "文書の保持期間の延長"
        ],
        "correct": 1,
        "reasons": [
          "最初に付ける分類を設定しても、変更理由は求められません。",
          "保護を弱める変更の理由を記録できます。",
          "分類を必須にすることと理由の記録は別です。",
          "分類変更の経緯を記録する機能ではありません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/purview/sensitivity-labels-office-apps"
      },
      {
        "number": 80,
        "category": "コンプライアンス",
        "prompt": "新しいDLPポリシーで業務メールがどの程度対象になるか、利用者の送信をブロックする前に把握したい。どの方法を使いますか？",
        "choices": [
          "シミュレーション モードで一致を確認する",
          "最初から送信ブロックを強制する",
          "ポリシーを無効にしたまま待つ",
          "保持ラベルを全員に公開する"
        ],
        "correct": 0,
        "reasons": [
          "制限を本適用する前に対象となる活動を確認できます。",
          "評価中に通常の業務を止めるおそれがあります。",
          "新しいルールに一致する活動を評価できません。",
          "データの保存と送信制御は別の機能です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/purview/dlp-policy-reference"
      },
      {
        "number": 81,
        "category": "コンプライアンス",
        "prompt": "Microsoft Purviewのコンプライアンススコアが上がりました。部門会議でこの数値の意味をどう報告しますか？",
        "choices": [
          "推奨される改善アクションの進捗を示す指標",
          "すべての規制に適合している確率",
          "外部監査に合格した事業所の割合",
          "漏えいが発生しない確率"
        ],
        "correct": 0,
        "reasons": [
          "推奨対策の実施状況を把握できます。実際の有効性は別途確認が必要です。",
          "適合の確率や保証ではありません。",
          "外部監査の合格数を集計した値ではありません。",
          "将来の事故を予測する数値ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/compliance-manager-scoring"
      },
      {
        "number": 82,
        "category": "コンプライアンス",
        "prompt": "Compliance Managerで、特定の業界基準について複数の対象サービスをまとめて点検したい。対象の基準とサービスを指定して作るものは？",
        "choices": [
          "監査ログの検索",
          "秘密度ラベル",
          "評価（アセスメント）",
          "保持ラベル"
        ],
        "correct": 2,
        "reasons": [
          "過去の操作記録を探す機能です。",
          "情報の機密性を分類して保護するための機能です。",
          "目的の規制や基準に対して、対象サービスをまとめて評価できます。",
          "情報を保持する期間や処分を管理します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/compliance-manager-assessments"
      },
      {
        "number": 83,
        "category": "セキュリティとIDの基礎",
        "prompt": "自社がAzure仮想マシンに業務システムを入れて運用します。更新管理を外部委託していない場合、自社が更新に責任を持つのは？",
        "choices": [
          "仮想化基盤そのもの",
          "仮想マシン内のゲストOS",
          "物理ホストのファームウェア",
          "データセンターの入退室設備"
        ],
        "correct": 1,
        "reasons": [
          "仮想マシンを動かす基盤は事業者が管理します。",
          "IaaSでは利用者がゲストOSの更新を管理します。",
          "物理機器の管理はクラウド事業者が担います。",
          "施設の管理は事業者の範囲です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility"
      },
      {
        "number": 84,
        "category": "セキュリティとIDの基礎",
        "prompt": "クラウドに保存した請求書について、ディスクに書き込まれたデータ自体を暗号化する対策はどれですか？",
        "choices": [
          "通信時の暗号化",
          "多要素認証",
          "変更履歴の記録",
          "保存時の暗号化"
        ],
        "correct": 3,
        "reasons": [
          "ネットワーク上を移動するデータを守ります。",
          "利用者の本人確認を強化します。",
          "後から変更を追えますが、内容の暗号化とは別です。",
          "保管されているデータを暗号化します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/security/fundamentals/encryption-overview"
      },
      {
        "number": 85,
        "category": "Microsoft Entra",
        "prompt": "経理用アプリで多要素認証を求めるだけでなく、認める認証方法の組み合わせを限定します。Entraの条件付きアクセスで何を指定しますか？",
        "choices": [
          "対象ユーザーのグループ",
          "対象のクラウドアプリ",
          "認証強度",
          "サインインの頻度"
        ],
        "correct": 2,
        "reasons": [
          "誰に適用するかを決めます。",
          "どのサービスを保護するかを決めます。",
          "要件を満たす認証方法の組み合わせを定義できます。",
          "再認証を求める間隔の設定です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-strengths"
      },
      {
        "number": 86,
        "category": "Microsoft Entra",
        "prompt": "Microsoft Entra ID Protectionで、ある1回のログインよりも、利用者のアカウント自体が第三者に使われている可能性を評価したい。どの指標を見ますか？",
        "choices": [
          "ユーザーリスク",
          "サインインリスク",
          "デバイスの準拠状態",
          "パスワードの最終変更日"
        ],
        "correct": 0,
        "reasons": [
          "アカウント単位で侵害の可能性を評価します。",
          "個別のサインイン要求についての評価です。",
          "端末が管理基準を満たすかを示します。",
          "変更日だけではアカウントの状態を評価できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/entra/id-protection/concept-identity-protection-risks"
      },
      {
        "number": 87,
        "category": "Microsoft Entra",
        "prompt": "特権管理の担当者が、全体管理者の人数が多すぎるというPIMの警告を受けました。最初に見直すべき対象は？",
        "choices": [
          "メールの保存年数",
          "一般利用者の表示言語",
          "仮想ネットワークのアドレス範囲",
          "各担当者が全体管理者の権限を必要とする理由"
        ],
        "correct": 3,
        "reasons": [
          "保存期間を短くしても権限の集中は解消しません。",
          "表示言語は割り当てた権限に影響しません。",
          "ネットワークの構成と管理ロールの数は別です。",
          "業務上必要な範囲に絞り、より限定的なロールで足りるか検討します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-how-to-configure-security-alerts"
      },
      {
        "number": 88,
        "category": "Microsoft Entra",
        "prompt": "担当者に特定のAzureリソースグループ内だけで仮想マシンを管理する権限を与えたい。どこで管理しますか？",
        "choices": [
          "Microsoft 365のメール管理者にする",
          "Azure RBACで対象リソースグループをスコープにする",
          "Microsoft Entraのユーザー管理者ロールを付ける",
          "Entraの管理単位に利用者をまとめる"
        ],
        "correct": 1,
        "reasons": [
          "メール環境の管理権限では仮想マシンは管理できません。",
          "Azureリソースへの操作権限はAzure RBACで範囲を限定できます。",
          "ディレクトリのユーザー管理用です。",
          "管理単位はディレクトリ管理を分ける仕組みです。"
        ],
        "reference": "https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/custom-overview"
      },
      {
        "number": 89,
        "category": "セキュリティ対策",
        "prompt": "Defender for Cloudに接続した複数のサブスクリプションから、特定の種類のリソースを一覧にして保護状況を確認します。どの画面が適切ですか？",
        "choices": [
          "資産インベントリ",
          "コンプライアンススコア",
          "個別メールの追跡",
          "サインイン履歴"
        ],
        "correct": 0,
        "reasons": [
          "接続されたリソースの種類やセキュリティ状態をまとめて確認できます。",
          "規制対応の改善状況を表す指標です。",
          "メールの配信状況を調べる用途です。",
          "利用者の認証記録で、資産の一覧ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/defender-for-cloud/asset-inventory"
      },
      {
        "number": 90,
        "category": "セキュリティ対策",
        "prompt": "Defender for Cloudで構成の評価に加え、Azureと接続済みの他社クラウドのサーバーにワークロード保護を提供したい。対象に合うプランは？",
        "choices": [
          "Defender for SQL",
          "Defender for Containers",
          "Defender for Servers",
          "Defender for Storage"
        ],
        "correct": 2,
        "reasons": [
          "SQLデータベースの保護が目的です。",
          "コンテナー環境の保護が目的です。",
          "仮想マシンなどサーバーの保護に対応します。",
          "ストレージが主な対象です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-servers-introduction"
      },
      {
        "number": 91,
        "category": "セキュリティ対策",
        "prompt": "当番交代の際、Microsoft Sentinelで現在のインシデントの状況や取り込んだデータの概要を、独自のレポートを作らず確認したい。最初に見る場所は？",
        "choices": [
          "ウォッチリストの作成画面",
          "Sentinelの概要ダッシュボード",
          "データコネクタの追加画面",
          "プレイブックの編集画面"
        ],
        "correct": 1,
        "reasons": [
          "照合用リストを登録する場所です。",
          "運用状況を標準の集計表示で把握できます。",
          "新しいデータ取得元を設定する場所です。",
          "自動処理の内容を変更する場所です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/sentinel/get-visibility"
      },
      {
        "number": 92,
        "category": "セキュリティ対策",
        "prompt": "メール内のリンクではなく、添付ファイルを仮想環境で検査するMicrosoft Defender for Office 365の機能は？",
        "choices": [
          "安全なリンク",
          "メールの保持ラベル",
          "メールの転送ルール",
          "安全な添付ファイル"
        ],
        "correct": 3,
        "reasons": [
          "メールなどのURLを保護します。",
          "保持や廃棄を管理します。",
          "配信先の変更でありファイルの検査ではありません。",
          "添付ファイルの動作を隔離された環境で検査します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/defender-office-365/safe-attachments-about"
      },
      {
        "number": 93,
        "category": "セキュリティ対策",
        "prompt": "Defender for Cloudで、組織の求めるセキュリティ要件を関連する評価項目のまとまりとして適用します。この要件の集合に当たるのは？",
        "choices": [
          "セキュリティ標準",
          "一件のアラート",
          "個別の修正推奨事項",
          "リソースの所有者"
        ],
        "correct": 0,
        "reasons": [
          "関連する要件をまとめてリソースを評価する基準にできます。",
          "個別に検出された事象の通知です。",
          "評価結果に応じた改善の提案です。",
          "対応する人と評価基準は異なります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/defender-for-cloud/security-policy-concept"
      },
      {
        "number": 94,
        "category": "セキュリティ対策",
        "prompt": "Webサービスの証明書の有効期限が近づいたら担当者に知らせたい。Azure Key Vaultで連絡先と組み合わせる対象は？",
        "choices": [
          "証明書を置くリージョン",
          "証明書のライフサイクルに関する通知",
          "暗号化キーの種類",
          "シークレットの表示名"
        ],
        "correct": 1,
        "reasons": [
          "保存地域の指定は通知条件ではありません。",
          "証明書の期限や更新に関するイベントを担当者に通知できます。",
          "鍵の形式だけでは期限通知は設定されません。",
          "保存項目の識別用です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/key-vault/certificates/about-certificates"
      },
      {
        "number": 95,
        "category": "セキュリティ対策",
        "prompt": "Microsoft Defenderで、最近の脅威に関する専門家の分析と、自社の影響範囲や推奨対策をまとめて読みたい。どの機能を使いますか？",
        "choices": [
          "アクセスレビュー",
          "データ保持設定",
          "脅威分析（Threat analytics）",
          "メッセージ追跡"
        ],
        "correct": 2,
        "reasons": [
          "利用者が権限を引き続き必要とするか確認します。",
          "データを残す期間を管理します。",
          "専門家のレポートと組織の状況を関連付けて確認できます。",
          "メールの配信状況を追います。"
        ],
        "reference": "https://learn.microsoft.com/en-us/defender-xdr/threat-analytics"
      },
      {
        "number": 96,
        "category": "コンプライアンス",
        "prompt": "社内の企画提案書は書式も表現もさまざまで、決まった番号や単語がありません。対象文書と対象外の文書の例からPurviewで分類するには？",
        "choices": [
          "特定の語句だけの検索",
          "ファイル名の完全一致",
          "保存日による抽出",
          "トレーニング可能な分類子"
        ],
        "correct": 3,
        "reasons": [
          "表現が異なると拾いにくくなります。",
          "異なるファイル名の提案書を区別できません。",
          "日付だけでは文書の種類は分かりません。",
          "文書例から内容の特徴を学んで分類できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/trainable-classifiers-learn-about"
      },
      {
        "number": 97,
        "category": "コンプライアンス",
        "prompt": "SharePointにある手順書を、改訂するたびにその時点から3年間保持します。保持期間の開始基準に選ぶものは？",
        "choices": [
          "作成者の入社日",
          "最終更新日",
          "最初の作成日",
          "保持ラベルを最初に適用した日"
        ],
        "correct": 1,
        "reasons": [
          "手順書の改訂とは関係がありません。",
          "文書を更新するとその日を基準に期間が計算されます。",
          "後から改訂しても最初の日付は変わりません。",
          "改訂ごとにラベルを付け直す前提ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/retention-settings"
      },
      {
        "number": 98,
        "category": "コンプライアンス",
        "prompt": "確定した議事録を公式の記録として管理し、ロック中は本文の変更を制限したい。Purviewの保持ラベルで使う機能は？",
        "choices": [
          "アイテムをレコードとして宣言する",
          "ラベル名に「確定」と書くだけ",
          "保持期間の説明だけを追記する",
          "ラベルに色を付けるだけ"
        ],
        "correct": 0,
        "reasons": [
          "レコードに指定するとロック状態などに応じて編集や削除が制限されます。",
          "表示名だけでは編集は制限されません。",
          "説明文を変えても操作制限は変わりません。",
          "見た目を変えても保護は有効になりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/records-management"
      },
      {
        "number": 99,
        "category": "コンプライアンス",
        "prompt": "社内調査の対象メールを検索しました。調査中に元のメールが削除されても対象を保全するため、Purviewのケース内で行うことは？",
        "choices": [
          "検索条件を保存するだけ",
          "件数レポートを作成するだけ",
          "ケース名を変更する",
          "電子情報開示の保留を設定する"
        ],
        "correct": 3,
        "reasons": [
          "再検索はできますが元のデータは保全されません。",
          "集計結果は本文の保全になりません。",
          "名称の変更ではデータは保持されません。",
          "保留の対象になったコンテンツを調査のために保持できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/ediscovery-create-holds"
      },
      {
        "number": 100,
        "category": "コンプライアンス",
        "prompt": "管理対象PCで、機密文書のUSBメモリへのコピーを監査対象にします。端末でのファイル操作に適用するPurviewの機能は？",
        "choices": [
          "保持期間の自動設定",
          "電子情報開示の保留",
          "エンドポイントDLP",
          "メールだけを対象にしたDLP"
        ],
        "correct": 2,
        "reasons": [
          "保存期間を決めてもコピー操作の監査にはなりません。",
          "調査用の保全が目的です。",
          "対応する管理対象端末でリムーバブルメディアへのコピーなどを監査できます。",
          "メール以外の端末操作は対象外です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/endpoint-dlp-learn-about"
      }
    ]
  }
};
