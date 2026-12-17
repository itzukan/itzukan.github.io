window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "クラウドネイティブなアプリケーションの設計",
        "prompt": "写真の受付後、利用者にはすぐ受付番号を返します。サムネイル作成は指定したCloud Runの処理先に渡し、キュー側で毎秒の送信数と失敗時の再試行を制御したい。何を使いますか？",
        "choices": [
          "受付処理内で画像変換の完了を待つ",
          "画像ごとにCloud Tasksへタスクを登録する",
          "Cloud Schedulerで毎夜1回だけ処理先を呼ぶ",
          "Cloud Loggingに画像名を記録するだけにする"
        ],
        "correct": 1,
        "reasons": [
          "処理時間がそのまま受付の待ち時間になります。",
          "HTTPタスクを非同期に送り、キューで配信レートと再試行を設定できます。",
          "時刻を決めるだけでは写真ごとの送信制御になりません。",
          "記録だけでは画像処理を起動できません。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/triggering/using-tasks"
      },
      {
        "number": 2,
        "category": "クラウドネイティブなアプリケーションの設計",
        "prompt": "毎晩、倉庫の在庫を集計するコンテナを起動し、計算が終われば終了します。HTTPサーバーを用意せずCloud Runで実行する単位は？",
        "choices": [
          "サービス",
          "リビジョンへのトラフィック分割",
          "ジョブ",
          "サービスの最小インスタンス数"
        ],
        "correct": 2,
        "reasons": [
          "リクエストを受けるサーバーが必要です。",
          "サービスの配信割合を調整する機能です。",
          "処理を完了して終了するコンテナに適しています。",
          "待機数を決めても集計処理は起動しません。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/overview/what-is-cloud-run"
      },
      {
        "number": 3,
        "category": "クラウドネイティブなアプリケーションの設計",
        "prompt": "図書館の人気本ランキングは数分古くても構いません。複数のAPIインスタンスが同じ集計を繰り返すため、共通のインメモリキャッシュを置くには？",
        "choices": [
          "各プロセスの変数",
          "Cloud Storageのアーカイブ",
          "Cloud Trace",
          "Memorystore for Redis"
        ],
        "correct": 3,
        "reasons": [
          "別のインスタンスから同じ値を参照できません。",
          "長期保存向けでメモリ上の共有キャッシュではありません。",
          "遅延の分析に使うサービスです。",
          "集計済みの値をメモリ上で共有できます。"
        ],
        "reference": "https://docs.cloud.google.com/memorystore/docs/redis/redis-overview"
      },
      {
        "number": 4,
        "category": "クラウドネイティブなアプリケーションの設計",
        "prompt": "配送会社から預かったAPIキーを、アプリのイメージを作り直さずに更新します。値の版と参照権限をまとめて管理するサービスは？",
        "choices": [
          "Secret Manager",
          "Cloud Buildのビルド履歴",
          "Artifact Registryのイメージタグ",
          "Cloud Logging"
        ],
        "correct": 0,
        "reasons": [
          "シークレットのバージョンとアクセス権を管理します。",
          "ビルドの記録が目的です。",
          "タグは成果物を識別するためのものです。",
          "処理の記録先であり、秘密情報を残すべきではありません。"
        ],
        "reference": "https://docs.cloud.google.com/secret-manager/docs/overview"
      },
      {
        "number": 5,
        "category": "クラウドネイティブなアプリケーションの設計",
        "prompt": "予約確定後に座席を確保し、成功時だけ発券APIを呼び、失敗時は取消APIへ分岐します。サービス間の順序と条件を一つの定義で管理するには？",
        "choices": [
          "Cloud Schedulerの時刻指定だけ",
          "Pub/Subで全サービスに同時配信するだけ",
          "Workflows",
          "Cloud Trace"
        ],
        "correct": 2,
        "reasons": [
          "前の処理結果で分岐できません。",
          "結果に応じた実行順は保証できません。",
          "複数のAPI呼び出しと条件分岐を記述できます。",
          "実行経路を分析しても呼び出しは制御しません。"
        ],
        "reference": "https://docs.cloud.google.com/workflows/docs/overview"
      },
      {
        "number": 6,
        "category": "クラウドネイティブなアプリケーションの設計",
        "prompt": "一時帳票専用のCloud Storageバケットで、作成後30日を過ぎたオブジェクトを順次削除対象にしたい。独自の巡回処理を作らずに済む設定は？",
        "choices": [
          "30日の保持ポリシーだけ",
          "ストレージクラスの変更だけ",
          "バージョニングの有効化だけ",
          "経過日数を条件とするライフサイクルのDelete"
        ],
        "correct": 3,
        "reasons": [
          "期間中の削除を制限しますが、期間後の削除は予約しません。",
          "保管方法が変わってもファイルは残ります。",
          "世代管理は日数による削除を指定しません。",
          "条件を満たしたオブジェクトを自動削除の対象にできます。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/lifecycle"
      },
      {
        "number": 7,
        "category": "アプリケーションのビルドとテスト",
        "prompt": "Cloud Buildで単体テストが失敗したら、後続のイメージ作成を実行させたくありません。通常の終了コードを使う設定は？",
        "choices": [
          "テストにallowFailureを指定する",
          "テストを先に置き、失敗を許容せず、成功後にだけ作成する",
          "両方を開始時から並列にする",
          "テストを作成後に置く"
        ],
        "correct": 1,
        "reasons": [
          "失敗してもビルドが続行され得ます。",
          "前段が異常終了すれば依存する後段は開始されません。",
          "結果が出る前に作成が始まります。",
          "失敗判明時には既に作成されています。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/build-config-file-schema"
      },
      {
        "number": 8,
        "category": "アプリケーションのビルドとテスト",
        "prompt": "Cloud Buildの最初のステップで生成した仕様書を、次の別コンテナで読みます。同じビルド内で既定の共有場所に渡すには？",
        "choices": [
          "/workspaceにファイルを書く",
          "最初のコンテナのメモリに置く",
          "最初のコンテナの専用一時領域に置く",
          "標準出力にファイル名だけ出す"
        ],
        "correct": 0,
        "reasons": [
          "ステップ間で内容が維持される共有ボリュームです。",
          "プロセスのメモリは次のコンテナと共有されません。",
          "共有マウント外の変更は引き継がれません。",
          "名前だけでは内容は渡りません。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/configuring-builds/pass-data-between-steps"
      },
      {
        "number": 9,
        "category": "アプリケーションのビルドとテスト",
        "prompt": "リポジトリのmainブランチに変更が届くたびに、Cloud Buildで回帰テストを開始したい。変更がない日は実行しません。どの設定が合いますか？",
        "choices": [
          "毎日午前0時の定時実行",
          "mainへのプッシュを条件にしたビルドトリガー",
          "ビルドのタイムアウト延長",
          "テスト結果の保管期間延長"
        ],
        "correct": 1,
        "reasons": [
          "変更のない日にも起動します。",
          "対象ブランチのイベントに応じて起動します。",
          "開始条件には影響しません。",
          "実行後の保存に関する設定です。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/triggers"
      },
      {
        "number": 10,
        "category": "アプリケーションのビルドとテスト",
        "prompt": "複数チームがビルドしたコンテナイメージを、Google CloudのマネージドなDockerリポジトリに集めたい。保存先は？",
        "choices": [
          "Artifact Registry",
          "Cloud Buildのビルドログ",
          "Cloud Runのリビジョン一覧",
          "Cloud Trace"
        ],
        "correct": 0,
        "reasons": [
          "Docker形式の成果物を保存し配布できます。",
          "ビルド中の出力を記録します。",
          "サービスの配備履歴を管理します。",
          "リクエストの処理時間を追跡します。"
        ],
        "reference": "https://docs.cloud.google.com/artifact-registry/docs/overview"
      },
      {
        "number": 11,
        "category": "アプリケーションのビルドとテスト",
        "prompt": "Cloud Buildで準備の後に独立した二つのテストを並列に走らせ、両方の成功後に集計したい。waitForをどう設定しますか？",
        "choices": [
          "後のテストは先のテストを待つ",
          "集計は準備だけを待つ",
          "両テストは準備を待たず開始する",
          "両テストは準備を待ち、集計は両テストを待つ"
        ],
        "correct": 3,
        "reasons": [
          "テストが直列になります。",
          "テスト完了前に集計できてしまいます。",
          "必要な準備が終わっていない可能性があります。",
          "依存関係を指定して必要な部分だけ並列化できます。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/build-config-file-schema"
      },
      {
        "number": 12,
        "category": "デプロイのためのアプリケーション構成",
        "prompt": "Cloud Runで新版に本番リクエストの約5%だけを送り、残りは旧版のままにします。何を調整しますか？",
        "choices": [
          "新版のメモリ上限",
          "新版のタイムアウト",
          "リビジョンごとのトラフィック割合",
          "旧版の環境変数だけ"
        ],
        "correct": 2,
        "reasons": [
          "処理できるデータ量は変わっても配信比率は決まりません。",
          "処理時間の上限を指定します。",
          "新版5%、旧版95%を指定できます。",
          "リクエストの振り分けは変わりません。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/rollouts-rollbacks-traffic-migration"
      },
      {
        "number": 13,
        "category": "デプロイのためのアプリケーション構成",
        "prompt": "昼休み明けの最初のアクセスが遅く、原因はCloud Runの起動時間でした。費用が増えても待機中のインスタンスを確保するには？",
        "choices": [
          "最小インスタンス数を1以上にする",
          "最大インスタンス数だけ増やす",
          "タイムアウトを長くする",
          "応答ログの保存期間を短くする"
        ],
        "correct": 0,
        "reasons": [
          "あらかじめ起動したインスタンスを維持できます。",
          "台数の下限は変わりません。",
          "起動待ちの短縮にはなりません。",
          "起動のタイミングには影響しません。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/configuring/min-instances"
      },
      {
        "number": 14,
        "category": "デプロイのためのアプリケーション構成",
        "prompt": "Cloud Runで同一インスタンス内の二つのリクエストが同時に作業領域を使えません。サービス全体では複数台を並行稼働させたい場合の設定は？",
        "choices": [
          "サービスの最大台数を1にする",
          "最小台数を2にする",
          "インスタンスごとの最大同時リクエスト数を1にする",
          "CPU数を1にする"
        ],
        "correct": 2,
        "reasons": [
          "複数台にできず、台内の並行処理も制限できません。",
          "台ごとの同時実行数は変わりません。",
          "各台で一度に処理する要求を一つに絞れます。",
          "単一CPUでも複数要求は並行し得ます。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/configuring/concurrency"
      },
      {
        "number": 15,
        "category": "デプロイのためのアプリケーション構成",
        "prompt": "GKE上の状態を持たないWeb APIを常に3レプリカで動かし、順次バージョン更新したい。適切なワークロードは？",
        "choices": [
          "Job",
          "Deployment",
          "CronJob",
          "DaemonSet"
        ],
        "correct": 1,
        "reasons": [
          "処理の完了を目指す用途です。",
          "指定したレプリカ数を維持しローリング更新できます。",
          "決まった時刻にジョブを起動します。",
          "対象ノードごとにPodを配置するため台数はノード構成に依存します。"
        ],
        "reference": "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/deployment"
      },
      {
        "number": 16,
        "category": "デプロイのためのアプリケーション構成",
        "prompt": "Cloud Runの新リビジョンを通常のサービスURLにはまだ流さず、許可されたテスターが固有のURLで試します。どうしますか？",
        "choices": [
          "新リビジョンに1%流す",
          "ビルドにラベルだけ付ける",
          "旧リビジョンに全量流して通常URLだけを使う",
          "新リビジョンの配信を0%にしトラフィックタグを付ける"
        ],
        "correct": 3,
        "reasons": [
          "一般のリクエストが届き得ます。",
          "リビジョンを直接呼ぶURLはできません。",
          "通常URLでは旧版に届きます。",
          "既定の配信を変えずタグ付きURLで対象を指定できます。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/rollouts-rollbacks-traffic-migration"
      },
      {
        "number": 17,
        "category": "Google Cloudサービスとの連携",
        "prompt": "注文イベントを在庫管理と売上集計の両方で独立に受け取ります。片方の処理が遅れても他方は先へ進めたい。Pub/Subの構成は？",
        "choices": [
          "一つのサブスクリプションを二者で取り合う",
          "一つのトピックに用途別の二つのサブスクリプション",
          "トピックだけを作る",
          "集計が完了してから在庫側に転送する"
        ],
        "correct": 1,
        "reasons": [
          "処理が分担され、両者への配信にはなりません。",
          "両者がそれぞれ配信を受けて確認応答できます。",
          "各用途で受け取る購読設定がありません。",
          "集計の遅れが在庫側にも影響します。"
        ],
        "reference": "https://docs.cloud.google.com/pubsub/docs/pubsub-basics"
      },
      {
        "number": 18,
        "category": "Google Cloudサービスとの連携",
        "prompt": "Firestoreで残席数を読み、空席があれば残席を減らして予約を作ります。同時予約時に読み取った残席が変われば再評価する仕組みは？",
        "choices": [
          "事前に読んでからバッチ書き込みするだけ",
          "残席だけを無条件に減算する",
          "予約作成後に別処理で残席を確認する",
          "トランザクション内で残席を読み更新と予約作成を行う"
        ],
        "correct": 3,
        "reasons": [
          "事前の値が最新かを再評価しません。",
          "空席の有無を判定しません。",
          "満席でも先に予約が成立し得ます。",
          "読み取った文書の競合時には処理を再試行できます。"
        ],
        "reference": "https://docs.cloud.google.com/firestore/native/docs/manage-data/transactions"
      },
      {
        "number": 19,
        "category": "Google Cloudサービスとの連携",
        "prompt": "Cloud Storageで読んだ設定ファイルを編集しました。読み取り後に別担当が更新していたら上書きせずに止めたい。書き込みに添える条件は？",
        "choices": [
          "ifGenerationMatchに読み取った世代番号を指定",
          "ifGenerationMatchに0を指定",
          "同じファイル名を指定するだけ",
          "内容のサイズだけ比較する"
        ],
        "correct": 0,
        "reasons": [
          "現在の世代が一致する場合だけ書き込めます。",
          "現行オブジェクトがない場合の新規作成向けです。",
          "名前から途中の更新は判定できません。",
          "同じ長さの変更を区別できません。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/request-preconditions"
      },
      {
        "number": 20,
        "category": "Google Cloudサービスとの連携",
        "prompt": "注文APIから在庫と配送のサービスを順に呼び出します。遅かった1件について呼び出しの親子関係と各処理時間を見たい。計装済みなら何を見ますか？",
        "choices": [
          "月間リクエスト数",
          "ビルドの成功率",
          "Cloud Traceのトレースとスパン",
          "インスタンスの合計数"
        ],
        "correct": 2,
        "reasons": [
          "個別の処理時間は分かりません。",
          "配備前の結果であり実行経路は分かりません。",
          "一つの要求に連なる処理を時系列で追えます。",
          "個々の呼び出し関係は残りません。"
        ],
        "reference": "https://docs.cloud.google.com/trace/docs/overview"
      },
      {
        "number": 21,
        "category": "Google Cloudサービスとの連携",
        "prompt": "Pub/Subで何度再配信しても処理できない注文を、通常の購読とは別に集めて調査したい。何を設定しますか？",
        "choices": [
          "専用のデッドレタートピックと調査用の購読",
          "メッセージの保持期間を短縮",
          "通常購読の受信者を増員",
          "すべてのメッセージを即時に確認応答"
        ],
        "correct": 0,
        "reasons": [
          "必要な権限を設定すると、配信試行回数の目安を超えたメッセージを別のトピックへ転送できます。",
          "期限切れになっても調査先には転送されません。",
          "繰り返し失敗する注文を隔離できません。",
          "処理失敗を再配信できなくなります。"
        ],
        "reference": "https://docs.cloud.google.com/pubsub/docs/dead-letter-topics"
      },
      {
        "number": 22,
        "category": "クラウドネイティブなアプリケーションの設計",
        "prompt": "Cloud Runでセッションアフィニティを有効にした買い物サイトです。インスタンスが終了してもカートを維持するには？",
        "choices": [
          "インスタンスのメモリだけに保存する",
          "同じ台の一時ファイルだけに保存する",
          "最大台数を1にするだけ",
          "カートを共有データストアに保存する"
        ],
        "correct": 3,
        "reasons": [
          "終了時にカートが失われます。",
          "新しい台からは参照できません。",
          "台数を制限してもインスタンスの交代は起きます。",
          "同じインスタンスへの転送は保証されないため、別の台でも状態を読めるようにします。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/configuring/session-affinity"
      },
      {
        "number": 23,
        "category": "クラウドネイティブなアプリケーションの設計",
        "prompt": "Cloud Runの画像処理サービスだけに、指定バケットの画像を読む権限を与えます。配備担当と実行時の権限を分けるには？",
        "choices": [
          "配備担当者だけに閲覧権限を付ける",
          "専用のサービスアカウントを実行用に割り当て、対象バケットで閲覧権限を付ける",
          "ビルド用のアカウントだけに権限を付ける",
          "画像処理用に全プロジェクトの管理権限を与える"
        ],
        "correct": 1,
        "reasons": [
          "配備した人の権限は自動でアプリに渡りません。",
          "実行中のコードが使う主体と対象範囲を限定できます。",
          "ビルドとサービス実行は別の処理です。",
          "読み取りに必要な範囲を超えます。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/securing/service-identity"
      },
      {
        "number": 24,
        "category": "クラウドネイティブなアプリケーションの設計",
        "prompt": "開発PCでは開発者用の認証情報、クラウドでは実行環境に割り当てたサービスアカウントを使います。認証情報の場所をコードに埋め込まず同じクライアントライブラリを使う仕組みは？",
        "choices": [
          "Cloud Trace",
          "Cloud Buildの置換変数",
          "Application Default Credentials",
          "ロードバランサのセッション維持"
        ],
        "correct": 2,
        "reasons": [
          "呼び出し経路を追跡します。",
          "ビルド時の値を差し替える機能です。",
          "環境に応じて利用可能な認証情報を探します。",
          "通信の転送先を調整します。"
        ],
        "reference": "https://docs.cloud.google.com/docs/authentication/application-default-credentials"
      },
      {
        "number": 25,
        "category": "クラウドネイティブなアプリケーションの設計",
        "prompt": "商品写真を何百万枚も保管します。写真は名前で指定してファイル全体を読み書きし、表の結合は不要です。バケットとオブジェクトで管理するサービスは？",
        "choices": [
          "Cloud SQL",
          "Cloud Storage",
          "Firestore",
          "Pub/Sub"
        ],
        "correct": 1,
        "reasons": [
          "リレーショナルデータベースです。",
          "画像などのバイナリをオブジェクト単位で保管します。",
          "ドキュメントとコレクションで管理します。",
          "メッセージを配信する仕組みです。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/objects"
      },
      {
        "number": 26,
        "category": "クラウドネイティブなアプリケーションの設計",
        "prompt": "複数リージョンで運営する予約システムです。関係表と強い整合性を持つトランザクションを使い、書き込み負荷に合わせて水平拡張する分散データベースは？",
        "choices": [
          "Spanner",
          "Cloud Storage",
          "Memorystoreのキャッシュ",
          "Cloud SQLの読み取りレプリカだけ"
        ],
        "correct": 0,
        "reasons": [
          "リレーショナルな処理と水平拡張を両立できます。",
          "複数の関係表をトランザクションで更新する用途ではありません。",
          "永続的な分散リレーショナル基盤とは役割が異なります。",
          "読み取りの分散だけでは書き込みを水平拡張できません。"
        ],
        "reference": "https://docs.cloud.google.com/spanner/docs/overview"
      },
      {
        "number": 27,
        "category": "クラウドネイティブなアプリケーションの設計",
        "prompt": "店舗の点検アプリで、店舗ごとの点検記録をドキュメントとして保存し、変更をモバイル端末でリアルタイムに購読したい。標準SDKで実現できるのは？",
        "choices": [
          "Cloud Storageの署名付きURL",
          "Cloud Build",
          "BigQueryの定期クエリ",
          "Firestore"
        ],
        "correct": 3,
        "reasons": [
          "指定オブジェクトへの一時的なアクセスに使います。",
          "ソフトウェアのビルドを実行します。",
          "一定間隔の集計であり、変更の即時購読ではありません。",
          "ドキュメントの変更をリスナーで受け取れます。"
        ],
        "reference": "https://docs.cloud.google.com/firestore/native/docs/overview"
      },
      {
        "number": 28,
        "category": "クラウドネイティブなアプリケーションの設計",
        "prompt": "公開サイトの同じホスト名で、/images/と/api/をパスに応じて別のバックエンドへ転送します。HTTPSのリクエストを見て振り分ける構成は？",
        "choices": [
          "DNSのAレコードを二つ登録",
          "ポート番号だけで振り分ける",
          "外部アプリケーションロードバランサのURLマップ",
          "インスタンス数を増やすだけ"
        ],
        "correct": 2,
        "reasons": [
          "DNSはURLのパスを判定しません。",
          "同じHTTPSポートではパスの違いを識別できません。",
          "ホストやパスに基づき転送先を選べます。",
          "台数を変えてもパスのルールは作られません。"
        ],
        "reference": "https://docs.cloud.google.com/load-balancing/docs/https"
      },
      {
        "number": 29,
        "category": "アプリケーションのビルドとテスト",
        "prompt": "Cloud Buildの同じ設定を開発用と検証用に使います。ビルドごとに対象名を渡すユーザー定義の置換変数として有効な名前は？",
        "choices": [
          "_TARGET",
          "TARGET",
          "_target",
          "_TARGET-NAME"
        ],
        "correct": 0,
        "reasons": [
          "先頭の下線と大文字の名前が規則を満たします。",
          "ユーザー定義に必要な下線がありません。",
          "小文字はこの命名規則に合いません。",
          "ハイフンは許可される文字に含まれません。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/configuring-builds/substitute-variable-values"
      },
      {
        "number": 30,
        "category": "アプリケーションのビルドとテスト",
        "prompt": "Cloud Buildで全体は30分まで許可しますが、応答しなくなった単体テストだけは5分で打ち切りたい。どこに5分のtimeoutを設定しますか？",
        "choices": [
          "ビルド全体",
          "キューの待機期限",
          "該当テストのビルドステップ",
          "Cloud Runのリクエスト設定"
        ],
        "correct": 2,
        "reasons": [
          "他のステップも含めて5分に制限されます。",
          "実行開始前の待ち時間の制限です。",
          "そのステップの実行時間を制限できます。",
          "配備先の応答時間を制御する設定です。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/build-config-file-schema"
      },
      {
        "number": 31,
        "category": "アプリケーションのビルドとテスト",
        "prompt": "Firestoreのローカルエミュレータで結合テストを繰り返すと、前のテストの文書が次の検索に混ざります。毎回空の状態から始めるには？",
        "choices": [
          "アプリのログを削除する",
          "検索結果を逆順にする",
          "テスト間の待ち時間を延ばすだけ",
          "各テスト前にエミュレータのデータ消去を完了させる"
        ],
        "correct": 3,
        "reasons": [
          "保存済みの文書は残ります。",
          "並びを変えても前の文書は残ります。",
          "時間の経過は初期化を保証しません。",
          "テスト用データを初期化してから条件をそろえられます。"
        ],
        "reference": "https://firebase.google.com/docs/emulator-suite/connect_firestore"
      },
      {
        "number": 32,
        "category": "アプリケーションのビルドとテスト",
        "prompt": "ローカルのPub/Subエミュレータで配信テストを行います。再起動後にも同じテストを再現するため、起動ごとに用意すべきものは？",
        "choices": [
          "前の起動時のメッセージIDだけ",
          "テスト用のトピックとサブスクリプション",
          "本番トピックへの接続",
          "ログ表示の色設定"
        ],
        "correct": 1,
        "reasons": [
          "IDだけでは配信先を構成できません。",
          "エミュレータのリソースは実行中のセッションに限られます。",
          "ローカル環境での独立したテストになりません。",
          "メッセージを送受信するリソースは作られません。"
        ],
        "reference": "https://docs.cloud.google.com/pubsub/docs/emulator"
      },
      {
        "number": 33,
        "category": "デプロイのためのアプリケーション構成",
        "prompt": "Cloud Runサービスの受信コンテナがローカルでは起動しますが、ループバックだけで待ち受けています。Cloud Runから要求を受けるための待ち受け先は？",
        "choices": [
          "127.0.0.1とPORTのポート",
          "任意の空きポートだけを自動選択",
          "待ち受けず起動直後に正常終了",
          "0.0.0.0と環境変数PORTのポート"
        ],
        "correct": 3,
        "reasons": [
          "同じコンテナ内からの接続に限られます。",
          "指定された転送先ポートと一致する保証がありません。",
          "サービスはリクエストを受けられません。",
          "外部から届く要求を指定ポートで受けられます。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/container-contract"
      },
      {
        "number": 34,
        "category": "デプロイのためのアプリケーション構成",
        "prompt": "Cloud Runのサービスで初期辞書の読み込みに時間がかかります。読み込みが終わったことを専用のHTTP応答で確認してから起動成功と判断するには？",
        "choices": [
          "HTTPスタートアッププローブ",
          "稼働中の生存確認だけ",
          "最小インスタンス数を増やすだけ",
          "CPU使用率の集計"
        ],
        "correct": 0,
        "reasons": [
          "初期化の完了を起動時に判定できます。",
          "起動時の初期化完了を判定するための設定ではありません。",
          "辞書を読めたかは確認できません。",
          "負荷から初期化成功を断定できません。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/configuring/healthchecks"
      },
      {
        "number": 35,
        "category": "デプロイのためのアプリケーション構成",
        "prompt": "Cloud Runサービスの環境変数で表示言語を変更します。既存のリビジョンにどのような影響がありますか？",
        "choices": [
          "過去の全リビジョンが書き換わる",
          "変更後の設定を持つ新しいリビジョンが作られる",
          "元のコンテナイメージが書き換わる",
          "同じプロジェクトの全サービスに反映される"
        ],
        "correct": 1,
        "reasons": [
          "既存のリビジョンは変更されません。",
          "環境変数はリビジョン単位の設定です。",
          "実行時設定とイメージは別です。",
          "設定したサービスの範囲を超えません。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/configuring/services/environment-variables"
      },
      {
        "number": 36,
        "category": "デプロイのためのアプリケーション構成",
        "prompt": "GKEのクラスタ内だけで使う在庫APIです。Podの入れ替えでIPが変わっても、別のPodから一定のサービス名で接続するには？",
        "choices": [
          "現在のPodのIPを固定値として書く",
          "外部公開用のロードバランサを作る",
          "ClusterIPのServiceを作る",
          "コンテナのタグを固定するだけ"
        ],
        "correct": 2,
        "reasons": [
          "Podを作り直すと古いIPが残ります。",
          "内部限定という要件を超えます。",
          "内部の安定した接続先から対象Podに転送できます。",
          "イメージの指定では接続先を維持できません。"
        ],
        "reference": "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/service"
      },
      {
        "number": 37,
        "category": "デプロイのためのアプリケーション構成",
        "prompt": "Cloud Runジョブで日報の出力が正常に完了しました。処理を終えたコンテナが成功を伝える方法は？",
        "choices": [
          "終了コード1で終了する",
          "HTTPサーバーを起動して待機し続ける",
          "成功とログに書いて異常終了する",
          "終了コード0で終了する"
        ],
        "correct": 3,
        "reasons": [
          "失敗として扱われます。",
          "終了しないため完了を伝えられません。",
          "ログの文面では終了コードを上書きできません。",
          "ジョブの正常完了を表します。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/container-contract"
      },
      {
        "number": 38,
        "category": "Google Cloudサービスとの連携",
        "prompt": "同じリージョンから店舗ごとの在庫変更をPub/Subに発行します。順序付き配信を有効にし、店舗内だけ順序を保ちたい。順序キーには何を使いますか？",
        "choices": [
          "毎回異なるイベントID",
          "全店舗共通の固定値",
          "店舗ID",
          "発行時刻の秒数"
        ],
        "correct": 2,
        "reasons": [
          "同じ店舗でも別のキーになります。",
          "無関係な店舗まで同じ順序に拘束します。",
          "同じ店舗のイベントが同じキーにまとまります。",
          "時刻が違えば同じ店舗でも別のキーになります。"
        ],
        "reference": "https://docs.cloud.google.com/pubsub/docs/ordering"
      },
      {
        "number": 39,
        "category": "Google Cloudサービスとの連携",
        "prompt": "指定バケットに画像が新規保存されたときだけCloud Runの変換サービスを呼びたい。定期的な一覧取得をせずにイベントを渡すには？",
        "choices": [
          "Cloud Schedulerで毎分起動する",
          "Eventarcで対象バケットのオブジェクト確定イベントを指定する",
          "削除イベントだけを受け取る",
          "バケットの容量だけを監視する"
        ],
        "correct": 1,
        "reasons": [
          "保存の有無に関係なく起動します。",
          "保存が完了したイベントを対象サービスに転送できます。",
          "保存した時点で処理されません。",
          "処理対象のオブジェクトを個別に特定できません。"
        ],
        "reference": "https://docs.cloud.google.com/eventarc/docs/overview"
      },
      {
        "number": 40,
        "category": "Google Cloudサービスとの連携",
        "prompt": "Cloud Loggingで注文番号と処理段階を別々の項目として絞り込みたい。自由文の文字列解析を避ける出力形式は？",
        "choices": [
          "注文番号と処理段階を別フィールドにした構造化JSONログ",
          "二つをつないだ自由文だけ",
          "処理時間だけを記録する",
          "全注文の合計件数だけを記録する"
        ],
        "correct": 0,
        "reasons": [
          "jsonPayload内の各項目を指定して検索できます。",
          "項目ごとに分ける処理が必要です。",
          "注文番号と段階が残りません。",
          "個々の注文を識別できません。"
        ],
        "reference": "https://docs.cloud.google.com/logging/docs/structured-logging"
      },
      {
        "number": 41,
        "category": "Google Cloudサービスとの連携",
        "prompt": "GoogleのAIP-158に従う一覧APIで100件を指定しました。応答は60件ですが、next_page_tokenに値があります。全件を取得するには？",
        "choices": [
          "60件で終了する",
          "同じ条件で返されたトークンを次のpage_tokenに渡す",
          "トークンを数値に変換して1を足す",
          "トークンを指定せず最初の要求を繰り返す"
        ],
        "correct": 1,
        "reasons": [
          "指定件数より少なくても続きがある場合があります。",
          "次のページを取得し、トークンが空になるまで続けます。",
          "トークンは中身を解釈せず使います。",
          "最初のページを再取得してしまいます。"
        ],
        "reference": "https://google.aip.dev/158"
      },
      {
        "number": 42,
        "category": "Google Cloudサービスとの連携",
        "prompt": "写真一覧でCloud Storageのオブジェクト名とサイズだけを表示します。JSON APIから届く各項目の余分なメタデータを減らすには？",
        "choices": [
          "fieldsで必要な項目を指定する",
          "1ページの件数だけ減らす",
          "取得後に画面で列を隠す",
          "名前順に並べ替える"
        ],
        "correct": 0,
        "reasons": [
          "部分レスポンスで必要なフィールドだけを返せます。",
          "件数を減らしても個々の項目の列は減りません。",
          "非表示にしても転送は済んでいます。",
          "順序を変えても返る情報量は減りません。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/json_api/v1/how-tos/performance"
      },
      {
        "number": 43,
        "category": "Google Cloudサービスとの連携",
        "prompt": "倉庫アプリがCloud Storageから在庫表を読み取るとき、一時的な503が返ります。自動再試行のないクライアントで、再試行の集中を避ける設計は？",
        "choices": [
          "全端末で即座に連続再試行する",
          "全端末で毎秒ちょうど同時に再試行する",
          "待ち時間を指数的に延ばし、ランダムな揺らぎと上限を設ける",
          "取得失敗を在庫ゼロとして確定する"
        ],
        "correct": 2,
        "reasons": [
          "集中して負荷が高まります。",
          "時刻がそろったままで混雑が続き得ます。",
          "待ち時間の延長と分散で再試行の集中を抑え、上限で待ち過ぎを防げます。",
          "取得失敗と在庫なしは別の状態です。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/retry-strategy"
      },
      {
        "number": 44,
        "category": "アプリケーションのビルドとテスト",
        "prompt": "Cloud Buildで作ったコンテナイメージを、ビルドが成功した場合だけビルド終了時に自動でレジストリに送ります。生成したイメージ名を指定するトップレベルの項目は？",
        "choices": [
          "stepsの各ステップのid",
          "timeout",
          "logsBucket",
          "images"
        ],
        "correct": 3,
        "reasons": [
          "idは依存関係などでステップを識別します。",
          "実行時間の上限です。",
          "ログの保存先を指定します。",
          "指定したイメージをビルド成功後にプッシュします。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/build-config-file-schema"
      },
      {
        "number": 45,
        "category": "クラウドネイティブなアプリケーションの設計",
        "prompt": "毎日何度も読まれ、数日で差し替える商品画像をCloud Storageに置きます。最低保存期間がなく、取り出し料金もないクラスは？",
        "choices": [
          "Nearline",
          "Standard",
          "Coldline",
          "Archive"
        ],
        "correct": 1,
        "reasons": [
          "最低保存期間は30日で取り出し料金もあります。",
          "頻繁に利用するデータ向けで、短期の差し替えにも対応します。",
          "最低保存期間は90日です。",
          "最低保存期間は365日で長期保存向けです。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/storage-classes"
      },
      {
        "number": 46,
        "category": "クラウドネイティブなアプリケーションの設計",
        "prompt": "写真アプリで一つのCloud Storageバケットを使い、対応する二つのリージョンを自分で指定して地理的に分散したい。どのロケーションを選びますか？",
        "choices": [
          "単一リージョン",
          "マルチリージョン",
          "オブジェクトのストレージクラス",
          "構成可能なデュアルリージョン"
        ],
        "correct": 3,
        "reasons": [
          "複数ゾーンに分散してもリージョンは一つです。",
          "広域を選べますが個々の保管リージョンは指定できません。",
          "利用頻度に応じた区分であり保管場所の指定ではありません。",
          "対応する組み合わせから二つのリージョンを指定できます。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/bucket-locations"
      },
      {
        "number": 47,
        "category": "クラウドネイティブなアプリケーションの設計",
        "prompt": "Cloud SQL for MySQLで、同一リージョン内のゾーン障害時に別ゾーンの待機系へ自動で切り替えたい。どの構成にしますか？",
        "choices": [
          "高可用性のリージョン構成",
          "単一ゾーンでCPUを増やす",
          "日次バックアップだけを有効化",
          "通常の読み取りレプリカを作るだけ"
        ],
        "correct": 0,
        "reasons": [
          "別ゾーンにスタンバイを持ち、自動フェイルオーバーに対応します。",
          "障害時の切り替え先がありません。",
          "復元用のデータは残りますが自動切り替え先にはなりません。",
          "読み取り負荷の分散だけでは待機系への自動切り替えになりません。"
        ],
        "reference": "https://docs.cloud.google.com/sql/docs/mysql/high-availability"
      },
      {
        "number": 48,
        "category": "クラウドネイティブなアプリケーションの設計",
        "prompt": "多数の温度計から毎秒Bigtableに書き込みます。端末IDは十分に分散しており、検索は端末ごとの時間範囲が中心です。書き込みの集中も避けやすい行キーは？",
        "choices": [
          "昇順の時刻の後に端末ID",
          "端末IDだけ",
          "端末IDの後に固定長の時刻",
          "毎回無関係な乱数だけ"
        ],
        "correct": 2,
        "reasons": [
          "新しい書き込みが近いキー範囲に集中します。",
          "同じ端末の時刻別の行を区別できません。",
          "端末ごとに書き込み先が分かれ、同じ端末の記録が時刻順に並びます。",
          "端末と時間を指定した範囲検索が難しくなります。"
        ],
        "reference": "https://docs.cloud.google.com/bigtable/docs/schema-design"
      },
      {
        "number": 49,
        "category": "クラウドネイティブなアプリケーションの設計",
        "prompt": "非公開のCloud Runサービスを別のCloud Runサービスから呼びます。呼び出し元には起動権限を付与済みです。受信側の標準URLを対象にした認証に使うものは？",
        "choices": [
          "対象サービスのURLをaudienceとするGoogle署名付きIDトークン",
          "プロジェクト名だけ",
          "ビルドの識別番号",
          "Cloud TraceのトレースID"
        ],
        "correct": 0,
        "reasons": [
          "受信側が対象と呼び出し元の身元を確認できます。",
          "呼び出し元の身元は証明できません。",
          "ビルドを識別する値で、呼び出しの証明ではありません。",
          "リクエストの追跡用です。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/authenticating/service-to-service"
      },
      {
        "number": 50,
        "category": "クラウドネイティブなアプリケーションの設計",
        "prompt": "注文APIがリクエストごとにCloud SQLへの接続を新規作成し、接続確立の待ち時間が増えています。接続数を抑えて再利用するには？",
        "choices": [
          "各要求で接続を作り閉じずに残す",
          "上限付き接続プールから借り、処理後に返す",
          "接続タイムアウトだけを延ばす",
          "SQLの結果だけをログに残す"
        ],
        "correct": 1,
        "reasons": [
          "利用できない接続が増え続けます。",
          "既存接続を再利用し、プールごとの接続数も制御できます。",
          "接続を再利用する仕組みは増えません。",
          "記録しても接続確立の回数は変わりません。"
        ],
        "reference": "https://docs.cloud.google.com/sql/docs/mysql/manage-connections"
      },
      {
        "number": 51,
        "category": "アプリケーションのビルドとテスト",
        "prompt": "品質確認を通過したイメージだけを配備するため、Binary Authorizationで検査担当の証明を必須にしました。検査済みのイメージに対して何を作成しますか？",
        "choices": [
          "合格という名前のタグだけ",
          "テスト件数の集計表だけ",
          "対象ダイジェストに結び付く署名付きの証明（attestation）",
          "リリース予定日だけ"
        ],
        "correct": 2,
        "reasons": [
          "付け替え可能な名前は要求された署名付き証明ではありません。",
          "集計だけでは対象イメージの証明が作られません。",
          "ポリシーが指定した証明の有無を配備時に検証できます。",
          "日付から検査結果は判定できません。"
        ],
        "reference": "https://docs.cloud.google.com/binary-authorization/docs/overview"
      },
      {
        "number": 52,
        "category": "アプリケーションのビルドとテスト",
        "prompt": "Cloud Buildで古い候補のテストが長くキューに残ると、開始時には結果が不要になります。実行時間とは別に、開始を待てる時間を制限する項目は？",
        "choices": [
          "ステップのtimeout",
          "waitFor",
          "images",
          "queueTtl"
        ],
        "correct": 3,
        "reasons": [
          "そのステップが実行されてからの制限です。",
          "ステップ間の依存を指定します。",
          "成功後に送信するイメージを指定します。",
          "キューに置かれたままのビルドの有効期間を指定します。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/build-config-file-schema"
      },
      {
        "number": 53,
        "category": "アプリケーションのビルドとテスト",
        "prompt": "Cloud BuildのDockerビルドで毎回同じ依存パッケージを入れ直しています。前回のイメージを取得済みで、再利用できる層をキャッシュ元にする指定は？",
        "choices": [
          "--no-cache",
          "新しいタグを付けるだけ",
          "--cache-from",
          "ログの保持期間を延長する"
        ],
        "correct": 2,
        "reasons": [
          "キャッシュの利用を止めます。",
          "出力名だけではキャッシュ元を指定できません。",
          "既存イメージをビルドキャッシュの候補にできます。",
          "ビルドの層は再利用されません。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/optimize-builds/speeding-up-builds"
      },
      {
        "number": 54,
        "category": "アプリケーションのビルドとテスト",
        "prompt": "昨日から結合テストが不安定です。Cloud Buildで特定の失敗した実行について、どのステップが失敗したかとログを確認する入口は？",
        "choices": [
          "ビルド履歴から該当するビルドの詳細を開く",
          "イメージのタグ一覧",
          "本番サービスのトラフィック設定",
          "ソースファイルの更新時刻だけ"
        ],
        "correct": 0,
        "reasons": [
          "実行単位でステップやログを照合できます。",
          "成果物が残らない失敗もあり、実行ログを確認できません。",
          "配信の割合を調べる画面です。",
          "ビルド時のエラーは分かりません。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/view-build-results"
      },
      {
        "number": 55,
        "category": "デプロイのためのアプリケーション構成",
        "prompt": "GKEのWeb APIで、平均CPU使用率に応じてDeploymentのPod数を3〜12の範囲で自動調整したい。何を使いますか？",
        "choices": [
          "Vertical Pod Autoscaler",
          "クラスタのノード自動スケーリングだけ",
          "Serviceのポート設定",
          "Horizontal Pod Autoscaler"
        ],
        "correct": 3,
        "reasons": [
          "Podあたりのリソース要求を調整します。",
          "ノード数の調整だけではDeploymentの希望Pod数は変わりません。",
          "通信の転送先を定義します。",
          "指標と目標値に応じてレプリカ数を調整します。"
        ],
        "reference": "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/horizontalpodautoscaler"
      },
      {
        "number": 56,
        "category": "デプロイのためのアプリケーション構成",
        "prompt": "Cloud Runの各インスタンスが下流のDBに接続します。急増時の負荷を抑えるため、サービス全体で増える台数に上限の目安を設けたい。どの設定ですか？",
        "choices": [
          "最小インスタンス数",
          "サービスの最大インスタンス数",
          "リクエストタイムアウト",
          "インスタンス当たりのメモリ"
        ],
        "correct": 1,
        "reasons": [
          "待機させる台数の下限です。",
          "台数の増加を抑えます。一時的な超過も考え、DB側の制限も別に設けます。",
          "応答までの時間を制限します。",
          "1台が使える容量で、台数の上限ではありません。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/configuring/max-instances"
      },
      {
        "number": 57,
        "category": "デプロイのためのアプリケーション構成",
        "prompt": "Cloud Runの処理がリクエストタイムアウトを超え、利用者に504が返りました。重複登録を防ぐために考慮すべき挙動は？",
        "choices": [
          "処理した変更はすべて自動で取り消される",
          "必ずコンテナが直ちに終了する",
          "504は登録成功を保証する",
          "接続が閉じてもコンテナ内では処理が続く場合がある"
        ],
        "correct": 3,
        "reasons": [
          "応答の期限はDBのロールバックを保証しません。",
          "タイムアウトだけで強制終了するとは限りません。",
          "応答が間に合わなかったことしか判断できません。",
          "再送時は既に登録されていないか識別できる設計が必要です。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/configuring/request-timeout"
      },
      {
        "number": 58,
        "category": "デプロイのためのアプリケーション構成",
        "prompt": "Cloud RunでSecret Managerの値を環境変数として読み込みます。同一リビジョン内で起動時刻が違う台にも同じ版を渡すには？",
        "choices": [
          "常にlatestを参照する",
          "台数の上限を増やす",
          "シークレットのバージョン番号を固定する",
          "環境変数名に日付を入れるだけ"
        ],
        "correct": 2,
        "reasons": [
          "更新後に起動した台は別の版を取得し得ます。",
          "参照する版の指定は変わりません。",
          "起動時の参照先を特定の版にそろえられます。",
          "名前だけでは取得するバージョンは決まりません。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/configuring/services/secrets"
      },
      {
        "number": 59,
        "category": "Google Cloudサービスとの連携",
        "prompt": "Pub/Subのプル購読で、画像処理が最初の確認期限より長くかかることがあります。完了後に確認応答しつつ、処理中の期限切れを減らすには？",
        "choices": [
          "処理開始前に必ず確認応答する",
          "処理中のメッセージの確認期限を必要に応じて延長する",
          "トピックの名前を変更する",
          "最初の確認期限を短くするだけ"
        ],
        "correct": 1,
        "reasons": [
          "失敗時に再配信されなくなります。",
          "リース管理で処理時間を確保し、完了後に確認応答できます。",
          "受信済みメッセージの期限には関係しません。",
          "長い処理ではさらに早く期限を迎えます。"
        ],
        "reference": "https://docs.cloud.google.com/pubsub/docs/lease-management"
      },
      {
        "number": 60,
        "category": "Google Cloudサービスとの連携",
        "prompt": "Cloud Loggingで同じHTTPリクエストの親ログと処理中の子ログをまとめたい。異なるログ名で同じ時間帯に記録される各エントリで、共通にする値は？",
        "choices": [
          "同じリクエストを示すtraceの値",
          "すべての要求に共通のサービス名だけ",
          "同じ重大度だけ",
          "処理したインスタンスの名前だけ"
        ],
        "correct": 0,
        "reasons": [
          "共通のトレースで関連するログをまとめられます。",
          "別の要求のログも混ざります。",
          "重大度は要求を識別しません。",
          "同じ台が複数の要求を処理できます。"
        ],
        "reference": "https://docs.cloud.google.com/logging/docs/view/correlate-logs"
      },
      {
        "number": 61,
        "category": "Google Cloudサービスとの連携",
        "prompt": "Pub/Subで新しい集計処理を試します。更新直前の確認応答の状態を保存し、問題があれば有効期間内にその状態へ戻して再処理したい。更新前に作るものは？",
        "choices": [
          "トピックのラベル",
          "配信件数のグラフ",
          "サブスクリプションのスナップショット",
          "メッセージの順序キー"
        ],
        "correct": 2,
        "reasons": [
          "ラベルは分類用で確認応答の状態を持ちません。",
          "件数から個別の配信状態は復元できません。",
          "保存した確認応答の状態にシークできます。再処理で集計が重複しない設計も必要です。",
          "順序キーは同じキー内の配信順に関する指定です。"
        ],
        "reference": "https://docs.cloud.google.com/pubsub/docs/replay-overview"
      },
      {
        "number": 62,
        "category": "クラウドネイティブなアプリケーションの設計",
        "prompt": "商品写真を同じオブジェクト名で更新します。差し替える前の世代も非現行版として同じバケットで管理したい。Cloud Storageのどの機能を使いますか？",
        "choices": [
          "オブジェクトのバージョニング",
          "ストレージクラスの変更",
          "キャッシュの有効期限延長",
          "名前順の一覧表示"
        ],
        "correct": 0,
        "reasons": [
          "置換前の現行版が非現行版として残ります。",
          "保管料金の区分を変えても世代は管理されません。",
          "一時的なコピーは過去の世代を保管する仕組みではありません。",
          "上書き前のデータは一覧の並び順では保存できません。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/object-versioning"
      },
      {
        "number": 63,
        "category": "クラウドネイティブなアプリケーションの設計",
        "prompt": "保存期間が確定した帳票をCloud Storageで管理します。設定後に担当者がバケットの保持期間を短縮できないようにする機能は？",
        "choices": [
          "ロックしない保持ポリシー",
          "期限後の自動削除ルール",
          "保存先を別のリージョンにする",
          "保持ポリシーのロック"
        ],
        "correct": 3,
        "reasons": [
          "権限のある担当者が期間を短縮できます。",
          "削除時期を決めても保持期間の変更は防げません。",
          "地理的な配置と保持期間の変更制限は別です。",
          "ロック後は削除や期間短縮ができないため、事前の確認が必要です。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/bucket-lock"
      },
      {
        "number": 64,
        "category": "クラウドネイティブなアプリケーションの設計",
        "prompt": "申込者に自分の受付票だけを10分間ダウンロードしてもらいます。Cloud Storageのバケットを公開せず、申込者にGoogleアカウントを求めない方法は？",
        "choices": [
          "全ファイルを一般公開する",
          "本人確認後に対象ファイルの読み取り用署名付きURLを短い期限で渡す",
          "バケット名だけを案内する",
          "ファイル名に日付を入れるだけ"
        ],
        "correct": 1,
        "reasons": [
          "他の申込者の票も対象になります。",
          "対象と操作と期限を指定できます。URLを持つ人が使えるため共有先にも注意します。",
          "非公開ファイルへの読み取り権限は得られません。",
          "日付の文字列で権限は失効しません。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/access-control/signed-urls"
      },
      {
        "number": 65,
        "category": "クラウドネイティブなアプリケーションの設計",
        "prompt": "Cloud SQLの注文DBで、多少の遅延を許容する売上集計が注文登録を圧迫しています。登録先は維持して集計の読み取り負荷を分散するには？",
        "choices": [
          "高可用性構成の待機系に直接集計を送る",
          "バックアップの回数だけ増やす",
          "読み取りレプリカに集計クエリを送る",
          "接続の待機時間だけ延ばす"
        ],
        "correct": 2,
        "reasons": [
          "待機系は通常の読み取り専用接続先ではありません。",
          "集計クエリの実行場所は変わりません。",
          "複製の遅れを許容できる参照処理を別の台に移せます。",
          "集計処理は引き続き登録先で実行されます。"
        ],
        "reference": "https://docs.cloud.google.com/sql/docs/mysql/replication"
      },
      {
        "number": 66,
        "category": "クラウドネイティブなアプリケーションの設計",
        "prompt": "世界各地の利用者が同じ公開カタログ画像を繰り返し取得します。配信元へのアクセスを減らし利用者に近い場所から返すサービスは？",
        "choices": [
          "Cloud Trace",
          "Cloud CDN",
          "Cloud Build",
          "Cloud Scheduler"
        ],
        "correct": 1,
        "reasons": [
          "遅延を調べますが画像は配信しません。",
          "キャッシュ可能なコンテンツをエッジから配信できます。",
          "ビルド処理を実行します。",
          "定時実行を管理する仕組みです。"
        ],
        "reference": "https://docs.cloud.google.com/cdn/docs/overview"
      },
      {
        "number": 67,
        "category": "クラウドネイティブなアプリケーションの設計",
        "prompt": "異なる言語で作る二つのサービスで、gRPCの呼び出し方法と送受信する型を共有します。Protocol Buffersを使う場合に両チームで管理する契約は？",
        "choices": [
          "サービスとメッセージを定義した.protoファイル",
          "一度だけ取得した応答例",
          "コンテナの起動時刻",
          "DNSレコード"
        ],
        "correct": 0,
        "reasons": [
          "メソッドや要求・応答の型から各言語向けのコードを生成できます。",
          "例だけでは全メソッドや要求型を定義できません。",
          "実行記録には通信の型情報がありません。",
          "接続先の名前解決に使う情報です。"
        ],
        "reference": "https://docs.cloud.google.com/endpoints/docs/grpc/about-grpc"
      },
      {
        "number": 68,
        "category": "クラウドネイティブなアプリケーションの設計",
        "prompt": "Firestoreで、あらかじめ値が確定した三つの文書を全件まとめて反映するか、全件反映しないかにしたい。現在値を読む必要がないときの書き込み専用の仕組みは？",
        "choices": [
          "独立した書き込みを順番に送る",
          "独立した書き込みを同時送信する",
          "更新後に件数を表示する",
          "バッチ書き込み"
        ],
        "correct": 3,
        "reasons": [
          "途中で失敗すると先の更新だけ残ります。",
          "並列にしても一括成功は保証されません。",
          "件数を確認しても失敗した更新は取り消されません。",
          "複数の書き込みを一つの原子的な操作にまとめられます。"
        ],
        "reference": "https://docs.cloud.google.com/firestore/native/docs/manage-data/transactions"
      },
      {
        "number": 69,
        "category": "アプリケーションのビルドとテスト",
        "prompt": "Cloud Buildでビルダーの既定の起動コマンドを使い、テスト対象のディレクトリなどを引数のリストで渡します。ステップ内のどの項目ですか？",
        "choices": [
          "args",
          "name",
          "id",
          "waitFor"
        ],
        "correct": 0,
        "reasons": [
          "指定した引数をビルダーに渡します。",
          "実行するビルダーのイメージを指定します。",
          "他のステップから参照する識別名です。",
          "先に完了すべきステップを指定します。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/configuring-builds/create-basic-configuration"
      },
      {
        "number": 70,
        "category": "アプリケーションのビルドとテスト",
        "prompt": "Cloud Buildの一つのステップでscriptに複数行のテスト処理を記述し、同じステップにargsとentrypointも残したら設定エラーになりました。scriptを使い続ける修正は？",
        "choices": [
          "argsだけ外す",
          "argsとentrypointを両方外し必要な処理をscriptにまとめる",
          "entrypointだけ外す",
          "ステップのidだけ変える"
        ],
        "correct": 1,
        "reasons": [
          "entrypointとの競合が残ります。",
          "scriptは同一ステップのどちらの項目とも併用できません。",
          "argsとの競合が残ります。",
          "実行方法の指定は変わりません。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/configuring-builds/run-bash-scripts"
      },
      {
        "number": 71,
        "category": "アプリケーションのビルドとテスト",
        "prompt": "社内の複数のPythonパッケージリポジトリを、利用者には一つの取得先として案内したい。上流の検索優先順位も管理するArtifact Registryの機能は？",
        "choices": [
          "標準リポジトリ単体",
          "一つの外部取得元のキャッシュだけ",
          "仮想リポジトリ",
          "パッケージ名の一覧表"
        ],
        "correct": 2,
        "reasons": [
          "自分で格納した成果物の保管先です。",
          "複数の上流の検索順を設定できません。",
          "複数の上流に対し単一の入口と優先順位を設定できます。",
          "クライアントが利用する取得先は統合されません。"
        ],
        "reference": "https://docs.cloud.google.com/artifact-registry/docs/repositories/virtual-overview"
      },
      {
        "number": 72,
        "category": "アプリケーションのビルドとテスト",
        "prompt": "外部のパッケージを最初に要求したときに取得し、次回はArtifact Registryに保存されたコピーを利用したい。適切な種類は？",
        "choices": [
          "標準リポジトリへの手作業での登録",
          "仮想リポジトリだけでの保管",
          "ビルド履歴の保存",
          "リモートリポジトリ"
        ],
        "correct": 3,
        "reasons": [
          "初回の要求による自動取得にはなりません。",
          "仮想リポジトリ自身は成果物を保管しません。",
          "外部パッケージの本体は保存しません。",
          "上流のパッケージを要求に応じて取得しキャッシュします。"
        ],
        "reference": "https://docs.cloud.google.com/artifact-registry/docs/repositories/remote-overview"
      },
      {
        "number": 73,
        "category": "デプロイのためのアプリケーション構成",
        "prompt": "Cloud Runジョブで100店舗を1店舗1タスクで集計します。接続先の都合で同時に処理するタスクを最大5に抑えたい。どの設定にしますか？",
        "choices": [
          "タスク数5、並列度5",
          "タスク数100、再試行回数5だけ指定",
          "タスク数100、並列度5",
          "タスク数100、並列度100"
        ],
        "correct": 2,
        "reasons": [
          "1店舗1タスクなら5店舗分しかありません。",
          "失敗後の再試行回数は並列度を制限しません。",
          "処理の総数を保ちながら同時実行数を制限できます。",
          "5タスクを超えて実行される可能性があります。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/configuring/parallelism"
      },
      {
        "number": 74,
        "category": "デプロイのためのアプリケーション構成",
        "prompt": "Cloud Runジョブのあるタスクで最大再試行回数を2にしました。初回から毎回失敗し、途中の中止がない場合、そのタスクは初回を含め計何回実行されますか？",
        "choices": [
          "3回",
          "1回",
          "2回",
          "4回"
        ],
        "correct": 0,
        "reasons": [
          "初回1回と再試行2回を合計します。",
          "再試行をゼロにした場合の回数です。",
          "初回を数えていません。",
          "初回の後に3回の再試行が必要です。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/configuring/max-retries"
      },
      {
        "number": 75,
        "category": "デプロイのためのアプリケーション構成",
        "prompt": "Cloud Runサービスで既存のNFS共有をマウントする必要があります。実行環境の世代について適切な判断は？",
        "choices": [
          "第1世代でメモリだけ増やす",
          "第1世代で同時実行数を下げる",
          "第1世代で待ち受けポートを変更する",
          "NFSをサポートする第2世代を使う"
        ],
        "correct": 3,
        "reasons": [
          "容量を増やしてもNFS対応にはなりません。",
          "リクエスト数の制御では対応しません。",
          "受信ポートはファイルシステムの対応を変えません。",
          "NFSを使うには第2世代の実行環境が必要です。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/configuring/execution-environments"
      },
      {
        "number": 76,
        "category": "デプロイのためのアプリケーション構成",
        "prompt": "Cloud Runでサービス起動時の初期計算だけがCPU不足です。通常時のCPU割り当てを維持しながら、起動時に限って一時的に増やす機能は？",
        "choices": [
          "常時のCPU上限を引き上げる",
          "起動時のCPUブースト",
          "起動確認の待ち時間だけ延ばす",
          "同時リクエスト数を増やす"
        ],
        "correct": 1,
        "reasons": [
          "通常時の設定も変わります。",
          "起動中とその直後に追加のCPUを利用できます。",
          "初期計算に使えるCPUは増えません。",
          "起動時のCPU追加にはなりません。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/configuring/services/cpu"
      },
      {
        "number": 77,
        "category": "デプロイのためのアプリケーション構成",
        "prompt": "Cloud Runで同じイメージを再利用し、既定の起動プログラムは変えずに、起動時に渡す引数だけを変更します。何を指定しますか？",
        "choices": [
          "commandに引数だけを書く",
          "ポート番号を変更するだけ",
          "リビジョンの配信割合を変える",
          "commandを上書きせずargsを設定する"
        ],
        "correct": 3,
        "reasons": [
          "実行するコマンド自体を置き換えてしまいます。",
          "受信先の設定であり起動引数の指定ではありません。",
          "リクエストの振り分けだけが変わります。",
          "起動プログラムを維持して引数を置き換えられます。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/configuring/services/containers"
      },
      {
        "number": 78,
        "category": "Google Cloudサービスとの連携",
        "prompt": "Pub/Subに全国の注文が届きます。関西担当の購読で属性regionがkansaiのメッセージだけを配信対象にするには？",
        "choices": [
          "同じ値を本文にだけ入れて本文を購読フィルタで検索する",
          "購読名をkansaiにするだけ",
          "サブスクリプションに属性フィルタを設定する",
          "確認期限を短くする"
        ],
        "correct": 2,
        "reasons": [
          "購読フィルタは本文を検査しません。",
          "名前から属性条件は作られません。",
          "メッセージ属性に基づいて配信対象を限定できます。",
          "配信する地域は変わりません。"
        ],
        "reference": "https://docs.cloud.google.com/pubsub/docs/subscription-message-filter"
      },
      {
        "number": 79,
        "category": "Google Cloudサービスとの連携",
        "prompt": "移動中の端末から大きな動画をCloud Storageへ送ります。通信が途切れても送信済みの範囲を確認して続ける方式は？",
        "choices": [
          "再開可能なアップロード",
          "切断ごとにファイル全体を新規送信する",
          "保存後にストレージクラスを変える",
          "オブジェクトの一覧を名前順に並べる"
        ],
        "correct": 0,
        "reasons": [
          "同じセッションで受領済みの位置から転送を継続できます。",
          "送信済みの部分も送り直します。",
          "転送中断時の再開には使えません。",
          "受領済みのバイト範囲を管理できません。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/resumable-uploads"
      },
      {
        "number": 80,
        "category": "Google Cloudサービスとの連携",
        "prompt": "アプリは在庫不足が起きるたびに1件のログを出しています。コードを変えず、今後の該当ログ件数を時間別にグラフ化したい。何を作りますか？",
        "choices": [
          "ログの保存期間だけ延長する",
          "在庫不足の条件に一致するログベースのカウンタ指標",
          "リクエストの所要時間の分布だけを見る",
          "ビルド成功率のグラフ"
        ],
        "correct": 1,
        "reasons": [
          "保管期間を変えても件数の指標は作られません。",
          "フィルタに一致したログの件数を時系列として集計できます。",
          "在庫不足の発生件数とは異なります。",
          "アプリ稼働中の在庫状態を表しません。"
        ],
        "reference": "https://docs.cloud.google.com/logging/docs/logs-based-metrics"
      },
      {
        "number": 81,
        "category": "デプロイのためのアプリケーション構成",
        "prompt": "Cloud Runジョブのタスクのタイムアウトは10分です。最初の試行は8分後に失敗し、再試行が始まりました。時間制限の扱いは？",
        "choices": [
          "最初の試行の残り2分だけ使える",
          "再試行にも最大10分が適用される",
          "再試行には制限がない",
          "初回分も含めて再試行だけで20分使える"
        ],
        "correct": 1,
        "reasons": [
          "最初の試行と時間枠を共有しません。",
          "タスクの各試行に個別に上限が適用されます。",
          "再試行にも同じ制限があります。",
          "試行ごとの制限を合算して使うことはできません。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/configuring/task-timeout"
      },
      {
        "number": 82,
        "category": "クラウドネイティブなアプリケーションの設計",
        "prompt": "Cloud Storageで誤って削除したオブジェクトを、削除後の一定期間だけ復元できるようにしたい。削除自体は許可する場合に適した機能は？",
        "choices": [
          "ソフトデリート",
          "保持ポリシーのロックだけ",
          "キャッシュの期限延長",
          "ストレージクラスの変更"
        ],
        "correct": 0,
        "reasons": [
          "保持期間内なら削除したオブジェクトを復元できます。",
          "期間中の削除を制限する仕組みです。",
          "配信用のコピーは復元用の保管を保証しません。",
          "保管の区分を変えても削除後の復元期間は設定されません。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/soft-delete"
      },
      {
        "number": 83,
        "category": "クラウドネイティブなアプリケーションの設計",
        "prompt": "Cloud Storageの権限管理をIAMに統一し、オブジェクトごとのACLを使わない方針です。既存の権限を移行した後に有効にする機能は？",
        "choices": [
          "オブジェクトの世代管理",
          "保持ポリシー",
          "アクセスログの保存",
          "均一なバケットレベルのアクセス"
        ],
        "correct": 3,
        "reasons": [
          "更新履歴を扱う機能です。",
          "削除や置換の制限に使います。",
          "操作の記録だけではACLは無効になりません。",
          "ACLを無効にしてIAMでアクセスを管理します。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/uniform-bucket-level-access"
      },
      {
        "number": 84,
        "category": "クラウドネイティブなアプリケーションの設計",
        "prompt": "教材動画は公開直後によく見られますが、その後の再生頻度は作品ごとに異なります。アクセス状況に応じてCloud Storageの保管クラスを自動調整する機能は？",
        "choices": [
          "作成から30日で一律に変更するルール",
          "Autoclass",
          "バケットの既定クラスだけを変更",
          "CDNの有効期限だけを変更"
        ],
        "correct": 1,
        "reasons": [
          "作品ごとの閲覧状況を反映しません。",
          "オブジェクトのアクセスパターンに応じてクラスを変更します。",
          "既存動画の利用頻度を追跡しません。",
          "配信キャッシュの期間と元動画の保管クラスは別です。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/autoclass"
      },
      {
        "number": 85,
        "category": "クラウドネイティブなアプリケーションの設計",
        "prompt": "Firestoreに短時間で大量の受付記録を書き込みます。近い文書IDへの書き込み集中を抑え、受付順は別フィールドで扱う設計は？",
        "choices": [
          "ゼロ埋めした連番をIDにする",
          "同じ日付の後に連番を付ける",
          "自動生成IDを使う",
          "全件で一つの文書だけを更新する"
        ],
        "correct": 2,
        "reasons": [
          "連続した値は近い範囲に並びます。",
          "同じ日の新規IDが近くに集まります。",
          "IDが分散し、連番の文書IDによる集中を抑えられます。",
          "同じ文書で競合が起きやすくなります。"
        ],
        "reference": "https://docs.cloud.google.com/firestore/native/docs/best-practices"
      },
      {
        "number": 86,
        "category": "クラウドネイティブなアプリケーションの設計",
        "prompt": "Spannerの顧客表は顧客IDが主キーです。メールアドレスで1件を探す処理で全表走査を減らし、主キーは維持したい。追加するものは？",
        "choices": [
          "顧客IDだけの追加インデックス",
          "メールアドレスを先頭にしたセカンダリインデックス",
          "バックアップの世代数",
          "結果の表示件数の上限だけ"
        ],
        "correct": 1,
        "reasons": [
          "メールアドレスで絞る経路になりません。",
          "主キー以外の検索経路を用意できます。",
          "復旧用の設定です。",
          "該当行を見つけるまでの走査は残り得ます。"
        ],
        "reference": "https://docs.cloud.google.com/spanner/docs/secondary-indexes"
      },
      {
        "number": 87,
        "category": "クラウドネイティブなアプリケーションの設計",
        "prompt": "Cloud CDNで公開カタログを配信します。URLのlangで本文が変わり、utm_sourceは集計用で本文に影響しません。言語の混在と不要なキャッシュ分割を両方防ぐには？",
        "choices": [
          "キャッシュキーにlangだけを含める",
          "両方を除外する",
          "両方を含める",
          "utm_sourceだけを含める"
        ],
        "correct": 0,
        "reasons": [
          "言語別に分けつつ流入元が違う同じ内容を共有できます。",
          "異なる言語が同じキーになります。",
          "流入元ごとに同じ内容が分かれます。",
          "言語を区別できず流入元で分割されます。"
        ],
        "reference": "https://docs.cloud.google.com/cdn/docs/using-cache-keys"
      },
      {
        "number": 88,
        "category": "アプリケーションのビルドとテスト",
        "prompt": "新入社員全員に、指定したIDEと依存ライブラリを備えた個別のクラウド開発環境を共通構成から配りたい。適したサービスは？",
        "choices": [
          "Cloud Build",
          "Artifact Registry",
          "Cloud Deploy",
          "Cloud Workstations"
        ],
        "correct": 3,
        "reasons": [
          "ビルド実行用で、個別の対話型開発環境の管理が目的ではありません。",
          "成果物を管理します。",
          "リリースの配信を管理します。",
          "構成を管理し、開発者ごとの環境を用意できます。"
        ],
        "reference": "https://docs.cloud.google.com/workstations/docs/overview"
      },
      {
        "number": 89,
        "category": "アプリケーションのビルドとテスト",
        "prompt": "出先のPCにツールをインストールせず、ブラウザでGoogle Cloud CLIが用意されたターミナルを開いて開発用プロジェクトを確認したい。何を使いますか？",
        "choices": [
          "Cloud Shell",
          "Cloud Trace",
          "Cloud Storageの一覧",
          "ビルドのログ画面"
        ],
        "correct": 0,
        "reasons": [
          "ブラウザから利用できるコマンドライン環境です。",
          "要求の処理経路を調べます。",
          "オブジェクトの管理画面です。",
          "実行履歴は読めますが対話型シェルではありません。"
        ],
        "reference": "https://docs.cloud.google.com/shell/docs/overview"
      },
      {
        "number": 90,
        "category": "アプリケーションのビルドとテスト",
        "prompt": "同じCloud Build内でイメージを作り、Artifact Registryに保存してからCloud Runに配備します。新しいイメージを参照できる順番は？",
        "choices": [
          "プッシュ→ビルド→配備",
          "ビルド→プッシュ→配備",
          "配備→ビルド→プッシュ",
          "ビルド→配備→初回プッシュ"
        ],
        "correct": 1,
        "reasons": [
          "生成前に新しいイメージを送れません。",
          "配備時には対象イメージが保存先に存在します。",
          "配備時に新しいイメージがありません。",
          "配備時にはビルド環境内にしかありません。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/configuring-builds/build-test-deploy-artifacts"
      },
      {
        "number": 91,
        "category": "アプリケーションのビルドとテスト",
        "prompt": "Artifact Registryのタグは付け替え可能です。テストで合格したイメージと完全に同じ内容を後で取得するため、リポジトリ名とともに記録する識別子は？",
        "choices": [
          "latestタグだけ",
          "ビルドした曜日",
          "ダイジェスト",
          "保存先のリージョンだけ"
        ],
        "correct": 2,
        "reasons": [
          "別のイメージを指すことがあります。",
          "同じ曜日に複数の成果物があり得ます。",
          "イメージの内容を特定できます。",
          "場所だけではイメージの版を区別できません。"
        ],
        "reference": "https://docs.cloud.google.com/artifact-registry/docs/docker/names"
      },
      {
        "number": 92,
        "category": "アプリケーションのビルドとテスト",
        "prompt": "Cloud Buildのログをチームが作成したCloud Storageバケットに直接保存したい。ビルド構成で保存先のURIを指定する項目は？",
        "choices": [
          "images",
          "queueTtl",
          "waitFor",
          "logsBucket"
        ],
        "correct": 3,
        "reasons": [
          "送信するコンテナイメージを指定します。",
          "開始待ちの有効期間を指定します。",
          "ステップの依存関係を指定します。",
          "ログの書き込み先バケットを指定します。"
        ],
        "reference": "https://docs.cloud.google.com/build/docs/securing-builds/store-manage-build-logs"
      },
      {
        "number": 93,
        "category": "デプロイのためのアプリケーション構成",
        "prompt": "Cloud Runサービスが画像変換中にメモリ上限を超えます。画像1枚分の一時データが大きく、同時処理数を増やすと使用量も増えます。見積もりの出発点は？",
        "choices": [
          "常駐分だけを数える",
          "1日分の全画像サイズを合計する",
          "常駐分に1要求の追加分と同時処理数の積を加える",
          "一時データ量を同時処理数で割る"
        ],
        "correct": 2,
        "reasons": [
          "変換中の一時領域が抜けます。",
          "同時に保持しない画像まで含みます。",
          "同時に保持する一時領域を考慮し、実測で調整できます。",
          "並行処理に伴う増加を逆に見積もっています。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/configuring/services/memory-limits"
      },
      {
        "number": 94,
        "category": "デプロイのためのアプリケーション構成",
        "prompt": "Cloud Runサービスから同じリージョンのVPC内にあるプライベートIPへ接続します。専用コネクタの管理を省きたい場合は？",
        "choices": [
          "Direct VPC egress",
          "受信元の制限だけを変更する",
          "Serverless VPC Accessコネクタを新設する",
          "サービスのURLを変更する"
        ],
        "correct": 0,
        "reasons": [
          "コネクタを介さずにVPCへ送信できます。",
          "外向きの経路は作られません。",
          "接続はできますがコネクタの管理が必要です。",
          "呼び出し先へのネットワーク経路は変わりません。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/configuring/vpc-direct-vpc"
      },
      {
        "number": 95,
        "category": "デプロイのためのアプリケーション構成",
        "prompt": "Cloud Runで既存のVPCコネクタを使用しています。プライベート宛てに加え、一般の外部宛ての通信もVPCの出口で管理します。必要な経路設定が整った後に選ぶ送信範囲は？",
        "choices": [
          "プライベート範囲だけを経由させる",
          "コネクタを外し既定の送信に戻す",
          "受信を内部限定にするだけ",
          "すべてのトラフィックをコネクタ経由にする"
        ],
        "correct": 3,
        "reasons": [
          "一般の外部宛てが対象外になります。",
          "既存のVPC出口を使う指定がなくなります。",
          "送信経路の指定ではありません。",
          "外部宛てもVPC側に送れます。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/configuring/vpc-connectors"
      },
      {
        "number": 96,
        "category": "デプロイのためのアプリケーション構成",
        "prompt": "Cloud Runの公開サイトで外部からのアクセスを外部アプリケーションロードバランサ経由に限定し、内部からの呼び出しも許可します。適切な上り設定は？",
        "choices": [
          "内部のみ",
          "すべて",
          "内部とCloud Load Balancing",
          "送信をVPC経由にするだけ"
        ],
        "correct": 2,
        "reasons": [
          "外部ロードバランサからの公開アクセスが要件を満たしません。",
          "外部からの直接の受信経路も許容します。",
          "内部と外部ロードバランサ経由の受信を許可する区分です。",
          "受信経路は制限されません。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/securing/ingress"
      },
      {
        "number": 97,
        "category": "Google Cloudサービスとの連携",
        "prompt": "Pub/Subの購読先が一時的に混雑しています。否定応答したメッセージの即時再配信を減らし、再試行の間隔を徐々に広げるには？",
        "choices": [
          "メッセージの保持期間を延ばすだけ",
          "順序キーを統一する",
          "即時再配信を選ぶ",
          "購読の再試行ポリシーに指数バックオフを設定"
        ],
        "correct": 3,
        "reasons": [
          "保存期間は再試行間隔ではありません。",
          "配信順に関する指定です。",
          "待ち時間を広げる目的に反します。",
          "再配信の待ち時間をメッセージごとに調整できます。"
        ],
        "reference": "https://docs.cloud.google.com/pubsub/docs/subscription-retry-policy"
      },
      {
        "number": 98,
        "category": "Google Cloudサービスとの連携",
        "prompt": "センサーからPub/Subに届く記録を、変換せずCloud Storageのファイルにまとめたい。独自の購読アプリを稼働させずに済む方法は？",
        "choices": [
          "BigQueryサブスクリプションだけ",
          "プル購読を作って受信処理を置かない",
          "Cloud Storageサブスクリプション",
          "トピックの保持期間を延ばすだけ"
        ],
        "correct": 2,
        "reasons": [
          "出力先がテーブルです。",
          "ファイルに書き出す利用者がいません。",
          "指定したバケットにメッセージをまとめて書き出せます。",
          "バケットに転送されません。"
        ],
        "reference": "https://docs.cloud.google.com/pubsub/docs/create-cloudstorage-subscription"
      },
      {
        "number": 99,
        "category": "Google Cloudサービスとの連携",
        "prompt": "Cloud Loggingに今後届く注文サービスのエラーログだけをBigQueryへ送り、SQLで分析します。どの設定を使いますか？",
        "choices": [
          "条件と宛先データセットを指定したログシンク",
          "ログエクスプローラの検索条件を保存するだけ",
          "ログベースの件数指標だけを作る",
          "トレースの表示期間を変更する"
        ],
        "correct": 0,
        "reasons": [
          "条件に一致する新しいログを転送できます。",
          "再検索はできますが転送されません。",
          "個々のログ本文がデータセットに入りません。",
          "ログの宛先は変わりません。"
        ],
        "reference": "https://docs.cloud.google.com/logging/docs/export"
      },
      {
        "number": 100,
        "category": "Google Cloudサービスとの連携",
        "prompt": "同じCloud Storageバケットに保存した同一ストレージクラスのCSV断片10個を、指定順で一つにつなげます。改行は調整済みで、手元にダウンロードしたくありません。どの操作が適切ですか？",
        "choices": [
          "各断片を同じ名前に順次コピーする",
          "Composeで順に結合する",
          "一覧の並びを変更するだけ",
          "各断片のメタデータに同じ値を付ける"
        ],
        "correct": 1,
        "reasons": [
          "後のコピーが前の内容を置き換えます。",
          "バケット内のオブジェクトを指定順に連結できます。",
          "一つのオブジェクトにはなりません。",
          "共通の属性だけでは内容を連結できません。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/composite-objects"
      }
    ]
  }
};
