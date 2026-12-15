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
      }
    ] }
  };
})();
