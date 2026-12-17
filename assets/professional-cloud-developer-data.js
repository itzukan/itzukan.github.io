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
      }
    ]
  }
};
