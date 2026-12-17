window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "インフラストラクチャの設計",
        "prompt": "海外向け店舗サイトを2リージョンに配置します。世界共通のHTTPS入口で、画像はエッジにキャッシュし、注文はURLのパスで別の配信元へ振り分けます。単一サービスで満たすのは？",
        "choices": [
          "Azure Traffic Manager",
          "Azure Front Door",
          "Azure Load Balancer",
          "Azure Application Gateway"
        ],
        "correct": 1,
        "reasons": [
          "DNSで接続先を選ぶためリクエストのパスは見ません。",
          "グローバルなHTTP配信で、経路ごとに配信元とキャッシュを設定できます。",
          "トランスポート層の負荷分散で、画像キャッシュは提供しません。",
          "パスでの振り分けはできますが、グローバルなエッジキャッシュ機能はありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/load-balancing-overview"
      },
      {
        "number": 2,
        "category": "インフラストラクチャの設計",
        "prompt": "セール開始直後だけ領収書の発行依頼が集中します。受付はすぐに返し、発行処理は毎分100件の上限を守って後から進めたい。適した設計は？",
        "choices": [
          "受付中に発行処理の完了を待つ",
          "受付サーバーだけ増設する",
          "依頼をキューに保存し、処理側で取り出す速度を制御する",
          "上限を超える依頼を破棄する"
        ],
        "correct": 2,
        "reasons": [
          "発行待ちが受付の応答時間に影響します。",
          "受付能力を上げても発行側の集中を吸収できません。",
          "受付と発行を切り離し、一時的にたまった依頼を上限に合わせて処理できます。",
          "受付済みの依頼を後で処理できなくなります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling"
      },
      {
        "number": 3,
        "category": "ID・ガバナンス・監視の設計",
        "prompt": "毎週作り直す複数の処理用VMが、同じ権限で保管庫を参照します。資格情報を配布せず、VMを交換しても同じIDを使う設計は？",
        "choices": [
          "担当者の個人IDを登録",
          "各VMのシステム割り当てマネージドIDを使用",
          "共通の証明書を各VMへ配布",
          "ユーザー割り当てマネージドIDを共有"
        ],
        "correct": 3,
        "reasons": [
          "人の異動に処理の継続が左右されます。",
          "VMごとに異なるIDになり、削除時に失われます。",
          "証明書の配布と更新が必要です。",
          "VMとは別に存在し、交換後も新しいVMに割り当てられます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview"
      },
      {
        "number": 4,
        "category": "ID・ガバナンス・監視の設計",
        "prompt": "運用担当者は月末だけ管理ロールを使います。利用開始時に上長が承認し、2時間後に有効な権限を自動で終了する設計は？",
        "choices": [
          "Microsoft Entra PIMで資格のある割り当てを使う",
          "常時有効なロールを割り当てる",
          "月次で利用履歴を集計する",
          "リソースに期限のタグを付ける"
        ],
        "correct": 0,
        "reasons": [
          "必要時に承認を経て時間制限付きで有効化できます。",
          "月末以外も権限が有効です。",
          "事後確認だけでは利用時間を限定できません。",
          "タグの値だけでロールは失効しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure"
      },
      {
        "number": 5,
        "category": "ID・ガバナンス・監視の設計",
        "prompt": "共同開発のゲストが増えました。四半期ごとに各責任者が所属の必要性を判断し、不要とされた人をグループから外す仕組みは？",
        "choices": [
          "グループ全体の有効期限",
          "毎月の費用アラート",
          "定期的なアクセスレビュー",
          "サインインログの長期保存"
        ],
        "correct": 2,
        "reasons": [
          "グループを存続させても個々の所属は見直せません。",
          "利用料からは個々の業務上の必要性を判断できません。",
          "対象者ごとに継続要否を確認し、結果を所属に反映できます。",
          "記録の保持だけでは責任者への審査依頼は行われません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview"
      },
      {
        "number": 6,
        "category": "ID・ガバナンス・監視の設計",
        "prompt": "国内事業部配下で今後増えるサブスクリプションにも、作成可能な地域の制限を一括適用します。海外事業部には適用しません。どこに地域制限のAzure Policyを割り当てますか？",
        "choices": [
          "現在の国内サブスクリプションだけ",
          "国内事業部の管理グループ",
          "テナントのルート管理グループ全体",
          "国内の既存リソースだけ"
        ],
        "correct": 1,
        "reasons": [
          "将来追加する分に自動で適用されません。",
          "配下に加わるサブスクリプションにも継承されます。",
          "海外事業部まで対象になります。",
          "これから作るリソースの配置を制限できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/governance/policy/overview"
      },
      {
        "number": 7,
        "category": "ID・ガバナンス・監視の設計",
        "prompt": "東西の拠点ではログを各指定地域内に保管する契約です。障害時は両拠点の記録を横断検索します。適切なLog Analyticsの構成は？",
        "choices": [
          "各指定地域にワークスペースを置き横断クエリを使う",
          "東に全ログを集める",
          "西の一つのワークスペースでテーブルを分ける",
          "両方の地域に全ログを複製する"
        ],
        "correct": 0,
        "reasons": [
          "保存先を分けたまま許可された記録を横断して調べられます。",
          "西のログが指定地域を離れます。",
          "テーブルを分けても東の保存場所は西になります。",
          "相手の拠点の記録まで地域外に保存されます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-monitor/logs/workspace-design"
      },
      {
        "number": 8,
        "category": "ID・ガバナンス・監視の設計",
        "prompt": "注文API、在庫API、配送APIを順に呼び出します。遅い注文1件について、どの呼び出しで時間を使ったか追跡する設計は？",
        "choices": [
          "仮想マシンの起動履歴だけ残す",
          "各VMのCPU月平均を並べる",
          "API別に日次件数だけ保存する",
          "Application Insightsで分散トレースを関連付ける"
        ],
        "correct": 3,
        "reasons": [
          "起動履歴にはAPI間の呼び出しは残りません。",
          "月平均から特定の要求は追えません。",
          "件数だけでは処理のつながりや時間が分かりません。",
          "要求と依存先の処理を関連付け、同じ注文の所要時間をたどれます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-monitor/app/distributed-trace-data"
      },
      {
        "number": 9,
        "category": "データストレージの設計",
        "prompt": "既存のSQL Server Agentによる夜間のT-SQLジョブを使い続けます。OSの保守を自社で行わない移行先は？",
        "choices": [
          "Azure SQL Databaseの単一データベース",
          "Azure SQL Managed Instance",
          "Azure VM上のSQL Server",
          "Azure Database for PostgreSQL"
        ],
        "correct": 1,
        "reasons": [
          "SQL Server Agentは内蔵されておらず、別の実行方法が必要です。",
          "SQL Agentジョブを扱えるマネージドサービスです。",
          "ジョブは使えますがVMのOS管理が残ります。",
          "SQL Server用のジョブをそのまま実行する基盤ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-sql/managed-instance/job-automation-managed-instance?view=azuresql-mi"
      },
      {
        "number": 10,
        "category": "データストレージの設計",
        "prompt": "顧客ごとにAzure SQL Databaseを分けたまま、異なる時間帯に発生する負荷の山に備えます。全顧客に最大容量を個別確保せず計算資源を融通する方法は？",
        "choices": [
          "各データベースのバックアップ期間を延ばす",
          "各データベースに最大性能を固定で割り当てる",
          "全顧客の表を一つのデータベースに集める",
          "エラスティックプールにまとめる"
        ],
        "correct": 3,
        "reasons": [
          "復元できる期間を変えても処理能力は共有されません。",
          "使わない時間帯にも個別の枠が残ります。",
          "顧客ごとにデータベースを分ける条件に合いません。",
          "複数のデータベースで共通の性能枠を使えます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-sql/database/elastic-pool-overview?view=azuresql"
      },
      {
        "number": 11,
        "category": "データストレージの設計",
        "prompt": "分析基盤で数万ファイルを含む作業ディレクトリを、集計後に一括で名前変更して公開します。ファイルごとのコピーを避け、ディレクトリ操作を一度に確定する構成は？",
        "choices": [
          "階層型名前空間を有効にしたData Lake Storage",
          "フラットなBlobの共通接頭辞",
          "Blobのバージョン管理だけを有効化",
          "ファイル単位のアクセス層変更"
        ],
        "correct": 0,
        "reasons": [
          "ディレクトリを独立した単位として扱い、一括で名前変更できます。",
          "接頭辞は名前の一部であり、各Blobの変更が必要です。",
          "履歴を管理してもディレクトリ構造は変わりません。",
          "保存コストや取り出し方法を変える設定です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/storage/blobs/data-lake-storage-namespace"
      },
      {
        "number": 12,
        "category": "データストレージの設計",
        "prompt": "支店のWindowsファイルサーバーを継続使用します。全ファイルをAzure Filesに集約し、支店のディスクには頻繁に使うファイルを優先して残す設計は？",
        "choices": [
          "支店サーバーの定期バックアップのみ",
          "全端末からAzure Filesに直接接続",
          "Azure File Syncのクラウド階層化",
          "全ファイルを支店に常時複製"
        ],
        "correct": 2,
        "reasons": [
          "復元用のコピーは日常のオンデマンド取得に使う仕組みではありません。",
          "支店のサーバーをローカルキャッシュとして利用できません。",
          "名前空間を支店に保ち、必要なデータをクラウドから呼び戻せます。",
          "全データ分の支店ディスクが必要です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/storage/files/storage-sync-files-deployment-guide"
      },
      {
        "number": 13,
        "category": "事業継続の設計",
        "prompt": "障害発生は14時。復旧したデータは13時52分時点、サービス再開は14時25分でした。目標はRPOが10分、RTOが20分です。判定は？",
        "choices": [
          "RTOだけ達成",
          "RPOだけ達成",
          "両方達成",
          "両方未達"
        ],
        "correct": 1,
        "reasons": [
          "再開は目標より5分遅れました。",
          "失ったデータは8分相当、復旧には25分かかりました。",
          "データ損失は許容内でも停止時間が超過しました。",
          "データ損失は10分以内です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/reliability/disaster-recovery-overview"
      },
      {
        "number": 14,
        "category": "事業継続の設計",
        "prompt": "夜間の処理結果は再計算できますが、復旧先の業務再開には最大3時間しか使えません。復元90分、再計算70分、確認30分を順番に行う案の評価は？",
        "choices": [
          "RTOを守るには合計で少なくとも10分短縮する",
          "復元が90分なので目標内",
          "再計算が70分なので目標内",
          "確認を除く160分で判定する"
        ],
        "correct": 0,
        "reasons": [
          "業務再開まで190分で、上限180分を10分超えます。",
          "復元直後にはまだ再計算と確認が残ります。",
          "再計算前後の工程も停止時間に含みます。",
          "確認が完了するまで再開できない前提です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/reliability/disaster-recovery-overview"
      },
      {
        "number": 15,
        "category": "事業継続の設計",
        "prompt": "副地域にはデータを複製し、アプリを縮小構成で待機させます。通常は主地域だけで処理し、障害時に副地域を増強します。どの方式ですか？",
        "choices": [
          "単一地域内のゾーン冗長",
          "アクティブ・アクティブ",
          "コールドスタンバイ",
          "ウォームスタンバイ"
        ],
        "correct": 3,
        "reasons": [
          "地域全体の停止に備えた副地域がありません。",
          "平常時から複数地域で本番処理を分担します。",
          "副地域の実行環境をほとんど用意せず復旧時に構築します。",
          "副地域の一部を稼働させ、切り替え時に必要な規模に広げます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery"
      },
      {
        "number": 16,
        "category": "事業継続の設計",
        "prompt": "Azure VM上のSQL Serverで誤更新が発生しました。完全復旧モデルを使い、保管期間内の任意時点へデータベース単位で戻すために計画する保護方式は？",
        "choices": [
          "現在の状態だけを別ディスクに同期",
          "毎晩のVMイメージだけ保存",
          "Azure BackupのSQLワークロード保護で完全バックアップとログを取得",
          "月末だけ表をCSVに出力"
        ],
        "correct": 2,
        "reasons": [
          "誤更新も同期され、以前の状態を選べません。",
          "夜間の取得時点の間にある任意の時刻は選べません。",
          "完全バックアップと連続したトランザクションログを使って指定時点へ復元できます。",
          "月中の取引やデータベース全体の状態は戻せません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-sql-database"
      },
      {
        "number": 17,
        "category": "インフラストラクチャの設計",
        "prompt": "映画の数千フレームを独立した処理に分割できます。レンダリング用VM群の割り当てとタスクのスケジュールを任せたい。適したサービスは？",
        "choices": [
          "Azure Batch",
          "Azure Load Balancer",
          "Azure Container Registry",
          "Azure DNS"
        ],
        "correct": 0,
        "reasons": [
          "計算ノードのプールを使い、多数のタスクを分配できます。",
          "ネットワーク通信の分散で、計算ジョブを管理しません。",
          "処理用イメージを保管できますが、タスクを実行しません。",
          "ドメイン名の解決を担当し、計算資源は割り当てません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/batch/batch-technical-overview"
      },
      {
        "number": 18,
        "category": "インフラストラクチャの設計",
        "prompt": "写真がBlobに追加されるたび、数秒のサムネイル生成コードを動かします。常駐サーバーを用意せず、イベントに応じた実行と自動拡張を重視する構成は？",
        "choices": [
          "固定台数のVMでフォルダーを巡回",
          "従量課金型のAzure FunctionsとBlobトリガー",
          "毎晩だけ起動する集計ジョブ",
          "Blobのライフサイクル規則だけ"
        ],
        "correct": 1,
        "reasons": [
          "待機中もサーバーの維持が必要です。",
          "追加イベントを起点に関数を実行し、需要に応じて拡張できます。",
          "追加のつど実行する要件を満たしません。",
          "層変更や削除はできますが、画像変換コードは実行できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-functions/functions-overview"
      },
      {
        "number": 19,
        "category": "インフラストラクチャの設計",
        "prompt": "受注通知を出荷と経理の両方に届けます。経理が一時停止しても出荷は先に進め、経理は復帰後に自分の未処理分を受け取ります。どの構成が適切ですか？",
        "choices": [
          "出荷だけに送る専用キューを用意",
          "一つのキューを両部門で取り合う",
          "両部門で一つのサブスクリプションを共有",
          "Service Busトピックに部門別のサブスクリプションを作る"
        ],
        "correct": 3,
        "reasons": [
          "経理の未処理分が保管されません。",
          "一方が受け取って処理を完了すると他方には残りません。",
          "同じ購読先では部門ごとのコピーが確保されません。",
          "同じ通知を各購読先に配信し、部門別に処理状況を管理できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-queues-topics-subscriptions"
      },
      {
        "number": 20,
        "category": "インフラストラクチャの設計",
        "prompt": "自社拠点とAzureを通信事業者経由で接続します。通常の業務通信で公衆インターネットを経由しないことが条件です。どの方式を選びますか？",
        "choices": [
          "インターネット経由のポイント対サイトVPN",
          "インターネット経由のサイト間VPN",
          "Azure ExpressRouteのプライベートピアリング",
          "Azure仮想ネットワーク間のピアリングだけ"
        ],
        "correct": 2,
        "reasons": [
          "端末ごとの接続であり、公衆網を使う条件も変わりません。",
          "通信を暗号化しても指定の経路はインターネットです。",
          "接続事業者を介して拠点からAzureへプライベート接続できます。",
          "Azure内のネットワーク同士を結んでも拠点との回線はできません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/expressroute/expressroute-introduction"
      },
      {
        "number": 21,
        "category": "データストレージの設計",
        "prompt": "Azure Cosmos DBで、本人が更新したプロフィールを同じクライアントセッションで直後に読めるようにします。最新セッショントークンを維持でき、他の利用者への即時反映は不要です。条件を満たす最も弱い整合性レベルは？",
        "choices": [
          "結果整合性",
          "厳密な整合性",
          "セッション整合性",
          "一貫性のあるプレフィックス"
        ],
        "correct": 2,
        "reasons": [
          "最終的には反映されますが、直後の読み取りは保証されません。",
          "条件は満たしますが、他のセッションにもより強い保証を提供します。",
          "同一セッション内で自分の書き込みを読み取る保証があります。",
          "順序を保っても、最新の自分の更新が見えるとは限りません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/cosmos-db/consistency-levels"
      },
      {
        "number": 22,
        "category": "データストレージの設計",
        "prompt": "月に数日だけ使う検証用のAzure SQL Databaseです。接続がなくなる時間が長く、再開時の待ち時間は許容できます。休止中の計算料金を抑える構成は？",
        "choices": [
          "最大負荷分の計算容量を常時確保する",
          "汎用目的のサーバーレスで自動一時停止を有効にする",
          "サーバーレスで自動一時停止を無効にする",
          "プロビジョニング済みの容量を予約購入する"
        ],
        "correct": 1,
        "reasons": [
          "使わない期間にも最大分の費用がかかります。",
          "休止条件を満たすと計算料金が止まります。ストレージ料金は残ります。",
          "アイドル時も最低限の計算料金が発生します。",
          "単価を抑えられても利用のない時間に自動休止しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-sql/database/serverless-tier-overview?view=azuresql"
      },
      {
        "number": 23,
        "category": "データストレージの設計",
        "prompt": "確定した検査記録を7年間、管理担当者も上書きや削除ができない状態で保管します。保持期間を短縮できないことも条件です。選ぶ設計は？",
        "choices": [
          "読み取りアクセス地理冗長ストレージのみ",
          "Blobの論理削除のみ",
          "ストレージアカウントの削除ロックのみ",
          "時間ベースの保持ポリシーをロックした不変Blob"
        ],
        "correct": 3,
        "reasons": [
          "複製先にも更新内容が反映されます。",
          "削除後の復旧手段であり上書き自体は防ぎません。",
          "管理対象のアカウントを保護しても個々のBlobの更新は止めません。",
          "ロックされた保持期間中は対象データの変更や削除を防ぎ、期間を短縮できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/storage/blobs/immutable-storage-overview"
      },
      {
        "number": 24,
        "category": "データストレージの設計",
        "prompt": "工場の社内ネットワークからだけ接続できるデータベースを、Azure Data Factoryで毎晩クラウドへコピーします。既存の社内サーバーに実行基盤を置けます。どれを使いますか？",
        "choices": [
          "セルフホステッド統合ランタイム",
          "既定の公開ネットワーク上のAzure統合ランタイム",
          "スケジュールトリガーだけ",
          "データセットの定義だけ"
        ],
        "correct": 0,
        "reasons": [
          "工場のデータベースに到達できる場所でコピーを実行できます。",
          "その構成から社内限定の接続先には届きません。",
          "開始時刻を決めても転送を担う実行環境がありません。",
          "データの場所や形式を表すだけで転送は実行されません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/data-factory/create-self-hosted-integration-runtime"
      },
      {
        "number": 25,
        "category": "データストレージの設計",
        "prompt": "Azure Cosmos DBに全国1万店舗の売上明細を保存します。店舗ごとの件数はほぼ均等で各店の容量は論理パーティション上限内です。店舗単位の検索が大半なら、負荷分散と検索先の絞り込みを両立するキーは？",
        "choices": [
          "決済済みかどうかのフラグ",
          "店舗ID",
          "全店舗共通の会社ID",
          "明細ごとの一意なUUID"
        ],
        "correct": 1,
        "reasons": [
          "値が二つしかなく処理が集中します。",
          "値が多く分散し、店舗を指定する検索を一つの論理パーティションに絞れます。",
          "全件が同じ値では分散できません。",
          "分散には向きますが店舗だけでは対象を絞れません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/cosmos-db/partitioning-overview"
      },
      {
        "number": 26,
        "category": "ID・ガバナンス・監視の設計",
        "prompt": "複数のアプリで使う第三者サービスの秘密情報と証明書を一元管理します。コードと分離し、アプリごとに取得権限を制御したい。保管先は？",
        "choices": [
          "Azure Key Vault",
          "デプロイ用テンプレートの既定値",
          "Azureリソースのタグ",
          "アプリと同じコンテナーイメージ"
        ],
        "correct": 0,
        "reasons": [
          "秘密情報や証明書の保管とアクセス管理をまとめられます。",
          "テンプレートの閲覧者と秘密情報の利用者を分離できません。",
          "分類用の情報で秘密情報の管理には適しません。",
          "更新のたびに再ビルドが必要で保管先も分散します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/key-vault/general/overview"
      },
      {
        "number": 27,
        "category": "ID・ガバナンス・監視の設計",
        "prompt": "対応するAzureリソースのログを、担当者がすぐ検索できるようにしながら、同じ記録を長期保管用ストレージにも直接送ります。適した経路は？",
        "choices": [
          "Log Analyticsだけに送信",
          "ストレージだけに送信",
          "診断設定でLog Analyticsとストレージを送信先に指定",
          "アラート通知のメールだけ保存"
        ],
        "correct": 2,
        "reasons": [
          "別のストレージに直接保管する要件が残ります。",
          "ワークスペースですぐに検索する要件が残ります。",
          "検索用と保管用の複数の宛先に同じログを送れます。",
          "通知条件を満たさなかったログが残りません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-monitor/platform/diagnostic-settings"
      },
      {
        "number": 28,
        "category": "ID・ガバナンス・監視の設計",
        "prompt": "毎週の計画保守中もアラートの発生履歴は残し、対象のリソースグループだけ当番への通知を止めたい。設計は？",
        "choices": [
          "全社共通の通知先を毎週削除",
          "保守中はログ収集を停止",
          "アラートの評価規則を削除",
          "時間帯を指定したアラート処理ルールで通知を抑制"
        ],
        "correct": 3,
        "reasons": [
          "保守外のシステムにも影響します。",
          "記録に空白ができ、ログに基づく検知もできません。",
          "評価されず発生履歴が残りません。",
          "アラートは発生させたまま、対象と時間帯を絞ってアクショングループの実行を抑えられます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-processing-rules"
      },
      {
        "number": 29,
        "category": "ID・ガバナンス・監視の設計",
        "prompt": "イベントごとに一時的なWebアプリと処理用VMを作り、終了時にまとめて廃止します。各イベントが使う共有データベースは残します。リソースグループの分け方は？",
        "choices": [
          "イベントごとに一時資源をまとめ、共有DBは別にする",
          "全イベントと共有DBを一つにまとめる",
          "全VMと全Webアプリを種類別にまとめる",
          "各イベントのグループに同じ共有DBを重複所属させる"
        ],
        "correct": 0,
        "reasons": [
          "同じ時期に作成・削除する単位をまとめると、共有DBを残して一括廃止できます。",
          "グループ単位で廃止すると共有DBも対象です。",
          "一つのイベントだけをグループ単位で削除できません。",
          "一つのリソースは同時に複数のグループに所属できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/overview"
      },
      {
        "number": 30,
        "category": "ID・ガバナンス・監視の設計",
        "prompt": "取引先の社員が所属企業のアカウントを使い、自社の業務アプリに参加します。利用できる資源は自社で指定し、取引先のパスワードは預かりません。適した設計は？",
        "choices": [
          "自社で別の社員用アカウントを全員に発行",
          "取引先全員で一つの社内アカウントを共有",
          "Microsoft Entra B2Bコラボレーション",
          "業務アプリ自体のマネージドIDを社員に割り当てる"
        ],
        "correct": 2,
        "reasons": [
          "別のアカウントを維持することになります。",
          "個人を区別できず所属企業のIDも使えません。",
          "外部利用者の既存IDで認証し、受け入れ側で利用権限を管理できます。",
          "マネージドIDはアプリなどの資源が使うIDです。"
        ],
        "reference": "https://learn.microsoft.com/en-us/entra/external-id/what-is-b2b"
      },
      {
        "number": 31,
        "category": "事業継続の設計",
        "prompt": "同じ論理サーバーのAzure SQL Databaseを複数使う受注システムです。地域障害時に対象DBをまとめて別地域へ切り替え、アプリの接続先のホスト名を変えずに済ませたい。選ぶ方式は？",
        "choices": [
          "DBごとに独立した地域レプリカを作るだけ",
          "フェールオーバーグループの読み書き用リスナー",
          "同一地域のゾーン冗長だけ",
          "障害後に各DBを別サーバーへ復元するだけ"
        ],
        "correct": 1,
        "reasons": [
          "個別の複製だけではグループ共通の切り替え先を提供しません。",
          "グループ単位で切り替え、同じリスナーで新しいプライマリへ接続できます。",
          "地域全体の停止への備えが不足します。",
          "復元だけでは接続先の自動切り替えがありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-sql/database/failover-group-sql-db?view=azuresql"
      },
      {
        "number": 32,
        "category": "事業継続の設計",
        "prompt": "バッチ処理が一つのコンテナー内の大量のブロックBlobを誤更新しました。別のコンテナーは維持し、対象範囲だけを昨日の指定時刻へ一括で戻すため、事前に有効にする機能は？",
        "choices": [
          "ライフサイクル管理の階層移動",
          "コンテナーの論理削除だけ",
          "地理冗長化だけ",
          "ブロックBlobのポイントインタイムリストア"
        ],
        "correct": 3,
        "reasons": [
          "保存層を変えても内容の変更は取り消せません。",
          "コンテナー自体を削除したケースに備える機能です。",
          "誤更新も複製されるため過去時点は選べません。",
          "必要な版管理などと組み合わせ、復元範囲と時点を選択できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/storage/blobs/point-in-time-restore-overview"
      },
      {
        "number": 33,
        "category": "事業継続の設計",
        "prompt": "同じ地域の一つのデータセンター群が停止しても、ステートレスなWeb層を稼働させたい。地域をまたがず、ゾーン障害を想定した構成は？",
        "choices": [
          "一台のVMのCPUを増やす",
          "一つのゾーンでVMを増やす",
          "別々の可用性ゾーンにVMを配置し、ゾーン冗長の入口から振り分ける",
          "同じゾーン内でOSディスクを複製する"
        ],
        "correct": 2,
        "reasons": [
          "一台が停止すると処理先がなくなります。",
          "同じゾーンの停止で全台が影響を受けます。",
          "一つのゾーンを失っても、残るゾーンのVMがリクエストを処理できます。",
          "ディスクの複製だけでは別ゾーンに稼働するVMがありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/virtual-machines/availability"
      },
      {
        "number": 34,
        "category": "インフラストラクチャの設計",
        "prompt": "複数の部署が別々に作ったAPIを取引先へ提供します。共通の開発者ポータルと、利用契約単位の呼び出し回数制限が必要です。何を各APIの前に置きますか？",
        "choices": [
          "Azure Container Registry",
          "Azure DNS",
          "Azure Load Balancer",
          "Azure API Management"
        ],
        "correct": 3,
        "reasons": [
          "イメージを保管するサービスで、APIを仲介しません。",
          "ドメイン名の解決だけでは利用回数を制御できません。",
          "接続を振り分けても開発者ポータルは提供しません。",
          "APIの公開、開発者向け案内、呼び出し制御のポリシーを集約できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/api-management/api-management-key-concepts"
      },
      {
        "number": 35,
        "category": "インフラストラクチャの設計",
        "prompt": "複数店舗のアプリに新しい予約機能を組み込みました。コードの再配布なしで対象店舗を順番に増やし、問題があれば機能だけを停止したい。適した設計は？",
        "choices": [
          "店舗ごとに有効値をコードに埋め込む",
          "Azure App Configurationの機能フラグをアプリから動的に参照",
          "全店舗のVMを一斉に再起動",
          "店舗ごとに新しいドメインを取得"
        ],
        "correct": 1,
        "reasons": [
          "対象が変わるごとに再配布が必要です。",
          "対象を区別したフラグで、コードの配布と機能の公開を別々に管理できます。",
          "再起動だけでは機能の対象店舗を指定できません。",
          "ドメインの取得だけでは機能の有効状態は変わりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-app-configuration/manage-feature-flags"
      },
      {
        "number": 36,
        "category": "インフラストラクチャの設計",
        "prompt": "多数のセンサーから連続して届く測定値を、監視チームと分析チームが別々の速度で読みます。保持期間内の過去の位置に戻って再集計したい。適切な仕組みは？",
        "choices": [
          "Event Hubsでチーム別のコンシューマーグループを使う",
          "共通キューで受信直後にメッセージを削除",
          "最新値だけを一つの行に上書き",
          "直近の平均値だけメールで送信"
        ],
        "correct": 0,
        "reasons": [
          "各チームが独立した読み取り位置を持ち、保持期間内のストリームを再読できます。",
          "処理済みデータを任意の位置から読み直せません。",
          "過去の測定値を失います。",
          "元の測定値に戻って別の集計はできません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/event-hubs/event-hubs-features"
      },
      {
        "number": 37,
        "category": "インフラストラクチャの設計",
        "prompt": "画像の保存完了をきっかけに、拡張子で絞って複数の処理先へイベントを配信します。保存先を各処理が巡回するのは避けたい。どの設計ですか？",
        "choices": [
          "ストレージの読み取り性能を上げる",
          "処理先ごとに毎分ファイル一覧を取得",
          "画像の保存期間を短縮",
          "Event Gridのイベントサブスクリプションで対象を絞る"
        ],
        "correct": 3,
        "reasons": [
          "取得を高速化してもイベント通知は追加されません。",
          "各処理が保存先を巡回する構成です。",
          "削除時期は新規画像の通知を制御しません。",
          "Blob作成イベントの件名末尾などで絞り込み、複数の購読先に配信できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/event-grid/overview"
      },
      {
        "number": 38,
        "category": "インフラストラクチャの設計",
        "prompt": "大量の商品情報のうち頻繁に読まれるのは一部です。キャッシュの容量は限られ、空でも元のDBから応答したい。キャッシュアサイド方式の読み取り処理は？",
        "choices": [
          "全商品を常時キャッシュに置き、DBを廃止する",
          "未登録時はDBから読み、キャッシュにも格納する",
          "キャッシュにない商品は存在しないと返す",
          "毎回DBを読み、キャッシュは参照しない"
        ],
        "correct": 1,
        "reasons": [
          "全件分の容量が必要で、元のDBにも戻れません。",
          "必要になった商品だけを格納し、次回はキャッシュから読み出せます。",
          "未登録と商品の不存在は同じではありません。",
          "繰り返し読む商品のDB負荷を減らせません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside"
      },
      {
        "number": 39,
        "category": "インフラストラクチャの設計",
        "prompt": "毎晩決まった時刻に既存のコンテナーイメージで請求書を作り、処理完了後に終了させます。常時待ち受けるWebサーバーや自前のクラスターは不要です。選ぶ実行方式は？",
        "choices": [
          "Azure Container Appsのスケジュールジョブ",
          "常時稼働するVMでWebサーバーを維持",
          "Container Registryにイメージを登録するだけ",
          "手動実行専用のジョブを作るだけ"
        ],
        "correct": 0,
        "reasons": [
          "スケジュールでコンテナーを起動し、有限の作業が終われば終了できます。",
          "実行時間外もサーバー管理が残ります。",
          "イメージの保管だけでは処理が始まりません。",
          "毎晩自動で実行する条件を満たしません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/container-apps/jobs"
      },
      {
        "number": 40,
        "category": "インフラストラクチャの設計",
        "prompt": "仮想ネットワーク内の業務アプリから、特定のAzure StorageのBlobへネットワーク内のプライベートIPで接続したい。接続先の設計は？",
        "choices": [
          "パブリックIPの追加割り当て",
          "サービスエンドポイントだけ有効化",
          "Blob用プライベートエンドポイントと対応するDNS解決",
          "仮想ネットワークのアドレス範囲だけ拡大"
        ],
        "correct": 2,
        "reasons": [
          "要求されているのは内部のIPです。",
          "サービスの公開エンドポイントを使い、専用のプライベートIPは作りません。",
          "ネットワーク内に専用のプライベートIPができ、DNSでその宛先を参照できます。",
          "空きアドレスを増やしても接続先は作成されません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview"
      },
      {
        "number": 41,
        "category": "データストレージの設計",
        "prompt": "Azure SQL DatabaseのBusiness Criticalで読み取りスケールアウトを利用できます。即時反映が必須の注文確認と、多少の反映遅延を許せる集計を分離し、プライマリの負荷を下げる設計は？",
        "choices": [
          "注文確認も集計もプライマリに集約",
          "注文確認だけを読み取り専用レプリカへ移す",
          "両方を読み取り専用レプリカへ移す",
          "集計だけを読み取り専用レプリカへ移す"
        ],
        "correct": 3,
        "reasons": [
          "集計の負荷を分散できません。",
          "注文直後の更新がまだ見えない可能性があります。",
          "注文確認にも反映の遅れが影響します。",
          "集計処理を分散し、直前の書き込みを確認する処理はプライマリに残せます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-sql/database/read-scale-out?view=azuresql"
      },
      {
        "number": 42,
        "category": "データストレージの設計",
        "prompt": "取引履歴が増え、Azure SQL Databaseの単一データベースが20 TBになる見込みです。アプリ側で分割せず、データ量に合わせてストレージを拡張できるサービス層は？",
        "choices": [
          "General Purpose",
          "Hyperscale",
          "Business Critical",
          "Basic"
        ],
        "correct": 1,
        "reasons": [
          "単一データベースの容量上限が20 TBに届きません。",
          "大規模な単一データベースに対応し、計算とストレージを分離して拡張できます。",
          "高速な処理向けですが20 TBの単一DBには対応しません。",
          "小規模向けで、予定容量を収容できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-sql/database/service-tier-hyperscale?view=azuresql"
      },
      {
        "number": 43,
        "category": "データストレージの設計",
        "prompt": "年に一度しか取り出さない撮影素材を数年保存します。取り出しに数時間かかってもよく、取り出し料金より保管単価を最優先します。対応するブロックBlobの層は？",
        "choices": [
          "クール",
          "コールド",
          "アーカイブ",
          "ホット"
        ],
        "correct": 2,
        "reasons": [
          "オンラインでの低頻度利用向けで、保管単価は最小ではありません。",
          "すぐ読めますが保管単価はアーカイブより高くなります。",
          "オフライン保管で容量単価を最も抑えられます。利用前にオンライン層へ戻す時間が必要です。",
          "頻繁に読み書きする場合に向きます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview"
      },
      {
        "number": 44,
        "category": "データストレージの設計",
        "prompt": "Data LakeのParquetファイルを月数回、SQLで直接集計します。専用の計算リソースは常設せず、読み取ったデータ量に応じた課金を希望します。適した方式は？",
        "choices": [
          "Azure SynapseのサーバーレスSQLプール",
          "専用SQLプールを常時稼働",
          "固定サイズのSQL Server仮想マシン",
          "Azure Filesの共有を作るだけ"
        ],
        "correct": 0,
        "reasons": [
          "データを事前に表へ取り込まずに照会でき、処理したデータ量が課金の基準です。",
          "常時起動では未使用時も計算リソースの費用が発生します。",
          "VMの稼働時間に対する費用が発生します。",
          "ファイル共有自体はSQLの実行基盤ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/synapse-analytics/sql/on-demand-workspace-overview"
      },
      {
        "number": 45,
        "category": "データストレージの設計",
        "prompt": "Azure SQL Databaseで、アプリのSQLを変更せずに、保存中のデータファイル、トランザクションログ、バックアップを暗号化します。どの機能を確認しますか？",
        "choices": [
          "接続時のTLSだけ",
          "透過的データ暗号化（TDE）",
          "動的データマスクだけ",
          "行レベルセキュリティだけ"
        ],
        "correct": 1,
        "reasons": [
          "通信中の保護であり、保存ファイルの暗号化とは別です。",
          "データベースの入出力時に暗号化と復号を行い、保存データを保護します。",
          "問い合わせ結果の表示を制限しても保存ファイルは暗号化されません。",
          "参照できる行の制御と保存時暗号化は異なります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-sql/database/transparent-data-encryption-tde-overview?view=azuresql"
      },
      {
        "number": 46,
        "category": "ID・ガバナンス・監視の設計",
        "prompt": "短期プロジェクトごとに一つのWebアプリを作ります。アプリごとに異なるIDが必要で、アプリを廃止するとIDも一緒に削除したい。適した方式は？",
        "choices": [
          "アプリごとのシステム割り当てマネージドID",
          "一つのユーザー割り当てマネージドIDを全アプリで共有",
          "独立したユーザー割り当てIDをアプリごとに作成",
          "プロジェクト責任者の社員ID"
        ],
        "correct": 0,
        "reasons": [
          "IDの生存期間が対象リソースに結び付いています。",
          "アプリをIDで区別できません。",
          "アプリごとの識別はできますが、IDは独立して残ります。",
          "社員の在籍期間とアプリの利用期間は異なります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview"
      },
      {
        "number": 47,
        "category": "ID・ガバナンス・監視の設計",
        "prompt": "監視担当にはVMの状態確認と再起動だけを任せます。必要な操作だけを含む組み込みロールはなく、対象は検証用リソースグループに限ります。最小権限に合う設計は？",
        "choices": [
          "対象グループに閲覧者だけを割り当てる",
          "対象グループに所有者を割り当てる",
          "同じカスタムロールを全サブスクリプションに割り当てる",
          "必要な操作に絞ったカスタムロールを対象グループに割り当てる"
        ],
        "correct": 3,
        "reasons": [
          "閲覧だけでは再起動できません。",
          "権限管理など担当外の操作も可能になります。",
          "検証対象以外のVMにも権限が及びます。",
          "許可する操作と適用範囲の両方を限定できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/role-based-access-control/custom-roles"
      },
      {
        "number": 48,
        "category": "ID・ガバナンス・監視の設計",
        "prompt": "利用地域、部門タグ、バックアップの社内基準を、複数の管理グループへ同じ組み合わせで適用します。一組の基準として準拠状況も把握したい。何を定義しますか？",
        "choices": [
          "一つのカスタムロール",
          "単一のリソースロック",
          "Azure Policyのイニシアティブ",
          "予算アラート"
        ],
        "correct": 2,
        "reasons": [
          "利用者の操作権限を管理する仕組みです。",
          "削除や更新の制限だけでは複数基準を評価できません。",
          "複数のポリシー定義をまとめて割り当て、全体の準拠状況を追えます。",
          "金額のしきい値では構成の適合性を評価できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/governance/policy/concepts/initiative-definition-structure"
      },
      {
        "number": 49,
        "category": "ID・ガバナンス・監視の設計",
        "prompt": "アクセス数は平日昼に多く、休日夜は少ないサイトです。十分な履歴がある対応メトリックで、時間帯ごとの通常の傾向から外れた増加を通知したい。適した設計は？",
        "choices": [
          "動的しきい値のメトリックアラート",
          "全時間帯に同じ固定しきい値",
          "休日の通知をすべて停止",
          "月間の合計だけを評価"
        ],
        "correct": 0,
        "reasons": [
          "過去のパターンから期待範囲を学習し、通常と異なる動きを検出できます。",
          "昼に合わせると夜の異常を見落とす可能性があります。",
          "休日の異常も通知されません。",
          "短時間の変化が月間合計に埋もれます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-dynamic-thresholds"
      },
      {
        "number": 50,
        "category": "ID・ガバナンス・監視の設計",
        "prompt": "Log Analyticsの一つのAnalyticsテーブルだけ、直近30日はすぐ検索し、それより古い記録は必要時に検索ジョブで取り出せれば十分です。全体で1年分残すには？",
        "choices": [
          "対話型保持365日、合計保持395日",
          "対話型保持30日、合計保持30日",
          "対話型保持30日、合計保持365日",
          "全テーブルの対話型保持を365日に変更"
        ],
        "correct": 2,
        "reasons": [
          "合計期間に30日を加算する必要はなく、対話型の期間も長すぎます。",
          "31日目以降が残りません。",
          "合計期間は直近30日も含み、残りを長期保持にできます。",
          "ほかのテーブルまで変更され、長期保持を使い分けられません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-monitor/logs/data-retention-configure"
      },
      {
        "number": 51,
        "category": "事業継続の設計",
        "prompt": "災害復旧先では、DB用VMを起動して担当者が接続を確認し、その後で業務用VM群を一斉に起動します。Azure Site Recoveryでこの手順を繰り返し使うには？",
        "choices": [
          "すべてのVMを同じ起動グループに入れる",
          "復旧計画でグループを分け、間に手動確認を入れる",
          "復旧ポイントの保持期間を延ばす",
          "VMを同じリソースグループに配置するだけ"
        ],
        "correct": 1,
        "reasons": [
          "同じグループのVMは並行して起動し、確認の順番を保証できません。",
          "起動の順番を定め、次のグループに進む前に担当者の確認を挟めます。",
          "選べる過去時点は増えても起動順は変わりません。",
          "管理上の区分だけでは復旧時の実行順は決まりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/site-recovery/recovery-plan-overview"
      },
      {
        "number": 52,
        "category": "事業継続の設計",
        "prompt": "ブロックBlobのバックアップを元のストレージアカウントから独立して保管し、元のアカウントが使えなくなっても別のアカウントに復旧したい。対応する構成は？",
        "choices": [
          "コンテナーの論理削除だけ",
          "元アカウント内のBlobバージョン管理だけ",
          "同じアカウントの別コンテナーへコピー",
          "Azure Backupのコンテナー化されたバックアップ（Vaulted backup）"
        ],
        "correct": 3,
        "reasons": [
          "コンテナーの削除への備えで、独立した保管先は作られません。",
          "過去の版も元のアカウントに依存します。",
          "同じアカウントが利用できない場合には参照できません。",
          "バックアップを元のアカウントから分離し、別アカウントへの復旧に備えられます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/backup/blob-backup-configure-quick"
      },
      {
        "number": 53,
        "category": "事業継続の設計",
        "prompt": "Azure SQL Databaseで、直近の誤更新には通常の時点復元を使います。それに加えて年ごとのバックアップを7年分残したい。追加する設定は？",
        "choices": [
          "読み取り専用レプリカを増やす",
          "短期保持を7日間に設定",
          "長期保有（LTR）で年次バックアップを7年保持",
          "ゾーン冗長を有効にする"
        ],
        "correct": 2,
        "reasons": [
          "最新の状態を複製しても年ごとの履歴にはなりません。",
          "数年前のデータは保持できません。",
          "年単位で選んだバックアップを通常の時点復元期間を超えて保存できます。",
          "障害に備える仕組みで、過去の保存期間は延びません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-sql/database/long-term-retention-overview?view=azuresql"
      },
      {
        "number": 54,
        "category": "事業継続の設計",
        "prompt": "対応するマネージドサービスで、一つのゾーンが停止しても同じ地域でサービスを継続したい。複製と切り替えをサービス側に任せる構成は？",
        "choices": [
          "同じゾーン内での容量増加",
          "単一ゾーンを指定した構成",
          "ゾーン冗長の保証がない地域内配置",
          "ゾーン冗長の構成"
        ],
        "correct": 3,
        "reasons": [
          "処理能力が増えても障害の影響範囲は変わりません。",
          "指定したゾーンの停止が影響します。",
          "地域だけの指定では要求した冗長性を確認できません。",
          "サービスが複数ゾーンへの分散とゾーン障害時の対応を担います。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/reliability/availability-zones-overview"
      },
      {
        "number": 55,
        "category": "インフラストラクチャの設計",
        "prompt": "データセンターの契約終了まで2か月です。既存システムはVMで動き、アプリの変更は次年度に回します。まず同様のVM構成でAzureへ移す戦略は？",
        "choices": [
          "リファクタリング",
          "リホスト",
          "再構築",
          "廃止"
        ],
        "correct": 1,
        "reasons": [
          "コードの改修が必要になります。",
          "現在の構成を大きく変えずに移し、改善を後の工程に分けられます。",
          "作り直すため今回の期限と方針に合いません。",
          "業務の継続が必要なため停止するだけでは不十分です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/plan/select-cloud-migration-strategy"
      },
      {
        "number": 56,
        "category": "インフラストラクチャの設計",
        "prompt": "拠点にある数十TBの映像を一度だけAzureへ移します。現在の回線では期限に間に合わず、回線増強もできません。機器の配送が可能な地域です。適切な方法は？",
        "choices": [
          "Azure Data Boxでオフライン転送",
          "同じ回線で並列転送数だけ増やす",
          "同じ回線にVPNを追加",
          "転送先のBlobの層だけ変更"
        ],
        "correct": 0,
        "reasons": [
          "機器にデータをコピーして配送するため、拠点の回線帯域への依存を減らせます。",
          "回線の総帯域を超える転送はできません。",
          "経路を変えても物理回線の帯域は増えません。",
          "保存方法では拠点からの転送時間を解決できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/databox/data-box-overview"
      },
      {
        "number": 57,
        "category": "インフラストラクチャの設計",
        "prompt": "社内限定のWebシステムで、一つの地域内のプライベートな入口から、注文と在庫をURLのパスで別のサーバー群に振り分けます。適したサービスは？",
        "choices": [
          "Azure Traffic Managerだけ",
          "内部Azure Load Balancerだけ",
          "AzureプライベートDNSだけ",
          "内部向けAzure Application Gateway"
        ],
        "correct": 3,
        "reasons": [
          "DNSに基づく振り分けでパス単位の判定はできません。",
          "IPやポートで分散し、URLのパスは判定しません。",
          "ドメイン名からIPを返しますがパスは扱いません。",
          "プライベートなフロントエンドとHTTPのパス別ルーティングを組み合わせられます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/application-gateway/overview"
      },
      {
        "number": 58,
        "category": "インフラストラクチャの設計",
        "prompt": "注文ごとに受付、梱包、発送の順でメッセージが届きます。同じ注文は順番に処理し、別の注文は並行処理したい。Service Busでどう分けますか？",
        "choices": [
          "メッセージごとに異なるセッションIDを発行",
          "注文IDをセッションIDにし、各セッション内は順次処理",
          "全注文を一つのセッションにまとめ順次処理",
          "セッションなしで複数の受信者が並行処理"
        ],
        "correct": 1,
        "reasons": [
          "同じ注文の処理順を一つのセッションで管理できません。",
          "関連するメッセージをまとめ、注文間の並行性を保てます。",
          "順序は守れても別注文まで待たされます。",
          "並行処理の終了順が入れ替わり得ます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/service-bus-messaging/message-sessions"
      },
      {
        "number": 59,
        "category": "インフラストラクチャの設計",
        "prompt": "申請フォームを受け取ると、承認結果を待ち、結果に応じてメールと業務システムを更新します。既存コネクタと視覚的なデザイナーでAzure上に構築したい。選ぶサービスは？",
        "choices": [
          "Azure Logic Apps",
          "Azure Functionsだけで個別に実装",
          "Azure Event Hubsだけを用意",
          "Azure Container Registry"
        ],
        "correct": 0,
        "reasons": [
          "コネクタを組み合わせ、条件分岐や待機を含む処理を視覚的に定義できます。",
          "コードでの個別実装は今回の構築方針に合いません。",
          "イベントの受け取りだけでは承認後の処理を定義できません。",
          "コンテナーイメージの保管が目的です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-overview"
      },
      {
        "number": 60,
        "category": "インフラストラクチャの設計",
        "prompt": "既存のKubernetesマニフェストを活用し、チームがKubernetes APIでデプロイを管理します。コントロールプレーンの保守はAzureに任せたい。選ぶ基盤は？",
        "choices": [
          "Azure Container Instances単独",
          "VMに自己管理のKubernetesを構築",
          "Azure Kubernetes Service",
          "Azure Container Registry単独"
        ],
        "correct": 2,
        "reasons": [
          "コンテナーを起動できますが管理用のKubernetesクラスターは提供しません。",
          "コントロールプレーンの維持が自社に残ります。",
          "マネージドのコントロールプレーンを使い、Kubernetesの仕組みで運用できます。",
          "イメージの保存先で、アプリの実行基盤ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/aks/what-is-aks"
      },
      {
        "number": 61,
        "category": "インフラストラクチャの設計",
        "prompt": "画像変換の待ち行列に依頼がたまります。各依頼は独立しており、空いている処理サーバーのどれか1台が受け取れば十分です。負荷に応じて処理側を増やせる構成は？",
        "choices": [
          "全サーバーへ同じ依頼をそれぞれ配信する",
          "共通のキューから複数のワーカーが競合して受け取る",
          "処理は常に1台に固定する",
          "すべての画像を同じ順番で直列処理する"
        ],
        "correct": 1,
        "reasons": [
          "全台で同じ画像を処理すると作業が重複します。",
          "空いたワーカーが次の依頼を処理できます。再配信に備え、同じ依頼を再処理しても結果が重複しない設計にします。",
          "ワーカーの台数を増やせません。",
          "不要な順序制約により並列化できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/competing-consumers"
      },
      {
        "number": 62,
        "category": "インフラストラクチャの設計",
        "prompt": "配送会社のAPIが長時間停止しています。復旧の兆しを少数の試行で確認しながら、失敗が続く間は新しい呼び出しをすぐに断る設計は？",
        "choices": [
          "固定間隔の再試行",
          "負荷分散",
          "キャッシュのみ",
          "サーキットブレーカー"
        ],
        "correct": 3,
        "reasons": [
          "個々の依頼が繰り返し呼び出し、障害時の負荷が増えます。",
          "送信先が一つしかなく、失敗の蓄積に基づく停止もありません。",
          "過去の値を再利用できますが、障害の状態を管理しません。",
          "失敗が続くと回路を開き、待機後に限定的な試行で復旧を判断します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker"
      },
      {
        "number": 63,
        "category": "インフラストラクチャの設計",
        "prompt": "大容量の検査画像がメッセージの上限を超えます。画像は分割せず、必要な処理だけが後から取得するには？",
        "choices": [
          "画像をストレージに置き、参照用のIDだけを送る",
          "画像を文字列に変換して送る",
          "画像全体を各購読者に配る",
          "キューの保持期間を延ばす"
        ],
        "correct": 0,
        "reasons": [
          "Claim Checkでは本文と通知を分離します。受信側は権限の範囲で取得します。",
          "文字列化でサイズが上限以下になる保証はありません。",
          "配信先を増やしてもサイズ制限は残ります。",
          "変わるのは期限で、1件の容量ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/claim-check"
      },
      {
        "number": 64,
        "category": "インフラストラクチャの設計",
        "prompt": "複数言語の既存アプリを改修できません。各アプリのすぐ隣で外向き通信を代理し、接続の再試行を共通化する構成は？",
        "choices": [
          "言語別にライブラリを組み込む",
          "受信用の負荷分散だけを導入",
          "各アプリにローカルプロキシを併設",
          "DNSの有効期間を短縮"
        ],
        "correct": 2,
        "reasons": [
          "各アプリの変更が必要です。",
          "外部への呼び出しは代理しません。",
          "Ambassadorは外部接続の処理をアプリから分離します。",
          "アドレスの更新頻度が変わるだけです。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/ambassador"
      },
      {
        "number": 65,
        "category": "インフラストラクチャの設計",
        "prompt": "移動中の端末で、注文・在庫・配送の3サービスから最新値を取得します。端末との往復を1回にまとめる方法は？",
        "choices": [
          "端末から3件を並列に要求",
          "ゲートウェイで3件を取得して応答を合成",
          "ゲートウェイで1サービスだけ選択",
          "端末に前日の結果を保存"
        ],
        "correct": 1,
        "reasons": [
          "待ち時間は重ねられても要求は3件です。",
          "端末側の通信を1往復にし、内部で各サービスを呼び出します。",
          "他の2件の情報を返せません。",
          "最新値を取得できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/gateway-aggregation"
      },
      {
        "number": 66,
        "category": "インフラストラクチャの設計",
        "prompt": "受注システムを機能単位で半年かけて刷新します。利用者のURLは維持し、移行済み機能だけ新システムへ流すには？",
        "choices": [
          "入口で機能別に新旧へ振り分ける",
          "全機能を一斉に切り替える",
          "全要求を無作為に半分ずつ配る",
          "利用者に新URLを配る"
        ],
        "correct": 0,
        "reasons": [
          "Strangler Figでは旧処理を段階的に置き換えます。",
          "機能単位で移行できません。",
          "未完成の機能にも要求が届きます。",
          "既存の入口を維持できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig"
      },
      {
        "number": 67,
        "category": "インフラストラクチャの設計",
        "prompt": "集計の遅延で共通の接続プールが枯渇し、会計処理まで止まります。利用可能な接続枠を会計用に確保するには？",
        "choices": [
          "共通プールだけを拡大",
          "集計のタイムアウトを延長",
          "集計の並列度を上げる",
          "用途ごとに上限のある別プールを設ける"
        ],
        "correct": 3,
        "reasons": [
          "集計が全枠を消費する余地が残ります。",
          "接続をより長く占有します。",
          "共通接続の競合が増え得ます。",
          "隔壁パターンで集計による枠の使い切りを会計から隔離します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead"
      },
      {
        "number": 68,
        "category": "ID・ガバナンス・監視の設計",
        "prompt": "許可地域外のストレージ作成要求を、作成前にポリシーで拒否します。適用する効果は？",
        "choices": [
          "Audit",
          "Disabled",
          "Deny",
          "Append"
        ],
        "correct": 2,
        "reasons": [
          "記録は残しますが作成を止めません。",
          "ルールの評価が無効になります。",
          "条件に合う非準拠の要求を拒否します。",
          "属性を追加する用途で、地域を判定して明示的に拒否する効果ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/governance/policy/concepts/effect-deny"
      },
      {
        "number": 69,
        "category": "ID・ガバナンス・監視の設計",
        "prompt": "既存リソースで不足する部門タグを修復タスクで補い、新規作成時にも同じタグを自動設定します。Azure Policyの効果は？",
        "choices": [
          "Modify",
          "Append",
          "Deny",
          "Audit"
        ],
        "correct": 0,
        "reasons": [
          "タグを変更でき、既存分には適切な権限で修復タスクを使えます。",
          "要求時の追加だけでは既存分の修復を扱えません。",
          "拒否するだけでタグを補いません。",
          "不足を検出しても値は設定しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/governance/policy/concepts/effect-modify"
      },
      {
        "number": 70,
        "category": "ID・ガバナンス・監視の設計",
        "prompt": "管理操作でVMのサイズ変更は許可したまま、誤ってVMを削除するのを防ぎます。担当者はロックを管理しません。適切なロックは？",
        "choices": [
          "VMにReadOnly",
          "VMにCanNotDelete",
          "別のリソースグループにCanNotDelete",
          "VMのディスクだけにReadOnly"
        ],
        "correct": 1,
        "reasons": [
          "サイズ変更も制限します。",
          "管理面の更新を許しつつ削除を防ぎます。",
          "対象VMには継承されません。",
          "VM本体を対象にした削除防止になりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources"
      },
      {
        "number": 71,
        "category": "ID・ガバナンス・監視の設計",
        "prompt": "複数のAzure Monitorアラートで同じ当番の通知先を使います。当番交代時に1か所で宛先を更新するには？",
        "choices": [
          "共通のメトリックしきい値を設定",
          "診断設定を共有",
          "各ルールに専用グループを作る",
          "共通のアクショングループを参照"
        ],
        "correct": 3,
        "reasons": [
          "発報条件をそろえても宛先は管理できません。",
          "ログの転送先と当番の通知先は別です。",
          "交代時に複数の変更が必要です。",
          "通知先を定義し、複数ルールで再利用できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/action-groups"
      },
      {
        "number": 72,
        "category": "ID・ガバナンス・監視の設計",
        "prompt": "Azure Monitor Agentを使うVM群で、収集対象のイベントと送信先を一括定義します。VMに関連付けるものは？",
        "choices": [
          "アクショングループ",
          "ブック",
          "データ収集ルール（DCR）",
          "アラート処理ルール"
        ],
        "correct": 2,
        "reasons": [
          "通知時の処理をまとめるものです。",
          "取得済みデータを可視化します。",
          "収集するデータと送信先を定義して関連付けます。",
          "発生したアラートへの処理を調整します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-monitor/essentials/data-collection-rule-overview"
      },
      {
        "number": 73,
        "category": "データストレージの設計",
        "prompt": "数年間保存する写真を年に数回だけ閲覧します。復元待ちは許されません。標準のブロックBlobでオンラインのまま、読み取り料金より保管単価の低さを優先する層は？",
        "choices": [
          "ホット",
          "コールド",
          "クール",
          "アーカイブ"
        ],
        "correct": 1,
        "reasons": [
          "頻繁に読み出すデータ向けです。",
          "オンラインの3層で保管単価が最も低く、読み取り単価は高めです。",
          "オンラインですがコールドより保管単価が高めです。",
          "読み出す前にオンライン層への復元が必要です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/storage/blobs/storage-blob-storage-tiers"
      },
      {
        "number": 74,
        "category": "データストレージの設計",
        "prompt": "更新から90日を過ぎたログだけを自動でクール層に移します。独自の定期プログラムを保守せずに済む方法は？",
        "choices": [
          "アカウントの既定層をクールに変更",
          "削除の論理保持を90日にする",
          "Blobライフサイクル管理のルール",
          "ストレージの冗長性を変更"
        ],
        "correct": 2,
        "reasons": [
          "個々の更新からの日数を判定できません。",
          "削除後の復元期間で、移動条件ではありません。",
          "最終更新からの日数を条件に層を変更できます。",
          "複製方法を変えてもアクセス層は移りません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-overview"
      },
      {
        "number": 75,
        "category": "データストレージの設計",
        "prompt": "Cosmos DBで、別の利用者による更新も含め、読み取りの遅れに時間またはバージョン数で上限を設けたい。常に最新までは求めません。上限を指定する整合性は？",
        "choices": [
          "有界整合性制約（Bounded staleness）",
          "セッション",
          "一貫性のあるプレフィックス",
          "最終的な整合性"
        ],
        "correct": 0,
        "reasons": [
          "書き込みからの遅れを時間や更新数で制限できます。",
          "同一セッションの保証が中心で、全員の遅れの上限は指定できません。",
          "書き込み順序を守りますが遅れの上限は指定しません。",
          "収束までの遅れに指定の上限がありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/cosmos-db/consistency-levels"
      },
      {
        "number": 76,
        "category": "データストレージの設計",
        "prompt": "Cosmos DBで売上年月だけをパーティションキーにすると書き込みが当月に集中します。店舗数は多く負荷は均等で、照会は必ず店舗と年月を指定します。店舗ごとに月単位で分散するキーは？",
        "choices": [
          "年月だけ",
          "全店共通の会社コード",
          "毎回異なる乱数",
          "店舗IDと年月を結合した値"
        ],
        "correct": 3,
        "reasons": [
          "当月への集中が続きます。",
          "すべて同じ値になります。",
          "分散しても店舗と年月から照会先を特定できません。",
          "当月でも店舗ごとに分かれ、照会時にキーを特定できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/cosmos-db/partitioning-overview"
      },
      {
        "number": 77,
        "category": "事業継続の設計",
        "prompt": "単一リージョン内でゾーン障害に備え、Blobを複数ゾーンに同期複製します。別リージョンには複製できません。どの冗長性を選びますか？",
        "choices": [
          "LRS",
          "GRS",
          "ZRS",
          "GZRS"
        ],
        "correct": 2,
        "reasons": [
          "単一の物理拠点内で複製します。",
          "別リージョンにも複製します。",
          "同じリージョンの複数ゾーンに同期複製します。",
          "ゾーンに加えて別リージョンにも複製します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy"
      },
      {
        "number": 78,
        "category": "事業継続の設計",
        "prompt": "プライマリはゾーン冗長とし、障害時にはアカウントの切り替えを待たずに別リージョンのBlobを読みたい。多少古い値は許容します。どれを選びますか？",
        "choices": [
          "GZRS",
          "RA-GRS",
          "ZRS",
          "RA-GZRS"
        ],
        "correct": 3,
        "reasons": [
          "切り替え前のセカンダリ読み取りがありません。",
          "セカンダリは読めますがプライマリはゾーン冗長ではありません。",
          "別リージョンのコピーがありません。",
          "ゾーン冗長と非同期の地域間複製に加え、セカンダリを直接読めます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy"
      },
      {
        "number": 79,
        "category": "事業継続の設計",
        "prompt": "Site Recoveryで本番VMを動かしたまま復旧訓練をします。本番ネットワークと通信せずに復旧先で起動を確かめるには？",
        "choices": [
          "計画フェールオーバーで本番を移す",
          "隔離した仮想ネットワークにテストフェールオーバー",
          "本番と同じネットワークにテスト用VMを接続",
          "レプリケーションの状態だけを見る"
        ],
        "correct": 1,
        "reasons": [
          "本番の切り替えが発生します。",
          "本番の稼働を保ち、独立した環境で確認できます。",
          "訓練環境の通信を分離できません。",
          "実際の起動は確認できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/site-recovery/site-recovery-test-failover-to-azure"
      },
      {
        "number": 80,
        "category": "事業継続の設計",
        "prompt": "ストレージアカウント内でコンテナー全体を誤って削除しました。同じ名前は再利用していません。削除から7日間、コンテナー単位で戻せるよう事前に有効にするのは？",
        "choices": [
          "コンテナーの論理的な削除",
          "Blobの論理的な削除だけ",
          "Blobのバージョン管理だけ",
          "ゾーン冗長化だけ"
        ],
        "correct": 0,
        "reasons": [
          "指定した保持期間中は削除したコンテナーを復元できます。",
          "コンテナー自体の削除に対応するには別の保護が必要です。",
          "個別の版を残すだけではコンテナーを復元できません。",
          "正規の削除も複製されるため元に戻せません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/storage/blobs/soft-delete-container-overview"
      },
      {
        "number": 81,
        "category": "インフラストラクチャの設計",
        "prompt": "配送依頼の送信直後に通信が途切れ、同じ依頼を再送する場合があります。パーティションなしのService Bus Standardキューで、10分以内の再送をキューへの追加時に除く設計は？",
        "choices": [
          "再送のたびに新しいMessageIdを発行する",
          "有効期限を10分にする",
          "重複検出期間を10分にし、同じ配送依頼の再送には同じMessageIdを使う",
          "配送先ごとにセッションを分ける"
        ],
        "correct": 2,
        "reasons": [
          "毎回別の識別子では同じ依頼と判定できません。",
          "有効期限は未処理のメッセージを保持する時間で、再送を識別しません。",
          "指定期間内に記録されたMessageIdなら再送分を破棄します。受信側での再処理への備えは別途必要です。",
          "セッションは関連する処理の順序管理に使い、再送自体を除去しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/service-bus-messaging/duplicate-detection"
      },
      {
        "number": 82,
        "category": "インフラストラクチャの設計",
        "prompt": "月次帳票の生成に5分かかる。ブラウザーには受付結果をすぐ返し、後から同じ依頼の進捗を問い合わせられるようにしたい。どの応答設計が合う？",
        "choices": [
          "完成するまで最初の応答を保留する",
          "問い合わせのたびに生成を新規依頼する",
          "受付時に完成済みとだけ返す",
          "受付時に202と状態確認先を返す"
        ],
        "correct": 3,
        "reasons": [
          "受付結果をすぐに返せません。",
          "元の処理の進捗確認になりません。",
          "後の失敗や進行状態を追跡できません。",
          "長い処理と通信を切り離し、依頼ごとの状態を照会できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/async-request-reply"
      },
      {
        "number": 83,
        "category": "インフラストラクチャの設計",
        "prompt": "旅行予約で宿の確保後に交通手段が確保できなかった。各社の予約は個別に確定し、共通トランザクションは使えない。規約に沿って宿の予約を取り消す設計は？",
        "choices": [
          "補償トランザクション",
          "全社共通のDBロールバック",
          "検索結果のキャッシュを削除する",
          "予約状況の表示だけを未確定に戻す"
        ],
        "correct": 0,
        "reasons": [
          "完了済みの操作に対応する取消処理を業務規則に沿って行います。",
          "共通トランザクションがないため使えません。",
          "確定済みの予約は取り消されません。",
          "宿側に予約が残ります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction"
      },
      {
        "number": 84,
        "category": "インフラストラクチャの設計",
        "prompt": "販売システムで受注時は複雑な業務規則を検証する。一覧画面は少し遅れてもよいので、集計済みの専用モデルを独立して拡張したい。適切な設計は？",
        "choices": [
          "更新モデルをそのまま一覧画面に使う",
          "CQRSで更新用と参照用のモデルを分離する",
          "参照と更新のすべてを同じ直列処理にする",
          "一覧を開くたびに受注処理を再実行する"
        ],
        "correct": 1,
        "reasons": [
          "参照用の専用モデルがありません。",
          "更新時の検証と一覧の読み取りを別々に最適化できます。",
          "読み取りだけを拡張しにくくなります。",
          "参照で業務データを変更してしまいます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/cqrs"
      },
      {
        "number": 85,
        "category": "インフラストラクチャの設計",
        "prompt": "店舗端末のAPIは稼働中でも、必須の台帳サービスが使えないと受け付けられない。外部監視からこの状態を判別したい。どの設計がよい？",
        "choices": [
          "プロセスの存在だけを確認する",
          "静的なロゴだけを取得する",
          "必須の依存先も軽量に確認し、結果だけ返す監視用エンドポイント",
          "直近のデプロイ日時だけを取得する"
        ],
        "correct": 2,
        "reasons": [
          "台帳の停止を判断できません。",
          "業務APIとは別の経路が正常でも成功します。",
          "処理に必要な依存先を含めて利用可否を判定できます。",
          "現在の利用可否は分かりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/health-endpoint-monitoring"
      },
      {
        "number": 86,
        "category": "インフラストラクチャの設計",
        "prompt": "商品紹介ページで公開画像の取得がアプリサーバーの負荷の大半を占める。画像ごとの動的処理は不要。アプリを経由する転送を減らす設計は？",
        "choices": [
          "公開用ストレージから画像を直接配信する",
          "アプリで毎回画像を再生成する",
          "画像をDBに移しアプリから配信する",
          "アプリの台数だけを増やす"
        ],
        "correct": 0,
        "reasons": [
          "静的なファイルの転送をアプリから分離できます。",
          "処理負荷が増えます。",
          "配信経路にアプリが残ります。",
          "負荷は分散しますが経由する転送量は減りません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/static-content-hosting"
      },
      {
        "number": 87,
        "category": "ID・ガバナンス・監視の設計",
        "prompt": "夜間は利用者がいない予約サイトで、複数地域から定期的に公開ページを取得し、応答時間と期待する文字列を確認したい。何を使う？",
        "choices": [
          "実利用者のページビューだけ",
          "Application Insightsの標準可用性テスト",
          "VMのCPUメトリックだけ",
          "管理操作のアクティビティログ"
        ],
        "correct": 1,
        "reasons": [
          "利用者がいなければ観測できません。",
          "利用者の操作がなくても複数の場所から定期的に要求を送れます。",
          "ページの内容は確認できません。",
          "利用者向けページの応答を測りません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-monitor/app/availability"
      },
      {
        "number": 88,
        "category": "ID・ガバナンス・監視の設計",
        "prompt": "大量のリクエストを処理するサービスで、全件の保存は不要。残した要求については依存先の呼び出しを関連付けて追跡したい。どの単位でサンプリングする？",
        "choices": [
          "依存先の記録をすべて破棄する",
          "関連する各記録を独立に抽選する",
          "保存後に表示件数だけ減らす",
          "一つのトレース内で採否をそろえる"
        ],
        "correct": 3,
        "reasons": [
          "呼び出し先を追跡できません。",
          "処理の一部だけが欠ける場合があります。",
          "取り込むデータ量は減りません。",
          "関連する処理のまとまりを維持しやすくなります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-monitor/app/sampling"
      },
      {
        "number": 89,
        "category": "ID・ガバナンス・監視の設計",
        "prompt": "Log Analyticsの分析ログ取り込み量が毎日ほぼ一定で多い。すべての記録を維持したまま、一定量の利用を約束して費用を抑えられるか検討する。比較対象は？",
        "choices": [
          "従量課金とコミットメントレベル",
          "保持期間を短縮した場合だけ",
          "アラートの通知先を減らした場合だけ",
          "サンプリングで半数を除いた場合"
        ],
        "correct": 0,
        "reasons": [
          "日々の実績量から一定量を契約した場合の費用と比較できます。",
          "取り込み単価を比較できません。",
          "ログ取り込みの契約とは別です。",
          "全件を維持する条件に反します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-monitor/logs/cost-logs"
      },
      {
        "number": 90,
        "category": "ID・ガバナンス・監視の設計",
        "prompt": "廃止予定のシステム1件だけ、例外が審査で承認された。Azure Policyの割り当てを組織に残し、期限後は自動的に通常評価へ戻したい。何を設計する？",
        "choices": [
          "組織全体の割り当てを削除する",
          "対象に有効期限付きのポリシー免除を設定する",
          "期限をタグに書くだけ",
          "対象を恒久的に別の管理グループへ移す"
        ],
        "correct": 1,
        "reasons": [
          "他のシステムも評価されません。",
          "免除対象と期限を記録し、期限後は免除が適用されません。",
          "タグの値だけでは評価は変わりません。",
          "指定した期限での自動復帰になりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/governance/policy/concepts/exemption-structure"
      },
      {
        "number": 91,
        "category": "ID・ガバナンス・監視の設計",
        "prompt": "同じコンテナーに複数部署のBlobがある。承認済みの部署別グループに、管理されたBlobインデックスタグが自部署と一致する場合だけ読み取りを許す。ほかにアクセス権はない。適した設計は？",
        "choices": [
          "コンテナー全体に無条件の読み取り権限を与える",
          "リソースグループに部署タグだけを付ける",
          "部署ごとに保存層を変える",
          "Blobデータ閲覧ロールにAzure ABAC条件を付ける"
        ],
        "correct": 3,
        "reasons": [
          "部署の区別がなくなります。",
          "個々のBlobの読み取り条件にはなりません。",
          "保存層はデータアクセスの認可条件ではありません。",
          "ロールで許可する読み取りを属性の条件で絞れます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/role-based-access-control/conditions-overview"
      },
      {
        "number": 92,
        "category": "ID・ガバナンス・監視の設計",
        "prompt": "社内標準とは異なる方法で同等の統制を実現しており、審査でも確認済み。Azure Policyの免除に、別の方法で目的を満たしたことを表す区分を記録したい。どれを使う？",
        "choices": [
          "Waiver",
          "Audit",
          "Mitigated",
          "Deny"
        ],
        "correct": 2,
        "reasons": [
          "非準拠を受け入れる免除で、代替策による達成とは区別されます。",
          "評価時の効果であり免除区分ではありません。",
          "別の方法でポリシーの目的を満たしている場合の区分です。",
          "要求を拒否する効果であり免除区分ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/governance/policy/concepts/exemption-structure"
      },
      {
        "number": 93,
        "category": "データストレージの設計",
        "prompt": "複数のLinux VMで共有する作業領域が必要です。既存アプリはNFS 4.1のマウントを前提とし、自社でファイルサーバーを保守したくない。どの構成を選ぶ？",
        "choices": [
          "Azure FilesのSMB専用共有",
          "各VMのローカルディスク",
          "自社管理のNFSサーバーVM",
          "Azure FilesのNFS 4.1共有"
        ],
        "correct": 3,
        "reasons": [
          "NFSを前提とするアプリにそのまま使えません。",
          "他のVMと同じファイルを共有できません。",
          "ファイルサーバーの運用が必要です。",
          "指定されたプロトコルで複数のクライアントから利用できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/storage/files/files-nfs-protocol"
      },
      {
        "number": 94,
        "category": "データストレージの設計",
        "prompt": "Azure Cosmos DBで更新Aの後に更新Bを行う。別の利用者に最新値がすぐに見えなくてもよいが、Aを反映せずBだけを反映した状態は見せたくない。同じ論理パーティションでこの順序を保証する最も弱い整合性は？",
        "choices": [
          "結果整合性",
          "強固な整合性",
          "一貫性のあるプレフィックス",
          "有界整合性制約"
        ],
        "correct": 2,
        "reasons": [
          "反映の順序までは保証しません。",
          "最新の確定値まで要求するため条件より強くなります。",
          "更新順を保った途中までの状態を読み取れます。",
          "順序に加えて遅れの上限も課します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/cosmos-db/consistency-levels"
      },
      {
        "number": 95,
        "category": "データストレージの設計",
        "prompt": "Azure Cosmos DBの単一リージョン構成で、書き込みが正常に確定した後は別セッションからの読み取りにも常に最新の確定値が必要です。どの整合性を選ぶ？",
        "choices": [
          "セッション整合性",
          "強固な整合性",
          "結果整合性",
          "一貫性のあるプレフィックス"
        ],
        "correct": 1,
        "reasons": [
          "自分の書き込みが読める保証はセッション単位です。",
          "最新のコミット済みの値を読む要件に合います。",
          "古い値が一時的に見える可能性があります。",
          "順序は保ちますが最新とは限りません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/cosmos-db/consistency-levels"
      },
      {
        "number": 96,
        "category": "データストレージの設計",
        "prompt": "既存のSSISパッケージを大幅に書き直さず、Azure Data Factoryからマネージドな実行環境で動かしたい。何を選ぶ？",
        "choices": [
          "Azure-SSIS統合ランタイム",
          "通常のAzure統合ランタイム",
          "セルフホステッド統合ランタイム",
          "スケジュールトリガーだけ"
        ],
        "correct": 0,
        "reasons": [
          "SSISパッケージの実行環境を提供します。",
          "クラウドのデータ移動などを担い、SSISの実行環境とは異なります。",
          "プライベート環境とのデータ移動などに使い、SSIS専用の管理環境ではありません。",
          "処理の開始時刻は決められますが実行環境は提供しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/data-factory/concepts-integration-runtime"
      },
      {
        "number": 97,
        "category": "データストレージの設計",
        "prompt": "Blobへの追加や更新、削除を後から日次で読み返したい。処理が停止した日も、記録を保持して後日追いつけるようにする。ストレージ側にどの仕組みを用意する？",
        "choices": [
          "毎晩のファイル名一覧だけ",
          "最終更新時刻だけを取得する",
          "Blob変更フィード",
          "利用容量の合計を保存する"
        ],
        "correct": 2,
        "reasons": [
          "同日中に作成して削除したファイルが残りません。",
          "削除済みの対象を追えません。",
          "変更記録を保持し、後で読み取って処理できます。",
          "同じ容量の上書きなど、個々の変更を区別できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/storage/blobs/storage-blob-change-feed"
      },
      {
        "number": 98,
        "category": "事業継続の設計",
        "prompt": "規定の保存期間が終わるまで、対応するAzure Backupの復旧ポイントを保持する。管理者による期間短縮を防ぎ、保護設定そのものも元に戻せない設計は？",
        "choices": [
          "不変性を有効化するがロックしない",
          "バックアップコンテナーの不変性を有効化してロックする",
          "通知メールを追加する",
          "バックアップ頻度だけを上げる"
        ],
        "correct": 1,
        "reasons": [
          "不変性を解除できる状態です。",
          "ロック後は不変性を解除できず、保持期間を短縮する変更も制限されます。",
          "変更を知らせても操作自体を制限しません。",
          "取得間隔を短くしても保持期間は守れません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-immutable-vault-concept"
      },
      {
        "number": 99,
        "category": "事業継続の設計",
        "prompt": "Azure Backupで誤って保護対象のバックアップデータを削除した場合に備え、削除後の一定期間は元に戻せる猶予を設けたい。対応する機能は？",
        "choices": [
          "バックアップデータの論理削除",
          "VMの自動スケール",
          "バックアップジョブの成功通知",
          "ファイル共有の容量拡張"
        ],
        "correct": 0,
        "reasons": [
          "完全削除までの期間に復旧の機会を残します。",
          "処理能力を調整する機能です。",
          "取得後の誤削除からは復旧できません。",
          "削除されたバックアップの保持には関係しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-security-feature-cloud"
      },
      {
        "number": 100,
        "category": "事業継続の設計",
        "prompt": "災害時に予備リージョンで注文の受付を継続した。主リージョンは復旧したが、予備側だけに新規注文が残っている。主系へ戻す前の計画に含めるべきことは？",
        "choices": [
          "主系が起動した時点で全利用者を戻す",
          "障害直前のバックアップだけで主系を再開する",
          "両側で別々に受付を続け同期しない",
          "予備側から変更を同期し、整合性と書き込み先を確認して切り戻す"
        ],
        "correct": 3,
        "reasons": [
          "予備側のみの注文が主系から見えません。",
          "障害中の注文が反映されません。",
          "データの差が広がります。",
          "復旧中の注文も保持し、二つの拠点で更新が分かれるのを防ぎます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery"
      }
    ]
  }
};
