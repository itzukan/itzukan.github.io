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
      }
    ]
  }
};
