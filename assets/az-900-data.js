(() => {
  const guide = 'https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900';
  const cloud = 'クラウドの概念';
  const services = 'Azure のアーキテクチャとサービス';
  const governance = 'Azure の管理とガバナンス';
  window.itzukanIpaEditions = {
    1: { questions: [
      {
        number: 1, category: cloud, correct: 1,
        prompt: '町の図書館が自作の予約サイトを公開します。アプリのコードは自館で保守し、OSや実行環境の保守はクラウド事業者に任せたい場合、どのサービスモデルが合いますか？',
        choices: ['IaaS', 'PaaS', 'SaaS'],
        reasons: ['仮想マシンなどの基盤を借り、ゲストOSや実行環境は利用者が管理します。', '実行基盤の管理を事業者に任せ、利用者はアプリとデータを管理します。', '提供済みのアプリケーションを利用する形です。自作コードの公開基盤を借りるケースとは用途が異なります。'],
        reference: guide
      },
      {
        number: 2, category: cloud, correct: 2,
        prompt: 'イベントの申し込みが始まった時間だけ処理能力を増やし、申し込みが落ち着いたら減らしたいとき、役立つクラウドの特性はどれですか？',
        choices: ['ガバナンス', '高可用性', '弾力性'],
        reasons: ['組織のルールに沿って利用や構成を管理する考え方です。', '障害などが起きてもサービスを利用できるようにする性質です。', '需要に応じてリソースを増減できるため、一時的な負荷に対応できます。'],
        reference: guide
      },
      {
        number: 3, category: services, correct: 0,
        prompt: '同じ Azure リージョンの中で、別の電源やネットワークを備えた場所へアプリを分散したい場合、どの単位を使いますか？',
        choices: ['可用性ゾーン', 'リソース グループ', '管理グループ'],
        reasons: ['可用性ゾーンはリージョン内で電源、冷却、ネットワークなどを分離した場所です。', 'リソースをまとめて管理する論理的な単位です。', '複数のサブスクリプションをまとめ、ガバナンスを適用する単位です。'],
        reference: guide
      },
      {
        number: 4, category: services, correct: 1,
        prompt: '商品写真を画像ファイルのまま大量に保存し、各ファイルを個別に参照したいとき、Azure Storage のどのサービスが適していますか？',
        choices: ['Azure Queue Storage', 'Azure Blob Storage', 'Azure Table Storage'],
        reasons: ['アプリ間で処理待ちのメッセージを受け渡すサービスです。', '画像などの非構造化データをオブジェクトとして保存できます。', 'キーで参照する構造化データを保存するサービスです。'],
        reference: guide
      },
      {
        number: 5, category: governance, correct: 2,
        prompt: '会社が許可したリージョンにだけ Azure リソースを作れるようにし、対象外のリージョンへの新規作成を拒否したい場合、何を使いますか？',
        choices: ['Azure リソース ロック', 'Azure Advisor', 'Azure Policy'],
        reasons: ['リソースの削除や変更を防ぐ仕組みです。作成先の地域を条件として判定する用途には Azure Policy を使います。', '構成や運用を改善する推奨事項を示すサービスです。', '許可リージョンを規則で設定し、規則に合わない作成を拒否できます。'],
        reference: guide
      },
      {
        number: 6, category: cloud, correct: 1,
        prompt: '会社がメールを SaaS として契約しました。クラウド事業者がサービスの基盤を管理していても、利用企業に残る責任はどれですか？',
        choices: ['サービスを動かす物理サーバーの交換', '退職した社員のアカウントを無効にする', 'サービス側のゲスト OS にパッチを適用する'],
        reasons: ['SaaS ではサービスの物理インフラをクラウド事業者が管理します。', '自社ユーザーのアカウントやアクセス権の管理は、SaaS でも利用企業に残ります。', 'SaaS ではサービスを提供する OS を利用企業が直接保守する必要はありません。'],
        reference: 'https://learn.microsoft.com/ja-jp/azure/security/fundamentals/shared-responsibility'
      },
      {
        number: 7, category: services, correct: 2,
        prompt: '同じ Azure リージョンに、アドレス範囲の重ならない仮想ネットワークが2つあります。公開 IP を介さず、両者の仮想マシンをプライベート IP で直接通信できるようにする仕組みはどれですか？',
        choices: ['Azure DNS パブリック ゾーン', 'Azure Load Balancer', '仮想ネットワーク ピアリング'],
        reasons: ['パブリック DNS は名前解決を提供しますが、2つの仮想ネットワーク間の経路は作りません。', 'ロード バランサーは通信をバックエンドに分散します。仮想ネットワーク同士を接続するための機能ではありません。', 'ピアリングで仮想ネットワークを接続すると、Microsoft のバックボーンを通り、プライベート IP で通信できます。通信にはネットワークのセキュリティ規則も適用されます。'],
        reference: 'https://learn.microsoft.com/ja-jp/azure/virtual-network/virtual-network-peering-overview'
      },
      {
        number: 8, category: services, correct: 0,
        prompt: '監査担当者に、特定のリソース グループ内の Azure リソースの構成だけを見せたいとします。変更を許可しない Azure RBAC の組み込みロールはどれですか？',
        choices: ['閲覧者（Reader）', '共同作成者（Contributor）', '所有者（Owner）'],
        reasons: ['閲覧者は、そのロールが割り当てられた範囲のリソースを表示できますが、変更はできません。アプリ内やストレージ内のデータを読む権限とは別です。', '共同作成者はリソースを作成・管理できるため、読み取りだけの監査には権限が広すぎます。', '所有者はリソースの管理に加えてアクセス権の割り当ても行えるため、この目的には権限が広すぎます。'],
        reference: 'https://learn.microsoft.com/ja-jp/azure/role-based-access-control/built-in-roles/general#reader'
      },
      {
        number: 9, category: governance, correct: 1,
        prompt: 'Azure の毎月の利用額が予算の80％に達したときに、運用担当者へ通知したいとします。予算としきい値通知を設定する機能はどれですか？',
        choices: ['Azure Pricing Calculator', 'Azure Cost Management の予算', 'Azure リソース ロック'],
        reasons: ['料金計算ツールは構成や利用量を入力して費用を見積もるものです。実際の請求対象額を予算に対して監視する機能とは別です。', '予算を作成して実績額のしきい値を設定すると、条件を満たしたときに通知できます。予算は通知の仕組みで、設定だけでリソースを自動停止するわけではありません。', 'リソース ロックは変更や削除を防ぐ機能で、料金を監視する機能ではありません。'],
        reference: 'https://learn.microsoft.com/ja-jp/azure/cost-management/tutorial-acm-create-budgets'
      },
      {
        "number": 10,
        "category": "クラウドの概念",
        "prompt": "社内の給与システムを自社設備に残しつつ、公開WebアプリをAzureで稼働させ、両環境をつないで運用する。どのクラウドモデルに当たるか？",
        "choices": [
          "プライベート クラウドのみ",
          "ハイブリッド クラウド",
          "パブリック クラウドのみ"
        ],
        "correct": 1,
        "reasons": [
          "公開Webアプリにはパブリック クラウドを使っており、自社環境だけではありません。",
          "オンプレミスなどのプライベートな環境とパブリック クラウドを組み合わせる形です。",
          "Azureだけでなく、自社設備も引き続き使っています。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 11,
        "category": "クラウドの概念",
        "prompt": "毎年最初にサーバーを購入して数年使う方法から、Azureの利用量に応じて利用料を支払う方法に移行した。この利用料は一般にどの支出に当たるか？",
        "choices": [
          "設備を購入する資本的支出（CapEx）",
          "支払いを伴わない簿外取引",
          "サービス利用にかかる運用支出（OpEx）"
        ],
        "correct": 2,
        "reasons": [
          "機器などを購入して長期間使う支出の例です。今回は機器を取得していません。",
          "利用料の支払いが発生するため、費用がなくなるわけではありません。",
          "利用したサービスに対して支払う費用は運用支出の例です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 12,
        "category": "クラウドの概念",
        "prompt": "予約サイトでは1台が故障しても、別の正常なインスタンスで処理を続けられるようにしたい。ここで重視しているクラウドの利点はどれか？",
        "choices": [
          "高可用性",
          "従量課金",
          "運用のガバナンス"
        ],
        "correct": 0,
        "reasons": [
          "一部の障害が起きてもサービスを利用し続けられるようにする考え方です。",
          "利用量に応じて料金が決まる方式で、障害時に処理を続ける仕組みではありません。",
          "方針や責任分担に沿ってサービスを管理する考え方です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 13,
        "category": "クラウドの概念",
        "prompt": "同じ処理をするアプリのサーバーを2台から4台に増やす。1台あたりのCPUやメモリは変えない。どの方法か？",
        "choices": [
          "スケールアップ",
          "スケールアウト",
          "バックアップからの復元"
        ],
        "correct": 1,
        "reasons": [
          "1台あたりのCPUやメモリなどを増やす方法です。",
          "インスタンス数を増やして処理を分担させる方法です。",
          "過去に保存したデータや状態を戻す操作で、処理能力を増やす方式ではありません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 14,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "画像ファイルが保存されたときだけ短い処理を実行したい。常時稼働の仮想マシンやOSを管理せず、イベントでコードを起動するAzureサービスはどれか？",
        "choices": [
          "Azure Virtual Desktop",
          "Azure Virtual Machines",
          "Azure Functions"
        ],
        "correct": 2,
        "reasons": [
          "利用者に仮想デスクトップやアプリを提供します。",
          "ゲストOSなどの運用を利用者側で管理する形です。",
          "Blobへの書き込みなどをトリガーにコードを実行できるサーバーレスの選択肢です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 15,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "Azure Storageのデータを、プライマリ リージョンに加えて離れたセカンダリ リージョンにも複製したい。どの冗長化が条件を満たすか？",
        "choices": [
          "Geo-redundant storage（GRS）",
          "Locally redundant storage（LRS）",
          "Zone-redundant storage（ZRS）"
        ],
        "correct": 0,
        "reasons": [
          "離れたセカンダリ リージョンにも非同期で複製します。セカンダリの読み取りを通常時から可能にするのはRA-GRSです。",
          "LRSはプライマリ リージョン内の単一の物理拠点に複製する方式です。",
          "ZRSは同一リージョンの複数の可用性ゾーンに複製し、別リージョンへの複製は行いません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 16,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "Azureにサインインする際、パスワードを入力したあと、登録済みのスマートフォンでも本人確認を求めたい。何を導入するか？",
        "choices": [
          "Azure Resource Manager テンプレート",
          "Microsoft Entra の多要素認証（MFA）",
          "Azure Storage のアクセス層"
        ],
        "correct": 1,
        "reasons": [
          "構成を定義してAzureリソースを展開するための仕組みです。",
          "知識であるパスワードと、所有する端末などの異なる要素を確認して本人確認を強化します。",
          "データ利用頻度に応じた保存方法・料金の区分です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 17,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "Azureで、アプリ本体、ストレージ、監視用リソースなどを1つのアプリ単位でまとめて管理したい。複数のAzureリソースをまとめる論理コンテナーはどれか？",
        "choices": [
          "可用性ゾーン",
          "Microsoft Entra テナント",
          "リソース グループ"
        ],
        "correct": 2,
        "reasons": [
          "リージョン内で電源やネットワークを分離する物理的な区分です。",
          "組織のIDやユーザーを管理するディレクトリのインスタンスです。",
          "関連するAzureリソースを論理的にまとめる単位です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 18,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "Web利用者に影響を与えないよう、パッチ適用などに伴うホストの計画メンテナンスが、全VMで同じタイミングになりにくくしたい。可用性セットで関係する区分はどれか？",
        "choices": [
          "更新ドメイン",
          "Azure Storage アクセス層",
          "Azure DNS ゾーン"
        ],
        "correct": 0,
        "reasons": [
          "更新ドメインにVMを分散すると、計画メンテナンスの再起動が同じグループに集中しないようにできます。",
          "データのアクセス頻度に応じたストレージの区分です。",
          "DNSレコードを管理する名前空間で、VMの計画メンテナンスとは無関係です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 19,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "学内用のファイルサーバーを、既存アプリが使うSMB共有のままクラウド側に移したい。共有フォルダとしてマウントできるAzure Storageサービスはどれか？",
        "choices": [
          "Azure Queue Storage",
          "Azure Files",
          "Azure Blob Storageのホット層"
        ],
        "correct": 1,
        "reasons": [
          "アプリ間のメッセージを格納するキューで、共有フォルダではありません。",
          "SMBなどを使ったマネージド ファイル共有を提供し、クライアントから共有としてマウントできます。",
          "Blobのホット層はオブジェクトの利用頻度に応じた区分で、このSMB共有の要件にはAzure Filesが合います。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 20,
        "category": "Azure の管理とガバナンス",
        "prompt": "複数の部署が所有するAzureサブスクリプションに、共通のポリシーを階層ごとに適用したい。サブスクリプションをまとめて扱う上位の単位はどれか？",
        "choices": [
          "Azureリージョン",
          "リソース グループ",
          "管理グループ"
        ],
        "correct": 2,
        "reasons": [
          "サービスを展開する地理的な場所の単位です。",
          "通常、1つのサブスクリプション内のリソースをまとめます。",
          "複数サブスクリプションを組織の階層でまとめ、統制をまとめて適用できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 21,
        "category": "Azure の管理とガバナンス",
        "prompt": "運用担当者は本番リソースの設定を更新できる必要があるが、誤って削除する事故は防ぎたい。Azureリソース ロックのどの設定が目的に合うか？",
        "choices": [
          "CanNotDelete",
          "ReadOnly",
          "リソースにタグを付ける"
        ],
        "correct": 0,
        "reasons": [
          "権限を持つ人の設定変更は許しながら、Azureの管理操作による削除を防ぎます。",
          "読み取りはできますが、更新も制限するため、担当者の要件に合いません。",
          "情報を分類するラベルで、削除操作を拒否する仕組みではありません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 22,
        "category": "Azure の管理とガバナンス",
        "prompt": "1つのチームでAzureリソースを何度も構築する。必要なリソースと設定を宣言的に記述し、同じ構成を繰り返し展開する仕組みはどれか？",
        "choices": [
          "Azure Service Health",
          "Azure Resource Manager（ARM）テンプレート",
          "Azure Pricing Calculator"
        ],
        "correct": 1,
        "reasons": [
          "利用中のAzureサービスの障害や計画メンテナンスなどを確認する仕組みです。",
          "必要なリソースと設定を定義し、パラメーターを変えながら同じ定義を再利用できます。",
          "構成を想定して料金を見積もりますが、テンプレートから環境を作るわけではありません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 23,
        "category": "Azure の管理とガバナンス",
        "prompt": "本番APIのエラー増加について、Azure Monitorに収集したログを条件で絞り込み、時刻別に集計したい。どのツールが適しているか？",
        "choices": [
          "Azure Advisor",
          "Azure Policy",
          "Log Analytics"
        ],
        "correct": 2,
        "reasons": [
          "運用や構成の改善提案を確認するサービスです。",
          "構成が組織で決めたルールに従っているかを評価するものです。",
          "Azure Monitorのログに対してクエリを実行し、条件で絞り込んだり集計したりできます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 24,
        "category": "Azure の管理とガバナンス",
        "prompt": "利用しているAzureリージョンで基盤障害が起き、自社サブスクリプションへの影響やAzure側の対応状況を調べたい。まず何を使うか？",
        "choices": [
          "Azure Service Health",
          "Azure RBAC",
          "Azure Resource Graph"
        ],
        "correct": 0,
        "reasons": [
          "自分のサブスクリプションで使っているサービスに関連する障害やメンテナンス情報を確認できます。",
          "Azureリソースに対して誰がどの操作を行えるかを管理します。",
          "Azureリソースの一覧や構成状況を横断的に検索するサービスで、基盤障害の通知を確認する用途とは異なります。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 25,
        "category": "Azure の管理とガバナンス",
        "prompt": "新規サイトの開設前に、仮想マシンのサイズや稼働時間を変えて月額を比較したい。何を使うか？",
        "choices": [
          "コスト分析",
          "Azure 料金計算ツール",
          "予算アラート"
        ],
        "correct": 1,
        "reasons": [
          "既に利用したサービスの費用を集計し、支出の内訳を調べます。",
          "作成前でも予定の構成と稼働時間を入力して概算費用を比較できます。",
          "費用の実績や予測が設定した基準に達したときに通知します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 26,
        "category": "Azure の管理とガバナンス",
        "prompt": "複数のリソースグループに営業部と開発部のリソースが混在している。移動せずに部門コードを付け、コスト分析で集計するには？",
        "choices": [
          "管理グループ",
          "リソースロック",
          "タグ"
        ],
        "correct": 2,
        "reasons": [
          "サブスクリプションを階層化します。同じグループ内の個別のリソースは区別できません。",
          "削除や変更を制限します。費用を分類する機能はありません。",
          "部門コードをキーと値の組で付けると、対応する利用明細を部門別に集計できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 27,
        "category": "Azure の管理とガバナンス",
        "prompt": "複数のデータベースをスキャンし、個人情報を含む列を分類してデータの所在を把握したい。どれが適切か？",
        "choices": [
          "Microsoft Purview",
          "Azure Policy",
          "Azure Advisor"
        ],
        "correct": 0,
        "reasons": [
          "対応するデータソースをスキャンし、列の内容に応じた分類を付けられます。",
          "リソースの設定が組織のルールに沿っているかを評価します。列の内容は分類しません。",
          "リソースの利用状況や構成を分析して改善策を提案します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 28,
        "category": "Azure の管理とガバナンス",
        "prompt": "出先のPCには管理ツールをインストールできない。ブラウザーですぐに Azure CLI のコマンドを実行するには何を開くか？",
        "choices": [
          "Azure Service Health",
          "Azure Advisor",
          "Azure Cloud Shell"
        ],
        "correct": 2,
        "reasons": [
          "障害や計画メンテナンスを確認する画面です。コマンドは実行できません。",
          "改善の推奨事項を確認するサービスで、操作用の端末ではありません。",
          "ブラウザーでシェルを開き、用意されている Azure CLI を利用できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 29,
        "category": "Azure の管理とガバナンス",
        "prompt": "工場の物理サーバーを現地に残したまま、Azureの管理対象に登録し、Azure Policy を適用したい。何を使うか？",
        "choices": [
          "Azure Migrate",
          "Azure Arc",
          "Azure ExpressRoute"
        ],
        "correct": 1,
        "reasons": [
          "Azureへの移行に向けた評価や移行作業を支援します。今回は現地での継続管理が目的です。",
          "Azure外の対応サーバーをAzureリソースとして扱い、ポリシーを適用できます。",
          "拠点とAzureを閉域で接続します。回線だけではサーバーは管理対象に登録されません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 30,
        "category": "Azure の管理とガバナンス",
        "prompt": "利用率の低い仮想マシンを特定し、費用を抑えるためのサイズ変更の推奨事項を確認したい。何を使うか？",
        "choices": [
          "Azure Advisor",
          "Azure 料金計算ツール",
          "Azure Service Health"
        ],
        "correct": 0,
        "reasons": [
          "実際の使用状況から、コストを抑えられる仮想マシンの候補と改善策を提示します。",
          "入力した構成の費用を見積もります。稼働中のマシンの利用率は分析しません。",
          "Azure側の障害などを通知します。自社のマシンのサイズは評価しません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 31,
        "category": "Azure の管理とガバナンス",
        "prompt": "仮想マシンのCPU使用率が直近5分間の平均で90％を超えたら、担当者にメールを送りたい。何を設定するか？",
        "choices": [
          "予算アラート",
          "Azure Monitor のメトリックアラート",
          "Azure Policy の監査"
        ],
        "correct": 1,
        "reasons": [
          "判定するのは費用です。CPU使用率を条件にはできません。",
          "CPU使用率の集計期間としきい値を指定し、アクショングループで通知先を設定できます。",
          "構成のルール違反を評価します。刻々と変わるCPU使用率の監視には適しません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 32,
        "category": "Azure の管理とガバナンス",
        "prompt": "注文画面だけが遅い。Webアプリのリクエストごとに、外部APIやデータベースの呼び出しに何秒かかったか追いたい。どれを使うか？",
        "choices": [
          "Azure Activity Log",
          "Azure Resource Health",
          "Application Insights"
        ],
        "correct": 2,
        "reasons": [
          "リソースの作成や設定変更など、管理操作を記録します。注文処理の内訳は記録しません。",
          "個別のリソースの稼働状態を確認できます。アプリ内の呼び出しは追跡しません。",
          "アプリに計測を組み込むと、リクエストと関連する依存先の呼び出しを対応付けて遅延箇所を調べられます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 33,
        "category": "Azure の管理とガバナンス",
        "prompt": "昨日ポータルで仮想マシンのサイズが変更された。誰が何時に実行したか、Azureの標準記録から調べるには？",
        "choices": [
          "Azure Activity Log",
          "Microsoft Entra のサインインログ",
          "CPU使用率のグラフ"
        ],
        "correct": 0,
        "reasons": [
          "リソースに対する管理操作の実行者、時刻、成否を記録します。",
          "認証の時刻や成否は分かりますが、その後のサイズ変更の記録とは異なります。",
          "負荷の変化は分かっても、変更操作をした人は特定できません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 34,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "本社とAzureを通信事業者経由で接続する。公共のインターネットを通らない専用の接続が要件なら、どれを選ぶか？",
        "choices": [
          "インターネット経由のサイト間VPN",
          "仮想ネットワーク ピアリング",
          "Azure ExpressRoute"
        ],
        "correct": 2,
        "reasons": [
          "暗号化できますが、経路には公共のインターネットを使います。",
          "Azureの仮想ネットワーク同士を接続します。本社からの専用接続は用意しません。",
          "接続事業者を通じて、公共のインターネットを経由せずに本社とMicrosoftのネットワークを接続できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 35,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "毎日何度も読み出す商品画像を保存する。保存単価より読み出し単価を抑えたい。Blobのどのアクセス層が適するか？",
        "choices": [
          "ホット",
          "クール",
          "アーカイブ"
        ],
        "correct": 0,
        "reasons": [
          "頻繁なアクセス向けです。クールより保存単価は高くても、読み出しの単価を抑えられます。",
          "アクセスが少ないデータ向けです。保存は割安でも、頻繁な読み出しには費用がかさみます。",
          "長期保管向けで、読み出す前にオンラインの層に戻す必要があります。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 36,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "会社の指定拠点以外から経費精算アプリにサインインするときだけ、追加の本人確認を求めたい。場所に応じて適用を判断する仕組みは？",
        "choices": [
          "Azure RBAC",
          "Microsoft Entra 条件付きアクセス",
          "シングルサインオン"
        ],
        "correct": 1,
        "reasons": [
          "Azureリソースの操作権限を割り当てます。サインイン場所に応じた本人確認の設定ではありません。",
          "アクセス元の場所と対象アプリを条件に、多要素認証を要求するポリシーを設定できます。",
          "一度の認証で複数のアプリを使いやすくします。追加認証が必要な場所を決める機能ではありません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 37,
        "category": "クラウドの概念",
        "prompt": "Windows Serverの仮想マシンをAzureで借りた。Azure側がホストを保守している場合でも、仮想マシン内のWindows Updateは原則として誰の担当か？",
        "choices": [
          "クラウド利用者",
          "Microsoftのデータセンター担当者",
          "接続回線を提供する通信事業者"
        ],
        "correct": 0,
        "reasons": [
          "IaaSでは仮想マシン内のゲストOSを利用者が管理します。更新の自動化を構成する場合も、適用方針は利用者が決めます。",
          "Microsoftは物理設備と仮想化基盤を管理しますが、利用者のゲストOSの更新とは責任が異なります。",
          "回線提供者は通信を提供します。仮想マシン内のOSは管理しません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 38,
        "category": "クラウドの概念",
        "prompt": "取引先との契約で、業務基盤を一つの組織だけが使用するクラウドに置くことが求められた。設置場所ではなく、利用する組織の範囲で分類するとどれか？",
        "choices": [
          "パブリッククラウド",
          "プライベートクラウド",
          "ハイブリッドクラウド"
        ],
        "correct": 1,
        "reasons": [
          "一般の顧客にサービスを提供するモデルです。特定組織専用のクラウドとは異なります。",
          "一つの組織が専用で使うクラウドです。自社内だけでなく外部施設にも設置できます。",
          "パブリッククラウドとプライベートクラウドを組み合わせて使うモデルです。専用という条件だけでは該当しません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 39,
        "category": "クラウドの概念",
        "prompt": "勤怠管理を始めたい。開発やサーバー管理はせず、提供済みの勤怠アプリをブラウザーから社員が使う。利用するサービスの分類は？",
        "choices": [
          "PaaS",
          "IaaS",
          "SaaS"
        ],
        "correct": 2,
        "reasons": [
          "アプリを開発・実行するための基盤を提供します。完成済みの勤怠アプリの利用とは異なります。",
          "仮想サーバーなどの基盤を借り、自分でOSやアプリを運用する形です。",
          "完成したソフトウェアをサービスとして利用する形なので、勤怠アプリの利用が当てはまります。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 40,
        "category": "クラウドの概念",
        "prompt": "社内向けの検証サーバーは数時間使う日と、まったく使わない日がある。計算リソースを使った分だけ支払うという考え方はどれか？",
        "choices": [
          "従量課金",
          "初期一括購入",
          "固定額課金"
        ],
        "correct": 0,
        "reasons": [
          "使用量に応じて料金が変わります。ディスクなど別の項目の料金は、計算リソースと分けて確認します。",
          "機器を先に買う方法で、使った時間に比例して購入額が変わるわけではありません。",
          "期間ごとに一定額を払う方式です。利用量に応じて金額が変わる方式とは異なります。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 41,
        "category": "クラウドの概念",
        "prompt": "以前と同じ処理負荷をかけたとき、事前に決めた時間内に応答できるかを見積もり、再現できるようにしたい。最も近いクラウドの利点はどれか？",
        "choices": [
          "弾力性",
          "性能の予測可能性",
          "高可用性"
        ],
        "correct": 1,
        "reasons": [
          "需要に応じてリソースを増減する特性です。一定の負荷で応答時間を見通すことが目的の場面とは異なります。",
          "負荷試験や観測で性能を把握し、同じ条件で期待どおりに動くかを見通せることです。クラウド利用だけで性能が保証されるという意味ではありません。",
          "障害やメンテナンスがあってもサービスを使えるようにする特性です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 42,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "期間限定の予約サイトで、同じ構成の仮想マシンをCPU使用率に応じて自動で増減したい。どれを使うか？",
        "choices": [
          "可用性セット",
          "Azure Virtual Machine Scale Sets",
          "Azure Virtual Desktop"
        ],
        "correct": 1,
        "reasons": [
          "故障や更新の影響を分散しますが、台数を負荷に合わせて増減する仕組みはありません。",
          "共通の構成で仮想マシン群を管理し、負荷を基準とした自動スケーリングを設定できます。",
          "利用者にデスクトップやアプリを配信するサービスです。Webサーバー群の台数管理とは目的が違います。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 43,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "在宅スタッフにブラウザーから会社のWindowsデスクトップ環境を提供したい。個人PCに業務アプリをインストールさせない場合の選択肢は？",
        "choices": [
          "Azure Files",
          "Azure Cloud Shell",
          "Azure Virtual Desktop"
        ],
        "correct": 2,
        "reasons": [
          "ファイルを共有します。アプリを実行するデスクトップ画面は配信しません。",
          "ブラウザーで管理コマンドを実行できますが、業務用Windowsデスクトップは提供しません。",
          "Azureで動かすデスクトップや業務アプリを、対応するブラウザーなどから利用できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 44,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "仮想ネットワーク内のアプリから、ストレージアカウントに自社のサブネットのプライベートIPアドレスで接続したい。何を配置するか？",
        "choices": [
          "プライベートエンドポイント",
          "パブリックエンドポイント",
          "仮想ネットワーク ピアリング"
        ],
        "correct": 0,
        "reasons": [
          "指定したサブネットにプライベートIPを持つネットワークインターフェイスを作り、対象サービスに接続します。",
          "サービスの公開側の接続先です。自社サブネットのIPを割り当てる仕組みではありません。",
          "二つの仮想ネットワークを接続します。ストレージ専用の接続先は作りません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 45,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "本社の既存インターネット回線を使い、拠点のネットワークとAzureの仮想ネットワークを暗号化したトンネルで結びたい。Azure側に何を用意するか？",
        "choices": [
          "Azure DNS",
          "Azure VPN Gateway",
          "Azure ExpressRoute"
        ],
        "correct": 1,
        "reasons": [
          "ドメイン名に対応する情報を管理します。拠点間の通信経路は作りません。",
          "サイト間VPNを使うと、既存回線を通じて拠点とAzureとの間に暗号化された経路を作れます。",
          "接続事業者経由の閉域接続に使います。今回の既存インターネット回線を使う条件とは異なります。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 46,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "取得済みの独自ドメインで、公開Webサイトのドメイン名とIPアドレスの対応をAzureで管理したい。何を使うか？",
        "choices": [
          "Azure DNS",
          "Azure Load Balancer",
          "Azure Virtual Network"
        ],
        "correct": 0,
        "reasons": [
          "公開DNSゾーンにAレコードなどを作り、ドメイン名に対応する情報を管理できます。",
          "届いた通信を複数のサーバーに振り分けます。ドメイン全体のDNSレコードを管理するサービスではありません。",
          "Azure内のネットワークを構成します。公開DNSゾーンの運用とは異なります。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 47,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "支店のWindowsファイルサーバーでよく使う資料は手元に残し、全資料はAzureのファイル共有に集約したい。変更を継続的に同期するには？",
        "choices": [
          "Azure Data Box",
          "Azure Storage Explorer",
          "Azure File Sync"
        ],
        "correct": 2,
        "reasons": [
          "物理機器を使った一括移行に適しています。以後の編集は自動同期されません。",
          "手動でファイルを管理できますが、支店サーバーの常時同期を担う仕組みではありません。",
          "Windows ServerとAzure Filesを同期し、クラウド階層化を使えば頻繁に使うファイルを支店に残せます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 48,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "数十TBの撮影素材を一度だけAzureへ移す。回線では期限に間に合わないため、物理機器にコピーして返送したい。どれを使うか？",
        "choices": [
          "AzCopy",
          "Azure Data Box",
          "Azure File Sync"
        ],
        "correct": 1,
        "reasons": [
          "コマンドでデータを転送するツールです。今回の回線速度の制約は残ります。",
          "専用機器にデータをコピーして返送し、Azureに取り込んでもらう移行方法です。",
          "オンラインでファイルの変更を同期します。物理機器を配送するサービスではありません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 49,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "社内サーバーの構成や依存関係を調べ、Azureへ移行する前に仮想マシンの推奨サイズとコストを評価したい。どれから始めるか？",
        "choices": [
          "Azure Advisor",
          "Azure Service Health",
          "Azure Migrate"
        ],
        "correct": 2,
        "reasons": [
          "主に利用中のAzureリソースに対する改善案を提示します。移行前の社内サーバーの検出とは目的が違います。",
          "利用サービスに関係する障害や保守予定を確認します。移行先のサイズは算定しません。",
          "移行元を検出して評価し、移行先のサイズや費用の検討に使えます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 50,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "運用担当者が毎晩スクリプトから画像をBlobコンテナーに一括コピーしたい。Azure Storage向けの専用コマンドラインツールは？",
        "choices": [
          "AzCopy",
          "Azure Storage Explorer",
          "Azure File Sync"
        ],
        "correct": 0,
        "reasons": [
          "ファイルをまとめて転送でき、スクリプトに組み込んで定期実行できます。",
          "ストレージを画面で操作するアプリです。専用のコマンドラインツールを求める条件には合いません。",
          "Windows ServerとAzure Filesを同期します。今回の転送先はBlobです。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 51,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "通販サイトが画像の加工依頼をいったん蓄え、別の処理プログラムが順次取り出す。画像本体はBlobに置き、依頼メッセージを渡すAzure Storageのサービスは？",
        "choices": [
          "Azure Files",
          "Azure Queue Storage",
          "Azure Disk Storage"
        ],
        "correct": 1,
        "reasons": [
          "ファイル共有を提供します。処理待ちメッセージを取り出すための仕組みはありません。",
          "依頼をメッセージとして蓄え、送る側と処理する側が別のタイミングで動けるようにします。",
          "仮想マシンに接続するディスクです。メッセージの受け渡しを管理しません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 52,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "社員が一度サインインした後、連携済みの経費精算と勤怠管理の両方を、毎回パスワードを入れずに使いたい。どの機能か？",
        "choices": [
          "多要素認証",
          "Azure RBAC",
          "シングルサインオン"
        ],
        "correct": 2,
        "reasons": [
          "異なる種類の証拠を組み合わせて本人確認を強化します。複数アプリへの認証結果の利用とは別の役割です。",
          "リソースに対して許す操作を制御します。認証結果をアプリ間で共有する機能ではありません。",
          "一度の認証を連携先のアプリでも利用でき、再入力の手間を減らせます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 53,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "取引先の担当者に、取引先で使用中のアカウントのまま自社の業務アプリを利用してもらいたい。個別に招待する機能は？",
        "choices": [
          "Microsoft Entra B2B コラボレーション",
          "Azure 管理グループ",
          "Azure リソースロック"
        ],
        "correct": 0,
        "reasons": [
          "外部の利用者をゲストとして招待し、本人が持つIDで認証した上で必要な利用権限を付与できます。",
          "サブスクリプションをまとめて管理します。社外の利用者を招待する機能はありません。",
          "誤削除や変更からリソースを保護します。外部アカウントの参加は管理しません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 54,
        "category": "クラウドの概念",
        "prompt": "工場の古い業務アプリには独自のOS設定が必要だ。物理機器の管理を任せつつ、OSの構成とアプリは自社で管理する。最も適したサービスモデルは？",
        "choices": [
          "SaaS",
          "PaaS",
          "IaaS"
        ],
        "correct": 2,
        "reasons": [
          "完成済みのアプリを利用する形で、基盤OSの構成は通常変更できません。",
          "アプリを配置できますが、基盤のOS管理をサービス側に任せるため独自のOS設定には制約があります。",
          "仮想マシンなどを利用し、物理機器を管理せずにゲストOSを自社で構成できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 55,
        "category": "クラウドの概念",
        "prompt": "処理を複数台に分割できないため、仮想マシンを1台のまま、より多くのメモリを持つサイズに変更した。この拡張方法は？",
        "choices": [
          "スケールイン",
          "スケールアップ",
          "スケールアウト"
        ],
        "correct": 1,
        "reasons": [
          "台数を減らす方法です。今回は1台のままです。",
          "同じ台数で1台あたりの処理能力や容量を増やす垂直方向の拡張です。",
          "台数を増やして処理を分散する方法です。今回のアプリには適しません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 56,
        "category": "クラウドの概念",
        "prompt": "イベント発生時にコードを動かすサーバーレス方式を選んだ。担当者は「サーバーがなくなる」と理解している。実際に変わるのはどこか？",
        "choices": [
          "実行用サーバーの準備や管理をサービス側に任せられる",
          "アプリの不具合もすべてサービス側が修正する",
          "処理は利用者の端末内だけで実行される"
        ],
        "correct": 0,
        "reasons": [
          "実際にはサーバーが動きます。開発者は基盤の管理負担を減らし、コードの実装に集中できます。",
          "自社で書いたコードの動作確認や修正は依然として必要です。",
          "サーバーレスの関数はクラウド側の実行環境で動きます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 57,
        "category": "クラウドの概念",
        "prompt": "研究チームが一般の利用者にも提供されているクラウド事業者の基盤を契約した。研究データはチームだけが閲覧できる。基盤の提供形態は？",
        "choices": [
          "プライベートクラウド",
          "パブリッククラウド",
          "ハイブリッドクラウド"
        ],
        "correct": 1,
        "reasons": [
          "データの閲覧制限だけでは、クラウド基盤自体が組織専用とはいえません。",
          "事業者が広く提供するクラウドでも、個別のデータは権限で非公開にできます。",
          "組織専用環境などを組み合わせているという条件はありません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 58,
        "category": "クラウドの概念",
        "prompt": "クラウドの拠点障害を想定し、別拠点で処理を復旧してデータを利用できるかを訓練した。この訓練で特に確認する性質は？",
        "choices": [
          "コストの予測可能性",
          "スケーラビリティ",
          "信頼性"
        ],
        "correct": 2,
        "reasons": [
          "支出の見通しを確認するには見積もりと実績の比較などが必要です。",
          "需要に合わせて容量を変えられるかが焦点です。今回は障害後の復旧を試しています。",
          "障害から回復し、求められる機能を提供できるかが重要です。復旧手順の実地確認もその一部です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 59,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "開発部と営業部にそれぞれ独立したAzureの請求集計と利用上限の単位を用意し、両方を同じ管理グループに置きたい。部門ごとに作るものは？",
        "choices": [
          "サブスクリプション",
          "可用性ゾーン",
          "タグ"
        ],
        "correct": 0,
        "reasons": [
          "課金や多くのクォータの境界になります。管理グループにまとめれば共通ルールも適用できます。",
          "リージョン内で物理的な障害の影響を分けます。部門の請求を管理する仕組みではありません。",
          "費用を部門別に集計できますが、新たなクォータの境界は作りません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 60,
        "category": "Azure の管理とガバナンス",
        "prompt": "Azureの構成をチームでレビューし、過去の変更履歴も残したい。担当者の手操作を減らして同じ構成を繰り返し作る方法は？",
        "choices": [
          "構築後の画面を画像で残す",
          "ポータルの操作手順を口頭で引き継ぐ",
          "構成をコードで定義し、バージョン管理してデプロイする"
        ],
        "correct": 2,
        "reasons": [
          "完成時の確認に使えますが、画像だけから同じ環境を自動構築できません。",
          "手順の差が出やすく、変更履歴も残りません。",
          "Infrastructure as Codeでは構成の差分をレビューし、同じ定義を複数回利用できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 61,
        "category": "Azure の管理とガバナンス",
        "prompt": "同じ構成の仮想マシンの費用を2リージョンで見積もる。稼働時間も通貨も同じだが金額が違う。前提として正しいものは？",
        "choices": [
          "同じサイズなら世界中で必ず同一料金になる",
          "同じサービスでもリージョンによって単価が異なることがある",
          "リソースグループの表示名の長さで料金が変わる"
        ],
        "correct": 1,
        "reasons": [
          "地域ごとの価格差があるため、サイズの一致だけでは同額とは限りません。",
          "候補のリージョンごとに単価を確認し、同じ稼働時間で比較します。",
          "表示名の文字数は仮想マシンの利用単価を決める要素ではありません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 62,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "あるリージョン内の可用性ゾーン一つが停止しても、商品画像を読み書きできるようにしたい。画像の複製先は同じリージョン内に限定する。対応リージョンのAzure Storageでどれを選ぶか？",
        "choices": [
          "ローカル冗長ストレージ（LRS）",
          "ゾーン冗長ストレージ（ZRS）",
          "地理冗長ストレージ（GRS）"
        ],
        "correct": 1,
        "reasons": [
          "一つの物理的な場所の中で複製します。複数の可用性ゾーンにはまたがりません。",
          "同一リージョンの複数ゾーンに同期して複製します。",
          "別のリージョンにも複製されるため、保存地域の条件に合いません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 63,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "支店の担当者がデスクトップアプリでAzureの複数のストレージアカウントを一覧し、BLOBを選んでダウンロードしたい。コマンド入力は避けたい。どれが合うか？",
        "choices": [
          "AzCopy",
          "Azure File Sync",
          "Azure Storage Explorer"
        ],
        "correct": 2,
        "reasons": [
          "コマンドラインでデータを転送するためのツールです。",
          "Windows ServerとAzureファイル共有を同期する用途です。BLOBを個別に選ぶ画面ではありません。",
          "デスクトップの画面でアカウントやコンテナーをたどり、ファイルを選択して転送できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 64,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "社内向けWebアプリと、データ処理用サーバーのアドレス範囲を分けたい。どちらも同じAzure仮想ネットワーク内に置く。何を二つ作るか？",
        "choices": [
          "サブネット",
          "管理グループ",
          "可用性セット"
        ],
        "correct": 0,
        "reasons": [
          "仮想ネットワークのアドレス空間を重複しない範囲に分けられます。通信の制限には別途規則が必要です。",
          "複数のサブスクリプションをまとめる仕組みで、アドレス空間を分割しません。",
          "仮想マシンを障害や更新の影響が分かれるように配置します。IPアドレスの範囲は決めません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 65,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "既存の社内アプリがLDAPとKerberosに依存している。Azure上に移した後もドメイン参加を使い、ドメインコントローラーの保守は自社で行わない。どれが合うか？",
        "choices": [
          "Microsoft Entra ID単体",
          "Microsoft Entra Domain Services",
          "Azure仮想マシンに自社で構築するドメインコントローラー"
        ],
        "correct": 1,
        "reasons": [
          "クラウドのID管理を担いますが、従来のドメイン参加やLDAPをそのまま提供する構成にはなりません。",
          "ドメイン参加やLDAP、Kerberosなどをマネージドサービスとして利用できます。",
          "要件の機能を持たせられますが、仮想マシンやドメインコントローラーの保守が自社に残ります。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 66,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "営業担当者が会社のネットワークからアクセスした場合も、それだけでは信頼せず、IDや端末の状態などを確認して必要な範囲だけ許可する。何の考え方か？",
        "choices": [
          "高可用性",
          "地理冗長化",
          "ゼロトラスト"
        ],
        "correct": 2,
        "reasons": [
          "故障時もサービスを継続できるようにする考え方です。",
          "別の地域にデータを複製します。アクセスを許可する条件とは異なります。",
          "接続した場所だけに頼らず、明示的な検証と最小限の権限を重視します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 67,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "倉庫の入退室管理、社員の認証、アプリの権限管理、保存データの暗号化を重ね、一つの対策に問題があっても他の対策で影響を抑える。この方針は？",
        "choices": [
          "多層防御",
          "負荷分散",
          "水平スケーリング"
        ],
        "correct": 0,
        "reasons": [
          "物理的な対策からデータの保護まで、異なる層で備えます。",
          "リクエストを複数の処理先に振り分ける仕組みです。",
          "サーバーなどの台数を変えて処理能力を調整します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 68,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "Azureで稼働する仮想マシンやストレージのセキュリティ対策をまとめて点検し、構成を改善する推奨事項を確認したい。クラウドのセキュリティ態勢管理を担うサービスは？",
        "choices": [
          "Azure Service Health",
          "Azure Cost Management",
          "Microsoft Defender for Cloud"
        ],
        "correct": 2,
        "reasons": [
          "サービス障害や予定メンテナンスなど、自社に関係する稼働情報を伝えます。",
          "利用額の分析や予算の管理が目的です。",
          "クラウドリソースのセキュリティ態勢を評価し、改善点を示します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 69,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "注文処理アプリを、必要なライブラリと一緒にイメージにまとめて環境間で移したい。ホストのOSカーネルを共有し、アプリごとにゲストOSを用意しない。どの方式か？",
        "choices": [
          "仮想マシン",
          "コンテナー",
          "物理サーバーの専有"
        ],
        "correct": 1,
        "reasons": [
          "各マシンがゲストOSを持ちます。",
          "アプリと依存関係をひとまとめにし、互換性のあるホストのカーネルを共有します。",
          "物理マシンの割り当て方法です。アプリをイメージにまとめて実行する方式を示しません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 70,
        "category": "Azure の管理とガバナンス",
        "prompt": "開発チームの全員に、特定のリソースグループとその配下だけを閲覧できる権限をまとめて設定したい。Azure RBACで閲覧者ロールを割り当てるスコープは？",
        "choices": [
          "対象のリソースグループ",
          "上位のサブスクリプション全体",
          "対象グループ内の仮想マシン1台"
        ],
        "correct": 0,
        "reasons": [
          "配下のリソースに権限が継承されます。同じサブスクリプション内の別グループには広がりません。",
          "配下の他のリソースグループにも権限が届きます。",
          "同じグループ内の他のリソースには権限が広がりません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 71,
        "category": "Azure の管理とガバナンス",
        "prompt": "サービスの一部が使えないという連絡が来た。Azure全体の状態や契約中のサービスの通知に加えて、該当する仮想マシン1台の稼働状態と過去の状態変化を調べたい。何を開くか？",
        "choices": [
          "Azure Status",
          "Azure Resource Health",
          "Azure料金計算ツール"
        ],
        "correct": 1,
        "reasons": [
          "広範囲の障害情報を公開する画面で、個々の仮想マシンの履歴は表示しません。",
          "個別のリソースについて現在と過去の正常性を調べられます。",
          "利用する構成の費用を見積もるツールです。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 72,
        "category": "Azure の管理とガバナンス",
        "prompt": "予約サイトの平均応答時間が5分間にわたって基準を超えたとき、当番へメールで知らせたい。Azure Monitorで準備する組合せは？",
        "choices": [
          "メトリックのグラフとダッシュボード",
          "リソースロックとタグ",
          "アラートルールとアクショングループ"
        ],
        "correct": 2,
        "reasons": [
          "傾向を見られますが、表示するだけではメールを送りません。",
          "誤操作防止や分類に使います。応答時間に連動した通知にはなりません。",
          "ルールに時間やしきい値を設定し、アクショングループに通知方法を指定できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 73,
        "category": "Azure の管理とガバナンス",
        "prompt": "開発部で月の利用額が予算の80%に達したら通知する設定をした。通知以外の自動処理は設定していない。80%に達した後、稼働中の仮想マシンはどうなるか？",
        "choices": [
          "通知が届き、仮想マシンはそのまま稼働する",
          "通知と同時に全台が停止する",
          "全台が自動的に安いサイズへ変わる"
        ],
        "correct": 0,
        "reasons": [
          "予算の通知だけではリソースは停止しません。停止には別の操作や自動化が必要です。",
          "通知するしきい値は、仮想マシンの停止命令ではありません。",
          "予算機能は、通知だけで稼働中の構成を変更しません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900"
      },
      {
        "number": 74,
        "category": "クラウドの概念",
        "prompt": "通販のセール終了後、仮想マシンを同じサイズのまま8台から3台に減らした。この変更は？",
        "choices": [
          "スケールダウン",
          "スケールイン",
          "スケールアウト"
        ],
        "correct": 1,
        "reasons": [
          "1台当たりのメモリなどを小さくする操作です。",
          "各マシンの大きさを変えず、台数を減らす水平スケーリングです。",
          "台数を増やす操作です。今回は減らしています。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/training/modules/describe-benefits-use-cloud-services/2-high-availability-scalability-cloud"
      },
      {
        "number": 75,
        "category": "クラウドの概念",
        "prompt": "検証環境の費用を下げるため、2台の仮想マシンをどちらも16GBから8GBのメモリ構成に変更した。どの操作か？",
        "choices": [
          "スケールイン",
          "スケールアップ",
          "スケールダウン"
        ],
        "correct": 2,
        "reasons": [
          "台数を減らす操作です。今回は2台のままです。",
          "1台当たりの能力を引き上げる操作です。",
          "台数を維持して1台当たりの能力を下げる垂直スケーリングです。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/training/modules/describe-benefits-use-cloud-services/2-high-availability-scalability-cloud"
      },
      {
        "number": 76,
        "category": "クラウドの概念",
        "prompt": "全店舗に同じ検証環境を用意したい。担当者による設定のばらつきを減らし、繰り返し作成できる管理方法は？",
        "choices": [
          "同じ構成テンプレートを使って各環境を作る",
          "全店舗の稼働状況を一つの画面に表示する",
          "各環境の負荷に応じて自動で台数を増減する"
        ],
        "correct": 0,
        "reasons": [
          "構成を一度定義して再利用すると手入力による違いを抑えられます。",
          "監視をまとめても、環境を作るときの設定は統一されません。",
          "負荷に合わせる方法で、初期構成を再現する仕組みではありません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/training/modules/describe-benefits-use-cloud-services/5-manageability-cloud"
      },
      {
        "number": 77,
        "category": "Azure の管理とガバナンス",
        "prompt": "先月からAzureの利用額が急に増えた。仮想マシンとストレージのどちらの増加が大きいか、実績から確認するには？",
        "choices": [
          "料金計算ツールで現在の構成を見積もる",
          "予算の通知先をサービスごとに分ける",
          "コスト分析でサービス名ごとに月別の金額を比較する"
        ],
        "correct": 2,
        "reasons": [
          "見積額から過去2か月の利用実績の差は分かりません。",
          "通知先の変更は過去の請求内訳の分析になりません。",
          "同じ範囲をサービス別に分けると、どの費目が増えたかを追えます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/cost-management-billing/costs/quick-acm-cost-analysis"
      },
      {
        "number": 78,
        "category": "Azure の管理とガバナンス",
        "prompt": "テスト環境の月額は予想どおりだが、休日にも料金が発生していないか調べたい。コスト分析で最初に見る表示は？",
        "choices": [
          "テスト環境に絞った日別の費用",
          "テスト環境の月間合計だけ",
          "本番環境を含む年間の累積費用だけ"
        ],
        "correct": 0,
        "reasons": [
          "休日の日付とその日の費用を対応付けて確認できます。",
          "月の中でいつ費用が発生したか分かりません。",
          "対象の環境と日付の両方がまとめられてしまいます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/cost-management-billing/costs/quick-acm-cost-analysis"
      },
      {
        "number": 79,
        "category": "Azure の管理とガバナンス",
        "prompt": "経理部がAzureの費用明細を毎週集計する。担当者によるダウンロードをやめ、ストレージに定期的にデータを届けたい。何を使う？",
        "choices": [
          "予算超過のメール通知",
          "Cost Managementの定期エクスポート",
          "料金計算ツールの見積もりの保存"
        ],
        "correct": 1,
        "reasons": [
          "条件に達したことを伝える機能で、明細を定期出力するものではありません。",
          "出力先とスケジュールを決め、集計処理が読むファイルを用意できます。",
          "想定構成の費用を保存しても、実際の利用明細は更新されません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/cost-management-billing/costs/tutorial-export-acm-data"
      },
      {
        "number": 80,
        "category": "Azure の管理とガバナンス",
        "prompt": "月の半ばで実績は予算の60%。今のペースで月末に予算を超えそうな時点で知らせたい。どの条件にする？",
        "choices": [
          "予測コストが予算の100%に達すること",
          "実際のコストが予算の100%に達すること",
          "実際のコストが予算の60%に達すること"
        ],
        "correct": 0,
        "reasons": [
          "期間末までの見込みを使うため、実績が予算内でも通知の対象になります。",
          "既に使った金額が予算に達するまで条件を満たしません。",
          "月末の見込みに関係なく、実績が60%に達すれば条件を満たします。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/cost-management-billing/costs/tutorial-acm-create-budgets"
      },
      {
        "number": 81,
        "category": "Azure の管理とガバナンス",
        "prompt": "リソースグループに「部門＝営業」と付けた。追加の仕組みは使っていない。中の既存VM自体に同じタグが付いていない理由は？",
        "choices": [
          "タグの反映は翌月の請求確定を待つ",
          "VMは停止中にしかタグを保持できない",
          "グループのタグは配下のリソースに自動では付かない"
        ],
        "correct": 2,
        "reasons": [
          "請求確定はVM自体にタグを追加する処理ではありません。",
          "タグが付くかどうかは稼働中か停止中かで決まりません。",
          "各VMにも必要なら、直接設定するか適用ルールを用意します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/azure-resource-manager/management/tag-resources"
      },
      {
        "number": 82,
        "category": "Azure の管理とガバナンス",
        "prompt": "Cost Managementで親の部門タグを継承する設定を有効にした。費用明細では部門別に集計できるのに、VMのタグ一覧は変わらない。どう理解する？",
        "choices": [
          "次回のVM再起動で初めて実物にも書き込まれる",
          "費用の利用記録にタグが反映され、VMそのものは変更されない",
          "費用明細に部門が表示されたので全VMへの設定も完了した"
        ],
        "correct": 1,
        "reasons": [
          "この設定に再起動後の書き込み処理はありません。",
          "コスト配分に使う継承と、実物のリソースへのタグ設定は別の処理です。",
          "明細だけではリソース自体に付いたことを確認できません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/cost-management-billing/costs/enable-tag-inheritance"
      },
      {
        "number": 83,
        "category": "Azure の管理とガバナンス",
        "prompt": "Azure Policyで、新しい命名規則に合わないリソースがどの程度あるか調べたい。最初の1か月は規則違反でも作成を止めない。適した効果は？",
        "choices": [
          "Deny",
          "Audit",
          "Disabled"
        ],
        "correct": 1,
        "reasons": [
          "条件に合わない作成を拒否するので試行期間の要件に合いません。",
          "違反を記録し、作成そのものは拒否しません。",
          "ルールの評価も止まるので違反の把握に使えません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/governance/policy/concepts/effect-audit"
      },
      {
        "number": 84,
        "category": "Azure の管理とガバナンス",
        "prompt": "開発用のVMは会社指定のサイズだけにしたい。Azure Policyで、許可リストにないサイズの作成要求をその場で拒否する効果は？",
        "choices": [
          "Audit",
          "Disabled",
          "Deny"
        ],
        "correct": 2,
        "reasons": [
          "違反を記録しますが、作成そのものは止めません。",
          "規則を評価しないため、サイズの制限は働きません。",
          "条件に違反する作成要求を拒否します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/governance/policy/concepts/effect-deny"
      },
      {
        "number": 85,
        "category": "Azure の管理とガバナンス",
        "prompt": "地域の制限、必須タグ、診断設定に関する複数のAzure Policy定義を、一つの基準として各部署にまとめて割り当てたい。何を作る？",
        "choices": [
          "イニシアティブ定義",
          "リソースグループ",
          "カスタムロール"
        ],
        "correct": 0,
        "reasons": [
          "複数のポリシー定義を一組として管理し、まとめて割り当てられます。",
          "リソースをまとめる入れ物で、複数の規則をセットにする定義ではありません。",
          "誰にどの操作を許すかを決めるための権限定義です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/governance/policy/overview"
      },
      {
        "number": 86,
        "category": "Azure の管理とガバナンス",
        "prompt": "Azure PolicyのModifyで不足タグを補う設定を割り当てた。以前に作ったリソースは非準拠と判定されたままだ。必要な権限を用意した上で、既存分にもタグを補うには？",
        "choices": [
          "準拠状況を再評価するだけにする",
          "対象の割り当てで修復タスクを実行する",
          "効果をAuditに変える"
        ],
        "correct": 1,
        "reasons": [
          "状態を調べ直しても、それ自体はタグを補う処理ではありません。",
          "対象となる既存リソースにルールに沿った修正を適用できます。",
          "記録に切り替えるとタグの追加を実行できません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/governance/policy/how-to/remediate-resources"
      },
      {
        "number": 87,
        "category": "Azure の管理とガバナンス",
        "prompt": "保守期間中、Azureの管理操作でリソースの削除だけでなく構成の更新も止めたい。リソースロックはどれを選ぶ？",
        "choices": [
          "ReadOnly",
          "CanNotDelete",
          "ロックなしで閲覧者ロールを追加する"
        ],
        "correct": 0,
        "reasons": [
          "管理操作による更新と削除の両方を制限します。",
          "削除は防げますが構成の更新は可能です。",
          "既に持っている更新権限が、閲覧者ロールの追加だけで消えるわけではありません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/azure-resource-manager/management/lock-resources"
      },
      {
        "number": 88,
        "category": "Azure の管理とガバナンス",
        "prompt": "ストレージアカウントに削除ロックを付けた。中の画像ファイルも、このロックだけで削除から保護できるか？",
        "choices": [
          "アカウントのロックが全画像に自動で複製される",
          "ReadOnlyに変更すれば画像データの削除もすべて防げる",
          "アカウントの削除と画像データの削除は別なので、画像には別の保護が必要"
        ],
        "correct": 2,
        "reasons": [
          "中のファイルは管理用の子リソースと同じ扱いではありません。",
          "ロックの種類を変えても、データ操作全般を制限する仕組みにはなりません。",
          "リソースロックが制限するのは管理操作です。データの保護にはBLOBの論理削除などを検討します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/azure-resource-manager/management/lock-resources"
      },
      {
        "number": 89,
        "category": "Azure の管理とガバナンス",
        "prompt": "ある担当者はAzure portal、別の担当者はAzure CLIで同じリソースを作成する。両方の管理要求を共通に受け付けるAzureの管理層は？",
        "choices": [
          "Azure Resource Manager",
          "Azure Monitor",
          "Azure Advisor"
        ],
        "correct": 0,
        "reasons": [
          "ポータルやコマンドなどの異なる操作方法から来た管理要求を受け付けます。",
          "主な役割は監視データの収集や分析です。",
          "構成の改善案を示すサービスで、作成要求の共通窓口ではありません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/azure-resource-manager/management/overview"
      },
      {
        "number": 90,
        "category": "Azure の管理とガバナンス",
        "prompt": "検証用と本番用で同じARMテンプレートを使う。VMのサイズだけをデプロイ時に外から渡したい。どこに定義する？",
        "choices": [
          "出力",
          "コメント",
          "パラメーター"
        ],
        "correct": 2,
        "reasons": [
          "デプロイの結果として値を返す部分です。",
          "説明を残すための欄で、実行時に外から値を受け取れません。",
          "環境ごとの入力値を受け取れるので、テンプレートを複製せずに済みます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/azure-resource-manager/templates/parameters"
      },
      {
        "number": 91,
        "category": "Azure の管理とガバナンス",
        "prompt": "ARMテンプレートでストレージアカウントを作成した。次の工程に、作成後に決まる接続先URLを結果として渡したい。どの部分を使う？",
        "choices": [
          "parameters",
          "outputs",
          "variables"
        ],
        "correct": 1,
        "reasons": [
          "実行前に受け取る入力を定義します。",
          "作成したリソースの情報を取得してデプロイ結果に返せます。",
          "テンプレート内の計算結果を再利用できますが、そのままでは外部に返りません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/azure-resource-manager/templates/outputs"
      },
      {
        "number": 92,
        "category": "Azure の管理とガバナンス",
        "prompt": "ARMテンプレートの変更を本番に適用する前に、作成や変更が見込まれるリソースを確認したい。実際には変更しない操作は？",
        "choices": [
          "デプロイ後にアクティビティログを調べる",
          "テンプレートの書式だけを確認する",
          "what-ifで予定される差分を表示する"
        ],
        "correct": 2,
        "reasons": [
          "実行後の記録なので適用前の確認になりません。",
          "書式の検査だけでは、現在の環境に対する変更内容は分かりません。",
          "今の構成と照らして、デプロイした場合の変更予測を確認できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/azure-resource-manager/templates/deploy-what-if"
      },
      {
        "number": 93,
        "category": "Azure の管理とガバナンス",
        "prompt": "Azureの構成を宣言的に記述したい。JSONのARMテンプレートより簡潔に書けて、デプロイ時にARMテンプレートへ変換される言語は？",
        "choices": [
          "Azure CLI",
          "Bicep",
          "Azure PowerShell"
        ],
        "correct": 1,
        "reasons": [
          "コマンドで操作するツールです。Bicepファイルのデプロイにも使えます。",
          "Azureリソースを宣言する言語で、ARMテンプレートに変換して適用します。",
          "PowerShellのコマンドレットで管理するためのツール群です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/azure-resource-manager/bicep/overview"
      },
      {
        "number": 94,
        "category": "Azure の管理とガバナンス",
        "prompt": "ブラウザーでAzure Cloud Shellを開いた。手元にある管理手順が「Get-Az」で始まるコマンドレットを使っている。手順をそのまま使うため選ぶ環境は？",
        "choices": [
          "PowerShell",
          "BashでAzure CLIのコマンドとして直接実行する",
          "ARMテンプレートの編集画面"
        ],
        "correct": 0,
        "reasons": [
          "Azモジュールのコマンドレットを実行できる環境です。",
          "Azure CLIのコマンドは通常「az」で始まり、コマンドレットとは書式が異なります。",
          "構成の定義を編集する画面で、コマンドレットの実行環境ではありません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/cloud-shell/overview"
      },
      {
        "number": 95,
        "category": "Azure の管理とガバナンス",
        "prompt": "Azureに障害が起きているか、サインインせずに世界各地のサービスの稼働状況をまず確認したい。どこを見る？",
        "choices": [
          "Azureの状態（Azure Status）の公開ページ",
          "Azure Resource Health",
          "自分のサブスクリプション向けのService Health通知"
        ],
        "correct": 0,
        "reasons": [
          "幅広い影響のある障害などを公開情報で確認できます。個別の影響は別途確認します。",
          "自分の特定のリソースの状態を調べるための機能です。",
          "契約に関連する情報を確認する用途で、全体の公開一覧とは異なります。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/service-health/overview"
      },
      {
        "number": 96,
        "category": "Azure の管理とガバナンス",
        "prompt": "Azureのリソースログを、チーム共通のLog Analyticsワークスペースに送って調査したい。対応リソースで、収集するログの種類と送信先を指定するのは？",
        "choices": [
          "アラートの通知先",
          "診断設定",
          "コスト管理のエクスポート"
        ],
        "correct": 1,
        "reasons": [
          "異常時に連絡する相手を決めても、元のログは転送されません。",
          "対象のログカテゴリーと送信先を組み合わせて設定します。",
          "出力するのは費用データで、調べたいリソースの操作記録ではありません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/azure-monitor/platform/diagnostic-settings"
      },
      {
        "number": 97,
        "category": "Azure の管理とガバナンス",
        "prompt": "APIの応答時間が悪化した。まず平均応答時間の推移を数値で追い、次に特定の失敗要求の詳細を調べる。使うデータの組み合わせは？",
        "choices": [
          "両方とも平均応答時間のメトリックだけ",
          "両方ともリソースのタグだけ",
          "推移はメトリック、個別の記録はログ"
        ],
        "correct": 2,
        "reasons": [
          "平均値には個々の要求の詳しい記録が残りません。",
          "タグは分類用の情報で、実行時の応答を記録しません。",
          "時系列の数値で異常の時刻を探し、その付近の記録で原因を調べられます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/azure-monitor/fundamentals/data-platform"
      },
      {
        "number": 98,
        "category": "Azure の管理とガバナンス",
        "prompt": "夜間は利用者がほぼいない公開サイトで、ページが開かなくなったら最初の利用者が来る前に気付きたい。Application Insightsで適した方法は？",
        "choices": [
          "利用者が送った要求の失敗率だけを監視する",
          "複数地点から定期的に可用性テストを行う",
          "前日のページ閲覧数を集計する"
        ],
        "correct": 1,
        "reasons": [
          "訪問がなければ障害があっても観測できません。",
          "実際の訪問を待たずにテスト用の要求を送り、応答を確認できます。",
          "過去の利用規模から現在の接続可否は分かりません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/azure-monitor/app/availability"
      },
      {
        "number": 99,
        "category": "Azure の管理とガバナンス",
        "prompt": "予定した保守の2時間だけ、対象のVMからのアラート通知を抑えたい。アラート自体は後から確認できるように残す。何を設定する？",
        "choices": [
          "保守中はアラートルール自体を無効にする",
          "VMの監視データの収集を止める",
          "アラート処理ルールで期間と対象を指定し、アクショングループを抑制する"
        ],
        "correct": 2,
        "reasons": [
          "評価が止まり、保守中のアラートを後で確認する要件に合いません。",
          "保守中の記録が欠け、振り返りに使えません。",
          "発生したアラートを残したまま、対象期間の通知などの動作を抑えられます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/azure-monitor/alerts/alerts-processing-rules"
      },
      {
        "number": 100,
        "category": "Azure の管理とガバナンス",
        "prompt": "Azure Advisorの推奨事項を部門別に整理している。単一拠点の障害時にも業務を継続するため、冗長性を高める提案は主にどの分類か？",
        "choices": [
          "信頼性",
          "コスト",
          "パフォーマンス"
        ],
        "correct": 0,
        "reasons": [
          "障害に耐え、サービスを継続するための備えを扱います。",
          "支出を抑えることが主眼です。複製の追加で費用が増える場合もあります。",
          "通常時の処理能力や応答の改善が中心です。今回の目的は障害時の継続です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/advisor/advisor-overview"
      },
      {
        "number": 101,
        "category": "クラウドの概念",
        "prompt": "来月から支店が増えます。現在の利用実績と支店ごとの利用見込みを基に、月額を事前に試算しました。活用した利点は？",
        "choices": [
          "コストの予測可能性",
          "高可用性",
          "性能の予測可能性"
        ],
        "reasons": [
          "支出の見通しを立てられます。請求額が固定されるわけではありません。",
          "サービスが利用できる時間に関する利点です。",
          "処理速度などの見通しを指します。"
        ],
        "correct": 0,
        "reference": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/3-reliability-predictability-cloud"
      },
      {
        "number": 102,
        "category": "クラウドの概念",
        "prompt": "全支店のクラウド資源を定期的に調べ、社内基準から外れた設定を一覧にします。主な目的は？",
        "choices": [
          "処理能力の増強",
          "ガバナンスの徹底",
          "障害時の自動復旧"
        ],
        "reasons": [
          "監査だけでは処理能力は増えません。",
          "組織が定めたルールへの適合を継続して確認できます。",
          "設定の点検と障害からの復旧は別の作業です。"
        ],
        "correct": 1,
        "reference": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/4-security-governance-cloud"
      },
      {
        "number": 103,
        "category": "クラウドの概念",
        "prompt": "担当者は普段はブラウザーから操作し、月末の定型処理はコマンドで自動化します。管理手段を選べることはどの利点ですか？",
        "choices": [
          "弾力性",
          "信頼性",
          "管理性"
        ],
        "reasons": [
          "需要に応じて資源を増減できる性質です。",
          "障害が起きてもサービスを継続・復旧できる性質です。",
          "作業に合った方法でクラウド資源を管理できます。"
        ],
        "correct": 2,
        "reference": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/5-manageability-cloud"
      },
      {
        "number": 104,
        "category": "クラウドの概念",
        "prompt": "仮想マシンで自社アプリを運用します。物理サーバーの保守をMicrosoftに任せた後も、自社が更新の責任を持つものは？",
        "choices": [
          "物理ホストのOS",
          "仮想マシン内のOS",
          "データセンターの電源設備"
        ],
        "correct": 1,
        "reasons": [
          "仮想マシンを動かす基盤はMicrosoftが管理します。",
          "IaaSでは利用者がゲストOSを管理します。",
          "設備の保守はクラウド事業者の担当です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/security/fundamentals/shared-responsibility"
      },
      {
        "number": 105,
        "category": "クラウドの概念",
        "prompt": "自社開発サイトをIaaSからPaaSへ移しました。OSの保守を任せた後も、開発チームが担う作業は？",
        "choices": [
          "自作の予約処理の不具合を直す",
          "基盤OSの更新を適用する",
          "故障した物理ディスクを交換する"
        ],
        "correct": 0,
        "reasons": [
          "業務アプリのコードは引き続き自社で管理します。",
          "PaaSでは提供者が基盤OSを更新します。",
          "物理機器はIaaSの時点から提供者の担当です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/security/fundamentals/shared-responsibility"
      },
      {
        "number": 106,
        "category": "クラウドの概念",
        "prompt": "研修用のAzure仮想マシンを割り当て解除し、管理ディスクは翌月まで残します。従量課金での費用はどうなりますか？",
        "choices": [
          "すべての課金が止まる",
          "計算資源だけ課金が続く",
          "計算資源の課金は止まり、ディスク料金は残る"
        ],
        "correct": 2,
        "reasons": [
          "保存したディスクは課金対象です。",
          "割り当て解除によって解放するのは計算資源です。",
          "割り当て解除後もストレージは利用中です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/virtual-machines/states-billing"
      },
      {
        "number": 107,
        "category": "クラウドの概念",
        "prompt": "今後1年間、同じ構成の仮想マシンを常時使います。利用を確約して対象の計算料金を抑える方法は？",
        "choices": [
          "従量課金のまま毎月の予算を下げる",
          "対象の仮想マシンを1年予約する",
          "請求先を部署別に分ける"
        ],
        "correct": 1,
        "reasons": [
          "予算を変えても利用単価は変わりません。",
          "対象の利用に予約割引が適用されます。",
          "費用の負担先を分けるだけでは割引されません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/cost-management-billing/reservations/save-compute-costs-reservations"
      },
      {
        "number": 108,
        "category": "クラウドの概念",
        "prompt": "夜間の画像変換は途中で止まっても再実行できます。完了期限に余裕があり、余剰容量を安く使いたい。適した選択は？",
        "choices": [
          "通常料金の仮想マシンを常時稼働",
          "専用ホストを確保",
          "スポット仮想マシン"
        ],
        "correct": 2,
        "reasons": [
          "中断に強い処理の特性を割引に生かせません。",
          "専有するための選択で、余剰容量を安く使う方式ではありません。",
          "必要に応じて回収される代わりに低価格で利用できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/virtual-machines/spot-vms"
      },
      {
        "number": 109,
        "category": "クラウドの概念",
        "prompt": "写真がストレージに届いた瞬間にだけ縮小処理を始めたい。サーバーレスの処理を起動するきっかけは？",
        "choices": [
          "ファイルが追加されたイベント",
          "毎日正午のタイマー",
          "利用者による手動の実行"
        ],
        "correct": 0,
        "reasons": [
          "新しいファイルの到着をトリガーにできます。",
          "到着時刻に関係なく起動します。",
          "到着時に自動で処理する条件を満たしません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/azure-functions/functions-triggers-bindings"
      },
      {
        "number": 110,
        "category": "クラウドの概念",
        "prompt": "計算料金が1台1時間あたり30円の仮想マシンを3台、同時に4時間稼働させ、すぐ割り当て解除しました。割引やディスク料金を除いた計算料金は？",
        "choices": [
          "120円",
          "210円",
          "360円"
        ],
        "correct": 2,
        "reasons": [
          "1台を4時間使った料金です。今回は3台あります。",
          "台数と時間を足すのではなく、掛けて合計の利用時間を求めます。",
          "3台×4時間で延べ12時間です。30円×12で360円になります。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/virtual-machines/states-billing"
      },
      {
        "number": 111,
        "category": "クラウドの概念",
        "prompt": "予約サービスを選定中です。自社でアプリを開発せず、設定だけで既製サービスを使う場合、最も直接減らせる作業は？",
        "choices": [
          "予約アプリ本体のバージョン更新",
          "予約を閲覧できる社員の決定",
          "営業時間の変更判断"
        ],
        "correct": 0,
        "reasons": [
          "SaaSでは提供者がアプリ本体を保守します。",
          "社内の担当範囲は利用企業が決めます。",
          "業務のルールは店舗側で決めます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/security/fundamentals/shared-responsibility"
      },
      {
        "number": 112,
        "category": "クラウドの概念",
        "prompt": "受付システムの目標は、利用者が増えたときの処理速度より、設備障害時にも受付を続けることです。目標に直接合う対策は？",
        "choices": [
          "1台のCPUを増強する",
          "異なる可用性ゾーンに冗長配置し切り替える",
          "同じ1台のディスク容量を増やす"
        ],
        "correct": 1,
        "reasons": [
          "処理能力は上がりますが、その1台が止まると受付できません。",
          "一つのゾーンで障害が起きても別のゾーンで受付を続けられます。",
          "保存領域を増やしても代替の実行環境はできません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/reliability/availability-zones-overview"
      },
      {
        "number": 113,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "長期保存する映像は年に一度も見ません。取り出しに数時間かかってもよく、オフラインで保管できるBlobの層は？",
        "choices": [
          "アーカイブ",
          "クール",
          "コールド"
        ],
        "correct": 0,
        "reasons": [
          "読み出す前にオンライン層へ戻す必要があります。",
          "低頻度向けですがオンラインの層です。",
          "使用頻度が低くても直接読み出せるオンライン層です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/storage/blobs/access-tiers-overview"
      },
      {
        "number": 114,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "コピーを一つの物理データセンター内だけに置く、基本的なAzure Storageの冗長化方式は？",
        "choices": [
          "ZRS",
          "GRS",
          "LRS"
        ],
        "correct": 2,
        "reasons": [
          "複数の可用性ゾーンに分散します。",
          "別のリージョンにもコピーします。",
          "同じ物理的な場所で複数のコピーを保持します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/storage/common/storage-redundancy"
      },
      {
        "number": 115,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "別リージョンへ複製し、切り替え前からセカンダリで読み取りたい。プライマリ側はローカル冗長で十分です。どれを選びますか？",
        "choices": [
          "GRS",
          "RA-GRS",
          "LRS"
        ],
        "correct": 1,
        "reasons": [
          "通常は切り替え前にセカンダリから読み取れません。",
          "地理冗長にセカンダリの読み取りアクセスが付きます。",
          "別リージョンに複製しません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/storage/common/storage-redundancy"
      },
      {
        "number": 116,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "同じ可用性セットの仮想マシンを、電源やネットワークスイッチを共有する機器の障害から守るために分散する単位は？",
        "choices": [
          "障害ドメイン",
          "更新ドメイン",
          "リソース グループ"
        ],
        "correct": 0,
        "reasons": [
          "共通の電源やスイッチに依存する範囲を分けます。",
          "計画保守の際に同時に再起動し得る範囲です。",
          "管理上のまとまりで、物理配置は保証しません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/virtual-machines/availability-set-overview"
      },
      {
        "number": 117,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "自社開発のWebアプリをコードから公開したい。OSの保守を任せ、Webホスティング向けのマネージド環境を使うには？",
        "choices": [
          "Azure Virtual Machines",
          "Azure App Service",
          "Azure Files"
        ],
        "correct": 1,
        "reasons": [
          "ゲストOSの保守が必要です。",
          "Webアプリをホストし、基盤の管理を任せられます。",
          "共有ファイルを保管するサービスです。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/app-service/overview"
      },
      {
        "number": 118,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "店舗別の端末情報を保存します。端末ごとに持つ属性が異なり、店舗と端末の2つのキーで検索する構造化NoSQLストレージは？",
        "choices": [
          "Azure Queue Storage",
          "Azure Files",
          "Azure Table Storage"
        ],
        "correct": 2,
        "reasons": [
          "処理待ちメッセージを受け渡す用途です。",
          "ファイル共有を提供します。",
          "パーティションキーと行キーでエンティティを識別します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/storage/tables/table-storage-overview"
      },
      {
        "number": 119,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "社員がWindows端末でパスワードを入力せず、端末に登録した顔と暗号鍵で会社アカウントにサインインします。該当する機能は？",
        "choices": [
          "Azure RBAC",
          "Windows Hello for Business",
          "Microsoft Entra B2B"
        ],
        "correct": 1,
        "reasons": [
          "リソースに対する操作権限を決めます。",
          "端末に結び付いた鍵を生体認証などで利用します。",
          "外部組織のユーザーとの共同作業に使います。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/windows/security/identity-protection/hello-for-business/"
      },
      {
        "number": 120,
        "category": "Azure のアーキテクチャとサービス",
        "prompt": "開発チームにリソースの作成・変更・削除を任せます。ほかの人へのAzureロールの割り当ては許可しません。適した組み込みロールは？",
        "choices": [
          "共同作成者",
          "所有者",
          "閲覧者"
        ],
        "correct": 0,
        "reasons": [
          "リソースを管理できますが、Azure RBACのロール割り当てはできません。",
          "ロールを割り当てる権限も含まれます。",
          "作成や変更はできません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/role-based-access-control/built-in-roles/privileged"
      }
    ] }
  };
})();
