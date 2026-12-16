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
      },
      {
        "number": 21,
        "category": "データの基本概念",
        "prompt": "店舗の売上記録は100列ある。分析では日付と金額の2列だけを何度も集計する。必要な列を選んで読み込める列指向のファイル形式は？",
        "choices": [
          "CSV",
          "JSON Lines",
          "Apache Parquet"
        ],
        "correct": 2,
        "reasons": [
          "1行に各列の値を区切って並べます。列ごとの保存形式ではありません。",
          "1行ずつ独立したJSONの値として記録します。列単位にはまとめません。",
          "列ごとに値をまとめて保存するため、対応する分析ツールは日付と金額だけを読み込めます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 22,
        "category": "リレーショナルデータ",
        "prompt": "配送先の変更依頼が届いた。既存の注文1件の住所だけを書き換えたい。注文番号が主キーのとき、適切なSQL操作は？",
        "choices": [
          "UPDATEで注文番号をWHEREに指定する",
          "INSERTで同じ注文番号の行を追加する",
          "UPDATEでWHEREを省略する"
        ],
        "correct": 0,
        "reasons": [
          "主キーに一致する行に限定し、SETで住所を変更できます。",
          "同じ主キーをもう一度登録すると一意性の制約に違反します。",
          "絞り込まないと他の注文の住所まで変更されます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 23,
        "category": "リレーショナルデータ",
        "prompt": "図書館で蔵書番号を検索するたびに全行を調べている。蔵書番号での完全一致検索を速くするため、書き込み時の追加負担を許容して作るものは？",
        "choices": [
          "貸出状況を集計するビュー",
          "蔵書番号のインデックス",
          "登録日時の既定値制約"
        ],
        "correct": 1,
        "reasons": [
          "貸出状況をまとめても、蔵書番号から該当行を探す手掛かりにはなりません。",
          "番号を手掛かりに行を探せます。蔵書を追加するときには索引の更新も必要です。",
          "日時を指定しなかったときの値を決める仕組みです。検索経路は変わりません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 24,
        "category": "データの基本概念",
        "prompt": "月末の売上レポートは毎日更新される。責任者が「次の月末に何個売れそうか」と尋ねた。過去の売上と季節性から数量を見積もる分析は？",
        "choices": [
          "記述的分析",
          "予測的分析",
          "処方的分析"
        ],
        "correct": 1,
        "reasons": [
          "これまでに何個売れたかを集計します。",
          "過去の傾向を使って将来の販売数を見積もります。",
          "発注量をいくつにすべきかなど、取るべき行動を提案します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 25,
        "category": "データの基本概念",
        "prompt": "新しい店舗システムの運用で、データベースのバックアップ方針を定め、障害に備えて復元を試す。中心となる担当は？",
        "choices": [
          "データアナリスト",
          "データサイエンティスト",
          "データベース管理者"
        ],
        "correct": 2,
        "reasons": [
          "売上の傾向を読み取り、業務判断に役立つレポートを作ります。",
          "需要予測などの統計モデルを構築し評価します。",
          "データベースを安全に運用し、障害時に復元できることを確認します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 26,
        "category": "リレーショナルデータ",
        "prompt": "PostgreSQL用に書かれた予約システムを移す。データベースエンジンを変えず、OSとエンジンの更新管理をAzureに任せたい。どれを選ぶか？",
        "choices": [
          "Azure Database for PostgreSQL フレキシブル サーバー",
          "Azure SQL Managed Instance",
          "Azure仮想マシンに自分で導入したPostgreSQL"
        ],
        "correct": 0,
        "reasons": [
          "PostgreSQLをマネージドサービスとして利用でき、更新作業の負担を減らせます。",
          "SQL Server系のエンジンを使うため、PostgreSQLのまま移す条件を満たしません。",
          "エンジンは同じですが、OSやデータベースの保守を自分たちで担います。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 27,
        "category": "非リレーショナルデータ",
        "prompt": "駅と駅を路線でつなぎ、途中にある乗換駅をたどるアプリを作る。頂点と辺を直接扱うAzure Cosmos DBのAPIは？",
        "choices": [
          "Table",
          "Gremlin",
          "Cassandra"
        ],
        "correct": 1,
        "reasons": [
          "キーでエンティティを調べる形式です。路線を辺としてたどる専用APIではありません。",
          "駅を頂点、駅間の路線を辺とするグラフをたどれます。",
          "ワイドカラム形式で行を扱います。グラフをたどるためのAPIとは異なります。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 28,
        "category": "非リレーショナルデータ",
        "prompt": "年に一度しか取り出さない画像をAzure Blob Storageに保存する。読み出しまで数時間かかってもよい。取り出し料金を除き、同じ冗長性で保存単価を最も抑える層は？",
        "choices": [
          "ホット",
          "クール",
          "アーカイブ"
        ],
        "correct": 2,
        "reasons": [
          "頻繁にアクセスする場合に向き、保存単価は高めです。",
          "アクセスが少なくてもすぐ読めるオンライン層です。さらに保存単価の低い層があります。",
          "保存単価の低いオフライン層です。読み出し前にオンライン層に戻す時間と費用を見込みます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 29,
        "category": "分析ワークロード",
        "prompt": "毎晩閉店後に、その日確定した全店舗の伝票をまとめて読み込み、翌朝までに日報を作る。この処理方式は？",
        "choices": [
          "ストリーム処理",
          "バッチ処理",
          "対話型のクエリ処理"
        ],
        "correct": 1,
        "reasons": [
          "伝票が届くたびに連続して扱う場合に適します。",
          "締め時刻で対象を区切り、まとめて処理する日報に合います。",
          "利用者の操作に応じ、その場で結果を返す用途に向きます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 30,
        "category": "分析ワークロード",
        "prompt": "展示会の入場記録を流し込み、直近5分の入場者数をSQLに似たクエリで継続的に集計する。Azureのどのサービスがこの処理を直接担えるか？",
        "choices": [
          "Azure Stream Analytics",
          "Azure Event Hubs",
          "Azure Files"
        ],
        "correct": 0,
        "reasons": [
          "イベントを時間の窓に区切り、流れ続けるデータを集計できます。",
          "大量のイベントを取り込み、処理側へ渡します。受け取っただけで時間別集計は行いません。",
          "ファイル共有を提供します。流れるイベントに集計クエリを実行するサービスではありません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 31,
        "category": "分析ワークロード",
        "prompt": "売上分析用のモデルで、店舗表には各店舗が1行ずつ、明細表には同じ店舗の売上が何行もある。店舗IDで結ぶとき、店舗表から明細表を見た関係は？",
        "choices": [
          "1対1",
          "多対多",
          "1対多"
        ],
        "correct": 2,
        "reasons": [
          "1店舗に複数の明細があるため、両側が一意にはなりません。",
          "店舗表では店舗IDが重複しないため、両側に同じIDが繰り返される関係ではありません。",
          "店舗側の1行に、同じ店舗IDを持つ複数の明細が対応します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 32,
        "category": "データの基本概念",
        "prompt": "博物館で資料の写真と、撮影日や展示室を記録した表を管理する。表や付随情報を除いた写真そのものの画素内容はどう分類するか？",
        "choices": [
          "構造化データ",
          "非構造化データ",
          "半構造化データ"
        ],
        "correct": 1,
        "reasons": [
          "撮影日や展示室を決まった列に並べた表が該当します。",
          "写真に写る内容は、商品表のように決まった業務項目の値には分類されていません。",
          "項目の組合せを変えられるJSONなどが例です。画像に添えた項目ではなく写真本体が対象です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 33,
        "category": "データの基本概念",
        "prompt": "倉庫で商品コードと個数を2列のCSVにする。商品コードにカンマが含まれる場合、カンマ区切り・二重引用符対応の形式で元の値を保つには？",
        "choices": [
          "コード内のカンマを削除する",
          "コード全体を二重引用符で囲む",
          "そのまま引用符なしで書く"
        ],
        "correct": 1,
        "reasons": [
          "列はずれを防げても商品コードが変わります。",
          "囲んだ範囲のカンマを値の一部として扱えるため、個数は2列目に残ります。",
          "コード内のカンマも区切りとして読まれ、列が増えます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 34,
        "category": "リレーショナルデータ",
        "prompt": "貸出管理の表に返却予定日の列を追加する。既存の行を残したまま表の構造を変えるSQLは？",
        "choices": [
          "UPDATE",
          "INSERT",
          "ALTER TABLEで列を追加する"
        ],
        "correct": 2,
        "reasons": [
          "既存の列の値を更新する操作です。",
          "行を追加します。列は増えません。",
          "表の定義を変更できます。既存行を残すには、例えば空の値を許す列を追加します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 35,
        "category": "分析ワークロード",
        "prompt": "毎日届くセンサーの生データを加工前の形式のまま大量に保存し、分析時に読み方を決めたい。階層型のディレクトリも必要だ。どの保存先が適しているか？",
        "choices": [
          "Azure Data Lake Storage Gen2",
          "Power BIのレポート",
          "Azure SQL Databaseのビュー"
        ],
        "correct": 0,
        "reasons": [
          "階層構造を使って多様なファイルを保存し、後から分析できます。",
          "分析結果を見せる画面で、生ファイルを階層別に蓄積する場所ではありません。",
          "表などを参照するクエリ定義です。生ファイル用のディレクトリは提供しません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 36,
        "category": "非リレーショナルデータ",
        "prompt": "監視機器がログを1行ずつ末尾に書き足す。すでに書いた部分を更新しない前提で、末尾への追加に最適化されたBLOBは？",
        "choices": [
          "ページBLOB",
          "ブロックBLOB",
          "追加BLOB"
        ],
        "correct": 2,
        "reasons": [
          "仮想ディスクなど、指定位置の読み書きに向きます。",
          "一般的なファイルの保存に適します。ブロックの一覧を管理して内容を確定する方式です。",
          "新しいブロックを末尾に加える用途に向き、継続的なログの記録に合います。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 37,
        "category": "非リレーショナルデータ",
        "prompt": "Azure Cosmos DBで顧客IDだけをパーティションキーにした。顧客Pの注文1と注文2は商品も注文日も異なる。この2件に必ず共通するものは？",
        "choices": [
          "論理パーティション",
          "項目のid",
          "項目の更新時刻"
        ],
        "correct": 0,
        "reasons": [
          "同じパーティションキーの値を持つ項目が一つの論理パーティションになります。",
          "同じ論理パーティション内で別々の項目を表すには、idを区別する必要があります。",
          "注文ごとに更新できるので、更新時刻の一致は保証されません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 38,
        "category": "非リレーショナルデータ",
        "prompt": "古い写真をオンラインですぐ読める状態に残す。利用者が毎回操作せず、最終更新から90日たったブロックBLOBをホット層からクール層へ移すには？",
        "choices": [
          "コンテナーの一覧を出力する",
          "ライフサイクル管理の規則を作る",
          "ストレージの冗長性を変更する"
        ],
        "correct": 1,
        "reasons": [
          "保存状況の把握はできますが、アクセス層は変わりません。",
          "最終更新からの日数などを条件に、対象のBLOBを別のアクセス層へ自動で移せます。",
          "複製の配置を決める設定です。経過日数による層の移動は行いません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 39,
        "category": "分析ワークロード",
        "prompt": "配達1万件の平均金額をPower BIで表示する。地域や月を選び直すたび、その条件に合う明細の合計金額を件数で割り直したい。どこに計算を定義するか？",
        "choices": [
          "更新時に全期間の平均を保存する計算列",
          "レポートのタイトル用の固定画像",
          "フィルターに応じて評価されるメジャー"
        ],
        "correct": 2,
        "reasons": [
          "更新時の値は、レポートで地域を選ぶたびには計算し直されません。",
          "絞り込みに連動して画像内の数値は変わりません。",
          "表示時の地域や月に合う明細を対象に、分子と分母を計算できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 40,
        "category": "分析ワークロード",
        "prompt": "Power BIで複数ページに分かれた地域別売上レポートを作成した。上司は別の在庫レポートのグラフも含め、主要な値だけを1画面で見たい。Power BIサービスで何を作るか？",
        "choices": [
          "売上の元データを保管するフォルダー",
          "複数のレポートからタイルを集めたダッシュボード",
          "売上レポート内の新しい並べ替え順"
        ],
        "correct": 1,
        "reasons": [
          "ファイルをまとめても、複数のグラフを一つの画面で確認できません。",
          "異なるレポートの主要な図を、1ページの画面にまとめられます。",
          "グラフの順序は変えられますが、在庫レポートのグラフは取り込めません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 41,
        "category": "分析ワークロード",
        "prompt": "全店舗の売上合計を毎月集計し、過去5年間の推移を1本の線で示したい。時間の間隔や増減を読み取るのに最も向く図は？",
        "choices": [
          "横軸を年月にした折れ線グラフ",
          "月ごとに面積を分ける円グラフ",
          "店舗の所在地を示す地図"
        ],
        "correct": 0,
        "reasons": [
          "時系列に沿って点を結ぶと、季節による変化や長期傾向を追えます。",
          "全体への構成比を示すのに向きます。60か月の順序や増減を追うには不向きです。",
          "地理的な偏りを示す図です。月の順番が軸に表れません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 42,
        "category": "リレーショナルデータ",
        "prompt": "受注表の状態は配送済みと配送待ちの2種類。元の行を残し、配送済みの行だけを集計対象から外して一覧表示したい。データを変更しない方法は？",
        "choices": [
          "DELETEで配送済みの行を削除する",
          "SELECTのWHERE句で配送待ちの行を抽出する",
          "UPDATEで配送済みの注文金額を0にする"
        ],
        "correct": 1,
        "reasons": [
          "元の受注記録が消えてしまいます。",
          "状態が配送済みと配送待ちの2種類なら、待ちの行だけを表示して元の行を残せます。",
          "元の金額が書き換わり、対象外にしたい行自体も残ります。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 43,
        "category": "リレーショナルデータ",
        "prompt": "従業員表に部署IDだけがあり、部署表に部署IDと部署名がある。全従業員に対応する部署が必ず1件あるとき、氏名と部署名を横に並べたい。使うSQL操作は？",
        "choices": [
          "部署IDでINNER JOINする",
          "氏名の一覧と部署名の一覧をUNIONする",
          "従業員表を部署IDでORDER BYする"
        ],
        "correct": 0,
        "reasons": [
          "両表から同じ部署IDを持つ行を結び、氏名と部署名を同じ行に出せます。",
          "二つの結果が縦にまとめられ、誰がどの部署かは対応しません。",
          "並び順を変えても、別の表にある部署名は取得できません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 44,
        "category": "データの基本概念",
        "prompt": "店舗が扱う商品一覧の列を、商品コード、商品名、価格の順で定めた。商品コードは文字列、価格は整数とする。このようにデータの構造や型を定めたものは？",
        "choices": [
          "レコード",
          "バックアップ",
          "スキーマ"
        ],
        "correct": 2,
        "reasons": [
          "実際の商品1件に対応する値のまとまりです。",
          "障害時などに復元するために保存したコピーです。",
          "列の構成や型など、どのような形でデータを保持するかを定義します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 45,
        "category": "データの基本概念",
        "prompt": "レジの販売処理が遅くなるのを避けたい。全店の5年分の売上を商品別・曜日別に何度も集計する。前夜までの記録でよい場合、どの構成が適切か？",
        "choices": [
          "夜間に明細を分析用のデータウェアハウスに取り込み、そこで集計する",
          "レジの本番表で日中に毎回全履歴を読み直す",
          "当日の売上だけを別の表に移して集計する"
        ],
        "correct": 0,
        "reasons": [
          "レジの更新処理と大量の集計を別の環境で実行できます。集計に使う時点も要件に合います。",
          "大量の読み取りが本番処理と同じ資源を使い、競合するおそれがあります。",
          "負荷を分けても、過去5年分の比較ができません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 46,
        "category": "データの基本概念",
        "prompt": "商品カタログのXMLファイルでは、商品ごとに色やサイズを子要素として記録し、商品によってタグの数が異なる。構造の特徴は？",
        "choices": [
          "項目がなく画像のように扱うしかない",
          "全商品を必ず同数の列で保持する",
          "タグで階層や繰り返しを表せる"
        ],
        "correct": 2,
        "reasons": [
          "タグを使って商品ごとの項目と値を区別できます。",
          "子要素を繰り返せるので、固定列の表と同じ制約はありません。",
          "親子関係を持つ要素で表すため、商品ごとに色やサイズの個数を変えられます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 47,
        "category": "データの基本概念",
        "prompt": "オンライン注文の確定処理が正常にコミットされた直後に、データベースサーバーが停止した。復旧時にも確定済みの注文が失われないという性質は？",
        "choices": [
          "分離性",
          "永続性",
          "原子性"
        ],
        "correct": 1,
        "reasons": [
          "複数の取引が同時に進むとき、互いの処理がどう見えるかに関係します。",
          "コミット済みの変更が障害を経ても保持される性質です。",
          "一まとまりの処理をすべて反映するか、すべて取り消すかという性質です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 48,
        "category": "データの基本概念",
        "prompt": "会員データから退会が増えた時期とプランを調べ、経営会議のためにPower BIで傾向を可視化する。主な担当は？",
        "choices": [
          "データアナリスト",
          "データベース管理者",
          "データエンジニア"
        ],
        "correct": 0,
        "reasons": [
          "事業上の疑問に合わせて数値を分析し、レポートにまとめます。",
          "データベースの可用性やバックアップなどの運用を主に担当します。",
          "各システムから分析基盤へデータを運ぶ処理の設計や保守を主に担当します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 49,
        "category": "リレーショナルデータ",
        "prompt": "配送表に3件の伝票がある。受取時刻の列は2件が入力済み、残り1件がNULLだ。SQLでCOUNT(*)とCOUNT(受取時刻)を実行した結果は順にいくつか？",
        "choices": [
          "2件と2件",
          "3件と3件",
          "3件と2件"
        ],
        "correct": 2,
        "reasons": [
          "COUNT(*)は受取時刻が未入力の行も数えます。",
          "列を指定したCOUNTは、その列がNULLの行を数えません。",
          "全行は3件です。そのうち受取時刻がNULLでない行は2件です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 50,
        "category": "リレーショナルデータ",
        "prompt": "店舗の売上を店舗IDでグループ化し、売上合計が10万円以上になった店舗だけを表示する。SUM(金額)の結果に条件を付ける句は？",
        "choices": [
          "WHERE",
          "HAVING",
          "ORDER BY"
        ],
        "correct": 1,
        "reasons": [
          "グループ化する前に個々の行を絞り込む句です。",
          "グループ化した後の集計値に条件を付けられます。",
          "結果を並べ替えます。合計が小さい店舗を除く処理ではありません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 51,
        "category": "リレーショナルデータ",
        "prompt": "商品ごとに在庫数を持つ表で、登録時と更新時に負の値を拒否したい。数量は整数でNULLは許可しないと決まっている。何を追加するか？",
        "choices": [
          "在庫数が0以上というCHECK制約",
          "在庫数の既定値を0にする設定",
          "在庫数へのUNIQUE制約"
        ],
        "correct": 0,
        "reasons": [
          "値が条件に合わない操作をデータベースで拒否できます。",
          "値の指定がなければ0になりますが、負の値を明示した操作は防げません。",
          "重複を防ぐ制約です。同じ在庫数の商品が複数ある場合も拒否されてしまいます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 52,
        "category": "非リレーショナルデータ",
        "prompt": "既存のアプリはMongoDBのドライバーを使って文書を読み書きしている。移行時に使っている操作の互換性を確認する前提で、Azure Cosmos DBのどのAPIを最初に調べるか？",
        "choices": [
          "Apache Cassandra用API",
          "Gremlin用API",
          "MongoDB用API"
        ],
        "correct": 2,
        "reasons": [
          "Cassandraのクライアントを使うワイドカラム型の処理に対応します。",
          "頂点や辺をたどるグラフ操作を扱います。",
          "MongoDBのプロトコルに対応しています。利用中のバージョンや機能が対応範囲かも確認します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 53,
        "category": "分析ワークロード",
        "prompt": "工場の装置から届く大量のログを分散処理したい。既存のApache Sparkの処理とノートブックを活用し、Azure上で共同編集しながら実行する。どれが該当するか？",
        "choices": [
          "Azure Database for MySQL",
          "Azure Databricks",
          "Azure Event Hubs"
        ],
        "correct": 1,
        "reasons": [
          "リレーショナルデータベースを運用するサービスです。Sparkの実行環境は提供しません。",
          "Sparkを使った分散処理や共同で利用するノートブックを扱えます。",
          "イベントを受け付けて処理側へ届けます。ノートブックで分散計算を行うサービスではありません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 54,
        "category": "分析ワークロード",
        "prompt": "営業部がPower BI、分析部がデータウェアハウス、開発部がデータ統合を利用する。これらをOneLakeを中心に一つのSaaS環境で使いたい。どの製品を選ぶか？",
        "choices": [
          "Microsoft Fabric",
          "Azure Blob Storage",
          "Azure SQL Managed Instance"
        ],
        "correct": 0,
        "reasons": [
          "共通のOneLake上でデータ統合、ウェアハウス、Power BIなどを利用できます。",
          "オブジェクト保存のサービスです。単独でレポート作成やウェアハウスまで提供しません。",
          "SQL Serverとの互換性を重視するデータベースで、OneLake上の分析製品群ではありません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 55,
        "category": "分析ワークロード",
        "prompt": "注文は追加されるだけで、注文IDは登録順に増える。毎晩の取り込み中は新規注文がない。転送量を減らし、追加分だけを取り込むには？",
        "choices": [
          "全注文を毎朝コピーし、転送した後で重複を除く",
          "各日の最後の注文1件だけを取り込む",
          "前回取り込みに成功した最大IDを記録し、それを超える行を読み込む"
        ],
        "correct": 2,
        "reasons": [
          "不要な行も送るため転送量は減りません。",
          "同じ日に複数あった注文の途中の分が抜けます。",
          "注文IDの増加を利用した差分取り込みです。成功したところまで記録するので、処理に失敗した分も再度対象にできます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 56,
        "category": "分析ワークロード",
        "prompt": "支店ごとに高額商品と通常商品の売上構成比を比べたい。支店間で売上総額が大きく異なる。どのグラフなら全支店を同じ長さにそろえて内訳を比べられるか？",
        "choices": [
          "売上金額をそのまま使う積み上げ横棒グラフ",
          "100%積み上げ横棒グラフ",
          "売上総額だけを示す縦棒グラフ"
        ],
        "correct": 1,
        "reasons": [
          "棒全体の長さは支店ごとの売上総額によって異なります。",
          "各支店の総額を100%にそろえ、色分けされた割合を比較できます。",
          "合計額だけでは高額商品と通常商品の比率が見えません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 57,
        "category": "データの基本概念",
        "prompt": "文房具店では1回の会計で商品1種類ごとに売上明細を1行追加する。各行には商品コード、単価、個数がある。この表の1行は何を表すか？",
        "choices": [
          "全商品の価格を決める規則",
          "個数という一つの列",
          "販売明細1件のレコード"
        ],
        "correct": 2,
        "reasons": [
          "価格の決め方ではなく、販売した商品の単価などが記録されています。",
          "個数は各行にある一つの項目です。行全体には商品コードや単価も含まれます。",
          "1件について複数の項目の値をまとめたものがレコードです。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 58,
        "category": "データの基本概念",
        "prompt": "商品名、単価、在庫数を型の決まった列に分け、同じ並びで全商品を1件ずつ保存する。この表の分類は？",
        "choices": [
          "非構造化データ",
          "構造化データ",
          "半構造化データ"
        ],
        "correct": 1,
        "reasons": [
          "録音や画像など、業務項目に分けた固定の表を前提にしないデータが代表例です。",
          "商品ごとにどの列に何の値が入るかが定義されています。",
          "JSONのように項目や階層を柔軟に持てる表現が代表例です。今回は固定の表に整理されています。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 59,
        "category": "データの基本概念",
        "prompt": "問い合わせ件数の予測まで終わった。次は人件費の上限を守り、待ち時間がなるべく短くなるよう窓口ごとの配置人数を提案する。どの分析に当たるか？",
        "choices": [
          "処方的分析",
          "記述的分析",
          "診断的分析"
        ],
        "correct": 0,
        "reasons": [
          "制約を考慮しながら、具体的に取るべき行動を提案します。",
          "先月の件数や平均待ち時間など、起きたことを集計します。",
          "待ち時間が長くなった原因を探る段階に当たります。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 60,
        "category": "データの基本概念",
        "prompt": "口座振替の処理中に、別の集計処理がまだ確定していない引き落としを読まないようにする。トランザクションのどの性質に関係するか？",
        "choices": [
          "永続性",
          "分離性",
          "原子性"
        ],
        "correct": 1,
        "reasons": [
          "確定した変更が障害後も残ることを扱います。",
          "並行する処理がどの段階の変更を参照できるかに関係します。未確定の値を読ませない分離レベルを選びます。",
          "振替全体が成功するか取り消されるかという性質です。他の処理からの見え方は分離性で扱います。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 61,
        "category": "リレーショナルデータ",
        "prompt": "同じ講座に複数の人が参加でき、同じ人が複数の講座を受けられる。同じ人の同じ講座への二重登録だけを防ぎたい。受講表の主キーはどれがよいか？",
        "choices": [
          "受講者IDだけ",
          "講座IDだけ",
          "受講者IDと講座IDの組"
        ],
        "correct": 2,
        "reasons": [
          "ある受講者が一度登録すると、別の講座に登録できなくなります。",
          "一つの講座に二人目が登録できなくなります。",
          "同じ組の重複だけが拒否されます。各IDが別の組で使われることは妨げません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 62,
        "category": "リレーショナルデータ",
        "prompt": "会員表には田中さんと林さんが1行ずついる。注文表には田中さんの注文が2件だけある。会員表から会員IDで注文表にLEFT JOINした。集約せずそのまま表示すると何行になるか？",
        "choices": [
          "3行",
          "2行",
          "1行"
        ],
        "correct": 0,
        "reasons": [
          "田中さんは注文に対応して2行、林さんも注文側の列がNULLの状態で1行残ります。",
          "注文と一致した行だけを数えた値です。左側にある林さんの行も残ります。",
          "注文のない会員だけを選ぶ条件は指定していません。田中さんの2件も表示されます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 63,
        "category": "リレーショナルデータ",
        "prompt": "返品受付のたびに、同じ複数のSQL文を実行して在庫と返金記録を更新する。受付番号を引数にしてデータベース側でまとめて呼び出したい。どれを作るか？",
        "choices": [
          "通常のビュー",
          "ストアドプロシージャ",
          "インデックス"
        ],
        "correct": 1,
        "reasons": [
          "問い合わせ結果を表のように参照する定義です。複数の更新処理を引数付きで実行する役割とは違います。",
          "引数を受け取って複数の文を実行できます。更新を一括で確定するには中でトランザクションも管理します。",
          "行を検索する効率を高めます。返金などの処理手順は定義できません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 64,
        "category": "非リレーショナルデータ",
        "prompt": "利用者ごとの設定を、会員IDを手掛かりに一つの値として保存・取得する。値の中身は検索せず、別のデータとの結合もしない。アクセスの仕方を最も直接表すデータモデルは？",
        "choices": [
          "キーと値の組",
          "グラフ",
          "星型の分析モデル"
        ],
        "correct": 0,
        "reasons": [
          "一つのキーから対応する値をそのまま取得します。",
          "人同士の紹介関係など、つながりをたどる処理に向きます。",
          "明細を日付や商品などの観点で分析する構造です。会員IDによる単純な取得には不要です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 65,
        "category": "非リレーショナルデータ",
        "prompt": "Azure Storageで仮想ディスクのように、指定した位置のデータを何度も読み書きする。ランダムな位置の更新向けに設計されたBLOBの種類は？",
        "choices": [
          "追加BLOB",
          "ブロックBLOB",
          "ページBLOB"
        ],
        "correct": 2,
        "reasons": [
          "末尾へ順に追記するための形式です。すでに書いた位置を更新する条件に合いません。",
          "ファイルやメディアの保存に向きます。ディスクのように位置を指定してページ単位で書き換える用途には別の形式が適します。",
          "範囲を指定してページ単位で読み書きできるため、仮想ディスクなどに向きます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 66,
        "category": "分析ワークロード",
        "prompt": "受注明細が1行1商品になっている。注文Aに3商品、注文Bに2商品が記録されているとき、Power BIで重複を除いて注文の件数を出すには？",
        "choices": [
          "明細の行数を数える",
          "注文IDを重複なしで数える",
          "商品ごとの数量を合計する"
        ],
        "correct": 1,
        "reasons": [
          "3行と2行で5になります。これは明細行の数です。",
          "異なる注文IDはAとBの2件です。明細の多い注文も1件として扱えます。",
          "購入された点数が求まります。注文の回数とは異なります。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 67,
        "category": "分析ワークロード",
        "prompt": "動画の視聴ログを5分ごとに区切り、各時刻を重ならない一つの区間だけに数えたい。時刻の区切り方は？",
        "choices": [
          "1分ごとに直近5分を集計する",
          "視聴が途切れてから10分で区切る",
          "開始時刻を含み終了時刻を含まない5分間を連続して並べる"
        ],
        "correct": 2,
        "reasons": [
          "前後の区間が4分重なるので、同じ視聴が何回も含まれます。",
          "利用状況に応じて区間の長さが変わり、固定の5分になりません。",
          "例えば10時05分の記録は、10時05分から始まる区間だけに入ります。このような区切りをタンブリングウィンドウと呼びます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 68,
        "category": "分析ワークロード",
        "prompt": "売上分析で「年→四半期→月」の順に、グラフから期間を掘り下げたい。日付の項目をどう準備するか？",
        "choices": [
          "年・四半期・月の順に階層を設定する",
          "売上金額に通貨記号を付ける",
          "年だけを記録して月の情報を削除する"
        ],
        "correct": 0,
        "reasons": [
          "ドリルダウンに対応するグラフで、年から四半期、さらに月へと詳細を確認できます。",
          "金額の表示形式は変わりますが、時間の粒度は切り替わりません。",
          "元の月が分からなくなり、月別の集計ができません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-900"
      },
      {
        "number": 69,
        "category": "非リレーショナルデータ",
        "prompt": "宅配アプリのAzure Cosmos DBで、配送状況を「準備中」「配達中」「完了」の3種類に分けた。大半が完了で、配送状況だけをパーティションキーにすると何が心配か？",
        "choices": [
          "伝票ごとに論理パーティションが増える",
          "完了のデータが一つの論理パーティションに集中する",
          "完了した伝票が自動で消える",
          "同じ状況の伝票を1件しか保存できない"
        ],
        "correct": 1,
        "reasons": [
          "伝票番号ではなく状況で分けているので、同じ状況ならまとまります。",
          "同じキー値は同じ論理パーティションに入るため、件数に大きな偏りが出ます。",
          "状況をキーにしても保存期限は設定されません。",
          "同じキー値でも項目のIDが異なれば複数保存できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/cosmos-db/partitioning-overview"
      },
      {
        "number": 70,
        "category": "非リレーショナルデータ",
        "prompt": "通販サイトでは通常、会員1人の注文履歴をまとめて読む。会員は数十万人で、注文量はほぼ均等。Azure Cosmos DBで、この読み方に合い、負荷も分けやすいキーは？",
        "choices": [
          "注文ごとに異なる注文ID",
          "全注文共通の店舗コード",
          "注文した月",
          "会員ID"
        ],
        "correct": 3,
        "reasons": [
          "分散はできますが、会員の履歴を集めるには複数のキーを調べます。",
          "同じ値に集中してしまい、分散できません。",
          "会員の過去の履歴が複数の月に分かれ、新規注文も当月に集中します。",
          "会員単位で履歴がまとまり、会員間にもデータを分散できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/cosmos-db/partitioning-overview"
      },
      {
        "number": 71,
        "category": "非リレーショナルデータ",
        "prompt": "Azure Cosmos DBで同じ回数だけ呼び出す二つの検索方法を比べる。処理に必要なCPUやメモリ、入出力をまとめた負荷の目安はどれか？",
        "choices": [
          "保存容量（GB）",
          "応答時間（ミリ秒）",
          "要求ユニット（RU）",
          "返された行数"
        ],
        "correct": 2,
        "reasons": [
          "保存しているデータ量で、各検索の処理量は示しません。",
          "待ち時間には通信なども含まれ、消費したリソースの合計とは異なります。",
          "読み書きや検索に必要なリソースを共通の単位で表します。",
          "同じ行数を返す検索でも、処理の複雑さは異なります。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/cosmos-db/request-units"
      },
      {
        "number": 72,
        "category": "非リレーショナルデータ",
        "prompt": "買い物かごへの追加直後、同じセッションでは自分の変更が読めればよい。他の利用者に常に最新の状態を見せる必要はない。Azure Cosmos DBでこの要件を満たす最も緩い選択肢は？",
        "choices": [
          "セッション整合性",
          "強固な整合性",
          "結果整合性",
          "一貫性のあるプレフィックス"
        ],
        "correct": 0,
        "reasons": [
          "同じセッションで自分の書き込みを読み取れる保証があります。",
          "要件を満たしますが、他の読み取りにもより強い保証を提供します。",
          "最終的にはそろいますが、追加直後に自分の変更が読める保証はありません。",
          "書き込み順の一貫性は保ちますが、直前の書き込みまで見えるとは限りません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/cosmos-db/consistency-levels"
      },
      {
        "number": 73,
        "category": "非リレーショナルデータ",
        "prompt": "Azure Cosmos DBの一時メモに、有効期限（TTL）を1時間と設定した。10時に作成し、10時40分に本文を更新した。以後更新しない場合、検索結果から外れる目安は？",
        "choices": [
          "11時",
          "10時40分",
          "11時40分",
          "12時40分"
        ],
        "correct": 2,
        "reasons": [
          "作成時から数えた時刻です。途中で更新されています。",
          "更新すると期限の起点が変わり、その場で期限切れにはなりません。",
          "TTLは最後の更新から数えるので、10時40分から1時間後です。",
          "更新時に残り時間と新しい1時間を重ねて加算する仕組みではありません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/cosmos-db/time-to-live"
      },
      {
        "number": 74,
        "category": "非リレーショナルデータ",
        "prompt": "商品の説明を変更したら検索用の索引にも反映したい。Azure Cosmos DBで、毎回全商品を読み直さずに追加や更新を順次受け取る機能は？",
        "choices": [
          "有効期限（TTL）",
          "変更フィード",
          "リージョン間の複製",
          "要求ユニット（RU）"
        ],
        "correct": 1,
        "reasons": [
          "古い項目を期限切れにする設定で、更新内容の受け渡しには使いません。",
          "追加や更新の記録を継続的に読み取って別の処理に渡せます。",
          "別地域にもデータを保持しますが、索引作成側へ変更を渡す窓口ではありません。",
          "処理で消費するリソースを示す単位です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/cosmos-db/change-feed"
      },
      {
        "number": 75,
        "category": "非リレーショナルデータ",
        "prompt": "アーカイブ層の過去映像を明日の会議で再生したい。今のうちに始めておく作業は？",
        "choices": [
          "オンライン層へ戻す処理を依頼する",
          "読み取り許可だけを再発行する",
          "映像のファイル名を一覧で確認する",
          "保存先の複製数だけを増やす"
        ],
        "correct": 0,
        "reasons": [
          "アーカイブからの復元には時間がかかります。完了後に映像を読み出せます。",
          "許可があってもオフラインの映像は直接再生できません。",
          "一覧に見えることと、本体を読めることは別です。",
          "冗長性を高めてもオンライン層への復元にはなりません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/storage/blobs/access-tiers-overview"
      },
      {
        "number": 76,
        "category": "非リレーショナルデータ",
        "prompt": "日付別フォルダーに数万ファイルを置き、処理後にフォルダー単位でまとめて名前を変える。Azure Data Lake Storageで階層型名前空間を使う利点は？",
        "choices": [
          "各ファイルが自動的に表形式になる",
          "日付ごとの合計額が自動で求まる",
          "古いフォルダーが自動で削除される",
          "ディレクトリ単位で名前の変更を一つの操作として扱える"
        ],
        "correct": 3,
        "reasons": [
          "名前空間の設定はファイルの中身を変換しません。",
          "フォルダーの構造だけでは集計は実行されません。",
          "保存期間のルールは別に設定する必要があります。",
          "ディレクトリを独立して管理するため、配下のファイルを一つずつ移し替えずに済みます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/storage/blobs/data-lake-storage-namespace"
      },
      {
        "number": 77,
        "category": "非リレーショナルデータ",
        "prompt": "地域外への複製は認められないが、一つの可用性ゾーンが停止してもデータを利用したい。対応リージョンで選ぶAzure Storageの冗長化方式は？",
        "choices": [
          "ローカル冗長ストレージ（LRS）",
          "地理冗長ストレージ（GRS）",
          "地理ゾーン冗長ストレージ（GZRS）",
          "ゾーン冗長ストレージ（ZRS）"
        ],
        "correct": 3,
        "reasons": [
          "一つの物理拠点内の複製で、ゾーン全体の障害には備えられません。",
          "別のリージョンにも複製するため、地域外に出せない条件に合いません。",
          "ゾーン間に加え、別のリージョンにも複製します。",
          "同じリージョンの複数の可用性ゾーンに同期して複製します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/storage/common/storage-redundancy"
      },
      {
        "number": 78,
        "category": "非リレーショナルデータ",
        "prompt": "画像を別リージョンにも複製し、フェールオーバー前から副リージョンのコピーを読みたい。次のうち、読み取り専用の副エンドポイントを使えるのは？",
        "choices": [
          "RA-GRS",
          "GRS",
          "ZRS",
          "LRS"
        ],
        "correct": 0,
        "reasons": [
          "地理冗長に加えて副リージョンへの読み取りアクセスがあります。非同期複製なので反映が遅れる場合があります。",
          "副リージョンに複製しますが、通常時の直接読み取りは提供しません。",
          "同じリージョン内の複数ゾーンに複製します。",
          "一つの拠点内で複製するため、副リージョンがありません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/storage/common/storage-redundancy"
      },
      {
        "number": 79,
        "category": "非リレーショナルデータ",
        "prompt": "Azure Table Storageで支店をPartitionKey、伝票番号をRowKeyにした。ある支店の伝票番号順で連続する区間を読みたい。効率の良い検索条件は？",
        "choices": [
          "伝票番号の範囲だけを全支店に指定する",
          "支店を一つ指定し、伝票番号の下限と上限を指定する",
          "支店だけ指定し全件を端末側で絞る",
          "伝票の備考欄だけで支店と番号を探す"
        ],
        "correct": 1,
        "reasons": [
          "支店を限定しないと複数のパーティションを調べます。",
          "同じパーティション内で並んでいる行キーの範囲を検索できます。",
          "対象外の伝票まで転送する必要があります。",
          "キー以外の欄に頼ると、キーの並びを利用できません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/storage/tables/table-storage-design-for-query"
      },
      {
        "number": 80,
        "category": "非リレーショナルデータ",
        "prompt": "部品どうしの依存関係をグラフで管理する。AがBに依存することと、BがAに依存することを区別する表し方は？",
        "choices": [
          "部品を頂点にし、向きのない線だけで結ぶ",
          "部品ごとに依存先の件数だけを持つ",
          "部品を頂点にし、依存元から依存先へ向きのある辺を張る",
          "部品を登録時刻の順に並べる"
        ],
        "correct": 2,
        "reasons": [
          "つながりは示せても、依存する側が分かりません。",
          "件数だけでは、具体的な相手を特定できません。",
          "辺の向きで、どの部品がどの部品を必要とするか表せます。",
          "登録順と依存の向きは一致するとは限りません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/cosmos-db/gremlin/overview"
      },
      {
        "number": 81,
        "category": "非リレーショナルデータ",
        "prompt": "既存の配送アプリはApache CassandraのドライバーとCQLを使う。Azure Cosmos DBへの移行で、既存の問い合わせ方式を生かすため最初に互換性を調べるAPIは？",
        "choices": [
          "Apache Cassandra用API",
          "Apache Gremlin用API",
          "MongoDB用API",
          "Table用API"
        ],
        "correct": 0,
        "reasons": [
          "CQLや対応ドライバーを利用できるため、既存の操作がサポートされるかを確認します。",
          "グラフの頂点や辺をたどる問い合わせに向きます。",
          "MongoDBのドライバーを使うアプリ向けです。",
          "パーティションキーと行キーでエンティティを扱う方式です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/cosmos-db/cassandra/introduction"
      },
      {
        "number": 82,
        "category": "非リレーショナルデータ",
        "prompt": "Azure Blob Storageで同じストレージアカウントの下に、商品写真と説明書の格納先を分けたい。BLOBを直接まとめる入れ物は？",
        "choices": [
          "リソースグループ",
          "アクセス層",
          "コンテナー",
          "ブロック"
        ],
        "correct": 2,
        "reasons": [
          "ストレージアカウントなどのAzureリソースをまとめる単位です。",
          "利用頻度に合わせて保存や読み出しの料金特性を選ぶ設定です。",
          "アカウントの下に複数作成し、それぞれにBLOBを保存できます。",
          "ブロックBLOBを構成する部分で、複数のBLOBをまとめる単位ではありません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/storage/blobs/storage-blobs-introduction"
      },
      {
        "number": 83,
        "category": "リレーショナルデータ",
        "prompt": "社員表の主キーは社員IDのままにする。全員に必ず発行される入館証番号も、異なる社員で重複しないようにしたい。入力必須の列に追加する制約は？",
        "choices": [
          "NOT NULL制約",
          "番号が正の数であることを調べるCHECK制約",
          "社員IDと入館証番号を組み合わせた一意制約",
          "UNIQUE制約"
        ],
        "correct": 3,
        "reasons": [
          "未入力は防げますが、同じ番号の再利用は防げません。",
          "正の数なら、同じ番号でも条件を満たします。",
          "社員IDが異なれば組み合わせは別になり、同じ入館証番号を使えてしまいます。",
          "主キーを変えず、別の列でも同じ値の登録を防げます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/sql/relational-databases/tables/unique-constraints-and-check-constraints"
      },
      {
        "number": 84,
        "category": "リレーショナルデータ",
        "prompt": "配送表で、配達日時が未記録のときはNULLを保存する。未記録の行だけを探すSQLの条件は？",
        "choices": [
          "配達日時 = NULL",
          "配達日時 IS NULL",
          "配達日時 IS NOT NULL",
          "配達日時が今日より前"
        ],
        "correct": 1,
        "reasons": [
          "通常の等値比較では結果が不明となり、該当行を取り出せません。",
          "値が未記録であることを直接判定します。",
          "既に日時が記録された行が対象です。",
          "日付の大小で未記録を判定することはできません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/sql/t-sql/language-elements/null-and-unknown-transact-sql"
      },
      {
        "number": 85,
        "category": "リレーショナルデータ",
        "prompt": "二つの支店が、それぞれ来店した会員IDだけを出力した。東は1、2、3、西は2、3、4。二つの結果をUNIONでまとめると何行か？",
        "choices": [
          "6行",
          "2行",
          "4行",
          "3行"
        ],
        "correct": 2,
        "reasons": [
          "両方の重複を残して足し合わせた場合の行数です。",
          "両店に共通するIDだけを数えた結果です。",
          "重複する2と3は各1回だけ残り、1から4までの4行です。",
          "一方の支店の行数です。もう一方にしかいない会員も含めます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/sql/t-sql/language-elements/set-operators-union-transact-sql"
      },
      {
        "number": 86,
        "category": "リレーショナルデータ",
        "prompt": "券売機ごとに販売した券種だけを1枚1行で記録している。複数の券売機の結果を縦につなぎ、同じ券種が何度出ても販売枚数を失わない演算は？",
        "choices": [
          "UNION ALL",
          "UNION",
          "INNER JOIN",
          "DISTINCT"
        ],
        "correct": 0,
        "reasons": [
          "同じ内容の行もすべて残して結果を縦にまとめます。",
          "重複する行をまとめるため、同じ券種の販売枚数が失われます。",
          "条件に合う行どうしを横に結び付ける演算です。",
          "同じ値を一つにまとめるため、販売回数を残せません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/sql/t-sql/language-elements/set-operators-union-transact-sql"
      },
      {
        "number": 87,
        "category": "リレーショナルデータ",
        "prompt": "アンケート表は5行。点数は順に5、NULL、3、NULL、3だった。COUNT(*)とCOUNT(点数)の結果をこの順に並べると？",
        "choices": [
          "5と2",
          "5と3",
          "3と5",
          "3と2"
        ],
        "correct": 1,
        "reasons": [
          "2は異なる点数の種類数です。通常のCOUNTは重複を除きません。",
          "前者は全行、後者は点数がNULLでない行を数えます。同じ3点も別々に数えます。",
          "全行を数えるのはCOUNT(*)の方です。",
          "全行数から未記入を除く必要はなく、記入済みの重複も残します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/sql/t-sql/functions/count-transact-sql"
      },
      {
        "number": 88,
        "category": "リレーショナルデータ",
        "prompt": "集計用ビューを新しい担当者が読めるようにしたい。SQLで権限を与える操作に分類される文は？",
        "choices": [
          "SELECT",
          "CREATE VIEW",
          "REVOKE",
          "GRANT"
        ],
        "correct": 3,
        "reasons": [
          "許可されたデータを取得する文です。権限の付与は行いません。",
          "ビューを定義します。担当者に閲覧権限を与える操作とは別です。",
          "以前に与えた権限などを取り消す文です。",
          "対象のビューに対して読み取りなどの権限を付与します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/sql/t-sql/statements/grant-transact-sql"
      },
      {
        "number": 89,
        "category": "リレーショナルデータ",
        "prompt": "申込一覧を新しい日時から表示し、同じ日時なら一意な申込番号が小さい順に表示したい。並べ替えの優先順は？",
        "choices": [
          "申込日時を昇順、次に申込番号を昇順",
          "申込日時を降順、次に申込番号を昇順",
          "申込番号を昇順、次に申込日時を降順",
          "申込日時を降順、次に申込番号を降順"
        ],
        "correct": 1,
        "reasons": [
          "古い日時が先に並びます。",
          "最初に新しい日時を優先し、同じ日時の中だけで番号を小さい順にします。",
          "一意な番号が優先されると、日時で並べる機会がありません。",
          "同じ日時で大きな番号が先になり、二つ目の条件が逆です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/sql/t-sql/queries/select-order-by-clause-transact-sql"
      },
      {
        "number": 90,
        "category": "リレーショナルデータ",
        "prompt": "既存のSQL ServerをAzureに移す。データベースと同じOSに自社専用の常駐ソフトを入れ、OSの設定も自社で管理する必要がある。どれを選ぶ？",
        "choices": [
          "Azure SQL Database",
          "Azure SQL Managed Instance",
          "Azure Database for PostgreSQL",
          "Azure仮想マシン上のSQL Server"
        ],
        "correct": 3,
        "reasons": [
          "OSはサービス側が管理し、自社の常駐ソフトを同じOSに導入できません。",
          "インスタンス単位の機能はありますが、基盤OSを直接管理できません。",
          "データベースエンジンが異なり、OSもサービス側が管理します。",
          "仮想マシンのゲストOSを自社で管理し、必要なソフトを導入できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/azure-sql/azure-sql-iaas-vs-paas-what-is-overview"
      },
      {
        "number": 91,
        "category": "リレーショナルデータ",
        "prompt": "新規アプリで単一のSQL Server系リレーショナルデータベースを使う。他のデータベースと性能枠を共有せず、データベース単位で性能を選びたい。適した構成は？",
        "choices": [
          "Azure SQL Databaseの単一データベース",
          "Azure SQL Managed Instance",
          "Azure仮想マシン上のSQL Server",
          "Azure SQL Databaseのエラスティックプール"
        ],
        "correct": 0,
        "reasons": [
          "一つのデータベースに対して性能を選択でき、OS管理もサービスに任せられます。",
          "インスタンス全体にリソースを割り当てる方式です。",
          "仮想マシンのサイズやOSも管理対象になります。",
          "複数のデータベースでプールのリソースを共有するための構成です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/azure-sql/azure-sql-iaas-vs-paas-what-is-overview"
      },
      {
        "number": 92,
        "category": "リレーショナルデータ",
        "prompt": "SQL Serverの注文表では注文番号にクラスター化インデックスがある。同じ日に複数の注文がある。既存の索引を保ち、別に配送日から検索するための索引も作りたい。適したものは？",
        "choices": [
          "配送日に二つ目のクラスター化インデックス",
          "配送日を一意にする制約",
          "配送日の非クラスター化インデックス",
          "配送日の既定値"
        ],
        "correct": 2,
        "reasons": [
          "一つの表にクラスター化インデックスは一つしか作れません。",
          "同じ日の配送が複数あると登録できなくなり、要件にない制限が加わります。",
          "元のデータ行とは別の索引に配送日のキーと行への参照を保持できます。",
          "省略時に使う値を決めるだけで、検索用の索引は作られません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/sql/relational-databases/indexes/clustered-and-nonclustered-indexes-described"
      },
      {
        "number": 93,
        "category": "データの基本概念",
        "prompt": "毎日届く売上一覧の先頭行は「商品,数量,金額」で、2行目から取引が並ぶ。先頭行を取引として数えず列名に使う設定は？",
        "choices": [
          "列の区切りをタブにする",
          "末尾の行を除外する",
          "全列を文字列にする",
          "先頭行をヘッダーとして扱う"
        ],
        "correct": 3,
        "reasons": [
          "実際の区切りはコンマで、先頭行の役割も指定できません。",
          "最終取引が欠け、先頭行は残ります。",
          "型を変えても見出しが取引に混ざります。",
          "先頭行を列名として読み、次の行からデータを取り込みます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/data-factory/format-delimited-text"
      },
      {
        "number": 94,
        "category": "データの基本概念",
        "prompt": "仕入先のファイルを開くと「品番;単価;数量」が一つの列に入り、各データ行も同様だった。改行は正常。どの設定を見直す？",
        "choices": [
          "列の区切り文字",
          "行の区切り文字",
          "先頭行を列名にする設定だけ",
          "日付の表示形式"
        ],
        "correct": 0,
        "reasons": [
          "項目の間のセミコロンを列の境界に指定します。",
          "行には既に正しく分かれています。",
          "列の境界が違うと見出しも一列のままです。",
          "日付の見せ方では列を分けられません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/data-factory/format-delimited-text"
      },
      {
        "number": 95,
        "category": "データの基本概念",
        "prompt": "会員番号「0012」と「12」は別の会員を指す。区切りテキストの取り込みで元の表記を保つには？",
        "choices": [
          "整数として読み込む",
          "会員番号列を文字列として読み込む",
          "数値に変換して全件を4桁で表示する",
          "小数として読み込む"
        ],
        "correct": 1,
        "reasons": [
          "どちらも数値の12になります。",
          "番号は計算用の数値ではなく、先頭のゼロを含む識別子です。",
          "両方が0012と表示され、元の区別が失われます。",
          "小数点以下の精度を上げても先頭のゼロは残りません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/data-factory/format-delimited-text"
      },
      {
        "number": 96,
        "category": "データの基本概念",
        "prompt": "注文をJSONで受け取った。明細は角括弧の中に、商品ごとのオブジェクトが順番に並んでいる。このまとまりは？",
        "choices": [
          "真偽値",
          "一つの文字列",
          "null",
          "配列"
        ],
        "correct": 3,
        "reasons": [
          "真か偽かを表す値です。",
          "明細ごとに構造を持ち、単なる文章ではありません。",
          "値がないことを表し、複数の商品は保持しません。",
          "複数の要素を順序付きで保持します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/data-factory/format-json"
      },
      {
        "number": 97,
        "category": "データの基本概念",
        "prompt": "配送通知を1行に1件の独立したJSONオブジェクトとして受け取る。ファイル全体を囲む角括弧も、行末のコンマもない。適した読み方は？",
        "choices": [
          "全体を一つのJSON配列とみなす",
          "すべてのコンマで列を分ける",
          "各行を独立したJSONとして読む",
          "最初のオブジェクトを列名として捨てる"
        ],
        "correct": 2,
        "reasons": [
          "配列全体の角括弧や要素間の区切りがありません。",
          "オブジェクト内部の区切りまで列の境界になります。",
          "改行で区切られたオブジェクトを一件ずつ処理できます。",
          "最初の行も配送データなので一件失います。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/data-factory/format-json"
      },
      {
        "number": 98,
        "category": "データの基本概念",
        "prompt": "商品レビューの文章と星の数を商品ごとにまとめて取得する。項目の組を入れ子にして一まとまりで読みたい。最も自然なデータモデルは？",
        "choices": [
          "辺の探索を中心とするグラフ型",
          "時刻順の計測に特化した時系列型",
          "ドキュメント型",
          "各セルを固定した平坦な一行の表"
        ],
        "correct": 2,
        "reasons": [
          "関係を何段もたどる要求はありません。",
          "観測値の時間変化より商品単位の構造が中心です。",
          "一つの商品に複数のレビューを入れ子で保持できます。",
          "件数の変わるレビューをそのまま入れ子にできません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/architecture/data-guide/big-data/non-relational-data"
      },
      {
        "number": 99,
        "category": "データの基本概念",
        "prompt": "発電機が毎分記録する電圧を、機器ごとに時刻順に並べ、直近1時間の波形を調べる。この用途に特化したデータの種類は？",
        "choices": [
          "グラフ構造の関係データ",
          "時系列データ",
          "静止画像データ",
          "自由記述の文書データ"
        ],
        "correct": 1,
        "reasons": [
          "機器間の関係をたどる問題ではありません。",
          "時刻と測定値の組を連続して扱います。",
          "波形を描く前の記録は時刻と数値です。",
          "測定値の列を文章として解析する必要はありません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/architecture/data-guide/big-data/non-relational-data"
      },
      {
        "number": 100,
        "category": "データの基本概念",
        "prompt": "会計処理の前後で「在庫数は負にならない」という定義済みの制約を守る。ACIDのどの性質に着目している？",
        "choices": [
          "一貫性",
          "原子性",
          "分離性",
          "永続性"
        ],
        "correct": 0,
        "reasons": [
          "処理前後で定義されたルールを満たす状態を保ちます。",
          "一連の変更をすべて実施するか取り消すかという性質です。",
          "同時実行される取引間の干渉に関する性質です。",
          "確定済みの変更を障害後も保持する性質です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/architecture/data-guide/relational-data/online-transaction-processing"
      },
      {
        "number": 101,
        "category": "データの基本概念",
        "prompt": "予約枠の確保と予約記録の作成を一つのトランザクションにした。確定前に後半が失敗し、枠の確保も取り消して処理前に戻した。この操作は？",
        "choices": [
          "コミット",
          "バックアップ",
          "ロールバック",
          "レプリケーション"
        ],
        "correct": 2,
        "reasons": [
          "取引を確定させる操作で、取り消しとは逆です。",
          "復旧に備えたコピーの作成です。",
          "取引内の未確定の変更をまとめて取り消します。",
          "データを他の場所にも複製する処理です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/architecture/data-guide/relational-data/online-transaction-processing"
      },
      {
        "number": 102,
        "category": "データの基本概念",
        "prompt": "経営会議で「先月の地域別売上はいくらだったか」を集計する。原因の調査や予測はしない。分析の種類は？",
        "choices": [
          "記述的分析",
          "診断的分析",
          "予測的分析",
          "処方的分析"
        ],
        "correct": 0,
        "reasons": [
          "既に起きたことを数値でまとめます。",
          "なぜそうなったかを探ります。",
          "これから起きることを見積もります。",
          "目標に向けて取るべき行動を提案します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/architecture/data-guide/relational-data/online-analytical-processing"
      },
      {
        "number": 103,
        "category": "データの基本概念",
        "prompt": "経営企画部は数年分の売上を読み、地域や商品を切り替えながら集計する。更新は夜間にまとめて行う。中心となる負荷は？",
        "choices": [
          "取引処理（OLTP）",
          "ストリームの逐次処理",
          "単一キーによる値の取得",
          "分析処理（OLAP）"
        ],
        "correct": 3,
        "reasons": [
          "個々の売買など短い更新を頻繁に行う処理に向きます。",
          "到着直後に連続評価する要件はありません。",
          "一件の参照では多くの取引を横断した集計になりません。",
          "長い期間のデータをさまざまな切り口で集計します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/architecture/data-guide/relational-data/online-analytical-processing"
      },
      {
        "number": 104,
        "category": "データの基本概念",
        "prompt": "売上を年月・店舗・商品別に分析する。「合計する対象」と「切り口」の組み合わせで、金額の集計に適したものは？",
        "choices": [
          "対象は店舗番号、切り口は商品",
          "対象は売上金額、切り口は店舗",
          "対象は商品名、切り口は年月",
          "対象は年月、切り口は売上金額"
        ],
        "correct": 1,
        "reasons": [
          "識別番号の合計に売上の意味はありません。",
          "売上金額を店舗別に合計すれば、店ごとの規模を比較できます。",
          "商品名は金額として加算できません。",
          "年月は期間を区切る属性です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/architecture/data-guide/relational-data/online-analytical-processing"
      },
      {
        "number": 105,
        "category": "分析ワークロード",
        "prompt": "店舗ごとの異なる通貨を共通通貨に換算し、換算済みの明細だけを分析用の倉庫に入れる。抽出後、格納前に変換する方式は？",
        "choices": [
          "ETL",
          "ELT",
          "変換を伴わない複製",
          "可視化時だけの換算"
        ],
        "correct": 0,
        "reasons": [
          "抽出、変換、格納の順に進め、倉庫には変換後のデータが入ります。",
          "先に格納し、格納先で変換します。",
          "元データのコピーだけでは通貨を統一できません。",
          "保存される明細は元の通貨のままです。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/architecture/data-guide/relational-data/etl"
      },
      {
        "number": 106,
        "category": "分析ワークロード",
        "prompt": "毎晩、複数の店舗からファイルをコピーし、全店分がそろった後に集計する。Azure Data Factoryでこの一連の処理をまとめる単位は？",
        "choices": [
          "リンクサービス",
          "パイプライン",
          "データセット",
          "単独のコピーアクティビティ"
        ],
        "correct": 1,
        "reasons": [
          "データストアなどへの接続情報を定義します。",
          "複数のアクティビティと実行の順序をまとめます。",
          "処理対象となるデータを表します。",
          "データ移動の一工程で、後続の集計を含む全体ではありません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/data-factory/concepts-pipelines-activities"
      },
      {
        "number": 107,
        "category": "分析ワークロード",
        "prompt": "集計処理が失敗した日はレポートの配布を行わない。Azure Data Factoryで配布を集計の成功時だけ実行するには？",
        "choices": [
          "集計と配布を同時刻に開始する",
          "集計終了から一定時間だけ待つ",
          "集計から配布へ成功時の依存条件を設定する",
          "集計の完了時に成功・失敗を問わず実行する"
        ],
        "correct": 2,
        "reasons": [
          "集計結果が出る前に配布が始まる可能性があります。",
          "時間の経過だけでは成功と失敗を区別できません。",
          "前の処理の成功を待つため、失敗した日は配布に進みません。",
          "失敗した日にも配布が始まります。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/data-factory/concepts-pipelines-activities"
      },
      {
        "number": 108,
        "category": "分析ワークロード",
        "prompt": "直近10分のアクセス数を1分おきに集計したい。同じアクセスが連続する複数の集計に入ってよい。適した時間枠は？",
        "choices": [
          "長さ10分、移動幅1分のホッピングウィンドウ",
          "10分のタンブリングウィンドウ",
          "1分のタンブリングウィンドウ",
          "長さ1分、移動幅10分のホッピングウィンドウ"
        ],
        "correct": 0,
        "reasons": [
          "集計範囲が9分ずつ重なり、毎分新しい結果を出せます。",
          "重なりがなく10分ごとの結果になります。",
          "毎分出ますが、対象は1分間だけです。",
          "対象が短く、集計されない時間が発生します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/stream-analytics/stream-analytics-window-functions"
      },
      {
        "number": 109,
        "category": "分析ワークロード",
        "prompt": "利用者ごとに、操作が一定時間途切れたら一連の訪問を区切りたい。訪問時間は毎回異なる。Azure Stream Analyticsで無操作時間を基準にまとめる機能は？",
        "choices": [
          "タンブリングウィンドウ",
          "ホッピングウィンドウ",
          "スナップショットウィンドウ",
          "セッションウィンドウ"
        ],
        "correct": 3,
        "reasons": [
          "一定長で区切るので、操作が続いていても境界をまたぎます。",
          "固定した長さと移動幅で集計します。",
          "同じタイムスタンプのイベントをまとめる方式です。",
          "利用者ごとにイベント間の空白時間を使って区切れます。最大期間も設定します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/stream-analytics/stream-analytics-window-functions"
      },
      {
        "number": 110,
        "category": "分析ワークロード",
        "prompt": "閉店時点の在庫数は月曜10個、火曜8個、水曜7個だった。水曜閉店時点の在庫として報告する値は？",
        "choices": [
          "25個",
          "3個",
          "7個",
          "10個"
        ],
        "correct": 2,
        "reasons": [
          "日をまたいで加算すると同じ在庫を繰り返し数えます。",
          "月曜から水曜への減少数です。",
          "在庫は各時点の残高です。対象日の値を読みます。",
          "期間中の最大値で、水曜の残高ではありません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/fabric/data-warehouse/dimensional-modeling-fact-tables"
      },
      {
        "number": 111,
        "category": "分析ワークロード",
        "prompt": "倉庫で商品を出すたびに1行を残す表とは別に、出庫のなかった日も含め、毎日閉店時点の在庫を1行ずつ保存する。後者の表は？",
        "choices": [
          "取引型のファクト表",
          "累積スナップショット型のファクト表",
          "商品ディメンション表",
          "定期スナップショット型のファクト表"
        ],
        "correct": 3,
        "reasons": [
          "出庫など個々の取引が起きるたびに行を追加します。",
          "注文から出荷までのような工程の進捗を同じ行に更新していきます。",
          "商品名や分類など、集計の切り口となる属性を管理します。",
          "取引の有無に関係なく一定間隔で状態を記録します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/fabric/data-warehouse/dimensional-modeling-fact-tables"
      },
      {
        "number": 112,
        "category": "分析ワークロード",
        "prompt": "顧客が転居しても、昨年の売上は購入当時の地域で集計したい。顧客ディメンションの地域変更をどう記録する？",
        "choices": [
          "地域を常に最新の住所で上書きする",
          "変更のたびに別の版の行を作り、売上を当時の版に結び付ける",
          "最初の地域だけを保存し続ける",
          "地域の履歴を作り、全売上を最新の版に付け替える"
        ],
        "correct": 1,
        "reasons": [
          "過去の売上も最新地域に集計されます。",
          "履歴を残す方式なら転居前と転居後を分けられます。",
          "転居後の売上まで古い地域に入ります。",
          "履歴があっても過去の売上との対応が失われます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-bi/guidance/star-schema"
      },
      {
        "number": 113,
        "category": "分析ワークロード",
        "prompt": "同じ注文表に注文日と出荷日がある。Power BIで注文月と出荷月を別々の条件として同時に絞りたい。両方を通常の有効なリレーションシップで扱う設計は？",
        "choices": [
          "注文日だけに日付表を結ぶ",
          "注文日用と出荷日用に日付表を分け、それぞれを対応する列に結ぶ",
          "出荷日だけに日付表を結ぶ",
          "一つの日付表から片方だけを有効にして使う"
        ],
        "correct": 1,
        "reasons": [
          "出荷日を絞るための関係がありません。",
          "日付表に別々の役割を持たせ、二つの条件を独立して使えます。",
          "注文日を独立して指定するための関係がありません。",
          "通常のフィルターでは無効な側に条件が伝わりません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-bi/guidance/star-schema"
      },
      {
        "number": 114,
        "category": "分析ワークロード",
        "prompt": "月初の残高から、入金で増えた分と支払いで減った分を順に示し、月末残高に至る理由を見せたい。Power BIのどの図が適している？",
        "choices": [
          "円グラフ",
          "散布図",
          "ウォーターフォール図",
          "カード"
        ],
        "correct": 2,
        "reasons": [
          "全体に対する割合が中心で、増減を順に追えません。",
          "二つの数値の関係を調べる図です。",
          "各増減が累計をどう変え、最終値に至るかを示します。",
          "一つの残高を強調できますが、途中の増減はたどれません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-bi/visuals/power-bi-visualization-types-for-reports-and-q-and-a"
      },
      {
        "number": 115,
        "category": "分析ワークロード",
        "prompt": "応募、書類通過、面接、採用と進むにつれて人数がどの段階で大きく減るか、幅が変わる一つの図で示したい。適したものは？",
        "choices": [
          "ファネルグラフ",
          "地図",
          "ゲージ",
          "円グラフ"
        ],
        "correct": 0,
        "reasons": [
          "段階ごとの人数を幅で比較し、離脱の大きい箇所を探せます。",
          "所在地の違いを示す図で、選考の段階は表しません。",
          "一つの実績を目標に対して示す用途に向きます。",
          "同じ人が複数段階に含まれるため、互いに重ならない内訳として扱えません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-bi/visuals/power-bi-visualization-types-for-reports-and-q-and-a"
      },
      {
        "number": 116,
        "category": "分析ワークロード",
        "prompt": "Power BIで対応するデータベースに接続する。明細をモデルに取り込んで定期更新する方式ではなく、ビジュアルの操作に応じて元のデータベースに問い合わせたい。どの接続方式か？",
        "choices": [
          "インポート",
          "CSVへの定期出力",
          "手動でのデータ入力",
          "DirectQuery"
        ],
        "correct": 3,
        "reasons": [
          "取り込んだデータを使い、更新時に元のデータを読み直します。",
          "出力時点のファイルに依存し、画面操作と連動しません。",
          "元のデータベースへの問い合わせは発生しません。",
          "必要に応じて接続先でクエリを実行します。応答速度は接続先の性能にも左右されます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/power-bi/connect-data/desktop-directquery-about"
      }
    ]
  }
};
