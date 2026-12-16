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
      }
    ]
  }
};
