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
      }
    ]
  }
};
