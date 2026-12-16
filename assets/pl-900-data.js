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
      }
    ]
  }
};
