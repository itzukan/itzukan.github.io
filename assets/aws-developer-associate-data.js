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
      }
    ]
  }
};
