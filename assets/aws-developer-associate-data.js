window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "AWS サービスによる開発",
        "prompt": "注文IDだけを主キーとする DynamoDB テーブルに注文を登録します。同じIDの登録要求が同時に届いても、先に保存した注文を上書きしない方法は？",
        "choices": [
          "事前に GetItem で確認してから無条件で PutItem する",
          "PutItem に attribute_not_exists(注文ID) 相当の条件を付ける",
          "無条件の PutItem で以前の値を返すよう指定する",
          "注文IDを同じまま書き込み容量を増やす"
        ],
        "correct": 1,
        "reasons": [
          "読み取りと書き込みの間に別の登録が成功する場合があります。",
          "書き込み時に主キーの属性が存在しないことを条件にすれば、同じキーの項目がある場合は書き込みが成立しません。",
          "以前の値を取得しても上書き自体は防止できません。",
          "処理能力を変えても既存項目の置換条件は変わりません。"
        ],
        "reference": "https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_PutItem.html"
      },
      {
        "number": 2,
        "category": "AWS サービスによる開発",
        "prompt": "DynamoDB の Query で絞り込み後の結果が0件でも、空でない LastEvaluatedKey が返りました。該当する注文を最後まで探すには？",
        "choices": [
          "0件なので処理を終了する",
          "同じ開始位置で再度読み取る",
          "そのキーを次回の ExclusiveStartKey に指定する",
          "キーをそのまま注文データとして表示する"
        ],
        "correct": 2,
        "reasons": [
          "後続ページに該当する注文が残る可能性があります。",
          "先のページに進めません。",
          "絞り込み前の読み取りには続きがあり得ます。終了の判断には継続キーの有無を使います。",
          "読み取り位置の情報で、条件に一致した注文とは限りません。"
        ],
        "reference": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.Pagination.html"
      },
      {
        "number": 3,
        "category": "AWS サービスによる開発",
        "prompt": "商品移行の BatchWriteItem が成功応答を返しましたが、UnprocessedItems に3件あります。一時的な処理能力不足が原因なら、どう続けますか？",
        "choices": [
          "成功応答なので全件完了と記録する",
          "元の全件を待ち時間なしで繰り返す",
          "未処理分を読み取り要求に変更する",
          "未処理分を指数バックオフで再送する"
        ],
        "correct": 3,
        "reasons": [
          "未処理分が欠落します。",
          "処理済み分まで再送して負荷が増えます。",
          "読み取りでは書き込みが完了しません。",
          "処理済み分を除き、間隔を広げて一時的な負荷の集中を緩和できます。"
        ],
        "reference": "https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_BatchWriteItem.html"
      },
      {
        "number": 4,
        "category": "AWS サービスによる開発",
        "prompt": "ZIP形式の複数の Lambda 関数で共通ライブラリを使います。関数ごとに採用する版を固定し、本体とは別に配布するには？",
        "choices": [
          "Lambda レイヤーの特定バージョンを参照する",
          "全関数のZIPに直接同梱する",
          "関数のエイリアスを作るだけ",
          "環境変数にライブラリ名だけを入れる"
        ],
        "correct": 0,
        "reasons": [
          "ライブラリを別に公開し、関数ごとに使う版を指定できます。",
          "共通部分の配布が本体と一体になります。",
          "関数のバージョンを指す仕組みで、共通ライブラリの配布単位にはなりません。",
          "名前だけでは実行環境にライブラリを配置できません。"
        ],
        "reference": "https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html"
      },
      {
        "number": 5,
        "category": "AWS サービスによる開発",
        "prompt": "Step Functions の Task で一時エラーだけを再試行し、上限に達したら担当者確認の状態へ進めます。対応するエラー名が分かっている場合の構成は？",
        "choices": [
          "Catch だけで確認先へ送る",
          "Retry だけを設定する",
          "成功時の Next を確認先にする",
          "Retry に回数を設定し、同じエラーを Catch で確認先へ送る"
        ],
        "correct": 3,
        "reasons": [
          "自動で再試行する設定がありません。",
          "再試行後の確認先が指定されません。",
          "正常終了でも確認に進み、エラー後の分岐になりません。",
          "再試行が尽きた後に一致するキャッチャーへ移れます。"
        ],
        "reference": "https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html"
      },
      {
        "number": 6,
        "category": "AWS サービスによる開発",
        "prompt": "SNS の同じトピックに全店舗の通知が届きます。大阪店の購読には、メッセージ属性の店舗コードが大阪店に一致するものだけを配信するには？",
        "choices": [
          "トピックへの発行を大阪店だけに制限",
          "大阪店のサブスクリプションに属性を対象とするフィルターポリシーを設定",
          "本文だけを対象にフィルターを設定",
          "受信後に店舗側で破棄"
        ],
        "correct": 1,
        "reasons": [
          "ほかの店舗の通知も失われます。",
          "購読ごとに条件を適用し、ほかの店舗への配信を保てます。",
          "今回の店舗コードは本文ではなく属性にあります。",
          "不要な通知も一度配信されます。"
        ],
        "reference": "https://docs.aws.amazon.com/sns/latest/dg/sns-message-filtering.html"
      },
      {
        "number": 7,
        "category": "セキュリティ",
        "prompt": "Lambda 関数が帳票バケットの特定の接頭辞からだけファイルを読み取ります。関数内のSDKに必要な許可はどこで与えますか？",
        "choices": [
          "関数の実行ロールに対象オブジェクトの読み取りを許可",
          "関数を呼ぶ利用者だけに読み取りを許可",
          "関数の呼び出し許可だけを追加",
          "デプロイ担当者だけに読み取りを許可"
        ],
        "correct": 0,
        "reasons": [
          "実行中の関数が使う権限を必要な範囲に限定できます。",
          "呼び出し元の権限は実行ロールに引き継がれません。",
          "関数を起動できてもS3の読み取り権限は増えません。",
          "配布担当の権限と実行時の権限は別です。"
        ],
        "reference": "https://docs.aws.amazon.com/lambda/latest/dg/lambda-intro-execution-role.html"
      },
      {
        "number": 8,
        "category": "セキュリティ",
        "prompt": "API Gateway の HTTP API で、署名などの検証に加えて、注文参照ルートには指定の読み取りスコープが必要です。JWT オーソライザーと何を組み合わせますか？",
        "choices": [
          "ルートに必要な認可スコープを設定",
          "CORS の許可元だけを絞る",
          "ルートのスロットリングだけを設定",
          "アクセスログにスコープを出すだけ"
        ],
        "correct": 0,
        "reasons": [
          "トークンが該当するスコープを持つかをルートごとに判断できます。",
          "ブラウザの通信制御で、トークンの権限は確認できません。",
          "処理量の制御で、利用者のスコープは確認しません。",
          "記録だけでは要求を制限できません。"
        ],
        "reference": "https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-jwt-authorizer.html"
      },
      {
        "number": 9,
        "category": "セキュリティ",
        "prompt": "対称 AWS KMS キーによる暗号化で、帳票種別を暗号化コンテキストに指定しました。復号処理に必要な扱いは？",
        "choices": [
          "同じ項目名なら値は変更してよい",
          "復号時はコンテキストを省略する",
          "秘密のパスワードをコンテキストに追加する",
          "暗号化時と同じキーと値の組を大文字小文字も含めて渡す"
        ],
        "correct": 3,
        "reasons": [
          "値も一致する必要があります。",
          "暗号化時に使った情報が不足します。",
          "一致しないうえ、コンテキストはログに残り得るため秘密情報には不向きです。",
          "コンテキストは暗号文に結び付く追加認証データです。"
        ],
        "reference": "https://docs.aws.amazon.com/kms/latest/developerguide/encrypt_context.html"
      },
      {
        "number": 10,
        "category": "セキュリティ",
        "prompt": "長時間稼働する Python アプリが同じシークレットを頻繁に取得しています。短い更新遅延は許容できます。取得の待ち時間とAPI呼び出しを減らすには？",
        "choices": [
          "各リクエストで再取得する",
          "Secrets Manager のクライアント側キャッシュを使い更新間隔を管理",
          "起動時の値を更新せず使い続ける",
          "シークレットをソースに固定する"
        ],
        "correct": 1,
        "reasons": [
          "呼び出し回数は減りません。",
          "値を再利用しつつ定期的に更新できます。",
          "長期稼働時に変更を取り込めません。",
          "機密管理が難しくなり変更にも追随できません。"
        ],
        "reference": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets_cache-python.html"
      },
      {
        "number": 11,
        "category": "セキュリティ",
        "prompt": "一時認証情報で作成した S3 署名付きURLに2時間の有効期間を指定しました。署名に使った認証情報は30分後に失効します。新しいダウンロード要求に使える期間の見込みは？",
        "choices": [
          "必ず2時間",
          "発行元が認証情報を更新すれば同じURLも自動延長",
          "ほかの制限がなくても最長約30分",
          "最初の利用から2時間"
        ],
        "correct": 2,
        "reasons": [
          "URL側の設定だけでは決まりません。",
          "既発行の署名は新しい認証情報に置き換わりません。",
          "署名に使った認証情報の有効期間を超えては使えません。",
          "初回利用を起点にする仕組みではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html"
      },
      {
        "number": 12,
        "category": "デプロイ",
        "prompt": "手元の開発環境で AWS SAM のテンプレートにある関数にサンプルイベントを1回渡し、応答を確認します。クラウドにデプロイせずに使う機能は？",
        "choices": [
          "SAM のデプロイ",
          "SAM CLI の local invoke",
          "テンプレートの構文検証だけ",
          "依存関係のビルドだけ"
        ],
        "correct": 1,
        "reasons": [
          "実際のクラウドへの反映を伴います。",
          "指定した関数をローカルで一度実行できます。",
          "関数の処理結果までは得られません。",
          "実行用資材を作る段階で、イベントを処理しません。"
        ],
        "reference": "https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/using-sam-cli-local-invoke.html"
      },
      {
        "number": 13,
        "category": "デプロイ",
        "prompt": "CloudFormation の更新で、既存のデータベースが置換される可能性を実行前にレビューします。何を確認しますか？",
        "choices": [
          "変更セットの対象リソースと置換の見込み",
          "直前の正常なスタックイベントだけ",
          "ドリフト検出だけ",
          "更新完了後のログだけ"
        ],
        "correct": 0,
        "reasons": [
          "提案した更新の影響を実行前に確認できます。成功の保証は別です。",
          "これから実施する変更の影響は分かりません。",
          "現状と既存テンプレートのずれを調べるもので、更新案の予測ではありません。",
          "実行前の判断に間に合いません。"
        ],
        "reference": "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html"
      },
      {
        "number": 14,
        "category": "デプロイ",
        "prompt": "CodeBuild のビルドでテストは通りますが、出力先に配布用ファイルが含まれません。ファイルが作業領域に生成済みなら、buildspec のどこを確認しますか？",
        "choices": [
          "cache の paths だけ",
          "reports だけ",
          "env の変数名だけ",
          "artifacts の files と base-directory"
        ],
        "correct": 3,
        "reasons": [
          "次回のビルドに再利用するキャッシュの設定です。",
          "テスト結果などの報告用です。",
          "成果物として収集するファイルの指定ではありません。",
          "成果物に含めるパスと基準ディレクトリを確認できます。"
        ],
        "reference": "https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html"
      },
      {
        "number": 15,
        "category": "デプロイ",
        "prompt": "CodePipeline でステージング検証後、責任者が内容を判断するまで本番デプロイを進めないためには？",
        "choices": [
          "担当者にメールを送るだけ",
          "待機時間を固定する",
          "本番処理より前に手動承認アクションを配置",
          "本番反映後に承認を置く"
        ],
        "correct": 2,
        "reasons": [
          "通知だけでは進行を止められません。",
          "時間の経過は承認の意思表示ではありません。",
          "承認を待ってから処理を進められ、拒否や期限切れなら失敗になります。",
          "判断より前に変更が反映されます。"
        ],
        "reference": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html"
      },
      {
        "number": 16,
        "category": "デプロイ",
        "prompt": "CloudFormation スタックを削除しても、管理していた保管用バケットを中身ごと残したいです。リソースの置換ではなくスタック削除時に指定する方針は？",
        "choices": [
          "UpdateReplacePolicy だけで Retain を指定",
          "DeletionPolicy に Delete を指定",
          "スタックの出力にバケット名を追加",
          "DeletionPolicy に Retain を指定"
        ],
        "correct": 3,
        "reasons": [
          "更新時の置換対象についての方針です。",
          "保持する意思を指定できません。",
          "名前を出力しても削除時の扱いは変わりません。",
          "スタック削除後もバケットが残り、以降の管理や費用に注意が必要です。"
        ],
        "reference": "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-deletionpolicy.html"
      },
      {
        "number": 17,
        "category": "トラブルシューティングと最適化",
        "prompt": "AWS X-Ray で注文処理を追跡します。個人情報を含まない処理区分を付け、後でその値でトレースを絞り込むには？",
        "choices": [
          "インデックス化されるアノテーションを使う",
          "メタデータだけに格納",
          "サンプリング率だけを変更",
          "トレースIDを処理区分として共用"
        ],
        "correct": 0,
        "reasons": [
          "検索条件に使う属性を記録できます。",
          "追加情報を残せても値は検索用にインデックス化されません。",
          "取得する割合を変えても区分は記録されません。",
          "別々の処理の追跡を混同します。区分を付ける用途ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
      },
      {
        "number": 18,
        "category": "トラブルシューティングと最適化",
        "prompt": "Lambda の呼び出しが同時実行の上限で受け付けられなかった回数を、関数内の処理エラーと区別して調べます。確認するメトリクスは？",
        "choices": [
          "Errors",
          "Throttles",
          "Duration",
          "ConcurrentExecutions"
        ],
        "correct": 1,
        "reasons": [
          "関数実行時のエラーなどを示し、実行前のスロットリングとは別です。",
          "スロットリングされた呼び出し要求を数えます。",
          "処理に要した時間を示します。",
          "同時に実行中の数で、拒否された要求数ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/lambda/latest/dg/monitoring-metrics-types.html"
      },
      {
        "number": 19,
        "category": "トラブルシューティングと最適化",
        "prompt": "注文処理ログの調査用情報を残しながら、処理件数を CloudWatch のカスタムメトリクスにします。アプリから個別にメトリクスAPIを呼ばずログから抽出する方式は？",
        "choices": [
          "通常のテキストを出すだけで抽出設定を省く",
          "ログの保持期間を延ばす",
          "Embedded Metric Format で構造化ログを出力",
          "ダッシュボード名を件数に変更"
        ],
        "correct": 2,
        "reasons": [
          "どの数値を指標にするか指定されません。",
          "保管日数は指標の定義になりません。",
          "ログ内でメトリクスを定義し、CloudWatch で非同期に抽出できます。",
          "表示名を変えても指標は生成されません。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Embedded_Metric_Format.html"
      },
      {
        "number": 20,
        "category": "トラブルシューティングと最適化",
        "prompt": "Lambda で画像の変換処理がCPU負荷で長引いています。メモリ使用量には余裕があります。処理時間と費用の両方を評価する実験は？",
        "choices": [
          "タイムアウトだけを延長してCPUを増やす",
          "一時ディスクだけを拡張してCPUを増やす",
          "メモリ設定を数段階変え、同じ画像で所要時間と料金を比較",
          "予約済み同時実行数を増やし1件のCPUを増やす"
        ],
        "correct": 2,
        "reasons": [
          "実行の制限時間はCPU配分ではありません。",
          "保存領域の変更でCPU配分は増えません。",
          "メモリに比例してCPU配分も増えるため、短縮効果と費用を実測できます。",
          "並行実行の枠と個々の実行環境の計算能力は別です。"
        ],
        "reference": "https://docs.aws.amazon.com/lambda/latest/dg/configuration-memory.html"
      },
      {
        "number": 21,
        "category": "AWS サービスによる開発",
        "prompt": "同一アカウント・同一リージョンの DynamoDB で、座席の空き確認を条件に座席項目を更新し、別項目に予約を登録します。どちらか一方だけが保存されるのを防ぐには？",
        "choices": [
          "座席の更新後に予約を別の要求で保存する",
          "BatchWriteItem に2件の書き込みをまとめる",
          "TransactWriteItems に条件付き更新と予約の登録をまとめる",
          "TransactGetItems で両方を読み、個別に書き込む"
        ],
        "correct": 2,
        "reasons": [
          "予約の登録だけが失敗すると座席の更新が残ります。",
          "一括書き込みは全件の成功または全件の取り消しを保証しません。",
          "異なる項目への更新と登録を一つのトランザクションにし、条件不成立時は両方とも反映されません。",
          "読み取りのトランザクションには後続の書き込みが含まれません。"
        ],
        "reference": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html"
      },
      {
        "number": 22,
        "category": "セキュリティ",
        "prompt": "注文受付の Lambda 関数で、接続先のデータベースのパスワードだけを関数の再配布なしに定期更新したいです。どこで管理しますか？",
        "choices": [
          "関数のZIP内の設定ファイル",
          "Secrets Manager に保存し、実行時に許可された関数が取得",
          "ログのメッセージ",
          "関数の環境変数に値を直接固定"
        ],
        "correct": 1,
        "reasons": [
          "値を変えるたびに配布物の更新が必要です。",
          "認証情報の更新を関数の配布から分離でき、ローテーションを設定できます。",
          "ログは秘密情報の保管先ではありません。",
          "保存時に暗号化されてもパスワードの変更には自動追随しません。"
        ],
        "reference": "https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars-encryption.html"
      },
      {
        "number": 23,
        "category": "デプロイ",
        "prompt": "CodeBuild の build フェーズでテストが失敗しても、そのフェーズの最後に診断用の情報を整理したいです。buildspec のどこへ整理処理を書きますか？",
        "choices": [
          "build の finally",
          "build の commands の最後",
          "artifacts の files",
          "pre_build の commands"
        ],
        "correct": 0,
        "reasons": [
          "同じフェーズのコマンドが失敗した場合も実行されます。",
          "先のコマンドが失敗すると後続の処理が実行されない場合があります。",
          "出力するファイルの指定で、整理処理を実行する場所ではありません。",
          "テストより前に実行され、失敗後の情報を扱えません。"
        ],
        "reference": "https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html"
      },
      {
        "number": 24,
        "category": "AWS サービスによる開発",
        "prompt": "公開済みの Lambda バージョン7を利用する帳票処理があります。既存利用者には影響を与えず、メモリを増やした構成だけを別の番号で試すには？",
        "choices": [
          "バージョン7のメモリを直接変更",
          "バージョン7の説明だけを変更",
          "バージョン7に別名を付けてメモリを指定",
          "未公開の $LATEST でメモリを変更し、新しいバージョンを発行"
        ],
        "correct": 3,
        "reasons": [
          "公開済みのメモリ設定は直接変更できません。",
          "説明は割り当てメモリに影響しません。",
          "エイリアスは参照先を指定するもので、メモリを上書きしません。",
          "新しい番号に変更後の構成が保存され、7を指定する既存処理は従来の構成を使えます。"
        ],
        "reference": "https://docs.aws.amazon.com/lambda/latest/dg/configuration-versions.html"
      },
      {
        "number": 25,
        "category": "AWS サービスによる開発",
        "prompt": "会員情報を更新するたびに、DynamoDB の登録日時が未設定の場合だけ現在時刻を入れます。既存の登録日時を保ち、ほかの項目は同時に更新するには？",
        "choices": [
          "登録日時を毎回現在時刻で SET する",
          "登録日時が存在しないことを更新全体の条件にする",
          "SET 句内で登録日時に if_not_exists を使う",
          "登録日時を REMOVE する"
        ],
        "correct": 2,
        "reasons": [
          "既存の日時も変わります。",
          "日時がある会員はほかの項目も更新できません。",
          "属性があれば元の値を、なければ指定した初期値を使えます。",
          "保存済みの日時を失います。"
        ],
        "reference": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.UpdateExpressions.html"
      },
      {
        "number": 26,
        "category": "AWS サービスによる開発",
        "prompt": "非同期で呼ばれる Lambda 関数の処理が最終的に失敗したとき、元の入力と関数の応答情報を含む実行記録を調査用キューに送るには？",
        "choices": [
          "失敗時の送信先に SQS を指定する",
          "デッドレターキューだけを指定する",
          "成功時の送信先だけを設定する",
          "関数のメモリを増やす"
        ],
        "correct": 0,
        "reasons": [
          "非同期呼び出しの送信先には要求と応答などを含む実行記録が渡ります。",
          "元のイベントとエラー属性が中心で、同じ構造の実行記録ではありません。",
          "失敗した呼び出しは対象になりません。",
          "調査用キューへの送信は設定されません。"
        ],
        "reference": "https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html"
      },
      {
        "number": 27,
        "category": "AWS サービスによる開発",
        "prompt": "SQS のメッセージを一度受信しましたが、処理中に可視性タイムアウトが切れ、同じメッセージを再受信しました。処理完了後の DeleteMessage に使う識別子は？",
        "choices": [
          "初回の ReceiptHandle",
          "MessageId",
          "本文の MD5 値",
          "直近の受信で返された ReceiptHandle"
        ],
        "correct": 3,
        "reasons": [
          "古いハンドルでは成功応答でも削除されないことがあります。",
          "メッセージ自体の識別子で、受信を表すハンドルではありません。",
          "内容の確認用で、削除要求の識別子ではありません。",
          "受信ごとにハンドルが変わるため、最新のものを使います。"
        ],
        "reference": "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_DeleteMessage.html"
      },
      {
        "number": 28,
        "category": "AWS サービスによる開発",
        "prompt": "API Gateway の REST API で、必須クエリパラメータの基本検証だけを有効にしました。ページ番号を1以上の整数に限定する場合、追加で何が必要ですか？",
        "choices": [
          "必須にすれば整数の範囲まで保証される",
          "バックエンドなどで整数かどうかと範囲を検査する",
          "レスポンスの形式をJSONにする",
          "ステージ名に数値の範囲を書く"
        ],
        "correct": 1,
        "reasons": [
          "空でない文字列でも数値とは限りません。",
          "基本検証では必須パラメータの存在と空でないことを確認します。",
          "応答形式は入力値の検査ではありません。",
          "ステージ名は値を制約しません。"
        ],
        "reference": "https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-method-request-validation.html"
      },
      {
        "number": 29,
        "category": "AWS サービスによる開発",
        "prompt": "Step Functions の Choice で注文金額ごとに配送処理を分けています。どの条件にも当てはまらない注文を確認待ちの状態に進めるには？",
        "choices": [
          "最後の条件が自動で選ばれると考える",
          "Choice の直後に確認用の状態を記述するだけ",
          "各条件の Next をすべて確認待ちにする",
          "Default に確認待ちの状態を指定する"
        ],
        "correct": 3,
        "reasons": [
          "最後の条件も一致しなければ選ばれません。",
          "定義の記述順だけでは遷移しません。",
          "一致した通常の注文まで確認待ちになります。",
          "一致する条件がない場合の遷移先を指定できます。"
        ],
        "reference": "https://docs.aws.amazon.com/step-functions/latest/dg/state-choice.html"
      },
      {
        "number": 30,
        "category": "セキュリティ",
        "prompt": "アプリが AWS KMS の GenerateDataKey で受け取った平文と暗号化済みのデータキーを使って大きな文書を暗号化します。処理後に文書の暗号文と一緒に残すものは？",
        "choices": [
          "平文データキー",
          "暗号化済みデータキー",
          "データキーのハッシュだけ",
          "KMS キーの別名だけ"
        ],
        "correct": 1,
        "reasons": [
          "文書の暗号文と同時に読まれると保護になりません。",
          "復号時にKMSでデータキーを復元できます。使い終えた平文キーは破棄します。",
          "ハッシュから元のデータキーを復元できません。",
          "別名から文書固有のデータキーは再生成できません。"
        ],
        "reference": "https://docs.aws.amazon.com/kms/latest/developerguide/data-keys.html"
      },
      {
        "number": 31,
        "category": "セキュリティ",
        "prompt": "会員アプリは Cognito ユーザープールでサインイン済みです。会員に許可した範囲でアプリから直接 AWS サービスを利用するため、一時的な AWS 認証情報を取得するには？",
        "choices": [
          "ユーザープールを認証元にした ID プールを使う",
          "IDトークンをそのままアクセスキーIDとして使う",
          "アプリクライアントIDを秘密鍵として共用する",
          "パスワードポリシーだけを変更する"
        ],
        "correct": 0,
        "reasons": [
          "サインイン結果に応じてIAMロールに基づく一時認証情報を取得できます。",
          "トークンとAWSの署名に使う認証情報は別です。",
          "クライアントの識別子は署名用の秘密鍵ではありません。",
          "パスワードの条件を変えても一時認証情報は発行されません。"
        ],
        "reference": "https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools.html"
      },
      {
        "number": 32,
        "category": "セキュリティ",
        "prompt": "Parameter Store の SecureString をカスタマー管理の KMS キーで保護しています。パラメータの読み取りは許可済みです。アプリが復号を指定して平文を得るため、鍵側で確認する権限は？",
        "choices": [
          "kms:Encrypt だけ",
          "kms:DescribeKey だけ",
          "対象キーの kms:Decrypt",
          "kms:ScheduleKeyDeletion"
        ],
        "correct": 2,
        "reasons": [
          "暗号化と復号は別の権限です。",
          "鍵の情報を取得しても平文は得られません。",
          "読み取った暗号化済みの値を復号する許可が必要です。",
          "鍵の削除予約であり、読み取りに不要です。"
        ],
        "reference": "https://docs.aws.amazon.com/systems-manager/latest/userguide/secure-string-parameter-kms-encryption.html"
      },
      {
        "number": 33,
        "category": "セキュリティ",
        "prompt": "指定した S3 バケットからのイベントで Lambda を呼び出します。イベント通知の設定とは別に、関数側で呼び出し元をそのバケットと所有アカウントに限定するには？",
        "choices": [
          "関数の実行ロールに S3 の読み取りだけを追加する",
          "関数の説明にバケット名を記載する",
          "関数のリソースベースポリシーで S3 に呼び出しを許可し、送信元ARNとアカウントを条件にする",
          "S3 全体に無条件で呼び出しを許可する"
        ],
        "correct": 2,
        "reasons": [
          "実行中の処理の権限で、関数を呼び出す許可とは別です。",
          "説明文は認可条件になりません。",
          "呼び出すサービスと通知元を両方絞れます。",
          "指定した通知元だけに限定できません。"
        ],
        "reference": "https://docs.aws.amazon.com/lambda/latest/dg/access-control-resource-based.html"
      },
      {
        "number": 34,
        "category": "デプロイ",
        "prompt": "同じアカウント・リージョンで、ネットワーク用 CloudFormation スタックがサブネットIDをエクスポートしています。アプリ側スタックでこの値を参照するには？",
        "choices": [
          "Fn::ImportValue にエクスポート名を指定",
          "別スタックの論理IDをそのまま Ref で指定",
          "アプリ側で同名の値を再エクスポート",
          "出力の説明文に名前を書くだけ"
        ],
        "correct": 0,
        "reasons": [
          "公開された出力値を別スタックから参照できます。",
          "他の独立したスタックの論理IDは直接参照できません。",
          "同一リージョンの同一アカウントでエクスポート名が衝突します。",
          "説明文は値を取り込みません。"
        ],
        "reference": "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/intrinsic-function-reference-importvalue.html"
      },
      {
        "number": 35,
        "category": "デプロイ",
        "prompt": "AWS SAM で多数の関数の Timeout を共通で10秒にし、集計関数だけ30秒にします。同じ値の繰り返しを減らす記述は？",
        "choices": [
          "Globals に10秒と30秒の配列を指定",
          "テンプレートの Outputs に10秒を記載するだけ",
          "全関数の Timeout を30秒にする",
          "Globals の Function で10秒、集計関数のプロパティで30秒"
        ],
        "correct": 3,
        "reasons": [
          "Timeout は関数ごとに数値を指定します。",
          "出力の宣言は関数に適用されません。",
          "集計以外の10秒という要件を満たしません。",
          "数値のような単純な値は個別リソースの値で上書きできます。"
        ],
        "reference": "https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-specification-template-anatomy-globals.html"
      },
      {
        "number": 36,
        "category": "デプロイ",
        "prompt": "CodeDeploy で EC2 にアプリを配布します。ファイルの配置場所と、配布の各段階で実行する検証処理をリビジョンに含めるファイルは？",
        "choices": [
          "buildspec.yml",
          "appspec.yml",
          "package.json",
          "README.md"
        ],
        "correct": 1,
        "reasons": [
          "CodeBuild のビルド工程を定義します。",
          "files と hooks で配置やライフサイクルごとの処理を定義できます。",
          "主にNode.jsの依存関係などの定義で、CodeDeployの配布仕様ではありません。",
          "利用者向けの説明で配布処理を制御しません。"
        ],
        "reference": "https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file.html"
      },
      {
        "number": 37,
        "category": "デプロイ",
        "prompt": "CodeBuild で依存ライブラリの再取得に時間がかかります。毎回異なるビルドホストでも共有できるキャッシュを使うには？",
        "choices": [
          "ローカルキャッシュだけに頼る",
          "ビルドのタイムアウトを延ばすだけ",
          "ログの保持期間を延ばすだけ",
          "S3 キャッシュを設定し、依存ファイルのパスを指定する"
        ],
        "correct": 3,
        "reasons": [
          "別ホストで以前のローカル内容を使える保証はありません。",
          "待てる時間は増えても再取得は減りません。",
          "依存ライブラリの保存にはなりません。",
          "キャッシュをホストの外に保存して再利用できます。"
        ],
        "reference": "https://docs.aws.amazon.com/codebuild/latest/userguide/build-caching.html"
      },
      {
        "number": 38,
        "category": "トラブルシューティングと最適化",
        "prompt": "Lambda の実行ログで、ハンドラーの外にあるライブラリ読み込みなどの初期化に要した時間を調べます。初期化が記録された REPORT 行のどこを見ますか？",
        "choices": [
          "Init Duration",
          "Max Memory Used",
          "Memory Size",
          "RequestId"
        ],
        "correct": 0,
        "reasons": [
          "実行環境の初期化処理にかかった時間を示します。",
          "メモリの使用量で時間ではありません。",
          "割り当てたメモリ容量です。",
          "呼び出しを区別する識別子です。"
        ],
        "reference": "https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-view.html"
      },
      {
        "number": 39,
        "category": "トラブルシューティングと最適化",
        "prompt": "DynamoDB の Query に FilterExpression を付けて結果を大幅に減らしましたが、同じ範囲を読むと消費する読み取り容量がほぼ変わりません。理由は？",
        "choices": [
          "容量は返した行数だけで決まるため",
          "フィルターが自動で新しい索引を作るため",
          "条件による絞り込みが対象データを読み取った後に行われるため",
          "Query は常にテーブル全体を読むため"
        ],
        "correct": 2,
        "reasons": [
          "返却前に読み取ったデータ量を無視しています。",
          "式を指定しても索引は作られません。",
          "読み取る範囲自体を減らすにはキー条件やインデックス設計を見直します。",
          "キー条件によって読み取る範囲を絞れます。"
        ],
        "reference": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.FilterExpression.html"
      },
      {
        "number": 40,
        "category": "トラブルシューティングと最適化",
        "prompt": "CloudWatch Logs Insights で、処理時間の数値フィールドから5分ごとの95パーセンタイルを調べます。時間帯ごとの遅い応答を見つける集計は？",
        "choices": [
          "全期間の平均だけを計算する",
          "stats の pct で95を指定し、bin で5分ごとにまとめる",
          "5分ごとの件数だけを集計する",
          "処理時間順に並べて先頭の95件を取る"
        ],
        "correct": 1,
        "reasons": [
          "時間帯の違いと分布の上側が分かりません。",
          "各時間帯で指定したパーセンタイルを求められます。",
          "件数から処理時間の分布は求められません。",
          "固定件数の抽出は各区間の95パーセンタイルではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax-Stats.html"
      },
      {
        "number": 41,
        "category": "トラブルシューティングと最適化",
        "prompt": "Lambda のコンソールで、保存先の環境変数に別の環境変数を参照する文字列を入力しました。実行時に参照部分がそのまま残る場合の対処は？",
        "choices": [
          "メモリを増やす",
          "別のバージョンを発行するだけで展開を待つ",
          "関数コード側で各値を読み、必要な文字列を組み立てる",
          "タイムアウトを延長する"
        ],
        "correct": 2,
        "reasons": [
          "計算資源は文字列展開の規則を変えません。",
          "バージョンを変えても自動展開されません。",
          "Lambda は環境変数を文字列として扱い、呼び出し前に変数参照を評価しません。",
          "実行時間の上限が原因ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html"
      },
      {
        "number": 42,
        "category": "AWS サービスによる開発",
        "prompt": "DynamoDB の BatchGetItem で複数商品の価格を取得します。存在する商品だけを、画面で指定した順に並べたい場合は？",
        "choices": [
          "応答をそのまま指定順とみなす",
          "主キーも取得し、要求時のキー順にアプリ側で並べる",
          "価格の昇順に並べる",
          "存在しない商品の位置には必ず空の項目が返ると仮定する"
        ],
        "correct": 1,
        "reasons": [
          "処理結果は要求順とは限りません。",
          "応答の順序は保証されず、存在しない項目は返らないのでキーで対応付けます。",
          "指定した商品の順とは限りません。",
          "該当項目は結果に含まれません。"
        ],
        "reference": "https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_BatchGetItem.html"
      },
      {
        "number": 43,
        "category": "AWS サービスによる開発",
        "prompt": "DynamoDB の項目に、最上位の属性名として「支店.コード」が登録されています。ドットを含めて一つの属性として式から参照するには？",
        "choices": [
          "式にそのままドットを記入する",
          "支店とコードを別々の別名にしてドットでつなぐ",
          "式属性値のプレースホルダーだけで名前を置き換える",
          "属性名全体に式属性名の別名を割り当てる"
        ],
        "correct": 3,
        "reasons": [
          "ドットは文書パスの区切りとして扱われます。",
          "入れ子の属性を参照する形になります。",
          "値の指定と属性名の指定は別です。",
          "ドットを含む実際の名前を一つの別名で参照できます。"
        ],
        "reference": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ExpressionAttributeNames.html"
      },
      {
        "number": 44,
        "category": "AWS サービスによる開発",
        "prompt": "JSONPath を使う Step Functions の Task で、元の注文データを残しながら配送計算の結果を新しい子フィールドに追加します。何を使いますか？",
        "choices": [
          "ResultPath で格納先の子フィールドを指定",
          "ResultPath を null にする",
          "ResultPath を省略する",
          "InputPath で注文番号だけを渡す"
        ],
        "correct": 0,
        "reasons": [
          "入力にタスクの結果を組み込めます。",
          "元の入力だけを渡し、計算結果は捨てます。",
          "既定では結果が入力全体を置き換えます。",
          "タスクへの入力を選ぶ設定で、結果の格納先ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/step-functions/latest/dg/input-output-resultpath.html"
      },
      {
        "number": 45,
        "category": "AWS サービスによる開発",
        "prompt": "EventBridge のルールで一致した注文イベントから、注文IDと合計金額だけを取り出し、決まった形式の通知文にして渡します。追加の関数を使わない方法は？",
        "choices": [
          "イベントパターンに文面を書く",
          "固定の入力文字列だけを渡す",
          "ターゲットの入力トランスフォーマーで変数とテンプレートを指定",
          "再試行の上限を変更する"
        ],
        "correct": 2,
        "reasons": [
          "パターンは一致するイベントを選ぶためのものです。",
          "注文ごとの値を反映できません。",
          "イベント中の値を抽出して文面に組み込めます。",
          "失敗時の配信回数を変えても本文は整形されません。"
        ],
        "reference": "https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-transform-target-input.html"
      },
      {
        "number": 46,
        "category": "AWS サービスによる開発",
        "prompt": "S3 から読み取った設定ファイルを編集し、読み取り時と同じETagのときだけ上書きします。PutObject に付ける条件は？",
        "choices": [
          "If-Match に読み取り時のETagを指定",
          "If-None-Match にアスタリスクを指定",
          "条件なしで同じキーに送信",
          "ファイル名にETagを追加して送信"
        ],
        "correct": 0,
        "reasons": [
          "現在のETagが一致する場合に更新でき、異なれば競合として扱えます。",
          "同じキーの現行オブジェクトがある場合は書き込めません。",
          "別の更新を確認せずに上書きします。",
          "別のキーになり、元の設定の条件付き更新になりません。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/conditional-writes.html"
      },
      {
        "number": 47,
        "category": "AWS サービスによる開発",
        "prompt": "Lambda の Invoke API を同期で呼び出し、HTTP 200 が返りました。関数内で例外が発生した可能性を確認するには？",
        "choices": [
          "200だけで関数の成功を確定する",
          "非同期の送信先だけを確認する",
          "実行されたバージョン番号だけを確認する",
          "FunctionError の有無と応答ペイロードを調べる"
        ],
        "correct": 3,
        "reasons": [
          "関数内で失敗しても呼び出し自体は成功し得ます。",
          "同期呼び出しの応答を確認する方法ではありません。",
          "どの版かが分かっても例外の有無は分かりません。",
          "呼び出し要求の成功と関数実行の成功は別で、実行エラーの情報が応答に含まれます。"
        ],
        "reference": "https://docs.aws.amazon.com/lambda/latest/dg/invocation-sync.html"
      },
      {
        "number": 48,
        "category": "セキュリティ",
        "prompt": "新しい IAM ポリシーを配布する前に、文法上の問題や AWS の推奨事項に基づく警告を自動で確認したいです。どれを使いますか？",
        "choices": [
          "CloudTrail の過去の利用記録だけ",
          "IAM Access Analyzer のポリシー検証",
          "IAM 認証情報レポート",
          "AWS Budgets の予算アラート"
        ],
        "correct": 1,
        "reasons": [
          "未配布の文書の構文を検査できません。",
          "ポリシー文書を評価し、エラーや警告、改善案を返します。",
          "利用者の認証情報の状態を調べるためのものです。",
          "費用の管理用でポリシーの検証は行いません。"
        ],
        "reference": "https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-policy-validation.html"
      },
      {
        "number": 49,
        "category": "セキュリティ",
        "prompt": "開発用 IAM ロールに読み取りだけを許すアクセス許可の境界を設定しました。対象の読み取りを許すアイデンティティポリシーも、ほかの付与経路もありません。読み取れますか？",
        "choices": [
          "境界に許可があるので読み取れる",
          "境界の設定で管理者権限になる",
          "境界だけでは読み取れない",
          "時間が経てば自動で許可される"
        ],
        "correct": 2,
        "reasons": [
          "上限と実際の権限付与を混同しています。",
          "境界が新しい権限を生成することはありません。",
          "境界は許可の上限を定めるもので、それ自体は権限を付与しません。",
          "権限を付与する設定がないため、待つだけでは解決しません。"
        ],
        "reference": "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html"
      },
      {
        "number": 50,
        "category": "セキュリティ",
        "prompt": "ブラウザだけで実行する会員アプリを Cognito ユーザープールに登録します。利用者の端末に機密の値を安全に保管できない場合、適切なアプリクライアントは？",
        "choices": [
          "シークレットを配布するJavaScriptに埋め込む",
          "クライアントシークレットを持たないパブリッククライアント",
          "シークレットをHTMLの非表示項目に置く",
          "ユーザーごとにアプリの共通シークレットを手入力する"
        ],
        "correct": 1,
        "reasons": [
          "配布物の中で秘密を保護できません。",
          "ブラウザ配布型のアプリは共有の秘密を保持できない前提で設計します。",
          "画面に表示されなくてもブラウザに渡ります。",
          "アプリの秘密を利用者に配布することになります。"
        ],
        "reference": "https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-client-apps.html"
      },
      {
        "number": 51,
        "category": "セキュリティ",
        "prompt": "同じアプリを開発用と本番用の別リージョンに配置します。各リージョンの異なる KMS キーを、同じ論理名で暗号化時に指定したい場合は？",
        "choices": [
          "各リージョンで同じ名前のエイリアスを対応する鍵に関連付ける",
          "一つのエイリアスを同時に二つの鍵へ割り当てる",
          "二つの鍵に同一のキーIDを手入力する",
          "鍵の説明を同じにして識別子に使う"
        ],
        "correct": 0,
        "reasons": [
          "エイリアス名はアカウントとリージョンの範囲で管理されます。",
          "一つのエイリアスが一度に指す鍵は一つです。",
          "キーIDを任意の共通名として指定する方法ではありません。",
          "説明文は暗号化要求の鍵識別子ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/kms/latest/developerguide/alias-about.html"
      },
      {
        "number": 52,
        "category": "セキュリティ",
        "prompt": "Secrets Manager でローテーション直後の接続不具合を調べます。以前の値が有効かは別途確認するとして、直前の現行版を指定する標準のステージングラベルは？",
        "choices": [
          "AWSCURRENT",
          "AWSPENDING",
          "シークレットの名前だけ",
          "AWSPREVIOUS"
        ],
        "correct": 3,
        "reasons": [
          "現在の版を指します。",
          "ローテーション途中の候補に使われます。",
          "バージョン未指定では通常、現行版が返ります。",
          "現行版が切り替わると、直前の版を指すために使われます。"
        ],
        "reference": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/whats-in-a-secret.html"
      },
      {
        "number": 53,
        "category": "セキュリティ",
        "prompt": "API Gateway の REST API で、顧客別の利用状況を把握するために使用量プランとAPIキーを導入します。会員ごとに注文履歴へのアクセスを判断する設計は？",
        "choices": [
          "APIキーだけで会員本人と断定する",
          "月間クォータだけで注文の所有者を判定する",
          "スロットリングだけで会員を認証する",
          "認証と認可を別途行い、APIキーは利用状況の識別に使う"
        ],
        "correct": 3,
        "reasons": [
          "利用元のキーだけでは個々の会員の身元は保証できません。",
          "回数ではデータの所有関係は分かりません。",
          "呼び出し頻度の制御と本人確認は別です。",
          "使用量プランは利用量の管理用で、会員ごとのアクセス判断には別の仕組みが必要です。"
        ],
        "reference": "https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html"
      },
      {
        "number": 54,
        "category": "デプロイ",
        "prompt": "CloudFormation で環境名パラメータとデプロイ先リージョンを固定文字列に埋め込み、通知トピック名を生成します。文字列中の変数を置換する組み込み関数は？",
        "choices": [
          "Fn::Split",
          "Fn::Sub",
          "Fn::Select",
          "Fn::Equals"
        ],
        "correct": 1,
        "reasons": [
          "文字列を区切ってリストにします。",
          "パラメータや疑似パラメータの値を文字列に展開できます。",
          "リストから項目を取り出します。",
          "二つの値が等しいかを判定します。"
        ],
        "reference": "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/intrinsic-function-reference-sub.html"
      },
      {
        "number": 55,
        "category": "デプロイ",
        "prompt": "CloudFormation の更新が終わった直後にもエラー率を監視し、指定した監視期間中に対象アラームが ALARM になったら更新を自動で戻したいです。何を設定しますか？",
        "choices": [
          "CloudWatch アラームをロールバックトリガーに指定し、監視時間を設定",
          "変更セットの名前だけを変更",
          "スタックの終了保護だけを有効化",
          "テンプレートを保存するバケットのバージョニングだけを有効化"
        ],
        "correct": 0,
        "reasons": [
          "スタック操作とその後の指定期間にアラームの状態を監視できます。",
          "変更案の識別に使う名前は監視に関係しません。",
          "スタックの削除を防ぐ機能で、更新後の異常を検知しません。",
          "過去のファイルを残しても更新は自動で戻りません。"
        ],
        "reference": "https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RollbackTrigger.html"
      },
      {
        "number": 56,
        "category": "デプロイ",
        "prompt": "CodeDeploy で Lambda の新しい版に、3分ごとに10パーセントポイントずつトラフィックを移します。毎回同じ割合を追加する方式は？",
        "choices": [
          "Canary",
          "AllAtOnce",
          "Linear",
          "手動承認だけ"
        ],
        "correct": 2,
        "reasons": [
          "最初に一部を移し、待機後に残りをまとめて移します。",
          "全量を一度に切り替えます。",
          "一定間隔で同じ割合ずつ新しい版に移します。",
          "開始を承認しても段階的な移行割合は決まりません。"
        ],
        "reference": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html"
      },
      {
        "number": 57,
        "category": "デプロイ",
        "prompt": "CodePipeline でソースアクションの出力変数であるコミットIDを、後続のビルドアクションの環境変数に渡します。出力元を明示する仕組みは？",
        "choices": [
          "ソースアクションに名前空間を付け、後続の設定から変数を参照",
          "ビルドに固定のコミットIDを記入",
          "パイプラインの表示名だけを変える",
          "成果物の保存期間を変更する"
        ],
        "correct": 0,
        "reasons": [
          "名前空間と変数名でその実行の出力を識別できます。",
          "次回の変更に追随しません。",
          "出力変数の参照元は設定されません。",
          "変数を後続に渡す設定ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-variables.html"
      },
      {
        "number": 58,
        "category": "トラブルシューティングと最適化",
        "prompt": "同じ Lambda 実行環境が再利用されるとき、毎回のSDKクライアントの初期化を減らしたいです。利用者ごとの情報を混同しない設計は？",
        "choices": [
          "顧客の注文情報を全呼び出しで共用する",
          "クライアントを処理のたびに作り直す",
          "次回も必ず同じ環境になる前提で保存する",
          "共通クライアントはハンドラー外で初期化し、顧客データは呼び出し内で扱う"
        ],
        "correct": 3,
        "reasons": [
          "別の利用者の情報が残るおそれがあります。",
          "初期化の繰り返しを減らせません。",
          "実行環境の再利用は保証されません。",
          "再利用可能な接続などを活用し、利用者固有の状態は分けられます。"
        ],
        "reference": "https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html"
      },
      {
        "number": 59,
        "category": "トラブルシューティングと最適化",
        "prompt": "CloudWatch で1分ごとの値が欠けずに届く前提です。直近5分のうち、連続していなくても3回以上しきい値を超えたら通知する設定は？",
        "choices": [
          "評価期間を3、必要数を3にする",
          "評価期間を5、アラームに必要なデータポイントを3にする",
          "評価期間を5、必要数を5にする",
          "5分の平均値だけを評価する"
        ],
        "correct": 1,
        "reasons": [
          "直近3期間すべての違反が必要になります。",
          "直近5期間に含まれる違反を3件以上という条件で評価します。",
          "5回すべての違反が必要になります。",
          "平均値から超過回数は判定できません。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html"
      },
      {
        "number": 60,
        "category": "トラブルシューティングと最適化",
        "prompt": "AWS X-Ray で毎秒最初の一定件数を優先して記録し、それを超えるリクエストは一定割合で追跡したいです。対応するサンプリングルールで組み合わせる設定は？",
        "choices": [
          "アノテーションとメタデータ",
          "ログの保存期間と削除日",
          "リザーバーと固定レート",
          "関数のタイムアウトとメモリ"
        ],
        "correct": 2,
        "reasons": [
          "記録内容の付加情報で、採取件数は指定しません。",
          "保存済みの記録を残す期間の設定です。",
          "優先して採取する枠と、枠を超えた分の割合を別々に指定できます。",
          "実行資源の設定で、トレースの選択規則ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/xray/latest/devguide/xray-console-sampling.html"
      },
      {
        "number": 61,
        "category": "デプロイ",
        "prompt": "S3への画像登録をきっかけに動く関数をテストします。実際の画像をアップロードせず、まずイベント形式に合うサンプルJSONだけを用意する AWS SAM CLI の機能は？",
        "choices": [
          "sam build",
          "sam local generate-event",
          "sam validate",
          "sam deploy"
        ],
        "correct": 1,
        "reasons": [
          "ビルド用の資材を作成します。",
          "対応サービスのイベント例を生成でき、テスト用の値に調整して利用できます。",
          "テンプレートの検証用で、関数に渡すイベントを生成しません。",
          "クラウドへの配布用で、ローカルの入力例を用意する目的とは異なります。"
        ],
        "reference": "https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-cli-command-reference-sam-local-generate-event.html"
      },
      {
        "number": 62,
        "category": "AWS サービスによる開発",
        "prompt": "DynamoDB の UpdateItem が成功した直後、注文の更新していない属性も含めて、今回の更新結果を追加の読み取りなしで返したいです。ReturnValues の指定は？",
        "choices": [
          "UPDATED_NEW",
          "ALL_OLD",
          "ALL_NEW",
          "NONE"
        ],
        "correct": 2,
        "reasons": [
          "変更された属性の新しい値だけです。",
          "更新前の全属性です。",
          "更新後の項目全体が応答に含まれます。",
          "属性値は返されません。"
        ],
        "reference": "https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_UpdateItem.html"
      },
      {
        "number": 63,
        "category": "AWS サービスによる開発",
        "prompt": "在庫数が注文数以上のときだけ、DynamoDB の同じ項目から注文数を差し引きます。複数の注文が同時に来ても在庫を負にしない方法は？",
        "choices": [
          "事前に読み取ってから無条件で減算する",
          "減算後の値を画面でゼロ以上に表示する",
          "在庫属性の存在だけを条件にする",
          "在庫の下限条件と減算を一つの条件付き更新にする"
        ],
        "correct": 3,
        "reasons": [
          "読み取り後に別の注文が在庫を減らせます。",
          "保存された負の値は直りません。",
          "存在しても数量が足りるとは限りません。",
          "更新時点の値で条件を判定し、足りなければ更新を行いません。"
        ],
        "reference": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html"
      },
      {
        "number": 64,
        "category": "AWS サービスによる開発",
        "prompt": "Step Functions で、注文ごとに配送費の計算とポイントの計算を同時に進めます。二つは決まった別の処理で、両方の成功後に合計を作ります。適した状態は？",
        "choices": [
          "Parallel",
          "Choice",
          "Wait",
          "Succeed"
        ],
        "correct": 0,
        "reasons": [
          "異なる分岐を並行実行し、両方の結果を受けて先へ進めます。",
          "条件に合う分岐を選ぶため、両方の実行にはなりません。",
          "時間を空けるだけで計算は行いません。",
          "処理を成功として終了します。"
        ],
        "reference": "https://docs.aws.amazon.com/step-functions/latest/dg/state-parallel.html"
      },
      {
        "number": 65,
        "category": "AWS サービスによる開発",
        "prompt": "標準ワークフローで、予約ごとに異なる通知予定時刻まで待ちます。JSONPath の入力に日時が入っている場合、Wait で参照するフィールドは？",
        "choices": [
          "SecondsPath",
          "Timestamp に固定日時を記入",
          "Seconds に固定秒数を記入",
          "TimestampPath"
        ],
        "correct": 3,
        "reasons": [
          "入力から相対的な秒数を読みます。",
          "予約ごとに入力の日時を取り出せません。",
          "開始時刻から一定時間しか待てません。",
          "入力に含まれる絶対日時を待機の終了時刻に使えます。"
        ],
        "reference": "https://docs.aws.amazon.com/step-functions/latest/dg/state-wait.html"
      },
      {
        "number": 66,
        "category": "AWS サービスによる開発",
        "prompt": "同じ S3 オブジェクトキーの作成・削除通知を索引に反映します。通知の到着順が前後したとき、どちらのイベントが後かを判定する情報は？",
        "choices": [
          "通知を受信した順番",
          "同じキーの sequencer を桁数をそろえて比較する",
          "オブジェクトのサイズ",
          "イベント名のアルファベット順"
        ],
        "correct": 1,
        "reasons": [
          "発生順と配信順は一致するとは限りません。",
          "同じキーでは大きい16進値が後のイベントです。異なるキー同士の順序には使えません。",
          "更新後に小さくなることもあります。",
          "操作の種類は発生順を示しません。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/notification-content-structure.html"
      },
      {
        "number": 67,
        "category": "AWS サービスによる開発",
        "prompt": "Kinesis Data Streams で、シャード構成が一定の間、同じ計測器の記録を同じシャードへ送ります。明示的なハッシュキーを使わない場合の決め方は？",
        "choices": [
          "毎回ランダムなキーにする",
          "記録ごとに異なる時刻をキーにする",
          "計測器IDを毎回パーティションキーにする",
          "本文中にIDを入れ、キーは毎回変える"
        ],
        "correct": 2,
        "reasons": [
          "同じ計測器でも振り分け先が変わり得ます。",
          "同じ計測器のキーを固定できません。",
          "同じ値は同じハッシュ値になり、同じシャードへ対応します。",
          "振り分けは本文のIDから自動では決まりません。"
        ],
        "reference": "https://docs.aws.amazon.com/streams/latest/dev/key-concepts.html"
      },
      {
        "number": 68,
        "category": "AWS サービスによる開発",
        "prompt": "API Gateway の REST API で Lambda プロキシ統合を使います。HTTP 201 と注文番号のJSONを返す場合、通常のテキスト応答で正しい形式は？",
        "choices": [
          "statusCode に201、body にJSONを文字列化して設定",
          "注文番号のオブジェクトだけを返す",
          "body にオブジェクトをそのまま入れる",
          "headers に201という名前を追加するだけ"
        ],
        "correct": 0,
        "reasons": [
          "統合が期待するステータスと文字列の本文を返せます。",
          "REST API のプロキシ応答に必要な形式を満たしません。",
          "この形式では本文は文字列で渡します。",
          "HTTPステータスは statusCode で指定します。"
        ],
        "reference": "https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-lambda-proxy-integrations.html"
      },
      {
        "number": 69,
        "category": "セキュリティ",
        "prompt": "AWS STS から取得した有効な一時認証情報をSDKに明示して使います。アクセスキーIDとシークレットアクセスキーに加え、同じ応答から渡すものは？",
        "choices": [
          "セッショントークン",
          "アカウントの表示名",
          "ロールの説明文",
          "有効期限の時刻だけ"
        ],
        "correct": 0,
        "reasons": [
          "一時認証情報の組の一部で、対応するトークンが必要です。",
          "認証情報の一部ではありません。",
          "ロールの用途を示す情報で、セッションを証明しません。",
          "更新判断には使えてもトークンの代用にはなりません。"
        ],
        "reference": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_use-resources.html"
      },
      {
        "number": 70,
        "category": "セキュリティ",
        "prompt": "S3 バケットポリシーの Principal に、開発部の IAM ユーザーグループを直接指定しようとしています。設計をどう直しますか？",
        "choices": [
          "グループのARNをそのまま Principal にする",
          "グループの表示名だけを Principal にする",
          "アカウント全体を指定すれば開発部だけになると考える",
          "グループにアイデンティティベースのポリシーを付けてメンバーへ許可する"
        ],
        "correct": 3,
        "reasons": [
          "IAM ユーザーグループは指定できません。",
          "名前に変更してもグループを主体にはできません。",
          "アカウントの指定だけでは部署を限定できません。",
          "同一アカウントでほかの制限がなければグループ経由で許可できます。グループ自体はプリンシパルではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html"
      },
      {
        "number": 71,
        "category": "セキュリティ",
        "prompt": "配布するファイルの署名を AWS KMS で作り、取引先が公開鍵でオフライン検証します。用途に合う鍵は？",
        "choices": [
          "暗号化と復号専用の対称鍵",
          "署名と検証用の非対称鍵",
          "暗号化と復号専用のRSA鍵",
          "HMAC鍵"
        ],
        "correct": 1,
        "reasons": [
          "検証用に公開できる鍵のペアがありません。",
          "秘密鍵をKMS内に保ち、対応する公開鍵を相手に渡せます。",
          "非対称でも指定された鍵用途が署名ではありません。",
          "検証にも共通の秘密が必要で、公開鍵方式ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/kms/latest/developerguide/symm-asymm-choose-key-spec.html"
      },
      {
        "number": 72,
        "category": "セキュリティ",
        "prompt": "Secrets Manager で業務アプリの認証情報を管理します。古い認証情報の長期利用を減らすため、外部の接続先と保管値について何を計画しますか？",
        "choices": [
          "暗号化に使う鍵だけを更新する",
          "保管値だけを新しい値にする",
          "接続先の認証情報と保管値を連動して定期更新し、接続を検証する",
          "シークレットのタグだけを変更する"
        ],
        "correct": 2,
        "reasons": [
          "保管されたパスワードそのものは変わりません。",
          "接続先が新しい値を受け入れなければ失敗します。",
          "対象システムが受け入れる値と取得できる値をそろえて更新します。",
          "分類情報を変えても認証情報は更新されません。"
        ],
        "reference": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/best-practices.html"
      },
      {
        "number": 73,
        "category": "セキュリティ",
        "prompt": "ZIP形式の Lambda 関数で、承認された署名元による有効な署名がない配布パッケージを拒否します。適切なコード署名設定は？",
        "choices": [
          "Warn だけを使う",
          "許可する署名プロファイルを指定し、Enforce を選ぶ",
          "ZIPのファイル名に担当者名を入れる",
          "関数の予約済み同時実行数を設定する"
        ],
        "correct": 1,
        "reasons": [
          "警告だけでは未承認の署名元を理由に常に拒否することはできません。",
          "署名の検証で未承認のパッケージのデプロイを止められます。",
          "ファイル名は署名元の証明ではありません。",
          "実行数と配布物の検証は別です。"
        ],
        "reference": "https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning.html"
      },
      {
        "number": 74,
        "category": "デプロイ",
        "prompt": "CloudFormation で、本番時だけリソースの任意プロパティを設定し、開発時にはプロパティ自体を省きます。Fn::If の開発側で使うのは？",
        "choices": [
          "AWS::NoValue を Ref で参照",
          "空文字列を指定",
          "AWS::Region を参照",
          "文字列の false を指定"
        ],
        "correct": 0,
        "reasons": [
          "条件に応じて対象のプロパティを取り除けます。",
          "空の値が指定されるため、省略とは限りません。",
          "リージョン名が値として渡されます。",
          "文字列を渡してもプロパティは消えません。"
        ],
        "reference": "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/intrinsic-function-reference-conditions.html"
      },
      {
        "number": 75,
        "category": "デプロイ",
        "prompt": "CodeBuild で単体テストの JUnit XML を生成しました。失敗したテストをビルドのテストレポートで確認するには、buildspec のどこで結果ファイルを指定しますか？",
        "choices": [
          "cache",
          "artifacts だけ",
          "env",
          "reports"
        ],
        "correct": 3,
        "reasons": [
          "次のビルドで再利用する資材の保存用です。",
          "ファイルを配布できてもテストレポートの取り込み設定にはなりません。",
          "環境変数を渡す場所で、結果を集計しません。",
          "レポートグループに対し、読み込むテスト結果を指定します。"
        ],
        "reference": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
      },
      {
        "number": 76,
        "category": "デプロイ",
        "prompt": "CodeDeploy で新しいリビジョンの配布が失敗し、直前の成功版への自動ロールバックが始まりました。デプロイ履歴で何が見えますか？",
        "choices": [
          "失敗した履歴が削除される",
          "古い成功時のデプロイIDが再利用される",
          "以前の成功版を使う新しいデプロイID",
          "すべての配布履歴が初期化される"
        ],
        "correct": 2,
        "reasons": [
          "失敗したデプロイの記録は残ります。",
          "同じリビジョンでも配布の実行は別です。",
          "ロールバックも過去のリビジョンを配布する新しいデプロイです。",
          "過去の履歴を消す処理ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
      },
      {
        "number": 77,
        "category": "デプロイ",
        "prompt": "API Gateway の同じ REST API 定義を検証用と本番用に分け、統合先のHTTPホスト名だけを切り替えます。秘密情報は含みません。適切な設定は？",
        "choices": [
          "APIの説明文にホスト名を列挙",
          "リクエスト数の上限を別にする",
          "レスポンスのキャッシュ時間を別にする",
          "統合先URLでステージ変数を参照し、各ステージに対応するホスト名を設定"
        ],
        "correct": 3,
        "reasons": [
          "説明文から接続先は切り替わりません。",
          "呼び出し頻度を変えても接続先は同じです。",
          "応答の再利用期間は統合先を決めません。",
          "ステージごとに異なる値を使って接続先を選べます。"
        ],
        "reference": "https://docs.aws.amazon.com/apigateway/latest/developerguide/stage-variables.html"
      },
      {
        "number": 78,
        "category": "トラブルシューティングと最適化",
        "prompt": "CloudWatch に注文1件ごとに購入金額を1データポイントとして送っています。返品はなく、同じ期間の売上総額を出す統計値は？",
        "choices": [
          "Sum",
          "SampleCount",
          "Average",
          "Maximum"
        ],
        "correct": 0,
        "reasons": [
          "各データポイントの金額を合計します。",
          "送信されたサンプル数で、この場合は注文件数です。",
          "1注文当たりの平均金額です。",
          "最大の1注文の金額です。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
      },
      {
        "number": 79,
        "category": "トラブルシューティングと最適化",
        "prompt": "新しい Lambda 関数でカスタムのロググループを指定していません。必要な書き込み権限があり、実行後に CloudWatch Logs で標準の出力先を探す場合は？",
        "choices": [
          "リクエストIDと同名のロググループ",
          "/aws/lambda/関数名",
          "実行ロール名だけのロググループ",
          "リージョン名だけのロググループ"
        ],
        "correct": 1,
        "reasons": [
          "リクエストIDは呼び出しを識別する情報です。",
          "標準では関数名を含むこのロググループに出力します。",
          "ロールは権限を決めますが、標準のグループ名ではありません。",
          "標準の名前には関数名が使われます。"
        ],
        "reference": "https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-loggroups.html"
      },
      {
        "number": 80,
        "category": "トラブルシューティングと最適化",
        "prompt": "DynamoDB の GetItem で大きな商品説明を除き、商品名だけを返したいです。ProjectionExpression を指定した場合の効果は？",
        "choices": [
          "返した属性のバイト数だけで読み取り容量が決まる",
          "保存された商品説明も削除される",
          "応答の転送量は減らせるが、同じ項目の読み取り容量は変わらない",
          "テーブルに商品名の索引が自動作成される"
        ],
        "correct": 2,
        "reasons": [
          "応答サイズによる計算ではありません。",
          "読み取り時の属性指定で保存内容は変わりません。",
          "取得する属性を選べますが、容量は返却前の項目サイズに基づきます。",
          "応答に含める属性の指定で、索引を作る操作ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ProjectionExpressions.html"
      },
      {
        "number": 81,
        "category": "AWS サービスによる開発",
        "prompt": "Step Functions で、注文ごとに件数が異なる明細のJSON配列を受け取ります。明細ごとに同じ在庫確認と金額計算を繰り返す状態は？",
        "choices": [
          "Parallel",
          "Choice",
          "Map",
          "Wait"
        ],
        "correct": 2,
        "reasons": [
          "定義済みの複数の分岐を並行実行する仕組みで、配列の要素数に応じた反復とは異なります。",
          "条件に応じて遷移先を選びます。",
          "データセットの各要素に対して共通の一連の処理を実行できます。",
          "指定した時間や日時まで待つ状態です。"
        ],
        "reference": "https://docs.aws.amazon.com/step-functions/latest/dg/state-map.html"
      },
      {
        "number": 82,
        "category": "AWS サービスによる開発",
        "prompt": "DynamoDB の注文項目に、すでにリスト型の履歴があります。既存の順序を保ち、新しい記録を末尾に加える更新式の考え方は？",
        "choices": [
          "追加分を第1引数、既存分を第2引数にする",
          "SET で list_append の第1引数に既存リスト、第2引数に追加分のリストを渡す",
          "SET で追加分だけを代入する",
          "ADD でリストを加算する"
        ],
        "correct": 1,
        "reasons": [
          "新しい記録が先頭になります。",
          "前のリストの後ろに次のリストが連結されます。",
          "元のリストが置き換わります。",
          "ADD は数値やセット向けでリストの連結には使えません。"
        ],
        "reference": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.UpdateExpressions.html"
      },
      {
        "number": 83,
        "category": "AWS サービスによる開発",
        "prompt": "Step Functions の JSONPath を使う Task に注文全体が届きます。まず配送先の部分だけを選び、その結果を Parameters で整形します。最初に適用される選択は？",
        "choices": [
          "ResultSelector",
          "ResultPath",
          "OutputPath",
          "InputPath"
        ],
        "correct": 3,
        "reasons": [
          "タスクの実行結果を整形する段階です。",
          "結果を入力に組み込む場所の指定です。",
          "状態から次へ渡す出力を絞ります。",
          "入力の対象部分を選んでから Parameters で組み立てます。"
        ],
        "reference": "https://docs.aws.amazon.com/step-functions/latest/dg/input-output-inputpath-params.html"
      },
      {
        "number": 84,
        "category": "AWS サービスによる開発",
        "prompt": "EventBridge の PutEvents に異なる3件をまとめて送り、失敗件数が1件でした。対応する元のイベントを特定するには？",
        "choices": [
          "応答の Entries でエラーがある位置を要求配列の同じ位置と対応付ける",
          "失敗は必ず末尾に並ぶとみなす",
          "FailedEntryCount の値をそのまま失敗位置とみなす",
          "成功したイベントIDの文字列順で並べ直す"
        ],
        "correct": 0,
        "reasons": [
          "各結果は要求時の順序と対応し、失敗した要素にはエラー情報があります。",
          "失敗だけを後ろに集める仕様ではありません。",
          "件数は配列の添字ではありません。",
          "IDの大小は元の位置を表しません。"
        ],
        "reference": "https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_PutEvents.html"
      },
      {
        "number": 85,
        "category": "AWS サービスによる開発",
        "prompt": "SQS の SendMessageBatch で、同じ注文から作った通知を複数送ります。各通知を成功・失敗の応答と照合するために、送信前に設定する Id は？",
        "choices": [
          "同一注文なら全エントリに同じ注文番号を付ける",
          "受信時の ReceiptHandle を使う",
          "同じバッチ内で各エントリに異なる値を付ける",
          "送信後に発行される MessageId を事前に使う"
        ],
        "correct": 2,
        "reasons": [
          "同一バッチ内の Id が重複します。",
          "メッセージを受信するまで得られません。",
          "要求内の識別子として結果との対応に使えます。",
          "サービスが送信結果として返す値です。"
        ],
        "reference": "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_SendMessageBatch.html"
      },
      {
        "number": 86,
        "category": "AWS サービスによる開発",
        "prompt": "S3 の保存済み画像に設定したユーザー定義メタデータの撮影区分を変えます。画像の内容は変えません。どんな処理が必要ですか？",
        "choices": [
          "必要なメタデータを指定してオブジェクトをコピーする",
          "HeadObject だけを呼ぶ",
          "オブジェクトタグだけを更新する",
          "バケット名の表示を変更する"
        ],
        "correct": 0,
        "reasons": [
          "既存のユーザー定義メタデータは直接編集できず、コピー時に置き換えます。",
          "メタデータの取得用です。",
          "タグとユーザー定義メタデータは別に管理されます。",
          "個々の画像のメタデータには反映されません。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingMetadata.html"
      },
      {
        "number": 87,
        "category": "セキュリティ",
        "prompt": "IAM ポリシーで、単一値の文字列条件キーが存在し、値が「sales」と大文字小文字まで完全に一致することを求めます。どの比較を選びますか？",
        "choices": [
          "StringEqualsIgnoreCase",
          "StringLike で sales* を指定",
          "Null で存在だけを確認",
          "StringEquals"
        ],
        "correct": 3,
        "reasons": [
          "SALES なども一致します。",
          "sales-east などの接頭辞一致も許します。",
          "キーの中身は比較しません。",
          "指定文字列と大文字小文字を区別して比較できます。"
        ],
        "reference": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition_operators.html"
      },
      {
        "number": 88,
        "category": "セキュリティ",
        "prompt": "API Gateway の REST API で、認可にヘッダーとクエリ文字列の両方を使います。複数の入力をキャッシュキーにできる Lambda オーソライザーの設定は？",
        "choices": [
          "TOKEN 型で単一のヘッダーだけを指定",
          "REQUEST 型で両方をIDソースに指定",
          "CORS の許可ヘッダーだけを設定",
          "ステージの説明にパラメータ名を記入"
        ],
        "correct": 1,
        "reasons": [
          "クエリの異なる要求を区別できません。",
          "複数のリクエストパラメータを組み合わせて区別できます。",
          "認可結果のキャッシュキーではありません。",
          "説明文は認可の入力に使われません。"
        ],
        "reference": "https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-use-lambda-authorizer.html"
      },
      {
        "number": 89,
        "category": "セキュリティ",
        "prompt": "Cognito ユーザープールを利用する会員アプリで、OAuth スコープに基づいて注文APIの利用を認可します。スコープを確認するためにAPIへ渡すトークンは？",
        "choices": [
          "IDトークン",
          "更新トークン",
          "アクセストークン",
          "認可コード"
        ],
        "correct": 2,
        "reasons": [
          "主に認証された利用者の属性を表します。",
          "新しいトークンを取得するために使います。",
          "認可されたスコープを含み、APIのアクセス判断に利用できます。",
          "トークンと交換する一時的なコードです。"
        ],
        "reference": "https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-using-the-access-token.html"
      },
      {
        "number": 90,
        "category": "セキュリティ",
        "prompt": "AWS KMS で承認済みのグラントを作成後、許可の反映を待たずに対象の処理を開始する必要があります。対応するリクエストで一時的に指定する情報は？",
        "choices": [
          "グラントの表示名だけ",
          "作成時に返されたグラントトークン",
          "鍵の説明文",
          "別の鍵のエイリアス"
        ],
        "correct": 1,
        "reasons": [
          "名前だけでは新しい許可の反映を補えません。",
          "新しいグラントが行き渡るまで、その許可を認識させるために使えます。",
          "鍵の用途を記す情報で、グラントを示しません。",
          "対象鍵と許可の組み合わせが変わります。"
        ],
        "reference": "https://docs.aws.amazon.com/kms/latest/developerguide/grant-manage.html"
      },
      {
        "number": 91,
        "category": "セキュリティ",
        "prompt": "S3 の Object Ownership が「バケット所有者の強制」で、ACLを使わない構成に移行します。別アカウントからの新しいアップロードの所有とアクセス管理は？",
        "choices": [
          "バケット所有者が所有し、ポリシーでアクセスを管理",
          "アップロード元が常に所有しACLで許可",
          "オブジェクトごとに公開ACLを必須にする",
          "所有権を得た全利用者に自動で読み取りが許可される"
        ],
        "correct": 0,
        "reasons": [
          "ACLは無効で、バケット所有者がオブジェクトを所有します。",
          "強制設定ではアップロード元の所有になりません。",
          "ACLを使わない設定と矛盾します。",
          "所有権の扱いと利用者へのアクセス許可は別です。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/about-object-ownership.html"
      },
      {
        "number": 92,
        "category": "デプロイ",
        "prompt": "CloudFormation スタックの通常更新で、アプリ部分は変更しつつ重要なDBリソースへの更新操作を制限します。対象の論理IDを指定して保護するには？",
        "choices": [
          "終了保護だけを有効にする",
          "テンプレートの説明に注意書きを加える",
          "変更セットに分かりやすい名前を付ける",
          "スタックポリシーで必要な更新だけを許可しDBの更新を拒否する"
        ],
        "correct": 3,
        "reasons": [
          "スタック全体の削除を防ぐ機能です。",
          "更新を強制的に止められません。",
          "変更案は識別できても操作を禁止できません。",
          "スタック更新時のリソースごとの操作を制御できます。"
        ],
        "reference": "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html"
      },
      {
        "number": 93,
        "category": "デプロイ",
        "prompt": "CloudFormation でリソースAが作成された後にBを作りたいです。属性の参照などによる暗黙の依存関係はありません。明示する方法は？",
        "choices": [
          "A の DependsOn に B を指定",
          "テンプレートの先頭に A を書く",
          "A と B に同じタグを付ける",
          "B の DependsOn に A を指定"
        ],
        "correct": 3,
        "reasons": [
          "依存関係が逆になります。",
          "記述順だけでは並行作成を防げません。",
          "タグは処理順を指定しません。",
          "B が A に依存することを示し、作成順を制御できます。"
        ],
        "reference": "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-dependson.html"
      },
      {
        "number": 94,
        "category": "デプロイ",
        "prompt": "AWS SAM で開発用のクラウド環境に対し、ローカルのコード変更を検知して継続的に同期したいです。本番環境は対象外です。適した機能は？",
        "choices": [
          "sam local invoke",
          "sam sync の監視機能",
          "sam validate",
          "sam local generate-event"
        ],
        "correct": 1,
        "reasons": [
          "手元での関数実行で、クラウドへの同期は行いません。",
          "変更を監視し開発用のスタックに反映できます。",
          "テンプレートを検証する機能です。",
          "テスト入力の例を生成する機能です。"
        ],
        "reference": "https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-cli-command-reference-sam-sync.html"
      },
      {
        "number": 95,
        "category": "デプロイ",
        "prompt": "CodePipeline で短時間に複数の変更が届きます。対応するV2パイプラインで、先の実行を後続が追い越さず、投入順に一つずつ処理するモードは？",
        "choices": [
          "QUEUED",
          "PARALLEL",
          "SUPERSEDED",
          "手動承認アクションだけ"
        ],
        "correct": 0,
        "reasons": [
          "待ち行列の順に処理します。",
          "複数の実行が並行するため、順番の保証には向きません。",
          "古い実行が新しい実行に置き換えられる場合があります。",
          "承認待ちの追加だけでは実行モードを指定できません。"
        ],
        "reference": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts-how-it-works.html"
      },
      {
        "number": 96,
        "category": "デプロイ",
        "prompt": "CodeBuild が GitHub からソースを取得します。ダウンロード完了後、ブランチ名ではなく実際にビルドしたコミットIDを記録する環境変数は？",
        "choices": [
          "CODEBUILD_BUILD_ID",
          "CODEBUILD_SRC_DIR",
          "CODEBUILD_RESOLVED_SOURCE_VERSION",
          "CODEBUILD_BUILD_IMAGE"
        ],
        "correct": 2,
        "reasons": [
          "ビルド実行の識別子です。",
          "ソースが置かれたディレクトリです。",
          "解決済みのソースリビジョンで、GitHub ではコミットIDを確認できます。",
          "実行に使ったビルドイメージです。"
        ],
        "reference": "https://docs.aws.amazon.com/codebuild/latest/userguide/build-env-ref-env-vars.html"
      },
      {
        "number": 97,
        "category": "トラブルシューティングと最適化",
        "prompt": "Kinesis Data Streams を読み取る Lambda の処理が新しい記録に追い付いているか調べます。バッチの最後のレコードが処理に渡されるまでの時間を表す指標は？",
        "choices": [
          "IteratorAge",
          "Duration",
          "Invocations",
          "ConcurrentExecutions"
        ],
        "correct": 0,
        "reasons": [
          "レコードの経過時間が増え続ける場合、処理遅延を調べる手掛かりになります。",
          "関数自体の実行時間です。",
          "関数が呼び出された回数です。",
          "同時に実行されている数です。"
        ],
        "reference": "https://docs.aws.amazon.com/lambda/latest/dg/monitoring-metrics-types.html"
      },
      {
        "number": 98,
        "category": "トラブルシューティングと最適化",
        "prompt": "API Gateway の REST API が遅くなりました。API Gateway が統合先へ要求を送って応答を受け取るまでの時間を、ゲートウェイ全体の時間と分けて調べる指標は？",
        "choices": [
          "Latency",
          "Count",
          "4XXError",
          "IntegrationLatency"
        ],
        "correct": 3,
        "reasons": [
          "ゲートウェイ自体の処理も含む全体の時間です。",
          "API要求の件数です。",
          "クライアント側のエラーに関する指標です。",
          "バックエンドへの送信から応答受信までを測ります。"
        ],
        "reference": "https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-metrics-and-dimensions.html"
      },
      {
        "number": 99,
        "category": "トラブルシューティングと最適化",
        "prompt": "CloudWatch Logs Insights で、定型のテキストログから自動認識されていない配送区分を取り出し、区分ごとに集計します。最初に使う抽出コマンドは？",
        "choices": [
          "sort",
          "parse",
          "limit",
          "dedup"
        ],
        "correct": 1,
        "reasons": [
          "結果の順番を変えます。",
          "パターンから値を抜き出して新しいフィールドとして扱えます。",
          "返す件数を制限します。",
          "指定したフィールドの重複を除きます。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax-Parse.html"
      },
      {
        "number": 100,
        "category": "トラブルシューティングと最適化",
        "prompt": "DynamoDB の Scan で対象表を複数ワーカーに分けて読みます。並列スキャンで担当範囲が重ならないように指定するには？",
        "choices": [
          "全員が同じ Segment を読み取る",
          "Limit だけをワーカーごとに変える",
          "全員で同じ TotalSegments を使い、各ワーカーに異なる Segment を割り当てる",
          "各ワーカーが異なる属性だけを取得する"
        ],
        "correct": 2,
        "reasons": [
          "同じ範囲を重複して読み取ります。",
          "1回の評価件数を変えても担当範囲は分かれません。",
          "同じ分割数を共有し、異なる番号の範囲を担当できます。",
          "列を変えても同じ項目を読む可能性があります。"
        ],
        "reference": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Scan.html"
      }
    ]
  }
};
