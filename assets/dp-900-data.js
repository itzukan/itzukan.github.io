window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "データの基本概念",
        "prompt": "注文ごとに商品一覧が入れ子になり、ギフト注文にだけ包装方法の項目があるJSONを保存する。この表現に最も近いデータの分類は？",
        "choices": [
          "非構造化データ",
          "半構造化データ",
          "固定の列を持つ表形式データ"
        ],
        "correct": 1,
        "reasons": [
          "写真の画素や録音のように、項目と値の規則が前提になっていないデータが例です。",
          "キーと値の構造はありますが、注文ごとに項目や入れ子の数を変えられます。",
          "すべての注文を同じ列の並びだけで表す前提ではありません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 2,
        "category": "データの基本概念",
        "prompt": "劇場の予約で、空席を1席減らす処理と予約の記録を必ず一緒に成功させたい。片方が失敗したら両方を取り消す性質は？",
        "choices": [
          "原子性",
          "永続性",
          "分離性"
        ],
        "correct": 0,
        "reasons": [
          "一連の変更を一つの単位として扱い、全部を確定するか、全部を取り消します。",
          "確定した予約が障害後も残る性質です。途中の一部だけを反映しない要件とは異なります。",
          "複数の取引が同時に進むときに互いの変更がどう見えるかに関係します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 3,
        "category": "データの基本概念",
        "prompt": "店舗の業務のうち、頻繁に少数レコードを更新するオンライン取引処理（OLTP）の代表例は？",
        "choices": [
          "過去5年間の月別売上を比較する",
          "全店舗の購入傾向から顧客層を分類する",
          "レジで会計のたびに売上と在庫を更新する"
        ],
        "correct": 2,
        "reasons": [
          "多数のデータを期間ごとに集約する分析です。",
          "まとめて傾向を調べる作業です。個々の販売を記録する処理ではありません。",
          "1回の取引に関係する少量の記録を、取引ごとに正しく更新する処理です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 4,
        "category": "データの基本概念",
        "prompt": "毎朝、店舗ごとに異なる形式の売上ファイルを取り込み、商品コードをそろえて分析用の表に届ける仕組みを構築する。主に担当する職種は？",
        "choices": [
          "データアナリスト",
          "データエンジニア",
          "データベース管理者"
        ],
        "correct": 1,
        "reasons": [
          "整備済みのデータから売上傾向を読み取り、レポートなどで伝える役割が中心です。",
          "収集、変換、保存をつなぐデータパイプラインを構築し、運用します。",
          "データベースの可用性、バックアップ、性能管理などに責任を持つ役割です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 5,
        "category": "データの基本概念",
        "prompt": "通販会社が、出荷日の遅れが目立つ地域を過去の実績から特定した。次に「なぜ遅れたか」を調べる分析は？",
        "choices": [
          "予測的分析",
          "記述的分析",
          "診断的分析"
        ],
        "correct": 2,
        "reasons": [
          "将来どの注文が遅れそうかを見積もる分析です。",
          "どこでどれだけ遅れたかなど、起きた事実の整理が中心です。",
          "倉庫別の処理時間や配送経路を比較するなど、結果の原因を掘り下げます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 6,
        "category": "リレーショナルデータ",
        "prompt": "同じ顧客が何度も注文する。注文表に存在しない顧客IDが登録されるのを防ぐため、顧客表の主キーを参照させたい。何を設定するか？",
        "choices": [
          "外部キー制約",
          "注文表の顧客IDだけに一意制約",
          "顧客ID列の既定値"
        ],
        "correct": 0,
        "reasons": [
          "別の表に対応する値があるかを検査できます。同じ顧客の複数注文も記録できます。",
          "同じ顧客の2件目の注文ができなくなり、顧客表との対応も確認できません。",
          "省略時の値を補う仕組みで、入力したIDが有効かは確認しません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 7,
        "category": "リレーショナルデータ",
        "prompt": "商品名を全注文行に複写しているため、改名すると何千行も更新が必要だ。過去の注文も常に現在の商品名で表示する場合、重複を減らす設計は？",
        "choices": [
          "商品名で注文行を並べ替える",
          "商品表に名称を一度保存し、注文行には商品IDを持たせる",
          "注文表に名称の予備列を作る"
        ],
        "correct": 1,
        "reasons": [
          "並びが変わるだけで、同じ名称を持つ行数は変わりません。",
          "商品IDを使って結合すれば、名称の変更は商品表の更新だけで済みます。",
          "同じ情報を保存する場所が増え、更新漏れの原因になります。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 8,
        "category": "リレーショナルデータ",
        "prompt": "売上表から店舗ごとの合計金額を求める。SUMで金額を合計するとき、店舗IDが同じ行をまとめるSQLの句は？",
        "choices": [
          "ORDER BY",
          "WHERE",
          "GROUP BY"
        ],
        "correct": 2,
        "reasons": [
          "行の並び順を決めます。並べるだけでは店舗ごとの合計になりません。",
          "集計前に対象行を絞る句です。グループを作る役割ではありません。",
          "店舗IDごとにグループを作り、その単位でSUMを計算できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 9,
        "category": "リレーショナルデータ",
        "prompt": "問い合わせのたびに同じ結合条件を書く手間を省きたい。通常のSELECT文の定義を保存し、利用時に表のように参照するオブジェクトは？",
        "choices": [
          "ビュー",
          "インデックス",
          "主キー"
        ],
        "correct": 0,
        "reasons": [
          "名前を付けた問い合わせを表のように参照できます。通常のビューでは結果の複製は不要です。",
          "検索を助ける構造です。複数の表を結合する問い合わせ自体は定義しません。",
          "各行を識別するものです。検索結果の列構成は指定しません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 10,
        "category": "非リレーショナルデータ",
        "prompt": "設備の記録をAzure Table Storageに保存する。工場IDをPartitionKeyにし、同じ工場内では重ならない記録IDをRowKeyにする。1件を一意に指定する情報は？",
        "choices": [
          "工場IDだけ",
          "記録IDだけ",
          "工場IDと記録IDの組合せ"
        ],
        "correct": 2,
        "reasons": [
          "同じ工場の複数の記録が該当します。",
          "別の工場で同じ記録IDが使われる可能性があります。",
          "一つのテーブルではPartitionKeyとRowKeyの組でエンティティを識別します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 11,
        "category": "非リレーショナルデータ",
        "prompt": "商品によって仕様項目の数が異なる。商品ごとのJSON文書をそのまま扱い、項目を条件に検索したい。Azure Cosmos DBで文書を直接扱うネイティブのAPIは？",
        "choices": [
          "Azure Cosmos DB for NoSQL",
          "Azure Cosmos DB for Apache Gremlin",
          "Azure Cosmos DB for Table"
        ],
        "correct": 0,
        "reasons": [
          "JSON項目を条件に検索でき、商品によって異なる構造を持たせられます。",
          "頂点と辺で関係を表すグラフの探索に適しています。",
          "キーを中心にエンティティを管理するTable互換のAPIです。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 12,
        "category": "非リレーショナルデータ",
        "prompt": "追加される監視映像をファイル単位で保存し、WebアプリからURLで取得したい。共有ドライブへのマウントは不要だ。オブジェクトストレージはどれか？",
        "choices": [
          "Azure Table Storage",
          "Azure Blob Storage",
          "Azure SQL Database"
        ],
        "correct": 1,
        "reasons": [
          "キーとプロパティを持つエンティティ向けです。大きな映像ファイルの保存には向きません。",
          "映像などの非構造化データをオブジェクトとして保存し、HTTP経由で取得できます。",
          "リレーショナルデータベースであり、オブジェクトストレージではありません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 13,
        "category": "分析ワークロード",
        "prompt": "配送トラックから数秒おきに届く温度データを使い、基準を超えたらその場で通知したい。処理方式は？",
        "choices": [
          "毎晩1日分のファイルをまとめて集計する",
          "月次レポートに最高温度を載せる",
          "ストリーム処理で到着したイベントを順次評価する"
        ],
        "correct": 2,
        "reasons": [
          "翌日まで判定が遅れる可能性があります。",
          "振り返りには使えますが、配送中に対応できません。",
          "データが届くたびに条件を評価できるため、短い遅延で通知できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 14,
        "category": "分析ワークロード",
        "prompt": "各支店の売上データを変換せずに分析基盤へ読み込み、保存先の計算能力を使って形式を統一する。処理の順番を表すものは？",
        "choices": [
          "ETL",
          "ELT",
          "OLTP"
        ],
        "correct": 1,
        "reasons": [
          "抽出してから変換し、最後に読み込みます。今回は変換より先に読み込んでいます。",
          "抽出、読み込み、変換の順です。保存先で加工する構成に合います。",
          "日常の取引処理の種類を表します。取り込みと変換の順番を示す用語ではありません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 15,
        "category": "分析ワークロード",
        "prompt": "Power BIで売上明細を中心に、商品、店舗、日付の表をつなぐ。数量や金額を取引単位で記録する表の役割は？",
        "choices": [
          "ファクトテーブル",
          "ディメンションテーブル",
          "カレンダーテーブル"
        ],
        "correct": 0,
        "reasons": [
          "分析対象の出来事と、集計したい数値や各分類へのキーを持ちます。",
          "店舗名や商品分類など、集計の切り口を説明する表です。",
          "日付、月、曜日など時間に関する切り口を持ちます。売上明細そのものは記録しません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 16,
        "category": "分析ワークロード",
        "prompt": "Power BIで、店舗ごとの広告費と売上の関係を調べたい。1店舗を1点として二つの数値の関係や外れた店舗を見やすくするグラフは？",
        "choices": [
          "円グラフ",
          "積み上げ棒グラフ",
          "散布図"
        ],
        "correct": 2,
        "reasons": [
          "合計に対する構成比を見るのに向きます。二つの数値の組は表しにくくなります。",
          "合計と内訳の比較が主な用途です。異なる二つの指標の関係は追いづらくなります。",
          "横軸を広告費、縦軸を売上にすると、各店舗の位置から傾向や外れ値を読み取れます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 17,
        "category": "リレーショナルデータ",
        "prompt": "店舗のSQL ServerをAzureに移す。OSの保守は任せたいが、SQL Server Agentの既存ジョブは引き続き使いたい。どれが合うか？",
        "choices": [
          "Azure SQL Databaseの単一データベース",
          "Azure SQL Managed Instance",
          "Azure仮想マシン上のSQL Server"
        ],
        "correct": 1,
        "reasons": [
          "定期処理にはElastic Jobsなどを使えますが、SQL Server Agentは組み込まれていません。",
          "OSの保守をサービス側に任せながら、対応するSQL Server Agentのジョブを実行できます。",
          "Agentを使えますが、ゲストOSの管理責任は利用者に残ります。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 18,
        "category": "非リレーショナルデータ",
        "prompt": "複数のWindows端末から、既存の経理ソフトで同じ共有フォルダーを使いたい。SMB接続に対応するマネージドサービスは？",
        "choices": [
          "Azure Files",
          "Azure Table Storage",
          "Azure Queue Storage"
        ],
        "correct": 0,
        "reasons": [
          "SMB共有をネットワークドライブとして割り当てられます。",
          "キーで行を取得するサービスで、共有フォルダーを提供しません。",
          "処理待ちのメッセージをやり取りする用途です。ファイルを共有できません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 19,
        "category": "非リレーショナルデータ",
        "prompt": "世界各地に読者がいる記事アプリでAzure Cosmos DBを使う。遠い地域への通信時間を減らすため、読者の近くから同じ記事を読みたい。どの機能を使うか？",
        "choices": [
          "項目の有効期限（TTL）",
          "変更フィード",
          "複数リージョンへのデータの複製"
        ],
        "correct": 2,
        "reasons": [
          "古い記事を自動削除できますが、読み取る地域は増えません。",
          "記事の更新を順に取得できます。別の地域に読み取り先を用意する機能ではありません。",
          "読者の近くにも複製を置き、アプリが近いリージョンを優先して読み取れるようにします。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 20,
        "category": "分析ワークロード",
        "prompt": "日々の売上をPower BIで比較する。店舗を一つ選ぶと、同じページの折れ線グラフと商品別の表を両方ともその店舗に絞りたい。ページ上に何を置くか？",
        "choices": [
          "店舗を選べるスライサー",
          "店舗数を示すカード",
          "店舗名を示すテキストボックス"
        ],
        "correct": 0,
        "reasons": [
          "選択した店舗で、連動する複数の表示をまとめて絞れます。",
          "集計値の表示が目的で、店舗を選ぶ一覧にはなりません。",
          "説明を記載できますが、データの絞り込み条件を変更できません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      }
    ]
  }
};
