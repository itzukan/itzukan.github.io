window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "問い合わせ窓口の3人が、自分のアカウントで同じ受信箱を確認し、窓口のアドレスを差出人として返信します。Exchangeで用意するものは？",
        "choices": [
          "配布グループのみ",
          "共有メールボックスと必要な閲覧・送信権限",
          "会議室メールボックス",
          "各担当者のメール連絡先のみ"
        ],
        "correct": 1,
        "reasons": [
          "配信された個別のメールを読むだけでは共通の受信箱になりません。",
          "各自のアカウントから共通の受信箱を開き、差出人として送信する権限で窓口名義の返信ができます。",
          "会議室の予約を扱うリソースです。",
          "連絡先は宛先の情報で、メールを共同管理する場所ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-365/admin/email/about-shared-mailboxes?view=o365-worldwide"
      },
      {
        "number": 2,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "毎朝の献立表を一つのメールアドレスに送ると、登録済みの全社員の個人受信箱に届くようにします。共同で返信する窓口は不要です。Exchangeで何を作りますか？",
        "choices": [
          "社外の連絡先を一つ",
          "共有メールボックスだけ",
          "会議室メールボックス",
          "配布グループ"
        ],
        "correct": 3,
        "reasons": [
          "一人の連絡先では全社員を宛先にできません。",
          "共通の受信箱だけでは各自への配信になりません。",
          "会議室の予約を管理するものです。",
          "メンバーそれぞれに同じメールを配信できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/exchange/recipients-in-exchange-online/manage-distribution-groups/manage-distribution-groups"
      },
      {
        "number": 3,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "Teamsの営業チームの中で、全メンバーが見られる新製品専用の会話とファイルの置き場を作ります。メンバーを別に管理しない方法は？",
        "choices": [
          "標準チャネル",
          "プライベートチャネル",
          "新しいチーム",
          "少人数のグループチャット"
        ],
        "correct": 0,
        "reasons": [
          "チームの全メンバーが利用でき、話題ごとに投稿やファイルをまとめられます。",
          "参加者を別に選ぶ仕組みです。",
          "別チームの所属管理が必要になります。",
          "営業チームのメンバー全員に自動で開かれる場所ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoftteams/teams-channels-overview"
      },
      {
        "number": 4,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "独自の権限を使うSharePointの社内広報サイトで、社員に記事を読んでもらいます。編集やサイト管理は任せません。標準設定のどのグループに加えますか？",
        "choices": [
          "所有者（Owners）",
          "メンバー（Members）",
          "閲覧者（Visitors）",
          "サイト管理者"
        ],
        "correct": 2,
        "reasons": [
          "サイト全体を管理できる強い権限です。",
          "標準では編集も可能です。",
          "読み取りが基本で、公開記事を読む用途に合います。",
          "閲覧以外の管理操作もでき、業務に対して過大です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/sharepoint/customize-sharepoint-site-permissions"
      },
      {
        "number": 5,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "社員から「今朝9時だけMicrosoft 365にサインインできなかった」と連絡がありました。対象アプリと認証の結果を時刻で照合する記録は？",
        "choices": [
          "Teamsの会議出席レポート",
          "Microsoft Entraのサインインログ",
          "SharePointのファイル版履歴",
          "Copilotの利用状況レポート"
        ],
        "correct": 1,
        "reasons": [
          "会議参加の記録から認証結果は分かりません。",
          "利用者、アプリ、時刻、サインインの成否を確認できます。",
          "文書の変更履歴で、認証処理の記録ではありません。",
          "機能の利用傾向と個別のサインイン結果は別です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-sign-ins"
      },
      {
        "number": 6,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "複数の会社が使うアプリについて、自社テナント内で実際にそのアプリを表すオブジェクトを調べます。開発元の共通定義と区別して選ぶのは？",
        "choices": [
          "エンタープライズアプリに表示されるサービスプリンシパル",
          "開発元のアプリ登録にあるアプリケーションオブジェクト",
          "自社の配布グループ",
          "開発担当者のユーザーオブジェクト"
        ],
        "correct": 0,
        "reasons": [
          "アプリの各テナントでの実体を表します。",
          "アプリ全体に共通する定義です。",
          "メール配信用のグループでアプリの実体ではありません。",
          "担当者のIDとアプリのIDは別です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/entra/identity-platform/app-objects-and-service-principals"
      },
      {
        "number": 7,
        "category": "データ保護とガバナンス",
        "prompt": "人事評価表を「人事限定」に分類し、対応するファイルを別の場所に移しても暗号化による閲覧制限を維持したい。何を使いますか？",
        "choices": [
          "保持期間だけを設定した保持ラベル",
          "ファイル名の先頭に人事限定と記入",
          "暗号化を設定した秘密度ラベル",
          "フォルダーの色分け"
        ],
        "correct": 2,
        "reasons": [
          "保存期間を決めても閲覧者の制限にはなりません。",
          "文字で注意は促せますが、閲覧できる人は制限されません。",
          "ファイルに付けたラベルの保護が保存場所を変えても残ります。",
          "移動先のファイルに暗号化は適用されません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/sensitivity-labels"
      },
      {
        "number": 8,
        "category": "データ保護とガバナンス",
        "prompt": "社員が顧客番号を含む資料を外部へ送ろうとしたとき、社内ルールに従い注意を表示し、必要なら送信を止めたい。どの機能を設計しますか？",
        "choices": [
          "メールの配布グループ",
          "保持ポリシー",
          "Copilot利用状況レポート",
          "Microsoft Purviewのデータ損失防止（DLP）"
        ],
        "correct": 3,
        "reasons": [
          "宛先をまとめる機能で、本文の機密性は判定しません。",
          "データをいつまで残すかを扱います。",
          "利用状況の集計では送信時に判断できません。",
          "内容や送信先を条件に警告や制限を設定できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp"
      },
      {
        "number": 9,
        "category": "データ保護とガバナンス",
        "prompt": "契約書と日々のメモが同じSharePointサイトにあります。契約書だけを契約文書として個別に分類し、7年間残す社内方針です。何を使いますか？",
        "choices": [
          "契約書に7年の保持ラベルを付ける",
          "サイト全体に一律7年の保持ポリシーを適用",
          "契約書を閲覧専用にするだけ",
          "暗号化だけを行う秘密度ラベルを設定"
        ],
        "correct": 0,
        "reasons": [
          "文書単位で保存期間を指定できます。",
          "メモまで同じ期間の対象になります。",
          "編集の制限と保存期間の管理は異なります。",
          "閲覧を制御できますが7年間の保持は指定されていません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/retention"
      },
      {
        "number": 10,
        "category": "データ保護とガバナンス",
        "prompt": "先週の共有ファイルの削除について、承認された調査で操作した人と時刻を確認します。対象の監査記録が残っている場合はどこを検索しますか？",
        "choices": [
          "会議の予定表",
          "Microsoft Entraのサインインログ",
          "Microsoft Purview監査",
          "Microsoft 365のサービス正常性"
        ],
        "correct": 2,
        "reasons": [
          "予定から実際の操作は分かりません。",
          "サインインの成功だけでは削除した人を特定できません。",
          "対象期間や操作の種類を指定し、ファイル操作の記録を調べられます。",
          "サービス障害などを確認する場所です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/audit-search"
      },
      {
        "number": 11,
        "category": "データ保護とガバナンス",
        "prompt": "社内の行動規範に反する可能性のあるTeamsメッセージを、指定した審査担当者が確認する運用です。ポリシーによる抽出とレビューに適した機能は？",
        "choices": [
          "コンプライアンスマネージャー",
          "コミュニケーションコンプライアンス",
          "データライフサイクル管理",
          "SharePointの版管理"
        ],
        "correct": 1,
        "reasons": [
          "組織全体の評価や改善作業を管理します。",
          "対象の会話をポリシーに照らし、担当者の確認につなげます。",
          "保持や削除を扱い、会話の審査を主目的としません。",
          "文書の変更履歴を管理します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/communication-compliance"
      },
      {
        "number": 12,
        "category": "データ保護とガバナンス",
        "prompt": "自社のデータ保護対策を評価し、改善項目ごとに担当者と対応状況を管理します。進み具合をスコアでも確認できる機能は？",
        "choices": [
          "Microsoft EntraのIDセキュアスコア",
          "Microsoft Purview監査",
          "Teamsの利用状況レポート",
          "Microsoft Purviewコンプライアンスマネージャー"
        ],
        "correct": 3,
        "reasons": [
          "IDに関する推奨対策を評価する指標で、組織のコンプライアンス評価全体を管理するものではありません。",
          "操作の記録を調べる機能です。",
          "Teamsの利用量と対策の進捗は別です。",
          "評価と改善アクションを管理できます。スコアだけで法令順守を保証するものではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/compliance-manager"
      },
      {
        "number": 13,
        "category": "データ保護とガバナンス",
        "prompt": "Copilotの導入前に、社内の多くの人に共有されているSharePointサイトを洗い出し、所有者に見直しを頼みます。最初に使うレポートは？",
        "choices": [
          "Teamsの通話品質",
          "Copilotの利用者数",
          "SharePointのデータアクセスガバナンスレポート",
          "Exchangeのメールボックス容量"
        ],
        "correct": 2,
        "reasons": [
          "音声や映像の品質に関する情報です。",
          "利用人数から資料の公開範囲は判断できません。",
          "共有リンクや広いアクセス権のあるサイトを絞り込む材料になります。",
          "メールの保存量とサイトの共有範囲は異なります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/sharepoint/data-access-governance-reports"
      },
      {
        "number": 14,
        "category": "データ保護とガバナンス",
        "prompt": "営業部だけが閲覧できる提案書があります。閲覧権限のない経理担当にもMicrosoft 365 Copilotのライセンスを割り当てました。社内データを使う回答での扱いは？",
        "choices": [
          "一度営業部が要約すれば元の提案書も読める",
          "同じ会社の文書はすべて参照できる",
          "本文だけなら自動で読める",
          "ライセンスだけでは提案書を回答の根拠に使えない"
        ],
        "correct": 3,
        "reasons": [
          "他人の利用で元の文書の権限は変わりません。",
          "同一組織でもファイルごとに権限が異なります。",
          "本文だけに特別な閲覧権限が付くことはありません。",
          "Copilotは利用者がアクセスできる範囲の組織データを使います。"
        ],
        "reference": "https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy"
      },
      {
        "number": 15,
        "category": "Copilotとエージェントの管理",
        "prompt": "新入社員は会社のMicrosoft 365にサインインできます。購入済みのMicrosoft 365 Copilot追加ライセンスが必要な機能を使う前に、管理者が確認することは？",
        "choices": [
          "会社全体の購入数だけ",
          "対象の基本プランと必要な追加ライセンスの本人への割り当て",
          "Teamsの会議ポリシーだけ",
          "Copilotアプリのピン留め状態だけ"
        ],
        "correct": 1,
        "reasons": [
          "在庫があっても本人に割り当てられているとは限りません。",
          "対象の基本ライセンスに加え、その利用者が追加ライセンスの対象になっている必要があります。",
          "会議での機能制御だけでは本人の追加ライセンスの有無は判断できません。",
          "表示位置を固定しても利用資格は付与されません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-licensing"
      },
      {
        "number": 16,
        "category": "Copilotとエージェントの管理",
        "prompt": "試験導入した100人のうち、直近の対象期間に実際にCopilotを使った人数を知りたい。何を確認しますか？",
        "choices": [
          "Microsoft 365管理センターのCopilot利用状況レポートのアクティブユーザー",
          "購入済みライセンス数",
          "全プロンプトの合計件数",
          "Teamsの全利用者数"
        ],
        "correct": 0,
        "reasons": [
          "指定した期間に利用した人を集計する指標です。",
          "利用できる枠と利用実績は一致するとは限りません。",
          "一人が複数回使うと件数が増えます。",
          "Teamsを使ってもCopilotを使ったとは限りません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-365/admin/activity-reports/microsoft-365-copilot-usage?view=o365-worldwide"
      },
      {
        "number": 17,
        "category": "Copilotとエージェントの管理",
        "prompt": "新市場への出店案を作ります。利用が認められた社内資料と公開情報を調べ、出典をたどれる調査報告の下書きを作る用途に最も向くのは？",
        "choices": [
          "SharePointの版履歴",
          "Analyst",
          "Microsoft Purview監査",
          "Researcher"
        ],
        "correct": 3,
        "reasons": [
          "特定の文書の変更内容を確認する機能です。",
          "表データの分析や数値の比較に向きます。",
          "ユーザーや管理者の操作履歴を確認する機能です。",
          "複数の情報源を調査して根拠付きの報告にまとめる用途です。出典は人が確認します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/copilot/microsoft-365/researcher-agent"
      },
      {
        "number": 18,
        "category": "Copilotとエージェントの管理",
        "prompt": "店舗別の売上表と返品表から、返品率の高い店舗を計算し、月別の傾向をグラフで比較します。表データの分析を得意とするエージェントは？",
        "choices": [
          "Researcher",
          "Analyst",
          "Teamsの会議ポリシー",
          "コンプライアンスマネージャー"
        ],
        "correct": 1,
        "reasons": [
          "複数の資料を調査して報告書にまとめる用途に向きます。",
          "表を使った計算や可視化に向きます。分母や集計期間も確認しましょう。",
          "会議機能の利用条件を管理します。",
          "組織の改善アクションを管理します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/training/modules/uncover-new-data-insights-ai/"
      },
      {
        "number": 19,
        "category": "Copilotとエージェントの管理",
        "prompt": "承認済みの社内エージェントを、まず経理の試験グループだけに提供します。グループ単位の割り当てに対応しています。管理センターで行うことは？",
        "choices": [
          "エージェントの利用対象を試験グループに限定する",
          "全社員に割り当てて経理だけに告知する",
          "エージェントの説明に経理専用と記入する",
          "エージェントのテスト手順書だけを経理限定で共有"
        ],
        "correct": 0,
        "reasons": [
          "利用できる範囲をグループの所属に合わせられます。",
          "告知先を絞ってもほかの社員も利用できます。",
          "説明文だけでは利用を制限できません。",
          "手順書の権限とエージェントの利用対象は別です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-365/admin/manage/manage-copilot-agents-integrated-apps?view=o365-worldwide"
      },
      {
        "number": 20,
        "category": "Copilotとエージェントの管理",
        "prompt": "公開済みのエージェントの回答に古い規程が混じるため、内容を確認する間だけ全社で利用を止めます。削除せず管理対象として残す方法は？",
        "choices": [
          "利用状況レポートを保存する",
          "表示名に確認中と付ける",
          "管理センターで対象エージェントをブロックする",
          "元の規程ファイルだけ改名する"
        ],
        "correct": 2,
        "reasons": [
          "利用状況の確認は停止操作ではありません。",
          "名称変更だけでは利用を止められません。",
          "利用を停止し、見直し後に再開を判断できます。",
          "ファイル名を変えてもエージェントの利用自体は止まりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-365/admin/manage/manage-copilot-agents-integrated-apps?view=o365-worldwide"
      },
      {
        "number": 21,
        "category": "データ保護とガバナンス",
        "prompt": "承認済みの社内調査で、対象のメールボックスとSharePointサイトから、指定期間に案件番号を含むメールや文書そのものを探します。使う機能は？",
        "choices": [
          "Microsoft Purview監査",
          "Microsoft Purview eDiscoveryのケース内検索",
          "コンプライアンスマネージャーの改善アクション",
          "SharePointの共有状況レポート"
        ],
        "correct": 1,
        "reasons": [
          "操作の履歴を調べる機能で、メール本文と文書を横断検索する目的には合いません。",
          "調査対象を限定し、キーワードや日付で関連コンテンツを検索できます。",
          "対策の実施状況を管理する機能です。",
          "共有範囲の調査に向き、メールの内容は検索しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/edisc-search-query"
      },
      {
        "number": 22,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "社員が会社のアカウントで一度認証した後、連携済みの複数の業務アプリに毎回パスワードを入れずに移りたい。各アプリの利用権限はそのままです。使う仕組みは？",
        "choices": [
          "特権ロールの一時的な有効化",
          "パスワードのセルフサービスリセット",
          "グループへのライセンス割り当て",
          "シングルサインオン"
        ],
        "correct": 3,
        "reasons": [
          "管理権限の利用時間を限定する目的です。",
          "忘れたパスワードを再設定する機能です。",
          "機能の利用資格を与えても認証状態は共有されません。",
          "認証済みの状態を連携先で利用できます。必要に応じた再認証はあり得ます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/what-is-single-sign-on"
      },
      {
        "number": 23,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "社内規程で、特定の業務アプリには組織の基準を満たす端末からの利用だけを認めます。サインイン時に端末の準拠状態を条件として判断するのは？",
        "choices": [
          "Microsoft Entraの条件付きアクセス",
          "SharePointのサイト所有者設定",
          "Exchangeのメール転送規則",
          "Microsoft Purviewの保持ポリシー"
        ],
        "correct": 0,
        "reasons": [
          "対象アプリと端末の状態を組み合わせてアクセス条件を適用できます。",
          "サイトの管理者を指定してもサインイン時の端末条件にはなりません。",
          "メール配送の処理で、端末の利用条件は判定しません。",
          "データをいつまで保存するかを定めます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview"
      },
      {
        "number": 24,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "ID管理の改善会議で、推奨される対策のうち実施済みのものと改善の余地を確認します。Microsoft EntraのIdentity Secure Scoreはどう読みますか？",
        "choices": [
          "今後1年に事故が起きない確率",
          "先月のサインイン成功率",
          "ID保護に関する推奨対策の実施状況を示す指標",
          "社員の研修受講率"
        ],
        "correct": 2,
        "reasons": [
          "将来の事故の有無を確率で保証する値ではありません。",
          "認証の成功件数を試行回数で割った値ではありません。",
          "対応状況と推奨事項を照らして次の改善に役立てます。",
          "研修の受講記録を直接集計する指標ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-identity-secure-score"
      },
      {
        "number": 25,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "月次点検の担当者は、点検中だけ管理者の役割を使います。承認を受けて必要な時間だけ有効にし、常時の付与を避ける機能は？",
        "choices": [
          "シングルサインオン",
          "Microsoft Entra Privileged Identity Management",
          "グループベースのライセンス管理",
          "監査ログの検索"
        ],
        "correct": 1,
        "reasons": [
          "認証の手間を減らしても管理権限の期限は決まりません。",
          "管理ロールを必要なときだけ有効化し、承認や時間制限を設けられます。",
          "製品ライセンスの配布と管理ロールの有効化は別です。",
          "利用履歴を確認できますが権限の有効時間は制御しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure"
      },
      {
        "number": 26,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "社員が予定表から貸出用プロジェクターを予約し、重複する予約は自動で断りたい。Exchangeで機器用に用意するものは？",
        "choices": [
          "重複予約を認めない備品用メールボックス",
          "全員宛ての配布グループ",
          "問い合わせ対応用の共有メールボックス",
          "社外取引先のメール連絡先"
        ],
        "correct": 0,
        "reasons": [
          "備品を予約対象として扱い、空き状況に応じて応答できます。",
          "メールの配布先であり備品の空き状況は管理しません。",
          "共同でメールを読む用途で、機器の予約には専用の種類があります。",
          "連絡先は外部の宛先を表すもので予約枠を持ちません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/exchange/recipients-in-exchange-online/manage-resource-mailboxes"
      },
      {
        "number": 27,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "複数のチームに所属する社員について、Teamsでプライベートチャネルを作成できる人の範囲を組織側で管理します。確認するポリシーは？",
        "choices": [
          "通話ポリシー",
          "会議ポリシー",
          "チャネルポリシー",
          "アプリのセットアップポリシー"
        ],
        "correct": 2,
        "reasons": [
          "電話や通話の機能を管理します。",
          "会議中の機能や開催条件を扱います。",
          "プライベートチャネルの作成可否を設定できます。チーム内の設定も関係します。",
          "アプリの配置やピン留めなどを管理します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoftteams/teams-policies"
      },
      {
        "number": 28,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "メールと端末に関する複数のセキュリティ通知が届きました。関係する通知を一つのインシデントとしてまとめ、担当者が全体を確認したい。どれを使いますか？",
        "choices": [
          "Teamsの通話品質ダッシュボード",
          "Microsoft 365のサービス正常性",
          "Microsoft Purviewの保持ラベル",
          "Microsoft Defender XDR"
        ],
        "correct": 3,
        "reasons": [
          "通話の音声品質や接続品質を確認します。",
          "Microsoft側のサービス障害などを確認する場所です。",
          "個々の記録の保存期間などを指定します。",
          "複数の製品から関連するアラートをまとめて調査できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/defender-xdr/microsoft-365-defender"
      },
      {
        "number": 29,
        "category": "データ保護とガバナンス",
        "prompt": "対象サイトの文書をすべて3年間保持し、期間後の自動削除は求めません。社員が1年後に作業中の文書を削除した場合にも備える設計は？",
        "choices": [
          "サイトに保持のみの保持ポリシーを設定",
          "3年後の削除だけを指定する",
          "サイト名に保存期限を加える",
          "文書に社外秘の表示だけを付ける"
        ],
        "correct": 0,
        "reasons": [
          "利用者が削除しても、保持対象のコピーは残りの期間中保護されます。",
          "削除のみの指定では期間中の保存を保証できません。",
          "名称を変えてもデータの保持は適用されません。",
          "機密性の表示から保持期間は決まりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/retention"
      },
      {
        "number": 30,
        "category": "データ保護とガバナンス",
        "prompt": "秘密度ラベルの導入後、どの文書でラベルの適用や変更が発生したかを、Microsoft Purviewで活動別に絞り込んで確認します。適した画面は？",
        "choices": [
          "コンプライアンスマネージャーの改善項目",
          "保持ポリシーの作成画面",
          "アクティビティエクスプローラー",
          "Microsoft 365のライセンス一覧"
        ],
        "correct": 2,
        "reasons": [
          "対策の進み具合を管理する場所です。",
          "保存のルールを定義する場所です。",
          "ラベルに関する活動を期間や種類で絞り込めます。",
          "製品の利用資格から文書の変更履歴は分かりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/data-classification-activity-explorer"
      },
      {
        "number": 31,
        "category": "データ保護とガバナンス",
        "prompt": "社内規程に沿って、組織内のデータの扱いに関する複数のリスク指標を組み合わせ、担当チームが確認する案件を整理します。行為の意図を自動で断定せず、ケースとして審査する機能は？",
        "choices": [
          "ライセンスの自動割り当て",
          "インサイダーリスク管理",
          "データライフサイクル管理",
          "サービス正常性の通知"
        ],
        "correct": 1,
        "reasons": [
          "機能を利用できる社員を管理する仕組みです。",
          "関連する指標から要確認の活動を見つけ、担当者による調査につなげます。",
          "データの保持や削除を管理します。",
          "サービス提供状況の通知で、社内の活動の審査には使いません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/insider-risk-management"
      },
      {
        "number": 32,
        "category": "データ保護とガバナンス",
        "prompt": "AIの利用が広がり、機密性の高い情報がAIとのやり取りに含まれる傾向と、保護すべき箇所を組織全体で把握したい。Microsoft Purviewで最も目的に合うのは？",
        "choices": [
          "組織のID保護スコア",
          "Copilotライセンスの残数",
          "Exchangeのメールボックス使用量",
          "データセキュリティ態勢管理（DSPM）のAI関連の分析"
        ],
        "correct": 3,
        "reasons": [
          "IDの保護状況とAIで扱うデータの機密性は別です。",
          "割り当て可能数から扱われた情報の種類は分かりません。",
          "保存容量だけではAIとのやり取りを評価できません。",
          "AIの利用に伴うデータのリスクを可視化し、対策を検討できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/dspm-task-mapping"
      },
      {
        "number": 33,
        "category": "データ保護とガバナンス",
        "prompt": "SharePointの制限付きサイトアクセスが有効です。新任者は許可グループに入りましたが、対象文書の閲覧権限はまだありません。文書を読めますか？",
        "choices": [
          "読める。文書のURLを知っていれば十分",
          "読める。許可グループに入ると全ファイルの権限が付く",
          "読めない。通常の閲覧権限も必要",
          "読めない。サイト所有者になる必要がある"
        ],
        "correct": 2,
        "reasons": [
          "URLが分かることと閲覧できることは別です。",
          "アクセス制限の対象グループだけでは権限が付与されません。",
          "グループの条件と、対象コンテンツに対する権限の両方が必要です。",
          "必要なのは対象の閲覧権限で、管理権限までは不要です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/sharepoint/restricted-access-control"
      },
      {
        "number": 34,
        "category": "データ保護とガバナンス",
        "prompt": "DLPの通知が届きました。許可された担当者が、どの規則に該当し、どの処理が実行されたかを確認してから対応を決めます。まず開くのは？",
        "choices": [
          "コンプライアンス評価の総合点",
          "保持ラベルの一覧",
          "メールの配布グループ一覧",
          "DLPアラートの詳細"
        ],
        "correct": 3,
        "reasons": [
          "組織全体の評価では個別のイベントを確認できません。",
          "保存期間の設定から今回の規則は分かりません。",
          "メンバーの一覧だけでは通知の原因は分かりません。",
          "該当するポリシーやイベントの詳細を調べ、対応の要否を判断できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/dlp-alerts-dashboard-learn"
      },
      {
        "number": 35,
        "category": "Copilotとエージェントの管理",
        "prompt": "出張旅費の質問が毎週届きます。承認済みの規程集を参照し、毎回同じ案内方針で回答する専用の相談先を用意したい。適した方法は？",
        "choices": [
          "利用人数だけを定期集計する",
          "Agent Builderで指示と参照資料を指定したエージェントを作る",
          "毎回新しいチャットで社員に規程を探してもらう",
          "全員に同じ予定表を共有する"
        ],
        "correct": 1,
        "reasons": [
          "利用状況の集計は案内の内容を決めません。",
          "業務に合わせた指示と参照する知識をまとめて再利用できます。",
          "資料選びや回答の指示が利用者ごとに変わります。",
          "旅費の規程を参照して回答する仕組みにはなりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/agent-builder"
      },
      {
        "number": 36,
        "category": "Copilotとエージェントの管理",
        "prompt": "会社が認めた従量課金対象のSharePointエージェントを試します。月額ライセンスの購入数と区別して、従量利用分の費用の帰属先を設計する仕組みは？",
        "choices": [
          "対象サービスとAzureサブスクリプションを結ぶ課金ポリシー",
          "SharePointの共有リンクの期限",
          "サイトのストレージ上限",
          "利用者のTeams会議ポリシー"
        ],
        "correct": 0,
        "reasons": [
          "対象サービスの従量利用をどの課金先に結び付けるか管理します。",
          "共有の有効期間は課金先を指定しません。",
          "保存容量の制限はエージェントの利用費の帰属先を決めません。",
          "会議での利用条件と従量課金の管理は別です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/copilot/microsoft-365/pay-as-you-go/overview"
      },
      {
        "number": 37,
        "category": "Copilotとエージェントの管理",
        "prompt": "部門が作成したエージェントを社内カタログに載せる申請が届きました。公開前の承認を求める社内規程に合う進め方は？",
        "choices": [
          "申請名を部門名に合わせれば審査を終える",
          "作成者のテスト完了だけで承認済みと扱う",
          "利用者数が増えた時点で初めて審査する",
          "管理センターの保留中の申請で用途と権限を審査し、承認可否を決める"
        ],
        "correct": 3,
        "reasons": [
          "表示名だけでは参照する情報や必要な権限は分かりません。",
          "機能テストだけでは利用範囲の審査にはなりません。",
          "利用開始後の確認では公開前の条件を満たしません。",
          "申請と審査を分け、提供前に組織の条件を確認できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-365/admin/manage/agent-365-overview?view=o365-worldwide"
      },
      {
        "number": 38,
        "category": "Copilotとエージェントの管理",
        "prompt": "試験導入の終了時に、組織で管理しているエージェントの一覧から廃止候補を見つけたい。管理者が所有者や提供状況を照合する起点は？",
        "choices": [
          "ユーザーごとの予定表",
          "Microsoft 365管理センターのエージェントのインベントリ",
          "SharePointのファイル版履歴",
          "Teamsの会議出席レポート"
        ],
        "correct": 1,
        "reasons": [
          "個人の予定は組織が管理するエージェントの台帳ではありません。",
          "管理対象のエージェントを一覧にして個別の管理情報を確認できます。",
          "文書の過去の版から提供状況は特定できません。",
          "参加者の記録であり、エージェントの管理情報は含まれません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-365/admin/manage/agent-365-overview?view=o365-worldwide"
      },
      {
        "number": 39,
        "category": "Copilotとエージェントの管理",
        "prompt": "毎週月曜の朝に、直近の会議から自分の対応事項をまとめたい。利用可能なCopilotの機能で、同じ依頼を決まった周期で実行する方法は？",
        "choices": [
          "プロンプトをスケジュールする",
          "プロンプトを保存するだけ",
          "チャットを固定するだけ",
          "プロンプトを同僚に共有するだけ"
        ],
        "correct": 0,
        "reasons": [
          "実行する時刻と繰り返しを指定できます。内容は本人が確認します。",
          "依頼文を再利用できますが、自動で実行する時刻は決まりません。",
          "見つけやすくなるだけで定期実行はされません。",
          "依頼文の共有だけでは実行予定は設定されません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/copilot/microsoft-365/scheduled-prompts"
      },
      {
        "number": 40,
        "category": "Copilotとエージェントの管理",
        "prompt": "Copilot利用状況の報告で、ある週の月曜に12人、火曜に9人が利用しました。両日使った人は5人です。この2日間で一度以上使った実人数は？",
        "choices": [
          "5人",
          "21人",
          "16人",
          "11人"
        ],
        "correct": 2,
        "reasons": [
          "両日使った人だけの人数です。",
          "両日使った人を重複して数えています。",
          "12人と9人を足し、二重に数えた5人を一度引きます。",
          "片方の日だけ利用した人の合計で、両日利用した人が抜けています。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-365/admin/activity-reports/microsoft-365-copilot-usage?view=o365-worldwide"
      },
      {
        "number": 41,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "営業チームの中に経理との共同作業用チャネルを設けます。社内の経理担当者は営業チーム自体には追加せず、このチャネルだけに参加させます。組織のポリシーで利用可能な場合、どの方式を選びますか？",
        "choices": [
          "営業チームの標準チャネル",
          "営業チームのプライベートチャネル",
          "営業チームの共有チャネル",
          "営業チームの標準チャネルを非表示にする"
        ],
        "correct": 2,
        "reasons": [
          "標準チャネルの対象はチームのメンバーです。",
          "プライベートチャネルに加えるには親チームへの所属が必要です。",
          "親チームのメンバーではない人をチャネルに招待できます。",
          "一覧での表示を変えても参加権限は変わりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoftteams/shared-channels"
      },
      {
        "number": 42,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "会社の独自ドメインをMicrosoft 365に追加します。メールの配送先はまだ変えず、DNSを使ってドメインの所有権だけを確認するには？",
        "choices": [
          "メール配送用MXレコードを新環境へ切り替える",
          "指定された確認用TXTレコードを追加する",
          "社員の表示名にドメインを加える",
          "新しい共有メールボックスを作る"
        ],
        "correct": 1,
        "reasons": [
          "配送先まで変わり、移行前の条件に反します。",
          "確認用の値をDNSに登録して、管理権限を示せます。",
          "表示名からDNSの管理権限は確認できません。",
          "受信箱を作ってもドメインを管理できる証明にはなりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-365/admin/setup/add-domain?view=o365-worldwide"
      },
      {
        "number": 43,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "異動の多い営業部で、所属する社員に同じ製品ライセンスを割り当てたい。営業部のセキュリティグループは人事異動に合わせて更新済みです。個別作業を減らす方法は？",
        "choices": [
          "部門全員にライセンス管理者の役割を付ける",
          "異動のたびに社員を一人ずつ選ぶ",
          "営業部のグループ所有者だけに割り当てる",
          "対象ライセンスを営業部のグループに割り当てる"
        ],
        "correct": 3,
        "reasons": [
          "製品の利用資格と、割り当てを管理する役割は別です。",
          "個別の割り当て作業が残ります。",
          "所有者のライセンスがメンバーに引き継がれるわけではありません。",
          "メンバーの変更に応じてグループ由来の割り当てが更新されます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/entra/identity/users/licensing-group-advanced"
      },
      {
        "number": 44,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "会社のアカウントで本人確認は完了し、社内サイトは開きました。そこから経費台帳を編集できるか判断する処理を何と呼びますか？",
        "choices": [
          "認可",
          "認証",
          "アカウントの作成",
          "データの暗号化"
        ],
        "correct": 0,
        "reasons": [
          "認可は本人にどの操作が許されているかを判定します。",
          "認証は本人が誰かを確認する段階です。",
          "利用者を登録しても個別の編集可否は決まりません。",
          "データを保護する処理で、編集権限の判定そのものではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/entra/identity-platform/authentication-vs-authorization"
      },
      {
        "number": 45,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "月次集計で派遣スタッフが必要とするのは、今月の集計表の閲覧だけです。ゼロトラストの最小権限に沿う割り当ては？",
        "choices": [
          "部署の全資料を期限付きで閲覧可能にする",
          "対象表だけを必要期間に限って閲覧可能にする",
          "対象表を期限なしで編集可能にする",
          "集計期間だけサイトの所有者にする"
        ],
        "correct": 1,
        "reasons": [
          "期限を設けても無関係な資料まで含まれます。",
          "対象、操作、期間を担当業務に合わせています。",
          "編集と継続利用の両方が余分です。",
          "期間が短くても管理権限は必要ありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/security/zero-trust/zero-trust-overview"
      },
      {
        "number": 46,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "Microsoft 365グループに接続されたSharePointチームサイトがあります。新入社員をサイトだけでなく、そのグループの共同作業にも参加させる方法は？",
        "choices": [
          "関連付けられたMicrosoft 365グループに追加する",
          "サイトのページを一つだけ共有する",
          "サイトの閲覧者にだけ追加する",
          "ライブラリ内のフォルダーを一つだけ共有する"
        ],
        "correct": 0,
        "reasons": [
          "グループのメンバーとして関連するサイトと共同作業用の資源を使えます。",
          "共有したページへのアクセスに限られ、グループ参加にはなりません。",
          "サイトの閲覧権限だけではグループのメンバーになりません。",
          "フォルダーの共有はグループへの加入とは別です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/sharepoint/modern-experience-sharing-permissions"
      },
      {
        "number": 47,
        "category": "データ保護とガバナンス",
        "prompt": "書類中の決まった形式の会員番号を、近くの「会員番号」という語と組み合わせて識別したい。Purviewで検出条件を定義する対象は？",
        "choices": [
          "サイトの共有期限",
          "保持期間の既定値",
          "カスタムの機密情報の種類",
          "監査ログの検索期間"
        ],
        "correct": 2,
        "reasons": [
          "リンクの有効期間は内容の判定に使いません。",
          "保存日数では番号の形式を識別できません。",
          "番号のパターンと周辺の補助情報を組み合わせられます。",
          "記録を調べる期間を変えても文書の分類条件は作れません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/sit-sensitive-information-type-learn-about"
      },
      {
        "number": 48,
        "category": "データ保護とガバナンス",
        "prompt": "データ分類の担当者が、検出された項目の一覧と保存場所だけを調べます。本文を開く業務はなく、ほかに権限はありません。Data Explorerで必要な役割は？",
        "choices": [
          "グローバル管理者",
          "Content viewerだけ",
          "List viewerとContent viewerの両方",
          "List viewerだけ"
        ],
        "correct": 3,
        "reasons": [
          "組織全体の管理権限は不要です。",
          "内容表示用の役割で、一覧を参照する役割とは独立しています。",
          "本文まで表示する役割が余分です。",
          "一覧と場所の参照に必要な範囲です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/data-classification-data-explorer"
      },
      {
        "number": 49,
        "category": "データ保護とガバナンス",
        "prompt": "同じ資料に、作成日から3年保持する設定と、同じ作成日から5年保持する設定が適用されています。他の保留はありません。保持が必要な期間は？",
        "choices": [
          "5年",
          "3年",
          "8年",
          "4年"
        ],
        "correct": 0,
        "reasons": [
          "同じ起点なら長い方の保持が優先されます。",
          "短い設定の終了後も5年の保持が続きます。",
          "同時に進む期間を加算しません。",
          "複数の期間を平均する規則はありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/retention"
      },
      {
        "number": 50,
        "category": "データ保護とガバナンス",
        "prompt": "Teamsのチームに秘密度ラベルを設定して、関連サイトの外部共有を制限しました。文書への自動ラベル付けや既定ラベルは未設定です。中の文書の扱いは？",
        "choices": [
          "新規ファイルだけが必ず同じラベルを継承する",
          "全ファイルが同じラベルで暗号化される",
          "サイトの制限は効くが、各文書に同じラベルが自動で付くわけではない",
          "既存の文書ラベルがすべて削除される"
        ],
        "correct": 2,
        "reasons": [
          "ファイルへの既定ラベルなどは別途設定する必要があります。",
          "チームのラベルだけで中の全ファイルに暗号化は適用されません。",
          "共同作業の場所に対する設定とファイルの分類は別です。",
          "既存ラベルを一括解除する操作ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/sensitivity-labels-teams-groups-sites"
      },
      {
        "number": 51,
        "category": "データ保護とガバナンス",
        "prompt": "新しいDLP規則が業務メールにどれくらい該当するか、本格適用前に確認します。実際の送信を止めず、利用者にもヒントを出さない方法は？",
        "choices": [
          "ブロックを有効にして本番適用",
          "ポリシーヒントを出さないシミュレーションモード",
          "ポリシーを無効のまま放置",
          "送信を止めてから問い合わせを集計"
        ],
        "correct": 1,
        "reasons": [
          "業務メールを止める可能性があります。",
          "処理を強制せずに一致の状況を確認できます。",
          "無効のままでは試験評価ができません。",
          "影響を事前に調べる目的に合いません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/dlp-simulation-mode-learn"
      },
      {
        "number": 52,
        "category": "データ保護とガバナンス",
        "prompt": "監査検索で対象期間の全社員の操作が大量に表示されました。架空の担当者「青井さん」が先週行った共有操作だけに絞るには、期間に加えて何を指定しますか？",
        "choices": [
          "ファイルの拡張子だけ",
          "共有された文書の作成者だけ",
          "共有相手の部署名だけ",
          "操作したユーザーと共有関連のアクティビティ"
        ],
        "correct": 3,
        "reasons": [
          "同じ種類の文書に対する別の操作も残ります。",
          "作成者と後から共有した人は異なる場合があります。",
          "受け取った側の部署から操作した人は決まりません。",
          "誰が何をしたかという二つの条件で絞り込めます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/audit-search"
      },
      {
        "number": 53,
        "category": "データ保護とガバナンス",
        "prompt": "Copilotに社内会議の準備を頼むと、利用できるメールや資料が回答の根拠になります。Microsoft Graphはここでどの役割を担いますか？",
        "choices": [
          "会議資料を必ず公開Webに掲載する",
          "社内の全資料に一律で閲覧権限を付ける",
          "アクセス可能な組織データを関連付けて回答に必要な文脈を得る",
          "生成した結論の正しさを保証する"
        ],
        "correct": 2,
        "reasons": [
          "組織データの利用に一般公開は必要ありません。",
          "利用者の権限を広げる仕組みではありません。",
          "利用できる情報をもとに、依頼に関係する業務の背景を回答に反映します。",
          "関連資料があっても、内容は人が確かめる必要があります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-architecture"
      },
      {
        "number": 54,
        "category": "データ保護とガバナンス",
        "prompt": "Copilotが作った月報の要約に、元資料にはない売上見込みが含まれていました。責任あるAI利用として配布前に行うことは？",
        "choices": [
          "AI作成とだけ書き、内容の判断を受取人に任せる",
          "同じ回答が2回出れば事実として配布する",
          "文章の敬語だけ整えて配布する",
          "担当者が数値を原資料と照合し、根拠のない記述を修正する"
        ],
        "correct": 3,
        "reasons": [
          "利用の明示だけでは誤った見込みを防げません。",
          "回答の再現性だけでは事実かどうかは分かりません。",
          "表現を整えても数値の根拠は確認できません。",
          "判断の責任を持つ人が出典と内容を検証します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/agents/center-of-excellence/responsible-ai"
      },
      {
        "number": 55,
        "category": "Copilotとエージェントの管理",
        "prompt": "新入社員へのライセンス割り当てで「利用場所が無効」と表示されました。ライセンスの残数は足りています。最初に見直す項目は？",
        "choices": [
          "部署の会議室の所在地",
          "本人のアカウントの利用場所",
          "SharePointのサイト名",
          "Teamsの会議のタイムゾーン"
        ],
        "correct": 1,
        "reasons": [
          "設備の住所は社員の利用場所を指定しません。",
          "製品を提供できる地域か判定するため、利用者の利用場所が必要です。",
          "サイト名はライセンスの利用地域と無関係です。",
          "会議の表示時刻と利用国の設定は異なります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-365/admin/manage/assign-licenses-to-users?view=o365-worldwide"
      },
      {
        "number": 56,
        "category": "Copilotとエージェントの管理",
        "prompt": "利用を許可したSharePointエージェント向けに従量課金ポリシーを作成しました。ポリシーはまだどのサービスにも接続されていません。設計上、残っていることは？",
        "choices": [
          "既存ポリシーを対象の従量課金サービスに関連付ける",
          "同じ内容のポリシーをもう一つ作る",
          "予算通知の宛先だけを増やす",
          "エージェントの説明文に予算を書く"
        ],
        "correct": 0,
        "reasons": [
          "ポリシーの作成とサービスへの接続は別の段階です。",
          "数を増やしても対象サービスと結び付きません。",
          "通知先はサービスの指定にはなりません。",
          "説明文は請求の関連付けを行いません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/copilot/microsoft-365/pay-as-you-go/overview"
      },
      {
        "number": 57,
        "category": "Copilotとエージェントの管理",
        "prompt": "旅費案内エージェントに「回答の最後に規程の出典を添える」という方針と、最新版の旅費規程を渡します。指示と知識の分け方は？",
        "choices": [
          "規程を知識ソースに置き、出典表示は利用者任せにする",
          "両方ともエージェントの表示名だけに書く",
          "参照資料を指定せず出典表示の指示だけを保存する",
          "出典を添える方針は指示に、規程は知識ソースに置く"
        ],
        "correct": 3,
        "reasons": [
          "参照先は指定できますが、毎回答で出典を示す方針が指示に残りません。",
          "表示名は振る舞いと参照先を定義する場所ではありません。",
          "書式を指定しても最新版の規程を知識として渡せません。",
          "応答方法と回答の根拠を分けて管理できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/agent-builder"
      },
      {
        "number": 58,
        "category": "Copilotとエージェントの管理",
        "prompt": "定例の会議後に使う依頼文を同僚にも使ってほしい。今回の回答や会議資料を渡さず、個別の案件情報を除いた依頼文だけを再利用してもらう方法は？",
        "choices": [
          "自分用にプロンプトを保存するだけ",
          "一般化したプロンプトを共有する",
          "回答を含む会話全体を転送する",
          "自分の予定で繰り返し実行する"
        ],
        "correct": 1,
        "reasons": [
          "自分の保存一覧に加えるだけでは相手に届きません。",
          "同僚は共有された依頼文を自分の業務で利用できます。",
          "今回の回答まで共有してしまいます。",
          "自分の実行予定を決めても依頼文を同僚に渡せません。"
        ],
        "reference": "https://support.microsoft.com/en-us/accessibility/copilot/use-copilot-prompt-gallery-with-a-screen-reader"
      },
      {
        "number": 59,
        "category": "Copilotとエージェントの管理",
        "prompt": "異動後に担当者がいないエージェントが見つかりました。社内では利用継続に管理責任者が必要です。最初に行う判断は？",
        "choices": [
          "所有者不在として確認し、引き継ぎ先と継続の要否を決める",
          "利用回数が多ければ担当者なしで継続する",
          "エージェントの表示名だけを変える",
          "全利用者に管理者権限を付与する"
        ],
        "correct": 0,
        "reasons": [
          "責任の所在を明確にし、不要な場合は廃止の対象にできます。",
          "需要の多さだけでは管理責任者は決まりません。",
          "名称変更だけで所有者が設定されることはありません。",
          "役割を無制限に広げても管理責任が曖昧なままです。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-365/admin/manage/agent-365-overview?view=o365-worldwide"
      },
      {
        "number": 60,
        "category": "Copilotとエージェントの管理",
        "prompt": "同じ30日間で、営業部は利用対象200人のうち80人、経理部は利用対象50人のうち30人がCopilotを使いました。対象者に占める利用者の割合を比べると？",
        "choices": [
          "経理部が30ポイント高い",
          "営業部が50ポイント高い",
          "経理部が20ポイント高い",
          "どちらも40％"
        ],
        "correct": 2,
        "reasons": [
          "経理の利用人数30人は割合の差ではありません。",
          "50は利用人数の差で、割合の差ではありません。",
          "営業は80÷200で40％、経理は30÷50で60％です。",
          "経理の利用率は60％です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-365/admin/activity-reports/microsoft-365-copilot-usage?view=o365-worldwide"
      },
      {
        "number": 61,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "社内のTeams研修資料を来月の機能変更に合わせて更新します。自社向けの展開予定や事前に必要な対応をMicrosoft 365管理センターで確認する場所は？",
        "choices": [
          "サービス正常性",
          "メッセージセンター",
          "アクティブなユーザー",
          "請求書の一覧"
        ],
        "correct": 1,
        "reasons": [
          "主にサービス障害や復旧状況を確認する場所です。",
          "組織に関係する変更予定や管理者に必要な対応を確認できます。",
          "利用者のアカウント管理が目的です。",
          "料金の明細から機能の展開予定は分かりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-365/admin/manage/message-center"
      },
      {
        "number": 62,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "営業チームの既存メンバーのうち3人だけで人事評価を相談します。別チームは作らず、親チーム外の人は参加させないチャネルの種類は？",
        "choices": [
          "標準チャネル",
          "共有チャネル",
          "プライベートチャネル",
          "会議チャット"
        ],
        "correct": 2,
        "reasons": [
          "親チーム全員が参加できます。",
          "親チーム外の人にも参加範囲を広げられる種類です。",
          "親チームのメンバーの一部だけを指定できます。",
          "チーム内に作るチャネルではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoftteams/private-channels"
      },
      {
        "number": 63,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "外部の印刷会社の担当者を社内のExchangeアドレス帳から選びたい。メールは相手の既存アドレスで受信し、自社のサインイン用アカウントは不要です。登録するのは？",
        "choices": [
          "メール連絡先",
          "メールユーザー",
          "会議室メールボックス",
          "共有メールボックス"
        ],
        "correct": 0,
        "reasons": [
          "外部アドレスを持ち、自社のユーザーアカウントは持ちません。",
          "外部アドレスに加えて組織のアカウントを持ちます。",
          "施設の予約に使います。",
          "組織側に共同利用の受信箱を用意します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/exchange/recipients-in-exchange-online/manage-mail-contacts"
      },
      {
        "number": 64,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "Microsoft 365グループに接続していないSharePointコミュニケーションサイトです。記事を掲載・修正する広報担当に、権限管理まで任せず、標準の編集権限を与えるグループは？",
        "choices": [
          "サイトの閲覧者",
          "サイトの所有者",
          "メール配布リスト",
          "サイトのメンバー"
        ],
        "correct": 3,
        "reasons": [
          "通常は読み取りのみです。",
          "フルコントロールまで与えてしまいます。",
          "メールの配信先で、サイトの編集権限を付与するグループではありません。",
          "標準でコンテンツの編集ができます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/sharepoint/modern-experience-sharing-permissions"
      },
      {
        "number": 65,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "本人確認にパスワードと別の種類の要素を組み合わせます。知識と所持の2種類を使う例は？",
        "choices": [
          "パスワードと別の暗証番号",
          "パスワードと登録済みスマホの認証アプリによる承認",
          "パスワードと社員番号の入力",
          "パスワードの再入力"
        ],
        "correct": 1,
        "reasons": [
          "両方とも知識です。",
          "知っている情報と登録端末の所持を組み合わせます。",
          "社員番号は識別情報で、所持の証明にはなりません。",
          "同じ要素を繰り返しています。"
        ],
        "reference": "https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-methods"
      },
      {
        "number": 66,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "Defender XDRでメールと端末に関係する複数のアラートが一つの事象にまとめられました。関連する資産と対応状況をまとめて確認する単位は？",
        "choices": [
          "個別アラートの件名",
          "端末の機種名",
          "ライセンスの種類",
          "インシデント"
        ],
        "correct": 3,
        "reasons": [
          "一つの検出の表題だけでは全体を追えません。",
          "機器の属性で、事象のまとまりではありません。",
          "利用できる機能を決める情報です。",
          "関連するアラートや証拠をまとめて扱えます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/defender-xdr/incidents-overview"
      },
      {
        "number": 67,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "Microsoft Entraで昨日、研修グループのメンバーを変更した管理者と変更時刻を調べます。ディレクトリ操作を直接記録するものは？",
        "choices": [
          "サインインログ",
          "現在のメンバー一覧",
          "Entraの監査ログ",
          "Identity Secure Score"
        ],
        "correct": 2,
        "reasons": [
          "認証結果だけではメンバー変更の実行者を確定できません。",
          "現状だけでは変更の時刻は分かりません。",
          "グループ変更などの操作と実行者を記録します。",
          "対策状況を評価する指標です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-audit-logs"
      },
      {
        "number": 68,
        "category": "データ保護とガバナンス",
        "prompt": "社内の提案書は形式も言い回しも異なり、固定の識別番号がありません。該当する文書と該当しない文書の例から内容の特徴を学ばせるPurviewの機能は？",
        "choices": [
          "固定の文字列との完全一致",
          "トレーニング可能な分類子",
          "保存期間の指定",
          "監査ログの検索"
        ],
        "correct": 1,
        "reasons": [
          "表現が異なる文書を例から学習しません。",
          "正例と負例を使って文書の分類を学習できます。",
          "いつまで残すかを決める設定です。",
          "操作履歴を調べる機能です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/classifier-learn-about"
      },
      {
        "number": 69,
        "category": "データ保護とガバナンス",
        "prompt": "架空の社員台帳と照合し、社員番号と氏名が同じレコードに登録されている組合せを検出したい。番号の桁数だけでは誤検出が多い場合に適した機能は？",
        "choices": [
          "完全データ一致（EDM）を使う機密情報の種類",
          "数字の桁数だけを照合する規則",
          "ファイル拡張子の判定",
          "共有リンクの有効期限"
        ],
        "correct": 0,
        "reasons": [
          "登録済みのデータと複数の項目を照合できます。",
          "台帳にない候補も拾います。",
          "文書内の社員情報を照合できません。",
          "リンクを使える期間の管理です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/sit-learn-about-exact-data-match-based-sits"
      },
      {
        "number": 70,
        "category": "データ保護とガバナンス",
        "prompt": "Wordで機密度の高いラベルを低いものに変える際、利用者に理由を記録してもらいます。変更自体は許可します。使う設定は？",
        "choices": [
          "新規文書に既定ラベルを付けるだけ",
          "ラベルの格下げ時に理由を求める",
          "ラベルの指定を必須にするだけ",
          "ページに透かしを付けるだけ"
        ],
        "correct": 1,
        "reasons": [
          "最初の分類を決めても変更理由は求めません。",
          "変更の根拠を入力してもらえます。",
          "ラベルが付いていても格下げの理由は残りません。",
          "視覚的な表示で、変更理由の収集ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/sensitivity-labels-office-apps"
      },
      {
        "number": 71,
        "category": "データ保護とガバナンス",
        "prompt": "社員ごとに入社時期が違います。人事文書を退職日から5年間残す社内ルールです。退職の登録を起点にできる方法は？",
        "choices": [
          "文書の作成から5年",
          "最後の編集から5年",
          "入社時のラベル付与から5年",
          "退職をイベントとして扱うイベントベースの保持"
        ],
        "correct": 3,
        "reasons": [
          "退職前に満了する可能性があります。",
          "編集日と退職日は一致するとは限りません。",
          "在籍期間が長いと退職日を基準にできません。",
          "文書の作成とは別の業務上の出来事から期間を数えられます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/event-driven-retention"
      },
      {
        "number": 72,
        "category": "データ保護とガバナンス",
        "prompt": "SharePoint文書を最終更新から3年間保持する設定です。作成から2年後に一度だけ更新しました。他の保持指定はありません。更新後の保持期間の起点は？",
        "choices": [
          "2年後の更新日",
          "最初の作成日",
          "最後に読んだ日",
          "担当者の異動日"
        ],
        "correct": 0,
        "reasons": [
          "最終更新を基準にした設定なので更新時に期間が再計算されます。",
          "作成を基準にした場合の起点です。",
          "閲覧しただけでは最終更新日は変わりません。",
          "人事イベントはこの設定の起点ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/retention-settings"
      },
      {
        "number": 73,
        "category": "データ保護とガバナンス",
        "prompt": "研究資料の保持期間が満了した後、担当者が内容を見て廃棄するか延長するか判断します。保持ラベルの満了時の動作として選ぶのは？",
        "choices": [
          "自動削除する",
          "何もしない",
          "廃棄レビューを開始する",
          "作成時に透かしを入れる"
        ],
        "correct": 2,
        "reasons": [
          "個別の確認を挟みません。",
          "レビューの依頼が始まりません。",
          "指定されたレビュー担当者に判断を委ねられます。",
          "満了時の判断とは関係ありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/disposition"
      },
      {
        "number": 74,
        "category": "データ保護とガバナンス",
        "prompt": "コミュニケーションコンプライアンスのレビューで、調査対象者の氏名を通常の確認画面では伏せ、先入観を減らしたい。適切な機能は？",
        "choices": [
          "ユーザー名の仮名化",
          "メッセージの抽出率を下げる",
          "対象期間を短くする",
          "通知をまとめて送る"
        ],
        "correct": 0,
        "reasons": [
          "本人の識別情報の表示を抑えて内容を確認できます。",
          "件数を減らしても氏名の表示は変わりません。",
          "時期の絞り込みと匿名性は別です。",
          "通知頻度は氏名を伏せる設定ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/communication-compliance"
      },
      {
        "number": 75,
        "category": "データ保護とガバナンス",
        "prompt": "社内調査の対象となるメールを、調査終了まで保全します。担当者が検索結果を確認するだけでは足りません。対象ケースで設定するものは？",
        "choices": [
          "検索条件を保存するだけ",
          "監査ログの表示順を変更する",
          "電子情報開示の保留",
          "対象者にフラグ付きメールを送る"
        ],
        "correct": 2,
        "reasons": [
          "検索の再利用だけでは元のメールを保全できません。",
          "操作記録の見せ方を変えるだけです。",
          "対象のコンテンツを調査用に保持できます。",
          "依頼の連絡だけでは保持を強制できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/ediscovery-create-holds"
      },
      {
        "number": 76,
        "category": "Copilotとエージェントの管理",
        "prompt": "同じ営業担当者が同じ日に、社内の会議記録を使って回答してほしいと依頼します。Web検索だけの回答と区別するため、管理者が確認すべき利用条件は？",
        "choices": [
          "ブラウザーの表示言語だけ",
          "業務データを参照できる利用形態で、当人が会議記録を読めること",
          "会議の参加者数だけ",
          "依頼文の文字数だけ"
        ],
        "correct": 1,
        "reasons": [
          "言語を変えても参照できる情報源は増えません。",
          "組織データを根拠にする機能と利用者のアクセス権の両方が必要です。",
          "人数では記録へのアクセス可否は決まりません。",
          "依頼文を長くしても参照対象は保証されません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-365/copilot/microsoft-365-copilot-architecture"
      },
      {
        "number": 77,
        "category": "Copilotとエージェントの管理",
        "prompt": "Copilot利用レポートの最終アクティビティ日が、ある社員について6月8日でした。この日付だけから判断できるのは？",
        "choices": [
          "初めてライセンスを割り当てた日",
          "毎日使い始めた日",
          "最後にCopilotの回答が正しかった日",
          "レポートに記録された直近の対象操作の日"
        ],
        "correct": 3,
        "reasons": [
          "利用日と割り当て日は異なります。",
          "一つの日付から継続頻度は判断できません。",
          "回答の正確さを測る項目ではありません。",
          "直近の利用日を表す項目です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-365/admin/activity-reports/microsoft-365-copilot-usage"
      },
      {
        "number": 78,
        "category": "Copilotとエージェントの管理",
        "prompt": "承認済みのエージェントを、利用者が自分で探して追加する手間を省くため、対象部門に管理者がまとめて導入します。対応する管理操作は？",
        "choices": [
          "カタログで利用可能にするだけ",
          "エージェントの説明を更新する",
          "対象グループを指定して展開する",
          "利用状況レポートを出力する"
        ],
        "correct": 2,
        "reasons": [
          "発見可能にするだけでは各利用者への導入は保証されません。",
          "利用方法の説明が変わるだけです。",
          "管理者が対象者に配布できます。",
          "利用実績の確認で、配布ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-365/copilot/agent-essentials/m365-agents-admin-guide"
      },
      {
        "number": 79,
        "category": "Copilotとエージェントの管理",
        "prompt": "Agent Builderで、社内FAQの承認済み資料を優先したい。「指定されたソースのみを使用する」を選べば、一般知識が回答に含まれないと保証できますか？",
        "choices": [
          "保証できるので回答の確認を終了する",
          "設定すると資料の閲覧権限も全員に付く",
          "設定すると資料が自動的に最新版に書き換わる",
          "保証できないので、根拠資料と回答を照合して評価する"
        ],
        "correct": 3,
        "reasons": [
          "情報源の優先と一般知識の完全な排除は異なります。",
          "情報源の設定は資料の権限を付与しません。",
          "情報源を選んでも原本は更新されません。",
          "指定した情報源を優先しても、モデルの一般知識を完全に遮断する設定ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/agent-builder-add-knowledge"
      },
      {
        "number": 80,
        "category": "Copilotとエージェントの管理",
        "prompt": "Copilotの対象機能について、利用量にかかわらず契約期間中は一定人数分の月額を見積もりたい。対象者全員が日常的に使い、追加の従量課金機能は使いません。合う方式は？",
        "choices": [
          "ユーザーごとの月額ライセンス",
          "実際の利用量に応じた従量課金",
          "月ごとの利用レポートの出力だけ",
          "部署別の費用集計だけ"
        ],
        "correct": 0,
        "reasons": [
          "対象人数と月額単価から基本費用を見積もれます。",
          "利用量によって費用が変わります。",
          "実績の把握で、料金方式を固定する設定ではありません。",
          "集計単位を変えても契約方式は変わりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-365/copilot/microsoft-365-copilot-licensing"
      },
      {
        "number": 81,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "複数の拠点で同じ時間帯からTeamsの会議に参加できないという連絡がありました。Microsoftが把握している自社向けの障害と復旧状況を確認するには、Microsoft 365管理センターのどこを開く？",
        "choices": [
          "メッセージセンター",
          "アクティブなユーザー",
          "サービス正常性",
          "利用状況レポート"
        ],
        "correct": 2,
        "reasons": [
          "機能変更の予定や事前対応の確認に使います。",
          "個々の利用者のアカウントやライセンスを管理する場所です。",
          "組織に影響する既知のインシデントや最新の対応状況を確認できます。",
          "サービスの利用傾向を振り返るための情報で、現在の復旧状況を示す画面ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-365/enterprise/view-service-health?view=o365-worldwide"
      },
      {
        "number": 82,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "総務のメンバーにまとめて社内リソースの利用権限を付けたい。メール配信や共同作業用サイトは不要です。権限管理を主目的とするグループは？",
        "choices": [
          "配布グループ",
          "共有メールボックス",
          "Microsoft 365グループ",
          "セキュリティグループ"
        ],
        "correct": 3,
        "reasons": [
          "メールの一斉配信が目的です。",
          "代表アドレスでの対応に使います。",
          "共同作業用のサイトやメールボックスなども用意されます。",
          "メンバーにリソースのアクセス権をまとめて割り当てる用途です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-365/admin/create-groups/compare-groups"
      },
      {
        "number": 83,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "担当者は既に代表メールボックスを開けます。返信の差出人には担当者名を併記せず、代表アドレスだけを表示したい。追加する送信権限は？",
        "choices": [
          "Send As",
          "Send on Behalf",
          "Full Access",
          "予定表の閲覧権限"
        ],
        "correct": 0,
        "reasons": [
          "代表メールボックス自身が送信したように表示します。",
          "担当者が代理送信したことが差出人に表示されます。",
          "内容を管理できますが、この権限だけでは送信できません。",
          "メールの差出人は変更できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/exchange/recipients-in-exchange-online/manage-permissions-for-recipients"
      },
      {
        "number": 84,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "部長のメールボックスを秘書が整理する。メールを開いてフォルダーを管理できればよく、送信は部長自身が行う。送信権限を含まない委任は？",
        "choices": [
          "Send Asだけ",
          "Full Accessだけ",
          "Send on Behalfだけ",
          "Full AccessとSend As"
        ],
        "correct": 1,
        "reasons": [
          "差出人として送信する権限で、内容の整理はできません。",
          "メールボックスを開き内容を管理できますが、送信権限は別に設定します。",
          "代理送信のための権限です。",
          "整理に不要な送信権限も付与します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/exchange/recipients-in-exchange-online/manage-permissions-for-recipients"
      },
      {
        "number": 85,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "社内で開発したアプリのリダイレクトURIを管理する。テナントごとの利用者割り当てではなく、アプリの登録定義を編集する画面は？",
        "choices": [
          "エンタープライズアプリケーションのユーザー割り当て",
          "Teamsの会議ポリシー",
          "Microsoft Entraのアプリの登録",
          "Exchangeのメールフロールール"
        ],
        "correct": 2,
        "reasons": [
          "テナント内での利用者を扱います。",
          "会議中に使える機能を管理します。",
          "アプリケーションオブジェクトの認証設定を管理します。",
          "メールの取り扱いを決めます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/entra/identity-platform/app-objects-and-service-principals"
      },
      {
        "number": 86,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "研修担当者が開催するTeams会議で録画機能の利用可否を管理したい。管理者が確認するポリシーの種類は？",
        "choices": [
          "会議ポリシー",
          "メッセージングポリシー",
          "チャネルポリシー",
          "アプリのセットアップポリシー"
        ],
        "correct": 0,
        "reasons": [
          "会議の録画などの機能を管理します。",
          "チャットなどの機能が主な対象です。",
          "チャネルの作成や共有などを管理します。",
          "アプリのピン留めなどを扱います。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoftteams/meeting-policies-overview"
      },
      {
        "number": 87,
        "category": "Microsoft 365サービスの基本機能と管理対象",
        "prompt": "全社向けニュースを掲載するSharePointコミュニケーションサイトで権限設定も含めたサイト管理を任せる。既定グループのうちどれが適切？",
        "choices": [
          "メンバー",
          "所有者",
          "閲覧者",
          "配布グループ"
        ],
        "correct": 1,
        "reasons": [
          "通常はコンテンツの編集が中心です。",
          "サイトのフルコントロールを持ち、アクセス許可などを管理できます。",
          "ニュースを読むための権限です。",
          "サイトの既定の管理グループではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/sharepoint/sharing-permissions-modern-experience"
      },
      {
        "number": 88,
        "category": "データ保護とガバナンス",
        "prompt": "SharePointの移行直後、既存の閲覧権限は維持したまま、対象サイトが組織全体の検索やCopilotで見つかる範囲を一時的に抑えたい。どの機能が合う？",
        "choices": [
          "サイトの全閲覧権限を削除する",
          "保持ポリシー",
          "監査ログの検索",
          "制限付きコンテンツ検出（Restricted Content Discovery）"
        ],
        "correct": 3,
        "reasons": [
          "従来どおり閲覧できる条件を満たしません。",
          "保存や削除の期間を管理します。",
          "過去の活動を調べても検出範囲は変わりません。",
          "発見される範囲を抑え、既存のアクセス許可自体は変更しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/sharepoint/restricted-content-discovery"
      },
      {
        "number": 89,
        "category": "データ保護とガバナンス",
        "prompt": "管理者が共有範囲の広いSharePointサイトを特定した。業務上必要な共有かどうかを、各サイトの所有者にレポートを基に点検してもらいたい。使う機能は？",
        "choices": [
          "サイトアクセスレビュー",
          "サイトの使用容量の確認",
          "バージョン履歴",
          "アプリの利用状況レポート"
        ],
        "correct": 0,
        "reasons": [
          "データアクセスガバナンスのレポートを基に所有者へ確認を依頼できます。",
          "共有相手が適切かは判断できません。",
          "ファイルの変更履歴でありレビュー依頼ではありません。",
          "利用頻度とファイル共有の妥当性は別です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/sharepoint/site-access-review"
      },
      {
        "number": 90,
        "category": "データ保護とガバナンス",
        "prompt": "Purviewのコンプライアンスマネージャーで改善措置を選んだ。実施責任を明確にし、対応状況をその措置にひも付けたい。次の操作は？",
        "choices": [
          "評価スコアを画像で保存する",
          "改善措置に所有者を割り当てる",
          "秘密度ラベルを新設する",
          "監査記録の期間を絞る"
        ],
        "correct": 1,
        "reasons": [
          "担当者の割り当てにはなりません。",
          "誰が対策を実施するかをその項目に記録できます。",
          "文書分類と改善作業の分担は別です。",
          "過去の操作を調べる機能です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/compliance-manager-improvement-actions"
      },
      {
        "number": 91,
        "category": "データ保護とガバナンス",
        "prompt": "機密情報の種類ごとに、該当するファイルがどのSharePointサイトに何件あるかを調べたい。必要な権限は付与済み。Purviewのどの画面を使う？",
        "choices": [
          "アクティビティエクスプローラー",
          "コンプライアンスマネージャー",
          "監査検索",
          "コンテンツエクスプローラー"
        ],
        "correct": 3,
        "reasons": [
          "ラベル変更などの活動を追う画面です。",
          "規制への対応と改善措置を扱います。",
          "操作履歴を調べるための機能です。",
          "分類された項目の件数や場所をたどれます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/data-classification-content-explorer"
      },
      {
        "number": 92,
        "category": "データ保護とガバナンス",
        "prompt": "研修記録を作成から3年間は保存し、期間終了後は自動削除したい。他の保持設定や保留はない。どの設定が要件を満たす？",
        "choices": [
          "3年間の保持だけを指定する",
          "3年後の削除だけを指定する",
          "3年間保持してから削除する",
          "無期限に保持する"
        ],
        "correct": 2,
        "reasons": [
          "期間後に残っている原本の自動削除を指定していません。",
          "途中で削除された場合の3年間の保全を保証しません。",
          "保存期間中の保全と期間終了後の削除を組み合わせます。",
          "期間後の削除に合いません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/retention"
      },
      {
        "number": 93,
        "category": "データ保護とガバナンス",
        "prompt": "保持ポリシーの対象にしたSharePoint文書を、編集権限のある担当者が更新できました。保存義務を守る仕組みとして正しい説明は？",
        "choices": [
          "編集できたら必ず保持設定の失敗",
          "保持中は必ず閲覧も禁止される",
          "編集した瞬間に保持期間が必ず終わる",
          "利用者が編集できても保持対象のコピーは保全され得る"
        ],
        "correct": 3,
        "reasons": [
          "編集可能なことだけでは失敗と判断できません。",
          "閲覧の可否はアクセス許可で決まります。",
          "保持の条件はポリシーで定めます。",
          "保持は通常の編集を一律に禁止する仕組みではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/retention"
      },
      {
        "number": 94,
        "category": "データ保護とガバナンス",
        "prompt": "DLPで顧客番号を含むファイルを検出した際、社外共有の場合だけ制限したい。社内共有も一律に止めないためにルールで組み合わせる条件は？",
        "choices": [
          "顧客番号の検出だけ",
          "組織外への共有だけ",
          "顧客番号の検出と組織外への共有の両方",
          "ファイルの作成日だけ"
        ],
        "correct": 2,
        "reasons": [
          "社内だけの文書も対象になり得ます。",
          "顧客番号を含まない資料も対象になります。",
          "内容と共有範囲がそろう場合に対象を絞れます。",
          "内容も共有先も判別できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/purview/dlp-policy-reference"
      },
      {
        "number": 95,
        "category": "Copilotとエージェントの管理",
        "prompt": "Agent Builderで作成した社内FAQの管理をもう1人に任せたい。質問への利用に加え、指示の編集や共有先の管理も担当してもらう。どの方法が合う？",
        "choices": [
          "チャット専用で共有する",
          "Can editで共同所有者にする",
          "FAQの元文書だけを編集可能にする",
          "プロンプト例だけ送る"
        ],
        "correct": 1,
        "reasons": [
          "質問には使えても管理はできません。",
          "エージェントの編集や共有を管理できます。",
          "文書とエージェントの管理権限は別です。",
          "利用例を渡しても所有者にはなりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/plugins/agent-builder-share-manage-agents"
      },
      {
        "number": 96,
        "category": "Copilotとエージェントの管理",
        "prompt": "Agent Builderでチャット用に共有されたエージェントを利用できるが、作成画面の「マイエージェント」には見当たらない。なぜ？",
        "choices": [
          "その一覧は自分が所有または編集できるものが対象だから",
          "チャットの回数が足りないから",
          "同名のファイルを保存していないから",
          "毎月1日にしか一覧が更新されないから"
        ],
        "correct": 0,
        "reasons": [
          "チャットだけの共有では管理用の一覧に入りません。",
          "使用回数で編集権限は付きません。",
          "手元のファイル名で一覧は決まりません。",
          "表示対象を決めるのは所有や編集権限です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/plugins/agent-builder-share-manage-agents"
      },
      {
        "number": 97,
        "category": "Copilotとエージェントの管理",
        "prompt": "Agent Builderの共同所有者が、共有済みの旧版エージェント自体を削除しようとしています。削除前に周知すべき影響は？",
        "choices": [
          "削除した本人だけが使えなくなる",
          "共有先には必ずコピーが残る",
          "他の所有者や共有先の利用者もそのエージェントを使えなくなる",
          "他の所有者に自動で移管される"
        ],
        "correct": 2,
        "reasons": [
          "エージェント本体を削除するため他の利用者にも影響します。",
          "共有だけでは独立した複製は作られません。",
          "削除は本人の一覧から取り除くだけの操作ではありません。",
          "削除は所有権の移管ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/plugins/agent-builder-share-manage-agents"
      },
      {
        "number": 98,
        "category": "Copilotとエージェントの管理",
        "prompt": "Copilot利用状況レポートで、同じ期間の有効ユーザーは120人、アクティブユーザーは72人、組織の全従業員は300人です。アクティブユーザー率は？",
        "choices": [
          "24％",
          "60％",
          "40％",
          "72％"
        ],
        "correct": 1,
        "reasons": [
          "全従業員を分母にした割合です。",
          "有効ユーザー120人のうち72人が利用したので60％です。",
          "有効ユーザーのうち利用していない人の割合です。",
          "人数の72をそのまま百分率にはできません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-365/admin/activity-reports/microsoft-365-copilot-usage"
      },
      {
        "number": 99,
        "category": "Copilotとエージェントの管理",
        "prompt": "研修当日だけWordでのCopilot利用が増え、その後は元に戻ったのかを調べたい。利用状況レポートでどの表示を使う？",
        "choices": [
          "傾向表示でWordを選び、研修前後の日別の利用を比べる",
          "期間全体の全アプリ合計だけを見る",
          "研修最終日のライセンス数を調べる",
          "研修期間の全社平均プロンプト数だけを見る"
        ],
        "correct": 0,
        "reasons": [
          "アプリを絞った日別の推移なら、一時的な増加とその後の継続を区別できます。",
          "集計期間内のどの日に増えたか分かりません。",
          "利用可能な人数と実際の利用は異なります。",
          "全社平均だけではWordの日別の変化を判断できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-365/admin/activity-reports/microsoft-365-copilot-usage"
      },
      {
        "number": 100,
        "category": "Copilotとエージェントの管理",
        "prompt": "Agent 365のエージェント詳細とMicrosoft 365 Copilotのエージェント利用状況レポートで、同じ期間でも活動件数に差がある。集計前に何を確認する？",
        "choices": [
          "大きい方を必ず採用する",
          "二つの件数をそのまま加算する",
          "差をすべて未割り当てライセンス数とする",
          "対象となる利用場所と活動の定義"
        ],
        "correct": 3,
        "reasons": [
          "対象外の活動が含まれるか判断できません。",
          "共通する活動を重複して数えるおそれがあります。",
          "活動の件数とライセンス数は別の指標です。",
          "それぞれが計測する範囲が違うため、同じ期間でも一致するとは限りません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-details"
      }
    ]
  }
};
