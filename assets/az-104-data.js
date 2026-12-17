window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "AzureのIDとガバナンスの管理",
        "prompt": "Azureのリソースグループに読み取り専用ロックがあり、配下のリソースには削除を防ぐロックもあります。両方が適用される管理操作で、設定の更新はできますか？",
        "choices": [
          "更新できない。親から継承した読み取り専用ロックも効く",
          "更新できる。子の設定だけが効く",
          "更新できる。ロック同士が相殺される",
          "最後に作ったロックだけで決まる"
        ],
        "correct": 0,
        "reasons": [
          "継承したものを含めて最も制限の強いロックが優先されます。",
          "子のロックは親の制限を置き換えません。",
          "複数のロックが互いを打ち消すことはありません。",
          "作成順ではなく制限の強さで決まります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources"
      },
      {
        "number": 2,
        "category": "AzureのIDとガバナンスの管理",
        "prompt": "Azureの各リソースで部門タグの値がSalesとsalesに分かれました。同じ部門を示す値に統一したい。タグ値の大文字と小文字について正しい判断は？",
        "choices": [
          "自動で小文字になる",
          "常に大文字に変換される",
          "値は区別されるので表記を統一する",
          "タグ名を短くすると同じ値になる"
        ],
        "correct": 2,
        "reasons": [
          "小文字に統一される仕様ではありません。",
          "入力した値が一律に大文字に変換されることはありません。",
          "タグの値は大文字と小文字を区別します。部門ごとに表記を決めてそろえます。",
          "タグ名の長さは値の表記に影響しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tag-resources"
      },
      {
        "number": 3,
        "category": "AzureのIDとガバナンスの管理",
        "prompt": "既存の仮想マシンを起動・停止し、サイズも変更する担当者。ネットワーク全体やアクセス権は管理しません。次の組み込みロールで最も適切なのは？",
        "choices": [
          "所有者",
          "閲覧者",
          "ネットワーク共同作成者",
          "仮想マシン共同作成者"
        ],
        "correct": 3,
        "reasons": [
          "ロールの割り当てもでき、担当範囲を超えます。",
          "状態は読めますがサイズを変更できません。",
          "ネットワークの管理用で、仮想マシンのサイズ変更はできません。",
          "仮想マシンの構成変更や起動停止を担当できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles/compute"
      },
      {
        "number": 4,
        "category": "AzureのIDとガバナンスの管理",
        "prompt": "人事から同期する部署属性に応じて、営業部に異動した社員をグループに加え、他部署に移れば外したい。Entra IDで使う機能は？",
        "choices": [
          "デバイスの動的メンバーシップ",
          "ユーザーの動的メンバーシップ",
          "割り当て方式のメンバーシップ",
          "グループの有効期限"
        ],
        "correct": 1,
        "reasons": [
          "判定の対象は端末で、社員本人は追加されません。",
          "部署属性を条件にすると、変更後の再評価で所属が更新されます。",
          "メンバーを個別に指定するため部署の変化には自動追従しません。",
          "グループ自体の更新期限を管理する機能です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership"
      },
      {
        "number": 5,
        "category": "AzureのIDとガバナンスの管理",
        "prompt": "同じリソースグループに請求用と広報用のストレージアカウントがあります。請求用の全コンテナーだけを対象に、今後作る分も含めてデータ閲覧ロールを一度で割り当てる範囲は？",
        "choices": [
          "請求用ストレージアカウント",
          "現在の請求書コンテナー",
          "リソースグループ",
          "サブスクリプション"
        ],
        "correct": 0,
        "reasons": [
          "このアカウントの配下にできるコンテナーにも権限が継承されます。",
          "同じ階層に新設するコンテナーには継承されません。",
          "同居する広報用アカウントまで含みます。",
          "ほかのリソースグループにまで及びます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/role-based-access-control/scope-overview"
      },
      {
        "number": 6,
        "category": "ストレージ",
        "prompt": "価格表のブロックBlobを上書きしました。バージョン管理は以前から有効です。以前の内容を同じURLで再び配信するには？",
        "choices": [
          "古いバージョンの一覧を取得する",
          "現在のバージョンをアーカイブする",
          "以前のバージョンを元のBlobにコピーする",
          "今のBlobのスナップショットを作る"
        ],
        "correct": 2,
        "reasons": [
          "版の特定はできますが配信内容は変わりません。",
          "アクセス層を変えても旧版には戻りません。",
          "旧版の内容をコピー先の新しい現行版にできます。",
          "上書き後の状態が保存されます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/storage/blobs/versioning-overview"
      },
      {
        "number": 7,
        "category": "ストレージ",
        "prompt": "アーカイブ層の映像を元の層にも残しつつ、オンラインで読める別のBlobを用意したい。対応するストレージ内で行う操作は？",
        "choices": [
          "元のBlobをホット層へ変更する",
          "別名でホット層にコピーし、復元完了を待つ",
          "元のBlobをそのままダウンロードする",
          "元のBlobのメタデータを読む"
        ],
        "correct": 1,
        "reasons": [
          "元のデータの層自体が変わります。",
          "コピー先でオンライン化が完了すると読め、元のアーカイブも残ります。",
          "オフライン層なので内容を直接取得できません。",
          "属性が分かっても映像本体は取得できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/storage/blobs/archive-rehydrate-overview"
      },
      {
        "number": 8,
        "category": "ストレージ",
        "prompt": "Azure Filesで昨日の共有スナップショットが残っています。誤編集した見積書だけ戻し、今日の他の編集を保つ方法は？",
        "choices": [
          "Blobのバージョン管理を有効にする",
          "全ファイルを昨日の版で上書きする",
          "新たに共有スナップショットを作る",
          "昨日の共有から該当ファイルだけコピーして戻す"
        ],
        "correct": 3,
        "reasons": [
          "Azure Filesの過去の版には作用しません。",
          "無関係な今日の更新まで消えます。",
          "現在の誤編集も含んだ状態を保存します。",
          "共有単位で保存した時点から個別のファイルを取り出せます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/storage/files/storage-snapshots-files"
      },
      {
        "number": 9,
        "category": "ストレージ",
        "prompt": "毎晩更新するログのうち、最後に書き換えてから30日を過ぎたブロックBlobだけクール層へ移します。ライフサイクル規則が参照する時刻は？",
        "choices": [
          "最終アクセス時刻",
          "作成時刻",
          "最終変更時刻",
          "最後の層変更時刻"
        ],
        "correct": 2,
        "reasons": [
          "参照するだけでも条件に影響し得ます。",
          "古くからあるログは昨日書き換えても対象になり得ます。",
          "書き換えるたびに最終変更からの日数が数え直されます。",
          "層を移した日と内容を書き換えた日は別です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-overview"
      },
      {
        "number": 10,
        "category": "コンピューティング",
        "prompt": "App Serviceでステージングと本番を入れ替えます。データベース接続文字列を各環境に固定するには？",
        "choices": [
          "接続文字列をデプロイスロットの設定にする",
          "両方で同じ設定名を使うだけにする",
          "ステージングへの流入を0％にする",
          "自動スワップを有効にする"
        ],
        "correct": 0,
        "reasons": [
          "スロットに固定した値は入れ替えの対象から外れます。",
          "通常の接続文字列は名前が同じでも交換対象です。",
          "トラフィックの比率は設定値の移動を制御しません。",
          "開始を自動化しても値は固定されません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots"
      },
      {
        "number": 11,
        "category": "コンピューティング",
        "prompt": "App Serviceのスロットを交換した直後に新版の画面崩れを発見。旧版は元のステージングに残り、データ変更もありません。再ビルドせず本番全体を戻すには？",
        "choices": [
          "本番のインスタンスを増やす",
          "本番を再起動する",
          "ステージングを削除する",
          "同じ二つのスロットをもう一度交換する"
        ],
        "correct": 3,
        "reasons": [
          "新版のコピーが増えるだけです。",
          "再起動後も同じ新版が動きます。",
          "戻すための旧版を失います。",
          "交換後に旧版が残ったスロットと再交換すれば旧版に戻せます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots"
      },
      {
        "number": 12,
        "category": "コンピューティング",
        "prompt": "仮想マシンのデータディスクで、容量を増やさずIOPSとスループットを個別に設定したい。Ultra Diskは利用できません。どれを選びますか？",
        "choices": [
          "Standard HDD",
          "Premium SSD v2",
          "Standard SSD",
          "一時ディスク"
        ],
        "correct": 1,
        "reasons": [
          "容量に応じて性能の上限が決まります。",
          "容量、IOPS、スループットを対応範囲内でそれぞれ設定できます。",
          "性能を二つの独立した値で指定する方式ではありません。",
          "ホスト側の一時領域で、指定した性能の永続ディスクにはなりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/virtual-machines/disks-types"
      },
      {
        "number": 13,
        "category": "コンピューティング",
        "prompt": "ホストの移動でOS上の変更が消えてもよいワーカーを大量に作ります。対応VMでOSをローカルに置き、イメージから素早く再作成する機能は？",
        "choices": [
          "エフェメラルOSディスク",
          "永続型のマネージドOSディスク",
          "データディスクのスナップショット",
          "共有ディスク"
        ],
        "correct": 0,
        "reasons": [
          "ローカル領域でOSを動かし、状態を持たない処理に向きます。",
          "OSの状態をリモートに保持する方式です。",
          "データの時点コピーで、OSの配置は変わりません。",
          "複数台から利用するディスクで、ローカルOS用ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/virtual-machines/ephemeral-os-disks"
      },
      {
        "number": 14,
        "category": "コンピューティング",
        "prompt": "Azure Container Instancesで日次集計を実行します。終了コード0なら停止し、非ゼロのときだけ再起動するポリシーは？",
        "choices": [
          "Always",
          "OnFailure",
          "Never",
          "アプリの手動再起動のみ"
        ],
        "correct": 1,
        "reasons": [
          "正常終了しても再起動します。",
          "異常終了した場合だけ再実行されます。",
          "失敗時も自動で再起動しません。",
          "担当者がいないと失敗後に再開できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/container-instances/container-instances-restart-policy"
      },
      {
        "number": 15,
        "category": "仮想ネットワーク",
        "prompt": "仮想ネットワークAとB、BとCをピアリング済みです。ほかの経路はなく、アドレス範囲は重なりません。AとCも直接通信させるには？",
        "choices": [
          "AとBの接続だけ作り直す",
          "Bを経由する自動中継を待つ",
          "AとCをピアリングする",
          "CにプライベートDNSゾーンをリンクする"
        ],
        "correct": 2,
        "reasons": [
          "同じ区間を張り直してもCへの接続は増えません。",
          "ピアリングは推移的ではなく、Bが自動中継することはありません。",
          "AとCに直接の接続を追加できます。",
          "名前解決の設定だけでは通信経路はできません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview"
      },
      {
        "number": 16,
        "category": "仮想ネットワーク",
        "prompt": "AzureプライベートDNSゾーンを開発用ネットワークから参照し、開発VMのレコードは自動で追加したくありません。どの設定にしますか？",
        "choices": [
          "開発用とは別のネットワークだけリンク",
          "自動登録を有効にしたリンク",
          "リンクを作らずゾーンだけ用意",
          "自動登録を無効にした仮想ネットワークリンク"
        ],
        "correct": 3,
        "reasons": [
          "開発用ネットワークにはリンクが適用されません。",
          "開発VMのレコードも自動作成されます。",
          "Azure提供のDNSを使う開発側にゾーンが関連付けられません。",
          "参照用リンクとしてゾーンを解決でき、VMは自動登録されません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/dns/private-dns-virtual-network-links"
      },
      {
        "number": 17,
        "category": "仮想ネットワーク",
        "prompt": "Azure Load Balancerで、TCP接続はできても準備確認用のHTTPパスが503を返すVMには、新しい通信を振り分けたくありません。適切な監視は？",
        "choices": [
          "準備確認用パスへのHTTP正常性プローブ",
          "同じポートのTCP正常性プローブ",
          "常に200を返す静的画像へのHTTPプローブ",
          "負荷分散規則のアイドルタイムアウト短縮"
        ],
        "correct": 0,
        "reasons": [
          "HTTPでは200以外の応答を異常と判断できます。",
          "接続成功だけでは503を区別できません。",
          "画像が読めても業務処理の準備は確認できません。",
          "通信がない接続の扱いを変えるだけです。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-custom-probe-overview"
      },
      {
        "number": 18,
        "category": "仮想ネットワーク",
        "prompt": "Azureの経路表に10.0.0.0/8、10.1.0.0/16、10.1.2.0/24、0.0.0.0/0の有効なユーザー定義経路があります。10.1.2.9宛てに選ばれるのは？",
        "choices": [
          "10.0.0.0/8",
          "10.1.0.0/16",
          "10.1.2.0/24",
          "0.0.0.0/0"
        ],
        "correct": 2,
        "reasons": [
          "先頭8ビットだけを指定する広い範囲です。",
          "16ビットも一致しますがさらに具体的な経路があります。",
          "一致する経路で最も長い24ビットのプレフィックスです。",
          "より具体的な一致がないときに使います。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview"
      },
      {
        "number": 19,
        "category": "監視と保守",
        "prompt": "Azure Backupで保存した昨日のVMを、現在のVMを残したまま別の仮想マシンとして調べたい。対応する復元ポイントから何を選びますか？",
        "choices": [
          "既存のディスクを置換",
          "新しい仮想マシンを作成",
          "ファイルの回復",
          "今すぐバックアップ"
        ],
        "correct": 1,
        "reasons": [
          "現在のVMのディスクが変わります。",
          "別のVM名を指定し、元のVMを維持できます。",
          "個別のファイルを取り出す操作でVMは作りません。",
          "現在の状態を保存しても昨日のVMは起動できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-restore-vms"
      },
      {
        "number": 20,
        "category": "監視と保守",
        "prompt": "VMのCPU使用率について、収集済みのプラットフォームメトリックを直接使い、直近5分間の平均が80％を超えたときに通知したい。使うルールは？",
        "choices": [
          "リソース正常性アラート",
          "アクティビティログアラート",
          "サービス正常性アラート",
          "メトリックアラート"
        ],
        "correct": 3,
        "reasons": [
          "個々のリソースの正常性状態の変化が対象です。",
          "管理操作などのイベントを基にします。",
          "Azureサービスの障害やメンテナンスが対象です。",
          "CPU使用率の平均、集計期間、しきい値を指定できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-types"
      },
      {
        "number": 21,
        "category": "AzureのIDとガバナンスの管理",
        "prompt": "営業部グループに製品ライセンスを割り当てました。社員はその配下の東支店グループだけに所属しています。ライセンスを継承しない理由は？",
        "choices": [
          "支店名を親と同じにする必要がある",
          "所有者だけが対象になる",
          "直接のメンバーだけが対象になる",
          "支店を管理グループに移す必要がある"
        ],
        "correct": 2,
        "reasons": [
          "所属関係は表示名では決まりません。",
          "所有者という役割だけでは付与されません。",
          "入れ子のグループを通じた割り当てには対応していません。",
          "Azureの管理グループはサブスクリプションを整理する仕組みです。"
        ],
        "reference": "https://learn.microsoft.com/en-us/entra/identity/users/licensing-admin-center"
      },
      {
        "number": 22,
        "category": "AzureのIDとガバナンスの管理",
        "prompt": "稼働中のリソースを同一サブスクリプションの別リソースグループへ移動しました。自動集計が古いリソースIDを参照しています。必要な対応は？",
        "choices": [
          "以前のIDをそのまま使う",
          "参照先を移動後のIDに更新する",
          "ID内のリージョンだけ変更する",
          "テナントIDを取り替える"
        ],
        "correct": 1,
        "reasons": [
          "グループ名の部分が古いままです。",
          "リソースIDには所属グループ名が含まれます。",
          "グループを移しても物理的な地域は変わりません。",
          "同じサブスクリプション内でテナントは変わりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/move-resource-group-and-subscription"
      },
      {
        "number": 23,
        "category": "AzureのIDとガバナンスの管理",
        "prompt": "経理と開発の管理グループの両方に、同じサブスクリプションを直接ぶら下げたいとの相談です。Azureの階層で可能な構成は？",
        "choices": [
          "リソースグループごとに直属の管理グループを選ぶ",
          "両方を直接の親にする",
          "利用額の比率で親を二つ設定する",
          "親を一つに決め、必要な権限は別途割り当てる"
        ],
        "correct": 3,
        "reasons": [
          "管理グループとリソースグループの間にはサブスクリプションがあります。",
          "同時に二つの親は持てません。",
          "費用の配分は階層の親子関係を決めません。",
          "サブスクリプションの直接の親は一つです。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/governance/management-groups/overview"
      },
      {
        "number": 24,
        "category": "AzureのIDとガバナンスの管理",
        "prompt": "月額予算10万円で実績80％と予測100％の通知を設定しました。評価時の実績は7万円、月末予測は11万円です。条件を満たすのは？",
        "choices": [
          "予測だけ",
          "実績だけ",
          "両方",
          "どちらも満たさない"
        ],
        "correct": 0,
        "reasons": [
          "11万円は予算を超え、7万円は8万円未満です。",
          "実績は70％で未達です。",
          "予測を実績に足して判定しません。",
          "実績が低くても予測条件は独立して判定されます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets"
      },
      {
        "number": 25,
        "category": "ストレージ",
        "prompt": "二つの対応ストレージアカウント間でブロックBlobのオブジェクトレプリケーションを設定します。バージョン管理と変更フィードの必須範囲は？",
        "choices": [
          "コピー先だけで両方",
          "双方でバージョン管理、コピー元で変更フィード",
          "コピー元だけで両方",
          "双方で変更フィードだけ"
        ],
        "correct": 1,
        "reasons": [
          "コピー元の変更を検出する設定が不足します。",
          "元の変更を追跡し、両側で版を管理する必要があります。",
          "コピー先にもバージョン管理が必要です。",
          "変更履歴だけでは版の管理を代替できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/storage/blobs/object-replication-overview"
      },
      {
        "number": 26,
        "category": "ストレージ",
        "prompt": "コンテナーの論理削除が有効です。保持期間7日で削除した翌日、設定を30日に延ばしました。削除済みのコンテナーの保持期間は？",
        "choices": [
          "削除時から7日",
          "削除時から30日",
          "設定変更時から30日",
          "7日と30日の合計37日"
        ],
        "correct": 0,
        "reasons": [
          "削除時点の期間が適用されます。",
          "新しい期間は過去の削除に遡りません。",
          "変更しても削除時刻はリセットされません。",
          "期間を足し合わせる機能ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/storage/blobs/soft-delete-container-overview"
      },
      {
        "number": 27,
        "category": "ストレージ",
        "prompt": "東西の地域に複製し、主地域では複数ゾーンに同期保存します。切り替え前から副地域のコピーも読みたい場合の冗長化方式は？",
        "choices": [
          "RA-GRS",
          "GZRS",
          "RA-GZRS",
          "ZRS"
        ],
        "correct": 2,
        "reasons": [
          "主地域のコピーはローカル冗長です。",
          "副地域の通常時の読み取りが付きません。",
          "主地域のゾーン冗長と副地域の読み取りを両立します。",
          "副地域への複製がありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy"
      },
      {
        "number": 28,
        "category": "ストレージ",
        "prompt": "コンテナーに保存したアクセスポリシーで、発行済みの共有アクセス署名の期限をまとめて管理したい。対応する種類は？",
        "choices": [
          "ポリシーを指定しないサービスSAS",
          "アカウントSAS",
          "ユーザー委任SAS",
          "ポリシーに関連付けたサービスSAS"
        ],
        "correct": 3,
        "reasons": [
          "個別に指定した期限にはポリシーの変更が反映されません。",
          "アカウントSASは保存されたポリシーに対応しません。",
          "ユーザー委任SASでは保存されたポリシーを利用できません。",
          "関連付けたポリシーで有効期限を管理できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/storage/common/storage-sas-overview"
      },
      {
        "number": 29,
        "category": "コンピューティング",
        "prompt": "Bicepで作成済みストレージのエンドポイントを参照し、ストレージ自体は再デプロイしないようにします。リソース宣言に付けるのは？",
        "choices": [
          "existing",
          "dependsOn",
          "output",
          "targetScope"
        ],
        "correct": 0,
        "reasons": [
          "既存のリソースとして参照し、プロパティを読み取れます。",
          "依存関係を指定しても作成対象からは外れません。",
          "値の出力に使い、既存リソースを識別しません。",
          "デプロイ全体の対象範囲を決めます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/existing-resource"
      },
      {
        "number": 30,
        "category": "コンピューティング",
        "prompt": "単独VMを大きくしたいのに、現在のハードウェアクラスターで希望サイズが選べません。地域・割り当て制限は確認済みです。保守時間に検討する操作は？",
        "choices": [
          "データディスクを増設",
          "ゲストOSだけ再起動",
          "割り当て解除後にサイズ候補を再確認",
          "VMの表示用タグを変更"
        ],
        "correct": 2,
        "reasons": [
          "ディスク追加ではCPUやメモリのサイズ候補は変わりません。",
          "ホストの割り当ては解放されません。",
          "別のクラスターも割り当て候補にできる場合があります。",
          "タグはハードウェア配置を変更しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/virtual-machines/sizes/resize-vm"
      },
      {
        "number": 31,
        "category": "コンピューティング",
        "prompt": "Azure Container Appsの新旧リビジョンを同時に有効にし、新版に10％のHTTP通信だけを送ります。必要な構成は？",
        "choices": [
          "単一リビジョンモードと最小レプリカ数10",
          "複数リビジョンモードとトラフィックの重み",
          "旧版を無効にして新版だけ公開",
          "新版のCPUを旧版の10％に設定"
        ],
        "correct": 1,
        "reasons": [
          "レプリカ数では版ごとの比率を制御できません。",
          "有効な二つの版に90対10の比率を指定できます。",
          "残り90％を処理する旧版が必要です。",
          "計算資源の大きさは通信比率を指定しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/container-apps/revisions"
      },
      {
        "number": 32,
        "category": "コンピューティング",
        "prompt": "専用のApp Serviceプランで二つのアプリを運用中です。月末の集計アプリだけがCPUを使い切り、予約アプリにも遅延が出ます。計算資源を分離する方法は？",
        "choices": [
          "予約アプリに独自ドメインを設定",
          "同じプラン内でアプリ名を変更",
          "集計用のデプロイスロットを追加",
          "集計アプリを別の専用プランに移す"
        ],
        "correct": 3,
        "reasons": [
          "接続先の表記を変えてもCPUは共有されます。",
          "名前を変えても同じインスタンスを共有します。",
          "スロットも同じプランの計算資源を消費します。",
          "専用プランを分けると実行する計算資源も分かれます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/app-service/overview-hosting-plans"
      },
      {
        "number": 33,
        "category": "コンピューティング",
        "prompt": "VMスケールセットが手動アップグレードです。モデルのイメージを更新したのに、以前から動いているVMは旧版のままです。次の作業は？",
        "choices": [
          "新しいVMを1台追加するだけ",
          "自動更新が始まるまで待つ",
          "対象インスタンスに最新モデルを適用する",
          "スケールインのしきい値を変更する"
        ],
        "correct": 2,
        "reasons": [
          "新規VMが新版になっても既存VMは残ります。",
          "モデル変更だけで既存VMは更新されません。",
          "手動モードでは既存VMへの更新を明示します。",
          "台数を減らす条件はモデル適用を指示しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-upgrade-policy"
      },
      {
        "number": 34,
        "category": "仮想ネットワーク",
        "prompt": "サブネットは10.2.0.0/24です。Azureの予約分を除き、ほかに使用中のIPアドレスがない場合、最初に割り当てられるプライベートIPアドレスは？",
        "choices": [
          "10.2.0.0",
          "10.2.0.1",
          "10.2.0.3",
          "10.2.0.4"
        ],
        "correct": 3,
        "reasons": [
          ".0はネットワークアドレスです。",
          ".1は既定のゲートウェイ用です。",
          ".3も先頭の予約範囲に含まれます。",
          "先頭の四つと末尾の一つが予約されるため、.4から使えます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/private-ip-addresses"
      },
      {
        "number": 35,
        "category": "仮想ネットワーク",
        "prompt": "取得済みドメインの公開ゾーンをAzure DNSに作り、レコードを移しました。インターネットからの問い合わせを新しい権威DNSへ委任するには？",
        "choices": [
          "Azure側でTTLを短縮",
          "登録事業者側で指定のネームサーバーに変更",
          "Web用Aレコードを追加",
          "プライベートDNSを仮想ネットワークにリンク"
        ],
        "correct": 1,
        "reasons": [
          "キャッシュ期間を短くしても委任先は変わりません。",
          "親側からAzure DNSのネームサーバーを参照させます。",
          "ホストのIPアドレスを登録しても委任されません。",
          "仮想ネットワーク内の解決用で、公開委任には作用しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/dns/dns-delegate-domain-azure-dns"
      },
      {
        "number": 36,
        "category": "仮想ネットワーク",
        "prompt": "社内アプリを複数VMに分散します。利用者は仮想ネットワーク内にいて、負荷分散の入口にもプライベートIPを使います。必要な構成は？",
        "choices": [
          "内部ロードバランサーのプライベートフロントエンド",
          "パブリックロードバランサーの公開フロントエンド",
          "バックエンドプールだけを作成",
          "正常性プローブだけを作成"
        ],
        "correct": 0,
        "reasons": [
          "内部向けの共通IPアドレスで受け付けられます。",
          "利用者が接続する入口が公開IPになります。",
          "配信先の集合だけでは受け付ける共通IPがありません。",
          "稼働判定だけでは通信を受け付けられません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/load-balancer/components"
      },
      {
        "number": 37,
        "category": "仮想ネットワーク",
        "prompt": "同じ仮想ネットワーク内でWeb担当と業務担当のVMが混在します。NSGの規則で、個別IPを列挙せず役割ごとのNICの集合を参照するには？",
        "choices": [
          "管理グループ",
          "リソースグループ",
          "可用性セット",
          "アプリケーションセキュリティグループ"
        ],
        "correct": 3,
        "reasons": [
          "サブスクリプションを階層化する単位です。",
          "管理上の分類をNSGの宛先には指定できません。",
          "障害の影響を分散する単位です。",
          "NICを役割別にまとめて規則の送信元や宛先に指定できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/virtual-network/application-security-groups"
      },
      {
        "number": 38,
        "category": "監視と保守",
        "prompt": "複数のAzure Monitorアラートで、同じ当番へのメール通知を使います。異動時に通知先を一か所で変更できる構成は？",
        "choices": [
          "個別のアクショングループに同じ宛先を入力",
          "共通のアクショングループを各規則から参照",
          "メトリックの集計間隔を統一",
          "すべての規則を同じダッシュボードに表示"
        ],
        "correct": 1,
        "reasons": [
          "異動のたびに複数の設定を直す必要があります。",
          "通知先を共有でき、変更が参照元すべてに反映されます。",
          "評価の時間単位と通知先は別です。",
          "表示の集約ではメール設定は共有されません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/action-groups"
      },
      {
        "number": 39,
        "category": "監視と保守",
        "prompt": "廃止するVMの新しいバックアップは停止し、過去の復元ポイントは後日利用できるよう残します。Azure Backupで選ぶ処理は？",
        "choices": [
          "保護を停止してバックアップデータを保持",
          "保護を停止してバックアップデータを削除",
          "次回のジョブだけ取り消す",
          "バックアップ頻度を週次に変更"
        ],
        "correct": 0,
        "reasons": [
          "将来の定期ジョブを止め、保存済みデータは維持できます。",
          "保存しておきたい復元ポイントも削除対象になります。",
          "継続的な保護停止にはなりません。",
          "頻度を下げても取得は続きます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-manage-vms"
      },
      {
        "number": 40,
        "category": "監視と保守",
        "prompt": "本番VMを動かしたまま、Azure Site Recoveryで複製先のVMが起動するか訓練したい。業務ネットワークに混ぜずに確認する方法は？",
        "choices": [
          "レプリケーションの状態を読むだけ",
          "本番を復旧先に切り替えるフェールオーバー",
          "隔離ネットワークでテストフェールオーバー",
          "復旧ポイントの保持期間を延長"
        ],
        "correct": 2,
        "reasons": [
          "複製状態だけでは起動結果を確認できません。",
          "本番の切り替えは訓練の条件に合いません。",
          "本番の稼働を続けたままテスト用VMで復旧を試せます。",
          "過去に戻れる範囲を広げてもVMは起動しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/site-recovery/site-recovery-test-failover-to-azure"
      },
      {
        "number": 41,
        "category": "仮想ネットワーク",
        "prompt": "Azure DNSの公開ゾーンで、WebサイトのAレコードをAzureのパブリックIPv4アドレスリソースに関連付けます。数値を手で転記せず、同じリソースのアドレス変更にも追従させるには？",
        "choices": [
          "通常のAレコードに短いTTLを指定",
          "TXTレコードにリソースIDを記載",
          "パブリックIPを参照するエイリアスAレコード",
          "NSレコードにIPv4アドレスを記載"
        ],
        "correct": 2,
        "reasons": [
          "TTLはキャッシュの期間で、登録値を更新しません。",
          "文字列を保存してもIPv4アドレスの応答にはなりません。",
          "対応するAzureリソースを直接参照し、IPアドレスの変更を反映できます。",
          "NSはゾーンの権威DNSサーバーを指定するレコードです。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/dns/dns-alias"
      },
      {
        "category": "AzureのIDとガバナンスの管理",
        "prompt": "セルフサービスのパスワードリセットを、本社の研修グループだけで試します。必要なライセンスはあります。Microsoft Entraで機能の有効範囲をどう設定しますか？",
        "choices": [
          "「すべて」で有効にし研修参加者だけに案内",
          "「選択済み」で研修グループを指定",
          "「なし」で研修グループに手順書を共有",
          "全社員に有効化し登録画面の色を変更"
        ],
        "reasons": [
          "案内先を絞っても有効範囲は全員です。",
          "選んだグループに限定して試行できます。",
          "手順書を共有しても機能は有効になりません。",
          "画面の外観では利用者を限定できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/entra/identity/authentication/tutorial-enable-sspr",
        "correct": 1,
        "number": 42
      },
      {
        "category": "AzureのIDとガバナンスの管理",
        "prompt": "昨日、社内のクラウド専用ユーザーを誤って削除しました。削除済みユーザーの一覧に残っています。以前のアカウントをそのまま戻す方法は？",
        "choices": [
          "以前の所属グループだけを再作成",
          "同じ表示名で別のユーザーを新規作成",
          "同じメールアドレスのゲストを招待",
          "削除済みユーザーから復元する"
        ],
        "reasons": [
          "所属先を用意しても本人のアカウントは戻りません。",
          "表示名が同じでも別のオブジェクトになります。",
          "外部ユーザーの招待は元の社内アカウントの復元になりません。",
          "完全削除前の保持期間中は元のユーザーを復元できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/entra/fundamentals/users-restore",
        "correct": 3,
        "number": 43
      },
      {
        "category": "AzureのIDとガバナンスの管理",
        "prompt": "ある担当者がVMの設定を変更できる理由を調べます。本人への直接割り当てと、グループや上位スコープから得たAzureロールを一緒に確認するには？",
        "choices": [
          "VMのアクセス制御（IAM）で本人のアクセスを確認",
          "VMのメトリックを確認",
          "本人のサインイン時刻だけを確認",
          "VMのタグを確認"
        ],
        "reasons": [
          "対象のVMで有効なロールと割り当て元を調べられます。",
          "負荷状況から付与された権限は分かりません。",
          "認証した時刻と操作できる範囲は別です。",
          "分類情報はロールの割り当てを示しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/role-based-access-control/check-access",
        "correct": 0,
        "number": 44
      },
      {
        "category": "AzureのIDとガバナンスの管理",
        "prompt": "新しく作るリソースに部門タグがなければ自動で補います。対応するタグに値を設定するAzure Policyの効果は？",
        "choices": [
          "Audit",
          "Modify",
          "Deny",
          "Disabled"
        ],
        "reasons": [
          "不適合を記録しますがタグは補いません。",
          "条件に合う作成要求でタグを追加・変更できます。",
          "作成を拒否するため値を補って作成する要件とは違います。",
          "規則が評価されません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/governance/policy/concepts/effect-modify",
        "correct": 1,
        "number": 45
      },
      {
        "category": "AzureのIDとガバナンスの管理",
        "prompt": "グループ内の一つのVMに削除防止ロックがあります。ほかの資源にはロックがありません。グループ全体を一括削除する要求の結果は？",
        "choices": [
          "グループ全体の削除が失敗する",
          "VMだけが残り他の資源は削除される",
          "VMが別のグループに自動移動する",
          "グループ単位なら全資源が削除される"
        ],
        "reasons": [
          "配下の一つでも削除がロックされているとグループ削除は失敗し、他の資源も残ります。",
          "一括削除はロック対象だけを飛ばして進みません。",
          "ロックに移動先を決める機能はありません。",
          "親を削除する場合も子のロックが効きます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources",
        "correct": 0,
        "number": 46
      },
      {
        "category": "ストレージ",
        "prompt": "既存システムがストレージのアクセスキーを使っています。管理者が定期更新するとき、二つのキーが用意されている利点は？",
        "choices": [
          "二つが別々のリージョンを担当する",
          "片方だけが読み取り専用になる",
          "片方を利用中でも、もう片方を更新して順次切り替えられる",
          "二つのキーを連結して初めて利用できる"
        ],
        "reasons": [
          "リージョンごとにキーが分かれているわけではありません。",
          "二つのキーに読み書きの役割分担はありません。",
          "利用先を確認し、一方を有効に保って段階的に更新できます。",
          "個々のキーが独立して使えます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/storage/common/storage-account-keys-manage",
        "correct": 2,
        "number": 47
      },
      {
        "category": "ストレージ",
        "prompt": "バージョン管理を使っていないストレージで、コンテナーを残したまま写真Blobを一つ削除しました。Blobの論理削除は有効で保持期間内です。何を復元しますか？",
        "choices": [
          "ストレージのネットワーク規則",
          "削除済みコンテナー",
          "アカウントの以前のアクセスキー",
          "論理削除された対象Blob"
        ],
        "reasons": [
          "通信の許可範囲は保存されたデータの状態とは別です。",
          "コンテナー自体は削除されていません。",
          "認証情報を戻しても削除された内容は復元されません。",
          "Blob単位で削除を取り消せる条件がそろっています。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/storage/blobs/soft-delete-blob-overview",
        "correct": 3,
        "number": 48
      },
      {
        "category": "ストレージ",
        "prompt": "作業フォルダーの更新分をAzCopyでBlobへ同期します。コピー元にない過去の資料もコピー先に残す場合、削除の方針は？",
        "choices": [
          "コピー先だけにあるファイルの削除を無効にする",
          "コピー先だけにあるファイルを常に削除する",
          "同期の向きを逆にする",
          "最初にコピー先を空にする"
        ],
        "reasons": [
          "更新を反映しながらコピー先独自の資料を維持できます。",
          "過去の資料も削除対象になります。",
          "作業フォルダーからクラウドへ更新を送れません。",
          "コピー元にない資料を失います。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/storage/common/storage-use-azcopy-blobs-synchronize",
        "correct": 0,
        "number": 49
      },
      {
        "category": "コンピューティング",
        "prompt": "Bicepで部門の配列を受け取り、各部門に同じ構成のストレージアカウントを一つずつ作ります。部門が増えても宣言を複製せずに済む方法は？",
        "choices": [
          "既存リソースを一つ参照する",
          "配列を出力するだけにする",
          "配列を反復するfor式でリソースを宣言",
          "デプロイ対象のスコープだけを変える"
        ],
        "reasons": [
          "参照だけでは新しい部門に対応できません。",
          "出力だけではリソースが作られません。",
          "要素ごとに異なる一意のアカウント名を組み立てて作成できます。",
          "配置先を変えても個数は増えません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/loops",
        "correct": 2,
        "number": 50
      },
      {
        "category": "コンピューティング",
        "prompt": "App Serviceにwww.shop.exampleを割り当てます。所有権の確認は別途行い、既定のホスト名を参照して公開IPの変更に追従したい。wwwに作るDNSレコードは？",
        "choices": [
          "現在のIPv4アドレスを直接書いたA",
          "既定のホスト名を指すCNAME",
          "確認用の値を入れたTXTだけ",
          "メール配送用のMX"
        ],
        "reasons": [
          "直接書いた値は古いまま残ります。",
          "別のホスト名を参照するため、その接続先IPが変わっても追従できます。",
          "所有権の確認とWebアクセスの転送先指定は別です。",
          "メールサーバーを指定するレコードです。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/app-service/app-service-web-tutorial-custom-domain",
        "correct": 1,
        "number": 51
      },
      {
        "category": "コンピューティング",
        "prompt": "Container Registryの同じタグが次のリリースで更新される予定です。検証時と同一のイメージを後から厳密に指定するには、何を記録しますか？",
        "choices": [
          "リポジトリの作成日",
          "レジストリのホスト名だけ",
          "更新されるタグだけ",
          "リポジトリとマニフェストのダイジェスト"
        ],
        "reasons": [
          "作成日は個別の版を識別しません。",
          "同じレジストリに複数のイメージが存在します。",
          "タグが移ると別の版を指すことがあります。",
          "内容に対応するダイジェストで保存済みの特定版を参照できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/container-registry/container-registry-concepts",
        "correct": 3,
        "number": 52
      },
      {
        "category": "コンピューティング",
        "prompt": "Windows VMのデータディスクを128 GiBから256 GiBに拡張しました。Windowsのディスク管理では既存ボリューム直後に128 GiBが未割り当てです。既存ドライブで使える容量を増やすには？",
        "choices": [
          "既存ドライブの文字を変更する",
          "未割り当て領域に別のドライブを作る",
          "既存ボリュームを未割り当て領域まで拡張する",
          "仮想マシンのメモリを増やす"
        ],
        "reasons": [
          "識別用の文字を変えても容量は増えません。",
          "別の領域として利用できても既存ドライブの容量は変わりません。",
          "仮想ディスクの拡張後にゲストOS側でも領域を取り込みます。",
          "RAMはファイル用のディスク容量とは別です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/virtual-machines/windows/expand-os-disk",
        "correct": 2,
        "number": 53
      },
      {
        "category": "仮想ネットワーク",
        "prompt": "Azure DNSでwww.exampleの同じホスト名にIPv4アドレスを二つ登録します。同じDNSゾーン内での管理単位は？",
        "choices": [
          "CNAMEにIPv4アドレスを二つ",
          "同じ名前のAレコードセットを二つ",
          "AレコードとAAAAレコードに一つずつ",
          "一つのAレコードセットに二つの値"
        ],
        "reasons": [
          "CNAMEの参照先はホスト名です。",
          "同じ名前と種類では別セットに分けません。",
          "AAAAはIPv6用です。",
          "同じドメイン名と種類の値は一つのセットで管理します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/dns/dns-zones-records",
        "correct": 3,
        "number": 54
      },
      {
        "category": "仮想ネットワーク",
        "prompt": "Azure Load Balancerで同じ送信元IPから同じ宛先IPへの接続を、送信元ポートやプロトコルが変わっても同じ正常なバックエンドに寄せたい。構成は固定です。選ぶ分散方式は？",
        "choices": [
          "プロトコルを含む3タプル",
          "送信元IPと宛先IPの2タプル",
          "ポートを含む既定の5タプル",
          "正常性プローブの間隔を短縮"
        ],
        "reasons": [
          "プロトコルが変わると判定材料も変わります。",
          "二つのIPだけで振り分けるためポートとプロトコルの変更に左右されません。",
          "新しい接続のポート番号も判定に使われます。",
          "正常性の確認頻度と接続の振り分け方法は別です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-distribution-mode",
        "correct": 1,
        "number": 55
      },
      {
        "category": "仮想ネットワーク",
        "prompt": "既存のAzure Storageの公開エンドポイントを使い続け、許可する仮想ネットワークのサブネットをストレージ側で指定します。専用のプライベートIPは追加しません。組み合わせは？",
        "choices": [
          "ストレージのサービスエンドポイントと仮想ネットワーク規則",
          "プライベートエンドポイントだけ",
          "プライベートDNSゾーンだけ",
          "サブネットのアドレス範囲を拡大するだけ"
        ],
        "reasons": [
          "サブネットの識別情報を使ってサービス側で許可範囲を指定できます。",
          "専用のプライベートIPを使う構成になります。",
          "名前解決の設定だけでは対象サブネットを許可できません。",
          "利用可能なIPが増えてもストレージ側の規則は変わりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-service-endpoints-configure",
        "correct": 0,
        "number": 56
      },
      {
        "category": "監視と保守",
        "prompt": "Azure Monitorで記録済みの1分ごとのCPU使用率が順に10、10、95、10、10％でした。5分を一つの点で表し、短い急上昇が95％まで達したことを残す集計は？",
        "choices": [
          "サンプル数",
          "平均値",
          "最小値",
          "最大値"
        ],
        "reasons": [
          "記録数の5を表し、負荷の大きさは分かりません。",
          "5点の平均は27％で、ピークが見えにくくなります。",
          "最も低い10％になります。",
          "区間内で最も高い95％を表示します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-monitor/essentials/metrics-aggregation-explained",
        "correct": 3,
        "number": 57
      },
      {
        "category": "監視と保守",
        "prompt": "Azure Monitor Logsで昨日の処理記録を集計します。成功が80行、失敗が20行あり、1行が1回の処理です。失敗回数をサーバー別に求める順序は？",
        "choices": [
          "全行をサーバー別に数えるだけ",
          "失敗行に絞り、サーバー別に行数を集計",
          "失敗行に絞り、全体の行数だけ集計",
          "失敗行を時刻順に並べ先頭の1行だけ取得"
        ],
        "reasons": [
          "成功も含む100件の内訳になります。",
          "対象を絞ってからサーバー単位で数えると合計20件の内訳が分かります。",
          "20件という総数しか分かりません。",
          "先頭の記録だけでは回数を求められません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-monitor/logs/get-started-queries",
        "correct": 1,
        "number": 58
      },
      {
        "category": "監視と保守",
        "prompt": "バックアップ済みの対応Windows VMで、昨日の報告書だけを取り出したい。今朝のほかのファイルは維持し、新しいVMも作りません。Azure Backupで選ぶ操作は？",
        "choices": [
          "復元ポイントからのファイル回復",
          "既存VMのディスク置換",
          "復元ポイントから別VMを新規作成",
          "バックアップポリシーの変更"
        ],
        "reasons": [
          "復元ポイント内のファイルを参照し、必要なものだけコピーできます。",
          "ほかのファイルも昨日の状態に戻り得ます。",
          "ファイルは取得できても新規VMを作らない条件に反します。",
          "将来の取得条件を変えても目的のファイルは戻りません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-restore-files-from-vm",
        "correct": 0,
        "number": 59
      },
      {
        "category": "監視と保守",
        "prompt": "昨夜のAzure VMバックアップが予定どおり実行されたか、開始時刻と最終状態を確認します。どの記録を最初に見ますか？",
        "choices": [
          "VMのCPU使用率",
          "バックアップポリシーの予定時刻",
          "対象期間のバックアップジョブ",
          "コンテナーの冗長化設定"
        ],
        "reasons": [
          "負荷の変動だけではバックアップ結果を判定できません。",
          "予定があっても完了した証拠にはなりません。",
          "実行ごとの開始時刻や成功・失敗などの状態を確認できます。",
          "保存データの複製方式と個々の処理結果は別です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-monitoring-built-in-monitor",
        "correct": 2,
        "number": 60
      },
      {
        "number": 61,
        "category": "ストレージ",
        "prompt": "Azure Blob Storageでコンテナーの論理削除を有効にしています。削除した帳票用コンテナーは保持期間内ですが、同じストレージアカウントに同名の新しいコンテナーが作られました。復元前に確認すべき制約は？",
        "choices": [
          "元の名前が使われている間は復元できない",
          "新しいコンテナーに自動で統合される",
          "復元時に任意の別名を指定できる",
          "保持期間の終了後に復元できる"
        ],
        "correct": 0,
        "reasons": [
          "復元先は元の名前に限られます。新しいデータの保全を確認し、名前の競合を解消する必要があります。",
          "別のコンテナーへの自動統合は行われません。",
          "復元時に別名を指定することはできません。",
          "復元できるのは保持期間内です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/storage/blobs/soft-delete-container-overview"
      },
      {
        "number": 62,
        "category": "ストレージ",
        "prompt": "Azure FilesのSMB共有をIDベースで利用しています。利用者には共有レベルで読み取りを許可しましたが、特定フォルダーの読み取りができません。ネットワークと認証が正常な場合、次に確認するのは？",
        "choices": [
          "共有名の文字数",
          "ストレージの冗長性",
          "対象フォルダーのWindows ACL",
          "バックアップの頻度"
        ],
        "correct": 2,
        "reasons": [
          "同じ共有内の特定フォルダーの違いを説明できません。",
          "複製方法は利用者の権限を決めません。",
          "共有レベルとファイルやディレクトリの両方で必要な権限が求められます。",
          "復元用コピーを作る頻度は読み取り権限に影響しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/storage/files/storage-files-identity-ad-ds-assign-permissions"
      },
      {
        "number": 63,
        "category": "ストレージ",
        "prompt": "Azure Storageの保存データを暗号化し、暗号鍵の更新時期を自社で管理します。対応するストレージアカウントで選ぶ構成は？",
        "choices": [
          "Microsoft管理キーだけを使う",
          "Azure Key Vaultで管理するカスタマー管理キーを指定する",
          "保存先のリージョンだけを変更する",
          "コンテナーを追加する"
        ],
        "correct": 1,
        "reasons": [
          "鍵の更新をMicrosoftに任せる構成です。",
          "自社で鍵のライフサイクルを管理できます。",
          "保管場所を変えても鍵の管理主体は変わりません。",
          "データの分類先を増やしても鍵の更新予定は管理できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/storage/common/storage-service-encryption"
      },
      {
        "number": 64,
        "category": "ストレージ",
        "prompt": "保存先を1リージョン内に限定しながら、複数の可用性ゾーンに同期的にデータを複製したい。対応リージョンのAzure Storageでどれを選びますか？",
        "choices": [
          "LRS",
          "GRS",
          "GZRS",
          "ZRS"
        ],
        "correct": 3,
        "reasons": [
          "単一の物理的な場所で複製します。",
          "別のリージョンにも複製されます。",
          "ゾーン間に加えて別リージョンにも複製します。",
          "同一リージョンの複数ゾーンに同期複製できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy"
      },
      {
        "number": 65,
        "category": "ストレージ",
        "prompt": "大量の画像をAzCopyで転送中に処理が中断しました。元のジョブのプランファイルが残っており、アクセス権も有効です。完了済みの転送をやり直さずに済む方法は？",
        "choices": [
          "ジョブIDを指定して元のジョブを再開する",
          "プランファイルを削除してから再開する",
          "全画像を別名で再転送する",
          "ログの詳細度だけを変える"
        ],
        "correct": 0,
        "reasons": [
          "保存されたプランを使い、完了していない転送を再試行できます。",
          "再開時に必要な情報を失います。",
          "完了分も含めて重複して転送します。",
          "記録の量だけでは処理は再開されません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/storage/common/storage-use-azcopy-configure"
      },
      {
        "number": 66,
        "category": "AzureのIDとガバナンスの管理",
        "prompt": "運用チームは同じサブスクリプション内の複数のリソースグループで閲覧者です。検証用グループだけに共同作成者を追加しました。拒否やロックがない場合、役割はどう適用されますか？",
        "choices": [
          "全グループで共同作成者になる",
          "検証用でも閲覧しかできない",
          "検証用では共同作成者の操作ができ、他は閲覧のまま",
          "他グループの閲覧権限が消える"
        ],
        "correct": 2,
        "reasons": [
          "下位スコープの付与は他のグループに広がりません。",
          "閲覧者の付与が追加の許可を打ち消すことはありません。",
          "対象範囲で有効なロールの許可が合わさります。",
          "検証用への追加で別の割り当ては削除されません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/role-based-access-control/role-assignments-steps"
      },
      {
        "number": 67,
        "category": "AzureのIDとガバナンスの管理",
        "prompt": "Azure Policyで部署コードのないリソースを洗い出します。導入初期は作成を拒否せず、値も自動変更せず、非準拠として記録したい。どの効果を使いますか？",
        "choices": [
          "Deny",
          "Modify",
          "Disabled",
          "Audit"
        ],
        "correct": 3,
        "reasons": [
          "条件に合う作成要求を拒否します。",
          "対象のプロパティを変更する用途です。",
          "評価が無効になり非準拠を調べられません。",
          "要求を止めずに条件違反を記録できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/governance/policy/concepts/effect-audit"
      },
      {
        "number": 68,
        "category": "AzureのIDとガバナンスの管理",
        "prompt": "リソースグループに「費用負担部門＝営業」とタグを付けました。タグを引き継ぐポリシーはありません。配下の既存VMのタグ一覧はどうなりますか？",
        "choices": [
          "グループのタグは自動では追加されない",
          "再起動時に必ず追加される",
          "翌月初に追加される",
          "VMの全タグがグループのタグに置き換わる"
        ],
        "correct": 0,
        "reasons": [
          "タグは親から自動継承されないため別途設定が必要です。",
          "再起動はタグを複製しません。",
          "請求期間の切り替えでVMのタグは変わりません。",
          "既存のタグを一括置換する動作はありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tag-resources"
      },
      {
        "number": 69,
        "category": "AzureのIDとガバナンスの管理",
        "prompt": "ストレージアカウントを誤って削除しないよう、管理ロックのCanNotDeleteを設定しました。アプリが扱う個々のBlobの誤削除対策として、この設定だけで十分ですか？",
        "choices": [
          "十分。すべてのBlobも自動でロックされる",
          "不十分。データ操作に備えてBlobの論理削除なども検討する",
          "十分。すべてのBlobが読み取り専用になる",
          "不十分。VMを再起動すればロックが有効になる"
        ],
        "correct": 1,
        "reasons": [
          "管理ロックはデータそのものの削除保護ではありません。",
          "管理プレーンの保護とデータプレーンの復旧対策は別に設計します。",
          "読み取り専用にする機能ではありません。",
          "VMの起動状態と保護範囲は関係しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources"
      },
      {
        "number": 70,
        "category": "コンピューティング",
        "prompt": "同一の可用性セット内で複数VMを動かします。物理ラックの電源やネットワーク機器の障害が同時に及ぶ範囲を分ける概念は？",
        "choices": [
          "更新ドメイン",
          "リソースグループ",
          "管理グループ",
          "障害ドメイン"
        ],
        "correct": 3,
        "reasons": [
          "計画メンテナンス時の再起動単位です。",
          "管理上のまとまりで物理配置は決まりません。",
          "サブスクリプションをまとめる階層です。",
          "共通の電源やネットワーク機器を持つ単位を分けます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/virtual-machines/availability-set-overview"
      },
      {
        "number": 71,
        "category": "コンピューティング",
        "prompt": "VMスケールセットが現在6台で、自動スケールの最小は3台、最大は8台です。負荷増加で4台追加のルールが発動しました。ほかの制約がない場合、目標台数は？",
        "choices": [
          "8台",
          "10台",
          "6台",
          "4台"
        ],
        "correct": 0,
        "reasons": [
          "6＋4は上限を超えるため8台までです。",
          "設定上限を超えています。",
          "上限まで2台増やせます。",
          "追加数と合計台数は異なります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-autoscale-overview"
      },
      {
        "number": 72,
        "category": "コンピューティング",
        "prompt": "App Serviceで1つの処理が必要とするメモリが不足します。処理は複数インスタンスに分割できません。1台当たりのメモリを増やすには？",
        "choices": [
          "同じサイズのインスタンスを追加する",
          "アプリの表示名を変える",
          "メモリの多いプランへスケールアップする",
          "デプロイスロットを追加する"
        ],
        "correct": 2,
        "reasons": [
          "台数が増えても1台のメモリは変わりません。",
          "実行資源に影響しません。",
          "より大きなインスタンスを使うことで単一処理の余裕を増やせます。",
          "スロットの追加だけではメモリは増えません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/app-service/manage-scale-up"
      },
      {
        "number": 73,
        "category": "コンピューティング",
        "prompt": "Bicepの定義を修正しました。実際の構成を変更する前に、追加・変更されるリソースの見込みを確認する方法は？",
        "choices": [
          "すぐに本番へデプロイする",
          "What-Ifの結果を確認する",
          "ファイルの行数だけ比較する",
          "前回の請求額を確認する"
        ],
        "correct": 1,
        "reasons": [
          "適用前の確認になりません。",
          "デプロイを実行した場合の変更予測を確認できます。",
          "実際のリソースとの差は分かりません。",
          "今回の構成変更を示す情報ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/deploy-what-if"
      },
      {
        "number": 74,
        "category": "コンピューティング",
        "prompt": "Azure Container Instancesで、Webアプリとそのログ処理用コンテナーを同じホストで動かし、localhostで通信させたい。どう配置しますか？",
        "choices": [
          "別リージョンに分ける",
          "同じタグを付けて別グループにする",
          "同じイメージ名を付ける",
          "同じコンテナーグループに含める"
        ],
        "correct": 3,
        "reasons": [
          "配置先が分離します。",
          "管理用タグはネットワークを共有させません。",
          "イメージ名で実行場所は決まりません。",
          "同じグループのコンテナーはネットワークを共有しlocalhostで通信できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/container-instances/container-instances-container-groups"
      },
      {
        "number": 75,
        "category": "仮想ネットワーク",
        "prompt": "仮想マシンのネットワークインターフェイスに、社内システムから指定された使用可能なプライベートIPv4アドレスを割り当てたい。Azure側のどこで設定しますか？",
        "choices": [
          "ネットワークインターフェイスのIP構成で静的割り当てを選ぶ",
          "パブリックIPを固定する",
          "リソースグループのタグに書く",
          "DNSのTTLだけを変更する"
        ],
        "correct": 0,
        "reasons": [
          "接続先サブネットの使用可能なアドレスを指定できます。",
          "外部用アドレスを固定しても内部用は指定されません。",
          "タグはアドレスの割り当てに使われません。",
          "キャッシュ期間の変更でIP構成は変わりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/private-ip-addresses"
      },
      {
        "number": 76,
        "category": "仮想ネットワーク",
        "prompt": "社内とAzureは既にネットワーク接続済みです。社内DNSからAzure側へ問い合わせを転送し、仮想ネットワークにリンクしたプライベートDNSゾーンを解決します。Azure DNS Private Resolverのどこを転送先にしますか？",
        "choices": [
          "送信エンドポイント",
          "仮想ネットワークの表示名",
          "受信エンドポイントのIPアドレス",
          "DNSゾーンの有効期間"
        ],
        "correct": 2,
        "reasons": [
          "Azureから外部へ問い合わせを転送する方向で使います。",
          "表示名はDNSの転送先アドレスではありません。",
          "社内DNSからの問い合わせを受け付ける側です。",
          "キャッシュ期間は転送先ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/dns/dns-private-resolver-overview"
      },
      {
        "number": 77,
        "category": "仮想ネットワーク",
        "prompt": "社内アプリからAzure Blob Storageへ接続します。ストレージへの接続先として自社VNetのサブネット内に専用のプライベートIPアドレスを割り当てたい。何を作成しますか？",
        "choices": [
          "サービスエンドポイントだけ",
          "Blob用プライベートエンドポイント",
          "パブリックIPアドレス",
          "新しい請求先"
        ],
        "correct": 1,
        "reasons": [
          "サービスへの専用プライベートIPは作られません。",
          "サブネット内のプライベートIPで対象サービスへ接続できます。DNSも適切に構成します。",
          "求めているのは内部アドレスです。",
          "課金情報と接続経路は別です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview"
      },
      {
        "number": 78,
        "category": "仮想ネットワーク",
        "prompt": "1つのAzure Load Balancerで、利用者向けと取引先向けの2つの異なる公開IPアドレスを受け口にします。それぞれのIPを規則で指定するには何を複数用意しますか？",
        "choices": [
          "正常性プローブだけ",
          "バックエンドVMのタグ",
          "サブスクリプション",
          "フロントエンドIP構成"
        ],
        "correct": 3,
        "reasons": [
          "プローブはバックエンドの状態を調べます。",
          "タグでは公開IPを追加できません。",
          "負荷分散の受け口を定義するものではありません。",
          "複数のフロントエンドを設定し、それぞれを規則に関連付けます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-multiple-ip"
      },
      {
        "number": 79,
        "category": "監視と保守",
        "prompt": "Azureリソースが生成する特定カテゴリのリソースログを、既存のLog Analyticsワークスペースで今後検索できるようにしたい。転送に使う設定は？",
        "choices": [
          "予算アラート",
          "診断設定",
          "管理ロック",
          "VMのサイズ"
        ],
        "correct": 1,
        "reasons": [
          "費用の通知に使います。",
          "収集カテゴリと送信先ワークスペースを指定できます。",
          "ログを転送する機能ではありません。",
          "実行リソースの容量を変える設定です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-monitor/platform/diagnostic-settings"
      },
      {
        "number": 80,
        "category": "監視と保守",
        "prompt": "毎週の保守時間だけ、指定リソースのAzure Monitorアラートの通知を止めたい。条件の評価と発生記録は維持します。適切な方法は？",
        "choices": [
          "アラートルールを削除する",
          "監視指標の収集を中断する",
          "アラート処理ルールで時間帯を指定してアクショングループを抑制する",
          "通知先のメールアドレスを恒久的に削除する"
        ],
        "correct": 2,
        "reasons": [
          "ルール自体がなくなり評価が続きません。",
          "監視データに欠落が生じます。",
          "保守時間だけ通知動作を抑え、発生したアラートは確認できます。",
          "保守終了後も通知が戻りません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-processing-rules"
      },
      {
        "number": 81,
        "category": "ストレージ",
        "prompt": "商品画像のBlobコンテナーを誤って丸ごと削除した場合、14日間はコンテナーと中身をまとめて戻せるようにしたい。事前に何を設定する？",
        "choices": [
          "Blobのバージョン管理だけを有効にする",
          "コンテナーの論理的な削除を有効にし、保持期間を14日にする",
          "アクセス層をクールに変更する",
          "ゾーン冗長ストレージにする"
        ],
        "correct": 1,
        "reasons": [
          "個々のBlobの以前の版を管理する機能で、コンテナー自体の削除には対応しません。",
          "保持期間内なら削除時点のコンテナーとその内容を復元できます。",
          "アクセス層は保存と読み出しのコストに関わる設定です。",
          "ゾーン障害に備える複製にも削除が反映されるため、誤削除への対策は別に必要です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/storage/blobs/soft-delete-container-overview"
      },
      {
        "number": 82,
        "category": "AzureのIDとガバナンスの管理",
        "prompt": "許可リージョンと必須タグなど複数のAzure Policy定義を、共通の基準としてまとめて割り当てたい。何を作る？",
        "choices": [
          "リソースグループ",
          "管理グループ",
          "アクショングループ",
          "イニシアチブ"
        ],
        "correct": 3,
        "reasons": [
          "まとめる対象はリソースです。",
          "サブスクリプションを階層化します。",
          "通知先や自動処理をまとめます。",
          "関連する複数のポリシー定義を一つの集合として扱えます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/governance/policy/overview"
      },
      {
        "number": 83,
        "category": "AzureのIDとガバナンスの管理",
        "prompt": "タグを補うModifyポリシーを割り当てた。以前から存在する対象リソースは非準拠と判定されたままです。必要な権限を持つマネージドIDがある場合、既存分をまとめて直すには？",
        "choices": [
          "修復タスクを作成する",
          "評価だけを再実行する",
          "非準拠の一覧を出力する",
          "効果をAuditに変える"
        ],
        "correct": 0,
        "reasons": [
          "既存の非準拠リソースに対し、指定した変更を実行できます。",
          "再評価だけでは既存タグを補いません。",
          "対象の特定はできますが値は変わりません。",
          "記録が目的となり、タグを追加しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/governance/policy/how-to/remediate-resources"
      },
      {
        "number": 84,
        "category": "AzureのIDとガバナンスの管理",
        "prompt": "同じサブスクリプションに開発用と本番用のリソースグループがある。今後追加するものも含め、開発用の全リソースだけを閲覧してもらいたい。閲覧者ロールの割り当て先は？",
        "choices": [
          "サブスクリプション",
          "現在の開発用VMだけ",
          "開発用リソースグループ",
          "上位の管理グループ"
        ],
        "correct": 2,
        "reasons": [
          "本番用まで含まれます。",
          "将来のリソースやVM以外が対象外です。",
          "配下の現在と将来のリソースに権限が継承されます。",
          "他のサブスクリプションにも及び得ます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/role-based-access-control/scope-overview"
      },
      {
        "number": 85,
        "category": "AzureのIDとガバナンスの管理",
        "prompt": "運用担当者にテスト用リソースグループで各種リソースの作成と変更を任せる。Azure RBACのロール割り当てを管理する権限は不要。汎用ロールでどれが合う？",
        "choices": [
          "所有者",
          "閲覧者",
          "共同作成者",
          "ユーザーアクセス管理者"
        ],
        "correct": 2,
        "reasons": [
          "アクセス管理も許可するため広すぎます。",
          "リソースを作成できません。",
          "リソース管理を許可し、Azure RBACのロール割り当て管理は含みません。",
          "アクセス管理が主目的で、求める業務と逆です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles"
      },
      {
        "number": 86,
        "category": "AzureのIDとガバナンスの管理",
        "prompt": "会社が許可したリージョン以外では、新規リソース作成を要求時点で止めたい。Azure Policyのどの効果を使う？",
        "choices": [
          "Deny",
          "Audit",
          "Disabled",
          "Append"
        ],
        "correct": 0,
        "reasons": [
          "条件に合致した作成要求を拒否します。",
          "違反を記録しますが作成を阻止しません。",
          "そのポリシーの評価を無効にします。",
          "要求に項目を追加する用途で、許可地域を判定して拒否する専用の効果ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/governance/policy/overview"
      },
      {
        "number": 87,
        "category": "ストレージ",
        "prompt": "月に数回しか読まない報告書を半年間保存する。読み出しは即時で、ホットより保管料を抑えたい。標準のブロックBlobで選ぶ層は？",
        "choices": [
          "アーカイブ",
          "クール",
          "ホット",
          "PremiumのページBlob"
        ],
        "correct": 1,
        "reasons": [
          "読み出す前にオンライン層への復元が必要です。",
          "アクセス頻度が低くてもオンラインで読み出せます。",
          "頻繁な読み書きを想定し、保管料削減の条件に合いません。",
          "対象のブロックBlobのアクセス層ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview"
      },
      {
        "number": 88,
        "category": "ストレージ",
        "prompt": "社内の承認済みサービスが、特定のBlobを短時間だけ読めるSASを発行する。アカウントキーを使わず、Microsoft Entraの資格情報を基に署名したい。どの方式？",
        "choices": [
          "アカウントSAS",
          "サービスSAS",
          "格納されているアクセスポリシーだけ",
          "ユーザー委任SAS"
        ],
        "correct": 3,
        "reasons": [
          "ストレージアカウントキーで署名します。",
          "サービスSASの署名にはアカウントキーを使います。",
          "アクセス条件を管理しますが、署名用の資格情報ではありません。",
          "Entraで取得するユーザー委任キーで署名します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/storage/blobs/storage-blob-user-delegation-sas-create-cli"
      },
      {
        "number": 89,
        "category": "ストレージ",
        "prompt": "別リージョンに非同期複製し、通常時にもセカンダリから読みたい。プライマリ側は単一データセンター内でのローカル冗長とする。該当する構成は？",
        "choices": [
          "RA-GRS",
          "GRS",
          "RA-GZRS",
          "LRS"
        ],
        "correct": 0,
        "reasons": [
          "ローカル冗長のプライマリと読み取り可能な別リージョンを組み合わせます。",
          "通常時のセカンダリ読み取りがありません。",
          "プライマリは複数のゾーンに分散します。",
          "別リージョンへの複製がありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy"
      },
      {
        "number": 90,
        "category": "コンピューティング",
        "prompt": "同じBicepファイルを検証と本番で使い、VMのサイズだけをデプロイ時に外から渡したい。サイズの受け口にする宣言は？",
        "choices": [
          "var",
          "param",
          "output",
          "resource"
        ],
        "correct": 1,
        "reasons": [
          "テンプレート内の式から値を決めます。",
          "デプロイ時の入力値を定義します。",
          "デプロイの結果を返します。",
          "作成するリソースなどを表します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/parameters"
      },
      {
        "number": 91,
        "category": "コンピューティング",
        "prompt": "Bicepで作ったストレージアカウントの公開エンドポイントを、デプロイ結果から別の担当者が確認できるようにしたい。秘密情報は含めない。使う宣言は？",
        "choices": [
          "param",
          "var",
          "targetScope",
          "output"
        ],
        "correct": 3,
        "reasons": [
          "呼び出し側から受け取る値です。",
          "テンプレート内の変数だけでは結果に公開されません。",
          "デプロイ先の範囲を指定します。",
          "作成結果から取得した値をデプロイの出力にできます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/outputs"
      },
      {
        "number": 92,
        "category": "コンピューティング",
        "prompt": "可用性セット内のVMを、計画メンテナンスで同時に再起動されない単位に分ける仕組みは？",
        "choices": [
          "障害ドメイン",
          "リソースグループ",
          "更新ドメイン",
          "近接配置グループ"
        ],
        "correct": 2,
        "reasons": [
          "電源やネットワーク機器を共有する物理的な障害範囲です。",
          "管理上の分類で再起動の順序を決めません。",
          "計画メンテナンス時に一緒に更新される単位です。",
          "物理的な距離を近づけるための指定です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/virtual-machines/availability-set-overview"
      },
      {
        "number": 93,
        "category": "コンピューティング",
        "prompt": "Azure Container Appsの稼働中のリビジョンで、夜間に要求がなくてもレプリカを最低2個維持したい。どの設定を2にする？",
        "choices": [
          "最大レプリカ数",
          "同時HTTP要求数のしきい値",
          "リビジョンの保存数",
          "最小レプリカ数"
        ],
        "correct": 3,
        "reasons": [
          "増えるときの上限だけを制限します。",
          "負荷に応じて増減する基準で、最低数を保証しません。",
          "過去の版の保持と稼働レプリカ数は別です。",
          "負荷が下がっても自動スケールでこの数を下回らないようにします。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/container-apps/scale-app"
      },
      {
        "number": 94,
        "category": "コンピューティング",
        "prompt": "専用のApp Serviceプランで、VMの性能は変えずにインスタンスを2台から4台に増やす。この変更の呼び方は？",
        "choices": [
          "スケールアップ",
          "スケールイン",
          "スケールアウト",
          "スロットの交換"
        ],
        "correct": 2,
        "reasons": [
          "1台あたりの性能を上げます。",
          "台数を減らします。",
          "同じ処理を担うインスタンスの数を増やします。",
          "アプリの公開版を入れ替えます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/app-service/overview-hosting-plans"
      },
      {
        "number": 95,
        "category": "仮想ネットワーク",
        "prompt": "Azureの通常のIPv4サブネットを/27で作成した。Azureの予約分以外は未使用です。リソースに割り当て可能なIPアドレスは最大いくつ？",
        "choices": [
          "32個",
          "27個",
          "30個",
          "28個"
        ],
        "correct": 1,
        "reasons": [
          "予約分を含んだ総数です。",
          "全32個から先頭4個と末尾1個を除きます。",
          "先頭と末尾だけを除いた数で、Azureの予約分が不足します。",
          "先頭4個に加え末尾の1個も予約されます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-faq"
      },
      {
        "number": 96,
        "category": "仮想ネットワーク",
        "prompt": "Azure DNSの同じAレコードセットに2個のIPv4アドレスがある。片方だけTTLを短くできる？",
        "choices": [
          "できない。TTLはレコードセット単位",
          "できる。各IPに秒数を設定する",
          "できる。登録順を変更する",
          "できない。ゾーン全体が必ず同じTTL"
        ],
        "correct": 0,
        "reasons": [
          "同じセットの全レコードは共通のTTLを使います。",
          "個別の値にTTLは指定しません。",
          "並び順ではキャッシュ期間は変わりません。",
          "別のレコードセットでは個別に設定できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/dns/dns-zones-records"
      },
      {
        "number": 97,
        "category": "仮想ネットワーク",
        "prompt": "Azure DNSのゾーンがaobane.exampleで、wwwなどの接頭辞を付けずaobane.example自体のAレコードを登録する。相対名で頂点を表す記号は？",
        "choices": [
          "www",
          "*",
          "@",
          "aobane"
        ],
        "correct": 2,
        "reasons": [
          "www.aobane.exampleを表します。",
          "ワイルドカードであり、頂点そのものではありません。",
          "ゾーンの頂点を表します。",
          "相対名ではaobane.aobane.exampleになります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/dns/dns-zones-records"
      },
      {
        "number": 98,
        "category": "監視と保守",
        "prompt": "Azure VMのサイズ変更が行われた時刻と、変更要求を送ったアカウントを翌日に調べたい。最初に確認する記録は？",
        "choices": [
          "CPU使用率",
          "Azureアクティビティログ",
          "ゲストOSのアプリケーションログ",
          "バックアップの復元ポイント"
        ],
        "correct": 1,
        "reasons": [
          "負荷の推移から操作したアカウントは特定できません。",
          "管理操作の時刻や呼び出し元を調べられます。",
          "Azure管理操作の記録先とは異なります。",
          "以前の状態を復元するためのものです。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-monitor/platform/activity-log"
      },
      {
        "number": 99,
        "category": "監視と保守",
        "prompt": "選択したAzureサービスとリージョンで、自社のサブスクリプションに影響する計画メンテナンスの通知を受けたい。どのアラートが適切？",
        "choices": [
          "Service Healthアラート",
          "Resource Healthアラート",
          "CPU使用率アラート",
          "予算アラート"
        ],
        "correct": 0,
        "reasons": [
          "利用中のサービスに関係する計画メンテナンスなどを通知できます。",
          "個別リソースの正常性の変化が対象です。",
          "負荷の変化だけでは予定を把握できません。",
          "費用に関する通知です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-types"
      },
      {
        "number": 100,
        "category": "監視と保守",
        "prompt": "管理操作の確認会が半年ごとにある。エクスポート未設定のAzureアクティビティログを標準のまま使うと、半年前の操作を調べられる？",
        "choices": [
          "既定で1年間残る",
          "対象のVMが残っていれば無期限に読める",
          "確認会当日に転送を始めれば過去半年分が戻る",
          "標準保持は90日なので、事前に長期保存先へエクスポートする"
        ],
        "correct": 3,
        "reasons": [
          "標準の保持期間は1年より短くなっています。",
          "リソースの存続期間とログの保持期間は別です。",
          "標準期間を過ぎて削除された記録は転送で戻りません。",
          "半年分を残すには標準期間を超える保存が必要です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/azure-monitor/platform/activity-log"
      }
    ]
  }
};
