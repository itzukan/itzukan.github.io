window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "Power Apps",
        "prompt": "倉庫の点検担当者向けに、棚の配置に合わせてボタンの位置や大きさを自由に決めたスマホアプリを作ります。何を選びますか？",
        "choices": [
          "キャンバス アプリ",
          "モデル駆動型アプリ",
          "自動クラウドフロー",
          "Dataverseのテーブル"
        ],
        "correct": 0,
        "reasons": [
          "画面上に部品を自由に配置できます。",
          "データ構造を中心に画面を構成するため、自由な配置には制約があります。",
          "イベントを受けて処理を自動化します。",
          "点検結果を保存できますが、画面は作れません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/getting-started"
      },
      {
        "number": 2,
        "category": "Power Automate",
        "prompt": "SharePointの備品申請リストに新しい項目が追加されたら、その都度、担当者へ通知を送ります。どの方法を使いますか？",
        "choices": [
          "スケジュール済みクラウドフロー",
          "自動クラウドフロー",
          "インスタント クラウドフロー",
          "Power Appsの画面レイアウト変更"
        ],
        "correct": 1,
        "reasons": [
          "指定した時刻や間隔で動きます。",
          "項目の追加をきっかけに処理を始められます。",
          "人がボタンを押すなどの操作で開始します。",
          "表示を変えても通知処理は始まりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-automate/getting-started"
      },
      {
        "number": 3,
        "category": "Power Platform 環境",
        "prompt": "Dataverseで貸出履歴を管理します。貸出1件につき「貸出日」「返却予定日」などをまとめて保存する単位は？",
        "choices": [
          "列",
          "テーブル",
          "行",
          "環境"
        ],
        "correct": 2,
        "reasons": [
          "貸出日など一つの項目を表します。",
          "複数の貸出記録をまとめて管理します。",
          "1行が1件の貸出記録に対応します。",
          "アプリやデータなどを管理する大きな単位です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro"
      },
      {
        "number": 4,
        "category": "ビジネス価値",
        "prompt": "修理の受付状況を、社外のお客様がブラウザーで確認できる会員向けWebサイトにしたい。サイトの構築に適した製品は？",
        "choices": [
          "Power Automate",
          "Dataverse",
          "Power BI",
          "Power Pages"
        ],
        "correct": 3,
        "reasons": [
          "受付後の通知などの自動化を担当します。",
          "受付データを保存できますが、それだけでは会員サイトになりません。",
          "データの集計や可視化が中心です。",
          "外部向けの業務サイトを作成し、利用者ごとにデータへのアクセスを制御できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-pages/introduction"
      },
      {
        "number": 5,
        "category": "ビジネス価値",
        "prompt": "Power AppsとPower Automateの両方から、既存の業務サービスが提供する操作を使いたい。サービスのAPIを使いやすい形で提供する部品は？",
        "choices": [
          "環境",
          "コネクタ",
          "ビュー",
          "セキュリティ ロール"
        ],
        "correct": 1,
        "reasons": [
          "アプリやデータを管理する区画です。",
          "アプリやフローから外部サービスの機能を呼び出せます。",
          "対象の行や表示列をまとめた一覧です。",
          "利用者に許す操作を決めます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/connectors/overview"
      },
      {
        "number": 6,
        "category": "Power Platform 環境",
        "prompt": "一人の顧客が何件も注文でき、各注文の顧客は一人です。顧客テーブルから注文テーブルを見るとどの関係ですか？",
        "choices": [
          "1対多",
          "多対1",
          "多対多",
          "1対1"
        ],
        "correct": 0,
        "reasons": [
          "顧客1件に注文を複数ひも付けられます。",
          "注文側から顧客側を見た向きです。",
          "一つの注文に複数顧客を対応させる必要はありません。",
          "同じ顧客の2件目の注文を表せません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-apps/maker/data-platform/create-edit-1n-relationships"
      },
      {
        "number": 7,
        "category": "Power Platform 環境",
        "prompt": "試作したアプリと架空のデータを、本番のアプリや実データから分けたい。Power Platformで管理する区画は？",
        "choices": [
          "フォーム",
          "列",
          "環境",
          "コネクタ"
        ],
        "correct": 2,
        "reasons": [
          "1件のデータを表示・編集する画面です。",
          "項目ごとの値を保存します。",
          "開発用と本番用でアプリやデータの置き場所を分けられます。",
          "サービスと連携するための部品です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-platform/admin/environments-overview"
      },
      {
        "number": 8,
        "category": "Power Platform 環境",
        "prompt": "開発環境からテスト環境を経て本番へ、ソリューションを毎回同じ手順で配布したい。何を利用しますか？",
        "choices": [
          "Dataverseのビュー",
          "Power Platformのパイプライン",
          "アプリの共有",
          "キャンバスの画面遷移"
        ],
        "correct": 1,
        "reasons": [
          "データの表示対象を絞ります。",
          "配布先の環境と展開の段階を定められます。",
          "利用者にアプリを使う権限を渡します。",
          "アプリ内の表示画面を切り替えます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-platform/alm/pipelines"
      },
      {
        "number": 9,
        "category": "Power Platform 環境",
        "prompt": "Dataverseの備品台帳で、担当者には行の読み取りと更新を許可し、削除は許可しません。ほかに権限が付与されていないとき、何で操作を指定しますか？",
        "choices": [
          "列の表示名",
          "一覧の並べ替え",
          "アプリのテーマ",
          "セキュリティ ロール"
        ],
        "correct": 3,
        "reasons": [
          "見出しが変わるだけです。",
          "行の順番を変える操作です。",
          "色などの見た目を設定します。",
          "テーブルごとに読み取りや書き込みなどの権限を設定できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-platform/admin/security-roles-privileges"
      },
      {
        "number": 10,
        "category": "Power Apps",
        "prompt": "営業担当が顧客から案件、案件から活動履歴へとたどります。Dataverseの関係を基に、標準のフォームやビューを組み合わせて作るアプリは？",
        "choices": [
          "デスクトップ フロー",
          "キャンバス アプリ",
          "モデル駆動型アプリ",
          "自動クラウド フロー"
        ],
        "correct": 2,
        "reasons": [
          "PCで行う操作を自動化します。",
          "画面を自由に設計する方式で、モデルから標準画面を構成する方式とは異なります。",
          "データモデルを軸に関連する記録を操作できます。",
          "イベントを受けて処理を実行します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-apps/maker/model-driven-apps/model-driven-app-overview"
      },
      {
        "number": 11,
        "category": "Power Apps",
        "prompt": "案件一覧に「未対応」だけを表示し、期限の早い順に並べます。この表示をモデル駆動型アプリで繰り返し使うには何を作りますか？",
        "choices": [
          "ビュー",
          "フォーム",
          "リレーションシップ",
          "新しい環境"
        ],
        "correct": 0,
        "reasons": [
          "絞り込み、列、並べ替えを設定した一覧です。",
          "主に1件の詳細を扱います。",
          "テーブル同士を関連付けます。",
          "開発や運用の場所を分けます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-apps/maker/model-driven-apps/create-edit-views"
      },
      {
        "number": 12,
        "category": "Power Apps",
        "prompt": "キャンバス アプリで、商品ごとに写真と価格を同じ配置で繰り返し表示したい。商品が増えても一覧に反映できる部品は？",
        "choices": [
          "ラベル1個",
          "タイマー",
          "日付の選択",
          "ギャラリー"
        ],
        "correct": 3,
        "reasons": [
          "テキスト表示用で写真と価格のひな型を繰り返しません。",
          "経過時間に応じて動作します。",
          "日付を入力する部品です。",
          "ひな型をデータの各行に繰り返し適用します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-apps/maker/canvas-apps/controls/control-gallery"
      },
      {
        "number": 13,
        "category": "Power Apps",
        "prompt": "キャンバス アプリで、選択した伝票1件の複数項目を修正し、データソースに保存します。入力欄をまとめて扱える専用の部品は？",
        "choices": [
          "表示フォーム",
          "編集フォーム",
          "グラフ",
          "ドロップダウン"
        ],
        "correct": 1,
        "reasons": [
          "内容の参照用で編集できません。",
          "レコードの編集と変更内容の送信に対応します。",
          "数値の傾向を可視化します。",
          "候補から値を選ぶ部品で、伝票全体を保存しません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-apps/maker/canvas-apps/controls/control-form-detail"
      },
      {
        "number": 14,
        "category": "Power Automate",
        "prompt": "毎週月曜の午前9時に、未完了の作業をまとめてTeamsに投稿します。開始方法は？",
        "choices": [
          "スケジュール済みクラウド フロー",
          "ボタンから手動で開始",
          "作業の追加時に開始",
          "メールの受信時に開始"
        ],
        "correct": 0,
        "reasons": [
          "曜日や時刻を指定して繰り返せます。",
          "毎回人の操作が必要です。",
          "新規登録のたびに動くため週次の集計になりません。",
          "受信がない月曜に動きません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-automate/run-scheduled-tasks"
      },
      {
        "number": 15,
        "category": "Power Automate",
        "prompt": "連携APIのない古いWindowsアプリで、毎朝同じ画面を操作して帳票を保存しています。操作自体を自動化する方法は？",
        "choices": [
          "Dataverseのビュー",
          "メール送信アクション",
          "デスクトップ フロー",
          "Power Pages"
        ],
        "correct": 2,
        "reasons": [
          "保存された行を一覧表示します。",
          "帳票を送れますが画面から出力できません。",
          "ウィンドウやボタンなど画面上の操作を自動化できます。",
          "業務用Webサイトを作成します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/introduction"
      },
      {
        "number": 16,
        "category": "Power Automate",
        "prompt": "経費申請を上司に送り、上司の回答を受け取ってから承認と却下で後続処理を分けます。回答まで待てる一つのアクションは？",
        "choices": [
          "承認の作成だけ",
          "通常のメール送信だけ",
          "1時間の遅延",
          "承認を開始して待機"
        ],
        "correct": 3,
        "reasons": [
          "依頼を作成しても回答を待たずに進みます。",
          "送信完了は上司の承認を意味しません。",
          "指定時間が経過しても回答済みとは限りません。",
          "回答を待ち、その結果を後続処理に渡せます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-automate/get-started-approvals"
      },
      {
        "number": 17,
        "category": "Power Automate",
        "prompt": "Microsoft Formsで新しい回答を受け付けました。回答IDを使って、記入された氏名や希望日の値をフロー内で読み出す操作は？",
        "choices": [
          "応答の詳細を取得する",
          "新しい応答が送信されるとき",
          "メールの送信",
          "条件分岐"
        ],
        "correct": 0,
        "reasons": [
          "対象の回答に含まれる各項目を取得できます。",
          "開始のきっかけと回答IDを提供します。",
          "取得済みの情報を通知する処理です。",
          "取得した値に応じて処理を選びます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-automate/forms/overview"
      },
      {
        "number": 18,
        "category": "Copilot Studio",
        "prompt": "社内の出張規程を根拠に回答するエージェントを作ります。回答の参照先として登録するものは？",
        "choices": [
          "利用状況の分析画面",
          "規程を保管したSharePointのナレッジ ソース",
          "Teamsチャネルへの公開設定",
          "エージェントのアイコン"
        ],
        "correct": 1,
        "reasons": [
          "会話の利用傾向を確認する場所です。",
          "規程の内容を基に回答を生成できます。",
          "エージェントを使う場所を決めます。",
          "会話画面の見た目だけを変更します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/microsoft-copilot-studio/knowledge-copilot-studio"
      },
      {
        "number": 19,
        "category": "Copilot Studio",
        "prompt": "利用者の確認を受けて、会話中に備品の貸出申請を業務システムに登録したい。エージェントに何を追加しますか？",
        "choices": [
          "貸出規程のPDF",
          "公開先チャネル",
          "分析レポート",
          "申請の登録処理を実行するツール"
        ],
        "correct": 3,
        "reasons": [
          "説明の根拠にはなりますが、登録処理は行いません。",
          "利用者との接点を設定します。",
          "過去の利用状況を確認します。",
          "接続先で許可された操作を呼び出せます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/microsoft-copilot-studio/advanced-plugin-actions"
      },
      {
        "number": 20,
        "category": "Copilot Studio",
        "prompt": "テスト画面で確認したエージェントを社員がTeamsで利用できるようにします。公開後、Teamsとの接点を設定する項目は？",
        "choices": [
          "ナレッジ ソース",
          "会話の履歴",
          "チャネル",
          "指示文"
        ],
        "correct": 2,
        "reasons": [
          "回答の根拠を与えます。",
          "過去のやり取りを確認します。",
          "利用者が会話する場所を接続します。",
          "応答の方針を指定します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/microsoft-copilot-studio/publication-fundamentals-publish-channels"
      },
      {
        "number": 21,
        "category": "Copilot Studio",
        "prompt": "総務のエージェントを公開しました。利用状況が先月と比べてどう変化したか、会話の件数から確認したい。どこを開きますか？",
        "choices": [
          "テスト用の会話画面",
          "分析画面",
          "トピックの編集画面",
          "データ接続の設定"
        ],
        "correct": 1,
        "reasons": [
          "個別の応答確認に使います。",
          "期間を指定して利用状況の推移を確認できます。",
          "会話の流れを設計します。",
          "サービスとの接続を管理します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/microsoft-copilot-studio/analytics-overview"
      },
      {
        "number": 22,
        "category": "Copilot Studio",
        "prompt": "返品の問い合わせで、注文番号を聞き、回答によって次の質問を変える会話を明示的に設計します。どこに質問や条件のノードを配置しますか？",
        "choices": [
          "トピックの作成キャンバス",
          "チャネル一覧",
          "分析ダッシュボード",
          "ナレッジ ソース一覧"
        ],
        "correct": 0,
        "reasons": [
          "質問と分岐をつないで会話の流れを指定できます。",
          "利用場所を管理します。",
          "利用状況や結果を確認します。",
          "回答の参考にする資料を管理します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/microsoft-copilot-studio/authoring-create-edit-topics"
      },
      {
        "number": 23,
        "category": "Power Apps",
        "prompt": "備品と貸出履歴を管理するアプリを作ります。CopilotがDataverseのテーブルを提案した段階で、同じ備品の貸出を何度も記録できるか判断するには？",
        "choices": [
          "配色とアイコン",
          "備品と履歴のテーブル間の関係",
          "通知の宛先",
          "アプリの公開日"
        ],
        "correct": 1,
        "reasons": [
          "見た目では記録できる件数は決まりません。",
          "備品1件に履歴を複数関連付けられる設計か確認します。",
          "通知先はデータ構造に影響しません。",
          "公開日は記録の関係を表しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/ai-conversations-create-app"
      },
      {
        "number": 24,
        "category": "Copilot Studio",
        "prompt": "商品コードだけを返すエージェントを評価します。期待値の前後に説明文が付いた場合も不合格にしたい。適した判定方法は？",
        "choices": [
          "コードを含めば合格",
          "意味が近ければ合格",
          "期待値と完全一致で合格",
          "利用回数で判定"
        ],
        "correct": 2,
        "reasons": [
          "余計な説明文も許してしまいます。",
          "意味が同じでも指定の形式とは限りません。",
          "コード以外の文字を含む回答を区別できます。",
          "利用回数では個々の回答の形式を判定できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-copilot-studio/analytics-agent-evaluation-overview"
      },
      {
        "number": 25,
        "category": "Power Automate",
        "prompt": "5万円以上の申請だけ部長へ回すフローです。金額は円単位の整数です。49,999円は対象外、50,000円は対象にする条件は？",
        "choices": [
          "金額が50,000より大きい",
          "金額が50,000に等しい",
          "金額が50,000以下",
          "金額が50,000以上"
        ],
        "correct": 3,
        "reasons": [
          "ちょうど5万円が対象から漏れます。",
          "5万円を超えた申請が漏れます。",
          "49,999円も対象になり、5万円を超えると対象外になります。",
          "境界の5万円と、それを超える金額の両方が対象です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-automate/add-condition"
      },
      {
        "number": 26,
        "category": "Power Platform 環境",
        "prompt": "Dataverseのモデル駆動型アプリで、配送方法が「宅配」のときだけ住所欄を必須にします。フォームで条件に応じて必須レベルを変更する機能は？",
        "choices": [
          "ビジネス ルール",
          "ビューのフィルター",
          "セキュリティ ロール",
          "列の表示名"
        ],
        "correct": 0,
        "reasons": [
          "配送方法を条件に、住所欄の必須レベルを切り替えられます。",
          "一覧に出す行を絞る設定です。",
          "利用者に許可する操作を管理します。",
          "見出しを変えても入力は必須になりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule"
      },
      {
        "number": 27,
        "category": "Power Automate",
        "prompt": "「共有メールボックスにメールが届いたら、添付を保存し、Teamsに通知する」というフローで、トリガーに当たるのはどれですか？",
        "choices": [
          "添付ファイルの保存",
          "Teamsへの通知",
          "共有メールボックスでの受信",
          "通知先のチーム名"
        ],
        "correct": 2,
        "reasons": [
          "開始後に実行するアクションです。",
          "保存後に実行するアクションです。",
          "新着メールの受信が一連の処理を開始する出来事です。",
          "通知の宛先を指定する値です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-automate/triggers-introduction"
      },
      {
        "number": 28,
        "category": "ビジネス価値",
        "prompt": "総務と経理が別のアプリで同じ備品を管理し、毎週台帳の差分を直しています。二重入力の原因を減らす設計は？",
        "choices": [
          "別々の台帳を毎朝メールで配る",
          "画面の配色を統一する",
          "毎月末に一覧を印刷する",
          "両アプリで同じDataverseの備品テーブルを参照する"
        ],
        "correct": 3,
        "reasons": [
          "配布後の更新が片方にしか反映されません。",
          "見た目を合わせても記録は別々です。",
          "不一致の確認には使えても入力は二重のままです。",
          "一つの記録を共有すれば、更新先を一本化できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-apps/maker/data-platform/data-platform-intro"
      },
      {
        "number": 29,
        "category": "ビジネス価値",
        "prompt": "問い合わせの多い総務部で、社員の自由な質問に対し不足情報を聞き返し、会話を続けながら案内したい。中心となる製品は？",
        "choices": [
          "Copilot Studio",
          "Dataverse単体",
          "Power Automateの定期実行だけ",
          "Power BIの固定レポート"
        ],
        "correct": 0,
        "reasons": [
          "質問に応じて対話を進めるエージェントを作れます。",
          "情報の保存先だけでは会話を進められません。",
          "決まった時刻の処理では利用者と対話できません。",
          "集計の閲覧が中心で、聞き返す会話は設計できません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/microsoft-copilot-studio/fundamentals-what-is-copilot-studio"
      },
      {
        "number": 30,
        "category": "Power Platform 環境",
        "prompt": "社内用コネクタと個人向けサービスのコネクタを同じフローで併用させたくありません。管理者が利用の組み合わせを制御するには？",
        "choices": [
          "フローの表示名に部署を入れる",
          "アプリのテーマを変更する",
          "データ ポリシーで別のデータグループに分類する",
          "一覧の表示列を減らす"
        ],
        "correct": 2,
        "reasons": [
          "表示名では接続を制御できません。",
          "画面の色に関する設定です。",
          "ビジネス用と非ビジネス用に分けると同じフローでの併用を制限できます。",
          "見える項目を変えてもコネクタの利用条件は変わりません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-platform/admin/wp-data-loss-prevention"
      },
      {
        "number": 31,
        "category": "Power Platform 環境",
        "prompt": "申請の状態を「受付」「審査中」「完了」のどれか一つにそろえ、自由入力による表記の揺れを防ぎます。Dataverseの列の種類は？",
        "choices": [
          "テキスト",
          "選択肢（単一選択）",
          "はい／いいえ",
          "複数選択の選択肢"
        ],
        "correct": 1,
        "reasons": [
          "手入力を許すと表記が揺れます。",
          "決められた候補から一つだけ保存できます。",
          "二つの状態までしか区別できません。",
          "複数の状態を同時に選べてしまいます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-apps/maker/data-platform/types-of-fields"
      },
      {
        "number": 32,
        "category": "Power Platform 環境",
        "prompt": "アプリ、フロー、Dataverseのテーブル定義を一まとまりにして別環境へ運びます。展開する部品をまとめる入れ物は？",
        "choices": [
          "接続",
          "ビュー",
          "セキュリティ ロール",
          "ソリューション"
        ],
        "correct": 3,
        "reasons": [
          "サービスを利用するための認証情報などを扱います。",
          "テーブルの一部を一覧にします。",
          "利用者の権限を定義します。",
          "関連する構成要素を一つの単位として移せます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-platform/alm/solution-concepts-alm"
      },
      {
        "number": 33,
        "category": "Power Platform 環境",
        "prompt": "管理者が環境内のPower Appsについて、利用状況を調べて使われていないアプリを見直します。まず何を確認しますか？",
        "choices": [
          "アプリの最終編集日",
          "作成者の人数",
          "Power Platform管理センターのPower Apps使用状況レポート",
          "アプリが持つ画面の数"
        ],
        "correct": 2,
        "reasons": [
          "編集がなくても毎日使われている可能性があります。",
          "作る人の数と利用頻度は別です。",
          "対象期間の起動や利用者の傾向を確認できます。",
          "画面数から利用実績は分かりません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-platform/admin/analytics-powerapps"
      },
      {
        "number": 34,
        "category": "Power Apps",
        "prompt": "部内にキャンバスアプリを共有しました。利用者自身の接続で参照するSharePointリストが、作成者には見えても新しい利用者には見えません。まず何を確かめますか？",
        "choices": [
          "利用者にリストの読み取り権限があるか",
          "アプリの背景色",
          "端末の画面サイズ",
          "作成者の表示名"
        ],
        "correct": 0,
        "reasons": [
          "アプリの共有とデータソースの利用権限は別に確認します。",
          "色を変えてもリストへのアクセス権は得られません。",
          "表示領域は変わりますがデータへの権限は変わりません。",
          "所有者の表示名は利用者の閲覧権限を決めません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-apps/maker/canvas-apps/share-app"
      },
      {
        "number": 35,
        "category": "Power Apps",
        "prompt": "モデル駆動型アプリで、顧客1件を開いたときの連絡先と請求先を別のタブにまとめたい。何を編集しますか？",
        "choices": [
          "一覧の並び順",
          "テーブルの複数形の表示名",
          "クラウド フローの開始条件",
          "メイン フォーム"
        ],
        "correct": 3,
        "reasons": [
          "複数の顧客が並ぶ順序を変えます。",
          "一覧の呼び方を変える設定です。",
          "自動処理をいつ始めるかを決めます。",
          "個別の記録を表示するタブやセクションを配置できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-apps/maker/model-driven-apps/create-and-edit-forms"
      },
      {
        "number": 36,
        "category": "Power Apps",
        "prompt": "キャンバスアプリの虫眼鏡アイコンだけのボタンを、スクリーンリーダーでも「商品を検索」と理解できるようにします。何を設定しますか？",
        "choices": [
          "アイコンを青にする",
          "AccessibleLabelに操作の説明を入れる",
          "アイコンを拡大する",
          "画面の下に移動する"
        ],
        "correct": 1,
        "reasons": [
          "色だけでは読み上げる説明が増えません。",
          "読み上げ用にボタンの目的を伝えられます。",
          "見やすくなっても操作の説明は付きません。",
          "位置の変更だけでは目的が伝わりません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-apps/maker/canvas-apps/accessible-apps"
      },
      {
        "number": 37,
        "category": "Power Automate",
        "prompt": "期限が近い貸出品を一覧で取得しました。行ごとに異なる借り手へ個別に通知するには、メール送信をどこに置きますか？",
        "choices": [
          "一覧を取得する前",
          "一覧の先頭行だけを扱う処理の中",
          "各行を処理する「それぞれに適用する」の中",
          "全員の共有アドレス宛ての一斉送信にまとめる"
        ],
        "correct": 2,
        "reasons": [
          "まだ借り手を特定できません。",
          "2件目以降が通知されません。",
          "現在の行の借り手を宛先にして順番に処理できます。",
          "個別の借り手にだけ通知する条件を満たしません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-automate/apply-to-each"
      },
      {
        "number": 38,
        "category": "Power Automate",
        "prompt": "備品購入には部長と経理の両方の承認が必要です。どちらかが却下した時点で承認不成立にできる承認タイプは？",
        "choices": [
          "承認／拒否で全員の承認が必要",
          "承認／拒否で最初の応答を採用",
          "経理だけに承認を依頼",
          "部長に承認を依頼し経理には結果を通知"
        ],
        "correct": 0,
        "reasons": [
          "両者が承認した場合だけ成立し、一人の拒否で不成立になります。",
          "最初の人の承認だけで決まり得ます。",
          "部長の判断が抜けます。",
          "経理からの承認を求めていません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-automate/modern-approvals"
      },
      {
        "number": 39,
        "category": "Copilot Studio",
        "prompt": "会話の冒頭で聞いた注文番号を、別のトピックに移ってからも同じ会話内で参照したい。引数として毎回渡さずに使える保存先は？",
        "choices": [
          "そのトピック内だけのローカル変数",
          "グローバル変数",
          "エージェントの説明文",
          "公開先チャネルの表示名"
        ],
        "correct": 1,
        "reasons": [
          "ほかのトピックから直接は参照できません。",
          "同じ会話の複数のトピックから参照できます。",
          "利用者ごとに変わる回答の保存先ではありません。",
          "利用場所の名称を示します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/microsoft-copilot-studio/authoring-variables"
      },
      {
        "number": 40,
        "category": "Copilot Studio",
        "prompt": "配送先変更の会話を修正しました。一般利用者に出す前に、入力に応じて想定した分岐に進むか実際に試すには？",
        "choices": [
          "公開先の数を確認する",
          "先月の利用件数を確認する",
          "アイコンを変更する",
          "テスト画面で会話し、トピックの進行を追う"
        ],
        "correct": 3,
        "reasons": [
          "配布先から分岐の正しさは分かりません。",
          "修正後の動作を確かめられません。",
          "会話の流れは変わりません。",
          "応答を確認しながらどのノードを通るか調べられます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/microsoft-copilot-studio/authoring-test-bot"
      },
      {
        "number": 41,
        "category": "Copilot Studio",
        "prompt": "公開中のエージェントの案内文を直し、保存後のテストでは新しい文面になりました。既存のチャネルで新しい会話にも修正を反映するために必要な作業は？",
        "choices": [
          "最新版を再公開する",
          "下書きをもう一度保存する",
          "分析画面の期間を変更する",
          "テスト会話を最初からやり直す"
        ],
        "correct": 0,
        "reasons": [
          "編集した内容を利用者向けの公開版に反映します。",
          "保存だけでは公開版は更新されません。",
          "集計の範囲を変えるだけです。",
          "テストの状態だけが変わります。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/microsoft-copilot-studio/publication-fundamentals-publish-channels"
      },
      {
        "number": 42,
        "category": "Copilot Studio",
        "prompt": "問い合わせの意図に合うトピックがなく、ほかの回答手段も使えない場合だけ、聞き直しの案内を出したい。どのシステムトピックを調整しますか？",
        "choices": [
          "会話の開始",
          "フォールバック",
          "エラー発生時",
          "会話の終了"
        ],
        "correct": 1,
        "reasons": [
          "会話を始めたときの案内です。",
          "意図を認識できなかったときの応答を定めます。",
          "処理のエラーと質問の意図が分からない場合は別です。",
          "やり取りを締めくくる処理です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/microsoft-copilot-studio/authoring-system-topics"
      },
      {
        "number": 43,
        "category": "Copilot Studio",
        "prompt": "社内で承認されたサーバーが複数の業務ツールを共通規格で公開しています。Copilot Studioのエージェントから、そのサーバーが提供するツールをまとめて利用するには？",
        "choices": [
          "MCPサーバーをツールとして接続する",
          "Teamsで公開する",
          "使い方のPDFだけを登録する",
          "会話のテスト結果を保存する"
        ],
        "correct": 0,
        "reasons": [
          "MCPを介してサーバーのツールを利用できます。接続先と許可する操作も確認します。",
          "公開先を指定しても業務ツールは増えません。",
          "説明を参照できますが、ツールを実行できるようにはなりません。",
          "テストの記録は接続設定ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-copilot-studio/agent-extend-action-mcp"
      },
      {
        "number": 44,
        "category": "Power Apps",
        "prompt": "開発チームがReactとTypeScriptで画面を実装し、Power Apps上でアプリを実行したい。使い慣れた開発環境でWebアプリ全体を作る方式は？",
        "choices": [
          "モデル駆動型アプリの標準ビュー",
          "Power Appsのコード アプリ",
          "Dataverseのビジネス ルール",
          "キャンバスのギャラリー"
        ],
        "correct": 1,
        "reasons": [
          "既存の表を一覧表示するための構成です。",
          "Web開発のツールとフレームワークを使ってアプリを開発できます。",
          "条件によって入力を制御する機能です。",
          "一覧を表示する部品で、Webアプリ全体の開発方式ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-apps/developer/code-apps/overview"
      },
      {
        "number": 45,
        "category": "ビジネス価値",
        "prompt": "現場担当者が破損品の写真と数量を登録し、その後は人が画面を閉じても承認依頼を進めたい。役割分担は？",
        "choices": [
          "Power Appsの画面に承認依頼の文を出すだけ",
          "Dataverseに写真だけ保存する",
          "上司が毎日台帳を開いて未処理を探す",
          "Power Appsで入力し、Power Automateで承認を進める"
        ],
        "correct": 3,
        "reasons": [
          "画面を閉じた後に上司へ依頼が届きません。",
          "数量も承認依頼も不足します。",
          "登録をきっかけにした依頼を自動化できません。",
          "対話が必要な入力と、登録後に続く処理を分担できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-automate/getting-started"
      },
      {
        "number": 46,
        "category": "ビジネス価値",
        "prompt": "転記の自動化で月末の残業を減らしたい。導入前後で件数が違うとき、処理そのものの省力化を比べやすい指標は？",
        "choices": [
          "月の申請総数",
          "作成したフローの数",
          "同じ種類の申請1件に人が費やす平均作業時間",
          "利用可能なコネクタ数"
        ],
        "correct": 2,
        "reasons": [
          "依頼の多さを示すだけです。",
          "仕組みの数から削減時間は分かりません。",
          "処理件数の違いをならし、手作業の短縮を測れます。",
          "選択肢の多さと実作業の短縮は別です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-platform/guidance/adoption/business-value"
      },
      {
        "number": 47,
        "category": "Power Platform 環境",
        "prompt": "社員は複数の研修を受け、研修にも複数の社員が参加します。出席日のような追加情報は不要です。二つのテーブルを直接結ぶ関係は？",
        "choices": [
          "社員1対研修多",
          "多対多",
          "社員多対研修1",
          "1対1"
        ],
        "correct": 1,
        "reasons": [
          "一つの研修を一人の社員に限定してしまいます。",
          "どちら側からも複数の相手に関連付けられます。",
          "一人が複数研修に参加できません。",
          "両側とも一つに限られます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-apps/maker/data-platform/create-edit-nn-relationships"
      },
      {
        "number": 48,
        "category": "Power Platform 環境",
        "prompt": "備品の単価と数量はDataverseにあります。複数アプリで共通の計算結果を扱うため、テーブル側で単価×数量をPower Fxで定義したい。使う列は？",
        "choices": [
          "数式列",
          "自動採番列",
          "選択肢列",
          "手入力の通貨列"
        ],
        "correct": 0,
        "reasons": [
          "ほかの列を参照して計算する式を定義できます。",
          "識別用の番号を生成します。",
          "決められた候補の値を格納します。",
          "金額を保存できても掛け算は自動化されません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-apps/maker/data-platform/formula-columns"
      },
      {
        "number": 49,
        "category": "Power Platform 環境",
        "prompt": "開発用と本番用で参照するSharePointサイトのURLだけが違います。フローの各所を毎回書き直さずに展開する設計は？",
        "choices": [
          "各処理に開発用URLを直接書く",
          "環境の表示名だけ変更する",
          "開発用サイトのタイトルを変更する",
          "環境変数でサイトのURLを切り替える"
        ],
        "correct": 3,
        "reasons": [
          "展開のたびに修正箇所が増えます。",
          "処理に書いたURLは変わりません。",
          "本番用の参照先には切り替わりません。",
          "参照先の設定値を環境ごとに管理できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-apps/maker/data-platform/environmentvariables"
      },
      {
        "number": 50,
        "category": "Power Platform 環境",
        "prompt": "Dataverseの担当者が二つのセキュリティ ロールを持ちます。一方は対象行の読み取りだけ、もう一方は同じ行の読み取りと更新を許可します。追加の制限がない場合、何ができますか？",
        "choices": [
          "共通する読み取りだけ",
          "削除まで可能",
          "読み取りと更新",
          "どちらも不可"
        ],
        "correct": 2,
        "reasons": [
          "権限は共通部分だけに絞られません。",
          "どちらも削除を許していません。",
          "複数ロールで許可された権限は合算されます。",
          "複数ロールがあるだけで操作が禁止されることはありません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-platform/admin/database-security"
      },
      {
        "number": 51,
        "category": "Power Apps",
        "prompt": "数万件の注文を検索すると、新しい注文だけが見つからないことがあります。数式に委任の警告が出ています。全件を対象にするため優先する変更は？",
        "choices": [
          "データソースに委任できる絞り込み式にする",
          "取得上限を2000件にするだけ",
          "検索ボタンの表示名を変える",
          "取得済みの行だけを並べ替える"
        ],
        "correct": 0,
        "reasons": [
          "サーバー側で対象全体を検索できます。",
          "数万件のすべてを扱えません。",
          "検索処理は変わりません。",
          "未取得の行は対象外のままです。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-apps/maker/canvas-apps/delegation-overview"
      },
      {
        "number": 52,
        "category": "Power Apps",
        "prompt": "キャンバスアプリで保存に失敗しても完了画面へ進んでしまいます。編集フォームで保存成功後に限って画面遷移を実行するプロパティは？",
        "choices": [
          "OnFailure",
          "OnSuccess",
          "DefaultMode",
          "DataSource"
        ],
        "correct": 1,
        "reasons": [
          "失敗時の案内などに使います。",
          "送信が成功してから実行されます。",
          "フォームの初期モードを指定します。",
          "接続するデータを指定します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-apps/maker/canvas-apps/functions/function-form"
      },
      {
        "number": 53,
        "category": "Power Apps",
        "prompt": "社内アプリの複数画面で同じ案内バーを使います。外観の変更を一か所で済ませ、画面ごとに見出しだけ変えたい。どの設計が合いますか？",
        "choices": [
          "各画面に部品をコピーして個別に編集する",
          "全画面に同じ固定見出しを設定する",
          "見出しをスクリーンショットにする",
          "入力プロパティを持つコンポーネントにする"
        ],
        "correct": 3,
        "reasons": [
          "外観変更のたびに各画面の修正が必要です。",
          "画面ごとに見出しを変えられません。",
          "文字変更のたびに画像の作り直しが必要です。",
          "共通の外観と画面別の値を分けられます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-apps/maker/canvas-apps/create-component"
      },
      {
        "number": 54,
        "category": "Power Apps",
        "prompt": "共有済みキャンバスアプリの修正版を保存しました。作成者は編集画面で確認済みですが、社員には旧版が開きます。修正版を通常の利用者に届ける操作は？",
        "choices": [
          "もう一度保存だけする",
          "編集画面でプレビューする",
          "確認したバージョンを公開する",
          "既存利用者全員を共同所有者にする"
        ],
        "correct": 2,
        "reasons": [
          "編集用の保存と公開は別です。",
          "作成者が動作を試すだけです。",
          "共有先が使う公開版を更新します。",
          "編集権限の拡大は更新に不要です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-apps/maker/canvas-apps/save-publish-app"
      },
      {
        "number": 55,
        "category": "Power Automate",
        "prompt": "担当者の休暇中も別の社員がフローの手順を編集し、実行履歴を調査できるようにします。必要な共有方法は？",
        "choices": [
          "対象フローの共同所有者に加える",
          "実行専用ユーザーにする",
          "通知の宛先に加える",
          "実行結果の画像を渡す"
        ],
        "correct": 0,
        "reasons": [
          "共同で編集し実行履歴を確認できます。接続の権限は別に管理します。",
          "起動はできても手順を編集できません。",
          "メールを受け取るだけでは管理できません。",
          "画像からは次の実行の調査や編集ができません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-automate/create-team-flows"
      },
      {
        "number": 56,
        "category": "Power Automate",
        "prompt": "担当者が現場で確認した時点でだけ、ボタンを押して完了報告を送りたい。どの開始方法が向いていますか？",
        "choices": [
          "毎日18時の繰り返し",
          "案件作成時に自動開始",
          "メール受信時に開始",
          "インスタント クラウド フローの手動トリガー"
        ],
        "correct": 3,
        "reasons": [
          "確認が済んでいなくても時刻が来ます。",
          "登録時には現場確認が終わっていません。",
          "ボタン操作を開始条件にできていません。",
          "担当者が必要なときに起動できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-automate/overview-cloud"
      },
      {
        "number": 57,
        "category": "Power Automate",
        "prompt": "出張申請を総務と財務が互いの回答を待たずに別々の観点で確認します。両方の確認を同時に始め、両方が終わってから集約する構成は？",
        "choices": [
          "総務の回答後に財務へ送る",
          "並列分岐で個別に承認を待ち、合流後に結果を集約する",
          "どちらか一人の回答で確定する",
          "二部署へ通知して即時に集約する"
        ],
        "correct": 1,
        "reasons": [
          "財務は総務の終了まで待つことになります。",
          "各部署が独立して進められ、合流後に両結果を使えます。",
          "一方の判断しか得られない場合があります。",
          "回答が届くまで待っていません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-automate/parallel-modern-approvals"
      },
      {
        "number": 58,
        "category": "Power Automate",
        "prompt": "フローで台帳更新が失敗したときだけ、担当者に連絡したい。直前の処理の状態に応じて通知を動かす設定は？",
        "choices": [
          "成功時だけ実行する",
          "更新前に毎回通知する",
          "通知の実行条件で失敗時だけを指定する",
          "通知の前に待ち時間だけを入れる"
        ],
        "correct": 2,
        "reasons": [
          "失敗したときに通知されません。",
          "まだ成功か失敗か分かりません。",
          "直前のアクションが失敗した経路で通知できます。",
          "時間を置いても失敗したかどうかは判定できません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-automate/guidance/coding-guidelines/error-handling"
      },
      {
        "number": 59,
        "category": "Power Automate",
        "prompt": "SharePointで項目が変更されても、状態が「提出済み」の場合だけフローの実行履歴を作りたい。下書き更新時の不要な起動を避けるには？",
        "choices": [
          "起動後の最初の分岐で終了する",
          "トリガー条件で状態を判定する",
          "最後の通知だけ省略する",
          "実行中に待機する"
        ],
        "correct": 1,
        "reasons": [
          "すでにフローが起動した後です。",
          "条件を満たさないときはフローを起動しません。",
          "途中までの実行は発生します。",
          "開始済みの実行を遅らせるだけです。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-automate/triggers-introduction"
      },
      {
        "number": 60,
        "category": "Copilot Studio",
        "prompt": "部署別のSharePointをエージェントの知識源にします。利用者本人が読める資料だけを回答に使うには、何を前提に設計しますか？",
        "choices": [
          "全資料を公開サイトに複製する",
          "部署名を質問文に書いてもらうだけ",
          "資料名を隠して回答するだけ",
          "利用者の認証と既存のSharePoint閲覧権限"
        ],
        "correct": 3,
        "reasons": [
          "元の閲覧制限を保てません。",
          "自己申告は閲覧権限の確認になりません。",
          "本文を見せてよいかの判断にはなりません。",
          "本人のアクセス権に基づく検索を利用します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/microsoft-copilot-studio/knowledge-add-sharepoint"
      },
      {
        "number": 61,
        "category": "Copilot Studio",
        "prompt": "問い合わせ番号を必要なトピックにだけ渡します。呼び出し先が処理した結果も呼び出し元で使いたい場合、受け渡しを明示する仕組みは？",
        "choices": [
          "トピックの入力変数と出力変数",
          "呼び出し元だけのローカル変数を置く",
          "エージェントの表示名を変える",
          "同じ内容を毎回利用者に再入力させる"
        ],
        "correct": 0,
        "reasons": [
          "引数として番号を渡し、処理結果を受け取れます。",
          "別のトピックには自動で渡りません。",
          "会話中の値の受け渡しとは無関係です。",
          "呼び出し先の結果を元の処理へ返せません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/microsoft-copilot-studio/authoring-variables"
      },
      {
        "number": 62,
        "category": "Copilot Studio",
        "prompt": "FAQの回答を評価します。模範解答と語順が異なっても、伝える意味が合っていれば正解としたい。何を比べる方法が適切ですか？",
        "choices": [
          "文字列の完全一致だけ",
          "回答に含まれる文字の数だけ",
          "期待する回答と実際の回答の意味",
          "会話の開始件数だけ"
        ],
        "correct": 2,
        "reasons": [
          "正しい言い換えも不合格になります。",
          "長さが同じでも内容が違うことがあります。",
          "言い換えを含めて意図が一致するかを評価できます。",
          "利用量から回答の意味は判定できません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/microsoft-copilot-studio/analytics-agent-evaluation-overview"
      },
      {
        "number": 63,
        "category": "Power Automate",
        "prompt": "新店舗の準備で、設備部と広報部に同時に確認を依頼します。各部署の回答が届き次第、それぞれ別の台帳を更新します。どの構成が適切ですか？",
        "choices": [
          "設備部の回答を待ってから広報部に依頼する",
          "部署ごとに並列分岐を作り、各分岐に承認と台帳更新を置く",
          "全員の承認を待つ一つの処理の後で両台帳を更新する",
          "最初の回答だけを両方の台帳に記録する"
        ],
        "correct": 1,
        "reasons": [
          "広報部への依頼が遅れます。",
          "各部署の回答に合わせて独立して台帳を更新できます。",
          "片方が先に承認しても他方の回答を待つことになります。",
          "後から回答した部署の判断が記録されません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-automate/parallel-modern-approvals"
      },
      {
        "number": 64,
        "category": "Power Automate",
        "prompt": "出張申請では、直属の上司が承認した案件だけを役員に回します。上司が却下した案件の通知は役員に送りません。フローをどう組みますか？",
        "choices": [
          "上司と役員に同時に承認を依頼する",
          "役員の承認後に上司へ回す",
          "上司の回答後、結果にかかわらず役員へ回す",
          "上司の承認結果で分岐し、承認時だけ役員に依頼する"
        ],
        "correct": 3,
        "reasons": [
          "却下される案件も役員に届きます。",
          "審査順が逆です。",
          "順番を守るだけでは却下案件も進みます。",
          "先に上司の判断を待ち、承認された案件だけを次の審査へ進めます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-automate/sequential-modern-approvals"
      },
      {
        "number": 65,
        "category": "ビジネス価値",
        "prompt": "備品貸出アプリの試作を急いでいます。Power AppsのCopilotに「誰が何をいつ借りたかを管理したい」と伝えると、どんな作業の短縮を期待できますか？",
        "choices": [
          "社内規程への適合を保証する",
          "全社員への公開承認を代行する",
          "アプリとデータ構造のたたき台を作る",
          "実在する貸出履歴を復元する"
        ],
        "correct": 2,
        "reasons": [
          "提案が規程に合うかは確認が必要です。",
          "試作と社内の公開判断は別です。",
          "業務を文章で伝え、提案された画面やデータ構造を基に検討できます。",
          "要望だけから実績は復元できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/ai-overview"
      },
      {
        "number": 66,
        "category": "ビジネス価値",
        "prompt": "自社の在庫照会用REST APIには既製のコネクタがありません。Power AppsとPower Automateの両方から同じ操作を再利用するには？",
        "choices": [
          "カスタムコネクタを作る",
          "アプリの画面をコピーする",
          "毎朝在庫表を印刷する",
          "フローの実行履歴を共有する"
        ],
        "correct": 0,
        "reasons": [
          "APIの操作を定義し、複数のアプリやフローで利用できます。",
          "画面のコピーではフローから呼べません。",
          "印刷後の在庫変動を反映できません。",
          "履歴は過去の実行記録です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/connectors/custom-connectors/"
      },
      {
        "number": 67,
        "category": "Power Platform 環境",
        "prompt": "取引先システムはDataverseの行IDを持ちませんが、全商品に重複しない商品コードがあります。連携時にこのコードで既存の行を特定する設定は？",
        "choices": [
          "商品コードをフォームの先頭に置く",
          "商品コードを代替キーにする",
          "商品コード順にビューを並べる",
          "商品コードの表示名を変える"
        ],
        "correct": 1,
        "reasons": [
          "入力画面の配置は連携の照合条件になりません。",
          "一意な業務上の値で行を参照できます。",
          "並び順では一意性を保証できません。",
          "列の見出しが変わるだけです。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-alternate-keys-reference-records"
      },
      {
        "number": 68,
        "category": "Power Platform 環境",
        "prompt": "顧客ごとに関連する複数の注文行の金額を合計し、顧客行に表示します。定期的な再計算で十分です。Dataverseで適切な列は？",
        "choices": [
          "自動番号列",
          "複数行テキスト列",
          "選択肢列",
          "ロールアップ列"
        ],
        "correct": 3,
        "reasons": [
          "識別用の番号を発行します。",
          "文章の保存用で、関連行を合計しません。",
          "決められた候補から値を選びます。",
          "関連行の数値を集計できます。反映には時間差があります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-rollup-fields"
      },
      {
        "number": 69,
        "category": "Power Platform 環境",
        "prompt": "顧客の住所が誤って更新されました。Dataverseで誰がいつどの値から変更したかを後から調べたい。事前に必要な設定は？",
        "choices": [
          "住所を一覧の先頭にする",
          "担当者名でビューを絞る",
          "環境と対象テーブル、住所列の監査を有効にする",
          "住所を必須入力にする"
        ],
        "correct": 2,
        "reasons": [
          "表示位置は履歴の記録に関係しません。",
          "担当者と変更者が同じとは限りません。",
          "対象の変更を監査履歴に残せます。設定前の履歴は復元できません。",
          "空欄は防げても変更前の値は残りません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-platform/admin/manage-dataverse-auditing"
      },
      {
        "number": 70,
        "category": "Power Platform 環境",
        "prompt": "修理の受付行を追加するたびに「REP-」に続く番号を自動で発行したい。欠番は許容します。Dataverseのどの列を使いますか？",
        "choices": [
          "自動番号列",
          "通貨列",
          "日付列",
          "検索列"
        ],
        "correct": 0,
        "reasons": [
          "接頭辞と連番を組み合わせた書式を設定できます。",
          "金額の保存用です。",
          "同じ日に複数の受付が発生します。",
          "別の行を参照するための列です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-apps/maker/data-platform/autonumber-fields"
      },
      {
        "number": 71,
        "category": "Power Apps",
        "prompt": "現行の紙の申請書と業務の説明があります。Power Appsで、画面を作り込む前に利用者の役割や必要なデータ、アプリとフローの構成案をまとめたい。何から始めますか？",
        "choices": [
          "完成アプリの共有先を選ぶ",
          "ギャラリーの行の高さを調整する",
          "実行履歴で失敗を探す",
          "プランに業務の説明と申請書の画像を渡す"
        ],
        "correct": 3,
        "reasons": [
          "まだ配布するアプリがありません。",
          "一覧の見た目だけを調整する作業です。",
          "設計前には実行結果がありません。",
          "プランでは業務の説明や画像から複数の要素を含む解決案を検討できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-apps/maker/plan-designer/plan-designer"
      },
      {
        "number": 72,
        "category": "Power Apps",
        "prompt": "点検記録を選ぶと詳細が開きます。この画面では値を閲覧するだけで、入力欄や保存操作は不要です。キャンバスアプリでこの用途専用のコントロールは？",
        "choices": [
          "ボタン",
          "表示フォーム",
          "テキスト入力",
          "カメラ"
        ],
        "correct": 1,
        "reasons": [
          "押したときに処理を実行する部品です。",
          "選んだ1件の各項目を読み取り専用で表示できます。",
          "文字を入力するための部品です。",
          "画像を撮影します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/controls/control-form-detail"
      },
      {
        "number": 73,
        "category": "Power Apps",
        "prompt": "モデル駆動型アプリで、責任者が未対応案件の一覧と担当別の件数グラフを同じ画面で見たい。何を構成しますか？",
        "choices": [
          "ダッシュボード",
          "単一の選択肢列",
          "簡易作成フォーム",
          "主キー"
        ],
        "correct": 0,
        "reasons": [
          "一覧やグラフを組み合わせて配置できます。",
          "1項目の値を選ぶ設定です。",
          "新しい行の入力が目的です。",
          "行の識別に使います。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-dashboards"
      },
      {
        "number": 74,
        "category": "Power Apps",
        "prompt": "倉庫でスマホ版Power Appsを使い、箱のQRコードから商品コードを読み取ります。写真を保存せず、コードの値を直接得たい。使う部品は？",
        "choices": [
          "ペン入力",
          "スライダー",
          "バーコードリーダー",
          "画像表示"
        ],
        "correct": 2,
        "reasons": [
          "手書きの線を受け取ります。",
          "範囲内の数値を選ぶ部品です。",
          "対応端末でQRコードを読み、値を取得できます。",
          "画像を見せる部品で、コードは解析しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/controls/control-barcodereader"
      },
      {
        "number": 75,
        "category": "Power Apps",
        "prompt": "スマホから故障報告を作ります。その場で撮影する場合と、昨日撮った写真を端末から選ぶ場合の両方に対応するキャンバスアプリの部品は？",
        "choices": [
          "PDFビューアー",
          "画像の追加",
          "カメラだけ",
          "ラベル"
        ],
        "correct": 1,
        "reasons": [
          "PDFを閲覧するための部品です。",
          "端末で新しく撮影するか、保存済み画像を選べます。",
          "新規撮影だけでは昨日の写真を選べません。",
          "文字を表示します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/controls/control-add-picture"
      },
      {
        "number": 76,
        "category": "Power Automate",
        "prompt": "毎朝の集計フローが昨日だけ失敗しました。どの処理で止まり、何が返されたかを最初に調べる場所は？",
        "choices": [
          "今日の集計ファイルの表紙",
          "フローの所有者一覧",
          "次回の実行予定",
          "実行履歴で昨日の失敗回を開く"
        ],
        "correct": 3,
        "reasons": [
          "今日の出力から昨日のエラーは特定できません。",
          "管理者は分かっても失敗箇所は分かりません。",
          "予定は過去の実行結果を示しません。",
          "失敗したアクションとエラーの内容を確認できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-automate/fix-flow-failures"
      },
      {
        "number": 77,
        "category": "Power Automate",
        "prompt": "Power Automate for desktopのCopilotが利用できる環境です。既存フローに「集計後にファイル名へ日付を付ける」処理を追加したい。自然言語で作成を支援してもらう方法は？",
        "choices": [
          "追加したい処理を説明し、提案された手順を確認する",
          "フロー名に要望を書く",
          "実行履歴の表示期間を変更する",
          "フローを共有する"
        ],
        "correct": 0,
        "reasons": [
          "既存のデスクトップフローへの手順追加を支援できます。実行前に内容を確認します。",
          "名称の変更では処理は増えません。",
          "過去の表示範囲しか変わりません。",
          "共有しても処理内容は変わりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-automate/desktop-flows/copilot-in-power-automate-for-desktop"
      },
      {
        "number": 78,
        "category": "Copilot Studio",
        "prompt": "Copilot Studioで希望の受取日を尋ね、後で確認文に同じ日付を差し込みたい。回答を受け取る構成は？",
        "choices": [
          "条件ノードで未入力の値を比較する",
          "トピックを終了する",
          "質問ノードで日付を受け取り変数に保存する",
          "メッセージノードで質問文を表示するだけ"
        ],
        "correct": 2,
        "reasons": [
          "比較前に値の取得が必要です。",
          "日付を受け取る前に処理が終わります。",
          "利用者の応答を後から参照できます。",
          "表示だけでは回答を変数に保存できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-ask-a-question"
      },
      {
        "number": 79,
        "category": "Copilot Studio",
        "prompt": "受取方法は変数に保存済みです。店頭なら店舗名、配送なら住所を聞くように同じトピック内で進み方を変えます。何を使いますか？",
        "choices": [
          "公開チャネル",
          "分析画面",
          "ナレッジソース",
          "条件ノード"
        ],
        "correct": 3,
        "reasons": [
          "利用者が会話する場所の設定です。",
          "利用状況を見る画面です。",
          "回答の根拠となる情報を供給します。",
          "変数の値を比較して会話を分岐できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-using-conditions"
      },
      {
        "number": 80,
        "category": "Copilot Studio",
        "prompt": "受付番号を取得済みです。利用者に番号を伝え、返答を求めずに次の案内へ進むには？",
        "choices": [
          "別の公開チャネルを追加する",
          "メッセージノードに番号の変数を挿入する",
          "質問ノードで番号を入力してもらう",
          "変数の値を消去する"
        ],
        "correct": 1,
        "reasons": [
          "案内の内容は変わりません。",
          "保存済みの番号を文章に含めて送れます。",
          "取得済みの値を利用者が再入力することになります。",
          "表示に使う値が失われます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-send-message"
      },
      {
        "number": 81,
        "category": "Copilot Studio",
        "prompt": "トピックの編集後、公開前に設定漏れなどのエラーがあるノードを探したい。会話を一つずつ試す前に使える機能は？",
        "choices": [
          "公開チャネル一覧",
          "会話の履歴を削除する操作",
          "トピックチェッカー",
          "利用者の満足度集計"
        ],
        "correct": 2,
        "reasons": [
          "配信先の確認用です。",
          "履歴を消しても設定の検査はできません。",
          "トピックの構成上のエラーを検出します。応答品質は別途テストします。",
          "過去の評価から設定漏れの場所は特定できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-topic-management"
      },
      {
        "number": 82,
        "category": "Copilot Studio",
        "prompt": "店舗選択で「駅前店」「えきまえてん」「駅前」を同じ店舗として受け取りたい。候補店は固定です。Copilot Studioで何を設定しますか？",
        "choices": [
          "閉じたリストのエンティティで駅前店に同義語を登録する",
          "各表記を別々の店舗として登録する",
          "応答の日付形式を変える",
          "店舗ごとに公開チャネルを増やす"
        ],
        "correct": 0,
        "reasons": [
          "異なる表記を一つの候補に対応付けられます。",
          "同じ店舗が別の値として扱われます。",
          "店舗名の表記ゆれには作用しません。",
          "会話の配信先では表記を統一できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-copilot-studio/advanced-entities-slot-filling"
      },
      {
        "number": 83,
        "category": "Power Platform 環境",
        "prompt": "Power Platformで、開発環境ではアプリを修正し、テスト環境と本番環境には配布用の成果物を入れたい。推奨されるソリューションの使い分けは？",
        "choices": [
          "開発はアンマネージド、配布はマネージド",
          "開発はマネージド、配布はアンマネージド",
          "開発から本番まで全てアンマネージド",
          "開発から本番まで全てマネージド"
        ],
        "correct": 0,
        "reasons": [
          "開発用の構成を編集し、マネージドとしてエクスポートして配布します。",
          "編集元と配布物の役割が逆です。",
          "本番にも開発用の構成を持ち込むことになります。",
          "開発環境には修正元となるアンマネージドの構成を残します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm"
      },
      {
        "number": 84,
        "category": "Power Platform 環境",
        "prompt": "ソリューション内の複数のフローが同じコネクタを使います。本番へ取り込む際、各フローの操作を個別に書き換えずに、本番用の接続を割り当てたい。何を使いますか？",
        "choices": [
          "サイトURL用の環境変数",
          "保持ラベル",
          "接続参照",
          "実行履歴"
        ],
        "correct": 2,
        "reasons": [
          "URLを変えることと接続を割り当てることは別です。",
          "データの保持期間などを管理します。",
          "各操作が共通の参照を使えば、取り込み先でその参照に接続を割り当てられます。",
          "過去の実行記録であり、接続先の構成はできません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-connection-reference"
      },
      {
        "number": 85,
        "category": "Power Automate",
        "prompt": "同じソリューション内の三つのクラウドフローで、会員番号を受け取って配送先を返す処理が共通です。改修を一か所で済ませたい。どの方法が適切ですか？",
        "choices": [
          "各フローに処理をコピーする",
          "共通処理を子フローにし、各親フローから呼び出す",
          "各フローの開始時刻をそろえる",
          "同じフロー名を使う"
        ],
        "correct": 1,
        "reasons": [
          "コピーした分だけ修正箇所が増えます。",
          "入力を受け取り結果を返す処理を共通化でき、変更箇所がまとまります。",
          "時刻をそろえても処理は共有されません。",
          "表示名を合わせても中身は別々です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-automate/create-child-flows"
      },
      {
        "number": 86,
        "category": "Power Automate",
        "prompt": "Teamsのチャネルで当番を一人募ります。最初の立候補者がカードで送信した希望時間を、同じフローの次の処理で使うには？",
        "choices": [
          "文章だけのメッセージを投稿する",
          "カードを投稿して回答を待たずに進む",
          "全員の承認を求める",
          "アダプティブカードを投稿して応答を待つ"
        ],
        "correct": 3,
        "reasons": [
          "入力された時間を受け取る欄がありません。",
          "応答が届く前に次の処理が動きます。",
          "全員の賛否を集める必要はありません。",
          "カードで入力を受け付け、送信された値を後続の処理で参照できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-automate/create-adaptive-cards"
      },
      {
        "number": 87,
        "category": "Power Automate",
        "prompt": "Power Automate for desktopでExcelの売上表を開きました。A2からD20までを一度に取得し、後で行ごとに処理します。選ぶ操作は？",
        "choices": [
          "Excelワークシートから読み取り、セル範囲を指定する",
          "アクティブなセルの位置を取得する",
          "新しいワークシートを追加する",
          "Excelワークシートに書き込む"
        ],
        "correct": 0,
        "reasons": [
          "範囲内のデータをまとめてデータテーブルとして取得できます。",
          "位置だけでは各行の金額を取得できません。",
          "空のシートを増やしても元の値は読み込めません。",
          "値を保存する方向の操作です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
      },
      {
        "number": 88,
        "category": "ビジネス価値",
        "prompt": "Power Pagesの取引先サイトで、会員と代理店のグループごとに閲覧できるページやデータを変えます。権限を個人ごとに定義せずに管理するには？",
        "choices": [
          "全員に同じページのURLをメールする",
          "会員向けページだけ配色を変える",
          "Webロールにページやテーブルのアクセス許可を関連付ける",
          "メニューの表示順をグループごとに変える"
        ],
        "correct": 2,
        "reasons": [
          "URLの配布だけでは閲覧できるデータを区別できません。",
          "見た目を変えてもアクセス範囲は変わりません。",
          "役割ごとに許可を設定し、利用者を対応するロールに割り当てられます。",
          "並び順は閲覧権限を制御しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-pages/security/create-web-roles"
      },
      {
        "number": 89,
        "category": "Power Platform 環境",
        "prompt": "Dataverseの仕入先テーブルで、注文画面の検索欄に仕入先を表す分かりやすい名前を表示したい。行を代表する表示用の列は？",
        "choices": [
          "行IDの列",
          "最終更新日の列",
          "所有者の列",
          "プライマリ名列"
        ],
        "correct": 3,
        "reasons": [
          "行を一意に識別する値で、人が読む社名とは役割が異なります。",
          "いつ更新されたかを示す列です。",
          "行を所有するユーザーやチームを表します。",
          "検索欄で関連する行を識別するための表示に使われます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-entity"
      },
      {
        "number": 90,
        "category": "Power Platform 環境",
        "prompt": "同じ従業員の行を人事担当と総務担当が閲覧します。総務担当には氏名を見せ、保護に対応する給与額の列だけを読めないようにしたい。必要な設定は？",
        "choices": [
          "給与額の表示名だけを変更する",
          "列レベルのセキュリティと列セキュリティプロファイル",
          "テーブル全体の読み取り禁止",
          "一覧から給与額の列を外すだけ"
        ],
        "correct": 1,
        "reasons": [
          "表示名の変更ではデータへの権限は変わりません。",
          "対象列の読み取りを許可する利用者やチームを指定できます。",
          "氏名まで読めなくなります。",
          "その一覧以外からの読み取り権限が残ります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-platform/admin/field-level-security"
      },
      {
        "number": 91,
        "category": "Power Platform 環境",
        "prompt": "次のリリースを本番と分けて検証します。環境のコピーやリセットを使い、何度も試験し直したい。どの種類の環境が適切ですか？",
        "choices": [
          "サンドボックス環境",
          "現在の本番環境",
          "組織全体の既定環境",
          "個人の開発者環境"
        ],
        "correct": 0,
        "reasons": [
          "本番以外の検証向けで、コピーやリセットに対応します。",
          "稼働中の業務に影響が出ます。",
          "広く共有される環境は今回の隔離要件に合いません。",
          "個人での作成や開発が主な用途です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-platform/admin/environments-overview"
      },
      {
        "number": 92,
        "category": "Power Apps",
        "prompt": "モデル駆動型アプリで注文を入力中です。新しい仕入先が見つからないため、注文画面を離れず最低限の情報で仕入先を新規登録したい。用意するフォームは？",
        "choices": [
          "簡易表示フォーム",
          "一覧ビュー",
          "ダッシュボード",
          "簡易作成フォーム"
        ],
        "correct": 3,
        "reasons": [
          "既存の関連行を読み取り専用で表示します。",
          "複数行の一覧が中心です。",
          "複数のグラフや一覧をまとめて確認する画面です。",
          "入力項目を絞って関連する新しい行を追加できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-quick-create-forms"
      },
      {
        "number": 93,
        "category": "Power Apps",
        "prompt": "モデル駆動型アプリの注文フォームに、選んだ取引先の電話番号と住所を読み取り専用で表示します。注文テーブルには値をコピーしません。何を組み込みますか？",
        "choices": [
          "注文の新しい入力列",
          "売上集計グラフ",
          "取引先の簡易表示フォーム",
          "取引先の簡易作成フォーム"
        ],
        "correct": 2,
        "reasons": [
          "値を転記すると二重管理になります。",
          "個別の連絡先は集計値から分かりません。",
          "検索列で関連付けた取引先の情報を注文フォーム内に表示できます。",
          "既存の取引先を見る用途ではなく新規登録用です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-quick-view-forms"
      },
      {
        "number": 94,
        "category": "Power Apps",
        "prompt": "キャンバスアプリの作成者が、同僚にもアプリの編集と共有を任せます。所有者の変更や削除までは任せません。共有時に選ぶ役割は？",
        "choices": [
          "環境全体の管理者",
          "共同所有者",
          "利用のみのユーザー",
          "データソースの閲覧者"
        ],
        "correct": 1,
        "reasons": [
          "対象アプリだけを共同編集する目的には権限が広すぎます。",
          "アプリを利用、編集、共有できますが、所有者の変更やアプリの削除はできません。",
          "実行できても編集できません。",
          "元のデータを読む権限とアプリの編集権限は別です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/share-app"
      },
      {
        "number": 95,
        "category": "Power Apps",
        "prompt": "空のキャンバスアプリを作ります。現場のスマホと事務所の大画面で同じアプリを使い、幅に応じて部品の並びを変えたい。最初の設計方針は？",
        "choices": [
          "電話サイズに固定し、全端末で座標を同じにする",
          "タブレットサイズで全要素を一律に縮小する",
          "端末ごとに別のテーブルを作る",
          "レスポンシブを選び、画面幅に合わせたレイアウトを組む"
        ],
        "correct": 3,
        "reasons": [
          "広い画面でも配置は変わりません。",
          "縮小だけでは部品が並び替わらず、文字も小さくなります。",
          "データの保存先を変えても配置は変わりません。",
          "利用できる幅に合わせて配置を変える設計に向きます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/create-blank-app"
      },
      {
        "number": 96,
        "category": "Power Automate",
        "prompt": "SharePointの文書ライブラリで、担当者が必要なファイルを一つ選んだときだけ処理を開始します。既定環境で作成するフローのトリガーは？",
        "choices": [
          "選択したファイルの場合",
          "ファイルが作成されたとき",
          "ファイルが変更されたとき",
          "毎日午前9時の繰り返し"
        ],
        "correct": 0,
        "reasons": [
          "選んだファイルを対象にメニューから手動で開始できます。",
          "追加されるたびに開始されます。",
          "更新のたびに開始され、担当者の選択は不要です。",
          "時刻で動くため、ファイル選択を契機にできません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/connectors/sharepointonline/"
      },
      {
        "number": 97,
        "category": "Power Automate",
        "prompt": "Power Automate for desktopで「PDFからテーブルを抽出」を使います。通常のPDFでは表を読めますが、紙を画像としてスキャンしたPDFは文字を選択できません。まず検討することは？",
        "choices": [
          "対象ページの順番だけを逆にする",
          "抽出後の表の列幅を広げる",
          "OCRで画像中の文字を読み取る処理を用意する",
          "ファイル名だけを短くする"
        ],
        "correct": 2,
        "reasons": [
          "順序を変えても各ページの内容は画像のままです。",
          "読み取れていない値は列幅を変えても現れません。",
          "この表抽出操作自体にOCRは含まれず、画像の文字には別の認識処理が必要です。",
          "ファイル名を変えても画像内の文字は抽出可能になりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/pdf"
      },
      {
        "number": 98,
        "category": "Copilot Studio",
        "prompt": "Copilot Studioで、実行中の会話のIDなど、エージェントがあらかじめ用意する情報を使いたい。どの種類の変数を探しますか？",
        "choices": [
          "独自に定義した入力変数",
          "システム変数",
          "自作したトピック変数",
          "自作したグローバル変数"
        ],
        "correct": 1,
        "reasons": [
          "呼び出し元などから受け取る値を定義します。",
          "会話や利用者などの実行時の情報を参照できます。",
          "そのトピックの処理で値を設定します。",
          "範囲が広くても会話IDが自動で入るわけではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-variables-about"
      },
      {
        "number": 99,
        "category": "Copilot Studio",
        "prompt": "季節限定キャンペーンが終わりました。来年に備えて作成済みのトピックを残しつつ、次の公開版ではそのトピックが起動しないようにしたい。どうしますか？",
        "choices": [
          "対象トピックをオフにして再公開する",
          "トピックを削除して再公開する",
          "テスト会話をリセットする",
          "トピックの表示名だけを変える"
        ],
        "correct": 0,
        "reasons": [
          "構成を残し、公開版では無効にできます。",
          "再利用するための構成まで消えます。",
          "テストの履歴を初期化しても公開版は変わりません。",
          "名前を変えても有効なままです。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-topic-management"
      },
      {
        "number": 100,
        "category": "Copilot Studio",
        "prompt": "チャットを埋め込んだ業務アプリが、利用者の操作に応じて「予約画面を開いた」という独自イベントを送ります。文章の入力を待たず、このイベントだけで案内を始める設定は？",
        "choices": [
          "回答後に満足度を集計する",
          "会話の終了時だけ起動する",
          "カスタムクライアントイベントのトリガーでイベント名を指定する",
          "予約という語を含む発話だけを待つ"
        ],
        "correct": 2,
        "reasons": [
          "集計は案内の開始条件ではありません。",
          "画面を開いた時点での案内には遅すぎます。",
          "対象のイベントを名前で絞り、アプリからの通知に反応できます。",
          "発話がなければ開始できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-triggers"
      },
      {
        "number": 101,
        "category": "Copilot Studio",
        "prompt": "生成オーケストレーションを使うエージェントが「予約の変更」と「新規予約」のトピックを取り違えます。どちらも説明が「予約を扱う」だけです。まず何を改善しますか？",
        "choices": [
          "両方の説明をさらに短い同じ語にする",
          "応答の文字色を変える",
          "公開チャネルを追加する",
          "各トピックの目的と使う場面の説明を具体化する"
        ],
        "correct": 3,
        "reasons": [
          "候補を区別する情報が減ります。",
          "見た目はトピック選択の手掛かりになりません。",
          "利用できる場所を増やしても選択条件は変わりません。",
          "エージェントが目的の説明を基に候補を選ぶため、適用場面の違いを伝えます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-copilot-studio/advanced-generative-actions"
      },
      {
        "number": 102,
        "category": "Copilot Studio",
        "prompt": "Copilot Studioで利用者が「担当者と話したい」と明示したとき、有人対応への案内をまとめて管理します。確認するシステムトピックは？",
        "choices": [
          "フォールバック",
          "エスカレート",
          "会話の開始",
          "エラー発生時"
        ],
        "correct": 1,
        "reasons": [
          "意図に合うトピックが見つからない場合の処理です。",
          "担当者への引き継ぎ要求を扱います。実際に有人窓口へ接続するには連携設定も確認します。",
          "新しい会話を開始するときの処理です。",
          "実行中のエラーを扱います。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-system-topics"
      },
      {
        "number": 103,
        "category": "Power Apps",
        "prompt": "Power Appsのキャンバスアプリで、既存の備品を編集している。保存せずに入力内容をまとめて元に戻し、同じ画面で編集し直したい。取り消しボタンに使う関数は？",
        "choices": [
          "SubmitForm",
          "ResetForm",
          "NewForm",
          "Navigate"
        ],
        "correct": 1,
        "reasons": [
          "変更をデータソースに送ります。",
          "フォームの未保存の変更を破棄し、元の値に戻します。",
          "既存の備品を編集する状態から新規登録に切り替わります。",
          "画面を切り替えるだけでは未保存の変更は破棄されません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-form"
      },
      {
        "number": 104,
        "category": "Power Apps",
        "prompt": "キャンバスアプリの検索画面とお気に入り画面から、同じ詳細画面を開ける。どちらから来ても直前の画面に戻れるようにしたい。戻るボタンに何を設定しますか？",
        "choices": [
          "検索画面へのNavigate",
          "一覧データのRefresh",
          "Back関数",
          "アプリのExit"
        ],
        "correct": 2,
        "reasons": [
          "お気に入りから来た人も検索画面に移ります。",
          "データを再取得しても画面は変わりません。",
          "アプリの画面履歴を使い、直前に表示していた画面に戻ります。",
          "アプリを終了するため、直前の画面には戻れません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-navigate"
      },
      {
        "number": 105,
        "category": "Power Automate",
        "prompt": "Power Automateで取得済みの注文100件から、未発送の注文だけを残したい。各注文の項目は変えず、配列を一つの操作で絞り込むには？",
        "choices": [
          "アレイのフィルター処理",
          "選択",
          "結合",
          "CSVテーブルの作成"
        ],
        "correct": 0,
        "reasons": [
          "発送状態が条件に合う要素だけを残し、各注文の構造は保ちます。",
          "各要素の項目を変換しますが件数は変わりません。",
          "値を区切り文字でつないで文字列にします。",
          "表をCSV形式に変換する処理で、行を条件で絞りません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-automate/data-operations"
      },
      {
        "number": 106,
        "category": "Power Automate",
        "prompt": "Power Automateの出荷リストには注文番号、商品、社内メモがある。件数を保ち、各行を注文番号と商品だけの配列に作り替える操作は？",
        "choices": [
          "結合",
          "アレイのフィルター処理",
          "HTMLテーブルの作成",
          "選択"
        ],
        "correct": 3,
        "reasons": [
          "文字列をつなぐ操作で、行ごとの項目を指定する処理ではありません。",
          "条件で行を減らせますが、残した行の項目は変わりません。",
          "結果がHTML形式になり、後続の処理で使いたい配列とは異なります。",
          "必要な二項目だけを対応付けると、元の行数のまま各行の構造を変えられます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-automate/data-operations"
      },
      {
        "number": 107,
        "category": "Power Automate",
        "prompt": "Power Automateで添付ファイルを順番に処理する。整数変数をループ前に0で初期化した。PDFのときだけ件数を1ずつ増やすには、その分岐に何を置きますか？",
        "choices": [
          "変数の設定で毎回1を代入",
          "変数の値を増やす操作で1を加算",
          "文字列変数に1を追加",
          "変数の初期化で0を指定"
        ],
        "correct": 1,
        "reasons": [
          "何件あっても毎回1に上書きされます。",
          "現在値に1を足すのでPDFが3件なら3になります。",
          "文字をつなぐ操作で、整数の加算にはなりません。",
          "初期化はループの外で行います。件数を増やす処理ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-automate/create-variable-store-values"
      },
      {
        "number": 108,
        "category": "Power Platform 環境",
        "prompt": "Dataverseで外部から届く会員番号「00127」を保存します。先頭の0も識別に必要で、計算には使いません。どの種類の列が適切ですか？",
        "choices": [
          "通貨",
          "はい／いいえ",
          "1行テキスト",
          "整数"
        ],
        "correct": 2,
        "reasons": [
          "金額とその精度を扱う列です。",
          "二つの状態しか区別できません。",
          "文字の並びとして扱えば00127と127を区別できます。",
          "数値にすると先頭の0の違いが失われます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal"
      },
      {
        "number": 109,
        "category": "Power Platform 環境",
        "prompt": "Dataverseで受注金額の監査を以前から有効にしています。ある注文について先週誰が金額をいくらからいくらに変更したか調べるには？",
        "choices": [
          "その行の監査履歴",
          "アプリの起動回数",
          "現在の更新者列だけ",
          "ソリューションのインポート履歴"
        ],
        "correct": 0,
        "reasons": [
          "対象の行と列について記録された変更者や変更前後の値を確認できます。",
          "利用された頻度から項目の変更内容は分かりません。",
          "最後の更新者しか分からず、変更前の金額も残りません。",
          "アプリなどの配布記録で、個々の受注金額の変更履歴ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-platform/admin/manage-dataverse-auditing"
      },
      {
        "number": 110,
        "category": "Power Platform 環境",
        "prompt": "Power Platformで環境作成者のロールを持つ人がアプリを作れますが、同じ環境のDataverseで顧客データを読めません。この二つが両立する理由は？",
        "choices": [
          "環境作成者は公開後に全データを読めるから",
          "テーブルは作成者本人しか読めないから",
          "環境ごとにアプリは一つしか作れないから",
          "アプリの作成と業務データの読み取りは別の権限だから"
        ],
        "correct": 3,
        "reasons": [
          "公開によって作成者のデータ権限は増えません。",
          "ほかの利用者も適切な権限があれば読めます。",
          "一つの環境に複数のアプリを配置できます。",
          "環境でリソースを作る権限だけでは顧客テーブルの読み取り権限は付きません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-platform/admin/environments-overview"
      },
      {
        "number": 111,
        "category": "Power Platform 環境",
        "prompt": "開発環境のソリューションを毎回テスト環境、本番環境の順に展開したい。手作業のエクスポートとインポートを減らし、同じ配布経路を使うには？",
        "choices": [
          "クラウドフローの実行履歴",
          "Power Platformのパイプライン",
          "Dataverseのビュー",
          "キャンバスアプリの画面遷移"
        ],
        "correct": 1,
        "reasons": [
          "過去の実行を調査する画面で、環境間の配布経路は定義しません。",
          "展開先をステージとして定義し、決めた経路でソリューションを配布できます。",
          "行の表示や絞り込みを定義します。",
          "アプリ内の移動先を決めるだけです。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-platform/alm/pipelines"
      },
      {
        "number": 112,
        "category": "Power Platform 環境",
        "prompt": "Dataverseで終了日が開始日より前なら保存を拒む業務ルールを作ります。特定のフォームだけでなくサーバー側でも検証するには、どの適用範囲を選びますか？",
        "choices": [
          "テーブル全体（エンティティ）",
          "すべてのフォーム",
          "メインフォーム一つ",
          "簡易作成フォーム一つ"
        ],
        "correct": 0,
        "reasons": [
          "テーブルを対象にするとサーバー側の処理にもルールを適用できます。",
          "すべてのフォームを対象にしても、フォーム外からの更新をサーバーで検証する設定にはなりません。",
          "そのメインフォームだけに限定されます。",
          "その作成画面だけが対象になります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule"
      },
      {
        "number": 113,
        "category": "Power Apps",
        "prompt": "キャンバスアプリの従来型ボタンで、押した瞬間に受付番号を画面に通知したい。通知の式を設定するプロパティは？",
        "choices": [
          "Visible",
          "Fill",
          "OnSelect",
          "Text"
        ],
        "correct": 2,
        "reasons": [
          "ボタンを表示するかどうかを指定します。",
          "背景の色を指定します。",
          "利用者がボタンを選んだときの動作を指定します。",
          "ボタンに表示する文字です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/controls/control-button"
      },
      {
        "number": 114,
        "category": "Power Apps",
        "prompt": "キャンバスアプリの従来型テキスト入力欄で、空のときだけ記入例「例 受付番号123」を見せたい。例を入力値に含めないために使うプロパティは？",
        "choices": [
          "Default",
          "MaxLength",
          "DisplayMode",
          "HintText"
        ],
        "correct": 3,
        "reasons": [
          "初期値として実際に欄に入るので、例が保存されるおそれがあります。",
          "入力できる文字数の上限です。",
          "入力可能か、表示専用かなどを決めます。",
          "値が空の間だけ補助の文字を表示します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/controls/control-text-input"
      },
      {
        "number": 115,
        "category": "Power Apps",
        "prompt": "モデル駆動型アプリで営業担当が自分用の案件一覧を作り、あとで同僚一人にだけ一覧の設定を共有したい。全員向けの設定は変えません。どれを使いますか？",
        "choices": [
          "システムの既定ビューの変更",
          "個人用ビュー",
          "全員向けの公開ビュー",
          "メインフォーム"
        ],
        "correct": 1,
        "reasons": [
          "ほかの利用者の初期表示にも影響します。",
          "自分が所有するビューを指定した相手と共有できます。データ自体の権限は別です。",
          "アプリの利用者全体に提供する一覧に向きます。",
          "主に一件のデータを表示・編集する画面です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-views"
      },
      {
        "number": 116,
        "category": "Power Automate",
        "prompt": "部署内のFormsで回答者のメールアドレスを記録しています。Power Automateで回答の詳細を取得した後、申込者本人にだけ控えを送りたい。メールの宛先に入れるのは？",
        "choices": [
          "回答者のメールアドレスの動的コンテンツ",
          "フォームの所有者の固定アドレス",
          "応答ID",
          "フローの作成者の固定アドレス"
        ],
        "correct": 0,
        "reasons": [
          "その回に回答した人に合わせて宛先が切り替わります。",
          "どの申込みでも管理者に届きます。",
          "回答を特定する番号で、メールアドレスではありません。",
          "申込者が替わっても同じ人に送られます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-automate/forms/popular-scenarios"
      },
      {
        "number": 117,
        "category": "Power Automate",
        "prompt": "毎朝行うWindowsアプリの転記をPower Automateで自動化します。まず自分が実際にクリックや入力をした順に、デスクトップフローの操作を作りたい。どれを使いますか？",
        "choices": [
          "スケジュールのトリガー",
          "画面のスクリーンショットだけ",
          "デスクトップレコーダー",
          "実行履歴"
        ],
        "correct": 2,
        "reasons": [
          "開始時刻を決めますが、転記の操作は作りません。",
          "画像だけでは一連の実行可能な操作になりません。",
          "記録中の操作からアクションを生成できます。生成後は内容を確認して試します。",
          "既に実行した処理を調べるためのものです。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-automate/desktop-flows/recording-flow"
      },
      {
        "number": 118,
        "category": "Copilot Studio",
        "prompt": "Copilot Studioで予約の会話を試すと、前のテストで答えた人数を引き継いでしまいます。初めて利用する人と同じく、会話の最初から試すには？",
        "choices": [
          "トピックの表示名を変える",
          "テスト画面で新しいテストセッションを開始する",
          "同じ会話に続けて「予約」と入力する",
          "公開するチャネルを追加する"
        ],
        "correct": 1,
        "reasons": [
          "表示名はセッションの初期化とは関係ありません。",
          "新しい会話として開始し、前の会話の文脈を切り離します。",
          "直前のやり取りが残った状態で続きます。",
          "利用できる場所を増やしてもテストの文脈は消えません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-test-bot"
      },
      {
        "number": 119,
        "category": "Copilot Studio",
        "prompt": "Copilot Studioで、公開サイトのうち製品マニュアル配下だけを知識源にします。マニュアルは shop.example/manual/、採用情報は shop.example/jobs/ にあります。公開Webサイトの登録先は？",
        "choices": [
          "https://shop.example/",
          "https://shop.example/jobs/",
          "https://shop.example/manual/model-a/",
          "https://shop.example/manual/"
        ],
        "correct": 3,
        "reasons": [
          "サイトの最上位を指定すると採用情報も対象になり得ます。",
          "採用情報の側を指定しています。",
          "機種Aだけに狭めるとほかの機種が対象外になります。",
          "マニュアルの配下を対象にし、別の階層の採用情報を含めません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-add-public-website"
      },
      {
        "number": 120,
        "category": "Copilot Studio",
        "prompt": "予約と返品の二つのトピックで、同じ連絡先確認を使います。Copilot Studioで確認手順を一か所にまとめ、終了後は元の会話に戻すには？",
        "choices": [
          "確認後にすべてのトピックを終了する",
          "確認の直前で会話全体を終了する",
          "共通トピックにリダイレクトし、確認後はそのトピックだけを終了する",
          "両トピックに同じ質問をコピーする"
        ],
        "correct": 2,
        "reasons": [
          "呼び出し元も終了するので元の処理を続けられません。",
          "連絡先の確認まで進めません。",
          "共通処理が終わると呼び出し元の続きに戻れます。",
          "直すたびに両方を更新する必要があります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-create-edit-topics"
      },
      {
        "number": 121,
        "category": "Copilot Studio",
        "prompt": "Copilot Studioで会話の途中離脱が増えました。閲覧権限のある担当者が、どんな言い回しの直後に利用者が諦めたか調べたい。集計値に加えて何を見ますか？",
        "choices": [
          "対象セッションの会話記録",
          "公開先チャネルの一覧",
          "エージェントのアイコン設定",
          "利用者総数の推移"
        ],
        "correct": 0,
        "reasons": [
          "発話と応答の順序から離脱直前のやり取りを確認できます。",
          "どこで利用できるかは分かりますが、会話の内容は分かりません。",
          "外観の設定にやり取りは残りません。",
          "人数の変化だけでは具体的な表現を特定できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/microsoft-copilot-studio/analytics-sessions-transcripts"
      },
      {
        "number": 122,
        "category": "ビジネス価値",
        "prompt": "問い合わせがTeamsに届いたら既存の業務サービスに記録したい。両方に目的を満たす既製コネクタがあります。個別にAPI呼び出しを書く場合と比べた導入上の利点は？",
        "choices": [
          "サービスの利用権限を自動で取得できる",
          "異なるサービスの項目がすべて自動で対応する",
          "元のサービスが停止していても必ずその場で登録できる",
          "用意されたトリガーとアクションを組み合わせて実装の手間を減らせる"
        ],
        "correct": 3,
        "reasons": [
          "接続先で必要な権限は引き続き必要です。",
          "どの値をどの項目に渡すかは業務に合わせて指定します。",
          "登録先が停止していれば書き込みが失敗する場合があります。",
          "接続先の操作が部品として提供されるため、通信処理を一から書く範囲を減らせます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/connectors/overview"
      }
    ]
  }
};
