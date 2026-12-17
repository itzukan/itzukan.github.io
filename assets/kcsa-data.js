window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "クラウドネイティブセキュリティの概要",
        "prompt": "通販サービスの基盤を点検する。ノードを更新した後も、アプリの依存ライブラリを点検する理由はどれか。",
        "choices": [
          "ノード更新で依存版も必ず変わる",
          "通信の暗号化で依存版が分かる",
          "Pod数が依存版を決める",
          "基盤とアプリでは保護する層が異なる"
        ],
        "correct": 3,
        "reasons": [
          "イメージ内の依存版は別管理だ。",
          "通信保護は版管理を行わない。",
          "稼働数と依存版は別だ。",
          "各層に固有の管理対象がある。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/cloud-native-security/"
      },
      {
        "number": 2,
        "category": "クラウドネイティブセキュリティの概要",
        "prompt": "配布経路で通信を暗号化した。さらに、届いたソフトウェアが承認した提供元のものか確かめたい。何を確認するか。",
        "choices": [
          "署名と信頼する発行元の対応",
          "ダウンロード時間",
          "圧縮後の容量",
          "配備先の台数"
        ],
        "correct": 0,
        "reasons": [
          "配布物と信頼する提供元を結び付けられる。",
          "配布元の証明にはならない。",
          "同じ容量の別の内容もある。",
          "稼働規模しか示さない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/cloud-native-security/"
      },
      {
        "number": 3,
        "category": "クラウドネイティブセキュリティの概要",
        "prompt": "開発から運用まで継続してイメージを点検する。ビルド時に検査済みでも定期的な再評価が必要な理由はどれか。",
        "choices": [
          "再評価で必ず更新される",
          "稼働時間で内容が必ず変わる",
          "後から新しい注意情報が公表される",
          "検査で可用性が保証される"
        ],
        "correct": 2,
        "reasons": [
          "検査と修正は別工程だ。",
          "経過時間だけでイメージは変わらない。",
          "同じ内容でも評価の前提が変わり得る。",
          "停止への備えは別に必要だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/security-checklist/"
      },
      {
        "number": 4,
        "category": "クラスタ構成要素の保護",
        "prompt": "チームが送った構成変更の要求を受ける、コントロールプレーンの入口の通信を保護したい。対象はどれか。",
        "choices": [
          "スケジューラー",
          "APIサーバー",
          "etcd",
          "kubelet"
        ],
        "correct": 1,
        "reasons": [
          "Podの配置先を選ぶ。",
          "Kubernetes APIの窓口だ。",
          "クラスタの状態を保存する。",
          "各ノードでPodの稼働を管理する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/overview/components/"
      },
      {
        "number": 5,
        "category": "クラスタ構成要素の保護",
        "prompt": "Secretを含むクラスタの状態を保存するデータストアを暗号化の点検対象にしたい。該当するものはどれか。",
        "choices": [
          "CoreDNS",
          "etcd",
          "スケジューラー",
          "コンテナレジストリ"
        ],
        "correct": 1,
        "reasons": [
          "名前解決を担う。",
          "APIサーバーの背後で状態を保存する。",
          "配置を判断する。",
          "イメージを保管する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/configuration/secret/"
      },
      {
        "number": 6,
        "category": "クラスタ構成要素の保護",
        "prompt": "各ノードでPodの仕様どおりにコンテナが稼働するよう管理するエージェントのセキュリティ更新担当を決める。対象はどれか。",
        "choices": [
          "etcd",
          "APIサーバー",
          "kubelet",
          "スケジューラー"
        ],
        "correct": 2,
        "reasons": [
          "状態の保存を担当する。",
          "APIへの要求を受ける。",
          "ノードごとに動くエージェントだ。",
          "配置先を選択する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/overview/components/"
      },
      {
        "number": 7,
        "category": "クラスタ構成要素の保護",
        "prompt": "クラスタの構成変更について、誰がいつAPIに要求したかを調べられる記録を整備する。どれを選ぶか。",
        "choices": [
          "Kubernetesの監査ログ",
          "CPU使用率のグラフ",
          "Podの希望数",
          "イメージの一覧"
        ],
        "correct": 0,
        "reasons": [
          "要求者や操作を時系列で追える。",
          "実行主体は識別できない。",
          "構成の値だけだ。",
          "要求者や時刻を示さない。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/"
      },
      {
        "number": 8,
        "category": "クラスタ構成要素の保護",
        "prompt": "機密データ用Podの配置制約を審査する。指定した制約を考慮してノードを選ぶ機能はどれか。",
        "choices": [
          "kubelet",
          "etcd",
          "CoreDNS",
          "スケジューラー"
        ],
        "correct": 3,
        "reasons": [
          "割り当て後のノードで働く。",
          "状態を保存する。",
          "名前を解決する。",
          "条件を満たす配置先を選択する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/overview/components/"
      },
      {
        "number": 9,
        "category": "Kubernetesセキュリティの基礎",
        "prompt": "経理チームは自分の名前空間でPod一覧だけを確認する。最小権限に合う付与はどれか。",
        "choices": [
          "全名前空間でPodの一覧取得",
          "経理でPodの更新も許可",
          "経理の名前空間でPodの一覧取得のみ",
          "経理で全種類の一覧取得"
        ],
        "correct": 2,
        "reasons": [
          "範囲が広すぎる。",
          "変更権限は不要だ。",
          "対象と操作を業務に限定できる。",
          "Pod以外の情報は不要だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/rbac-good-practices/"
      },
      {
        "number": 10,
        "category": "Kubernetesセキュリティの基礎",
        "prompt": "夜間集計のPodに、社員の個人アカウントとは別の実行主体を割り当てたい。何を使うか。",
        "choices": [
          "専用のServiceAccount",
          "ConfigMap",
          "Service",
          "Namespace"
        ],
        "correct": 0,
        "reasons": [
          "ワークロード用の識別情報を持たせられる。",
          "設定値を保持する。",
          "通信先を提供する。",
          "管理範囲を分ける。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/service-accounts/"
      },
      {
        "number": 11,
        "category": "Kubernetesセキュリティの基礎",
        "prompt": "Pod Security Standardsの3段階のうち、一般的な強化策を最も厳しく求める水準はどれか。",
        "choices": [
          "Baseline",
          "Privileged",
          "Audit",
          "Restricted"
        ],
        "correct": 3,
        "reasons": [
          "基本的な制約を設ける水準だ。",
          "最も制約の少ない水準だ。",
          "適用方法であり水準ではない。",
          "強い制限を設けた水準だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/pod-security-standards/"
      },
      {
        "number": 12,
        "category": "Kubernetesセキュリティの基礎",
        "prompt": "注文用Podへの通信を送信元Podとポートで制限したい。対応するネットワーク実装があるとき、何を定義するか。",
        "choices": [
          "ResourceQuota",
          "NetworkPolicy",
          "RoleBinding",
          "ConfigMap"
        ],
        "correct": 1,
        "reasons": [
          "資源の利用上限を決める。",
          "通信相手とポートを指定できる。",
          "API権限を主体に結び付ける。",
          "設定データを格納する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/network-policies/"
      },
      {
        "number": 13,
        "category": "Kubernetesの脅威モデル",
        "prompt": "脅威モデルの作成で、決済連携用の認証情報がどこまで渡るかを整理する。最初に作ると役立つ資料はどれか。",
        "choices": [
          "秘密情報と利用するコンテナの対応表",
          "ノードの価格表",
          "画面の配色表",
          "月次の注文件数"
        ],
        "correct": 0,
        "reasons": [
          "守る対象と必要な利用先が分かる。",
          "費用から利用先は分からない。",
          "情報の流れを示さない。",
          "利用する主体を特定できない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/secrets-good-practices/"
      },
      {
        "number": 14,
        "category": "Kubernetesの脅威モデル",
        "prompt": "将来リソースの種類が増えたとき、読み取り権限が意図せず広がることを防ぎたい。どの設計が合うか。",
        "choices": [
          "全種類を一括指定する",
          "ロール名だけを細かくする",
          "担当者ごとに同じ全権限を複製する",
          "許可する種類を明示する"
        ],
        "correct": 3,
        "reasons": [
          "将来の種類も含み得る。",
          "名前だけでは許可範囲は変わらない。",
          "複製しても範囲は狭くならない。",
          "新しい種類は必要性を審査して追加できる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/rbac-good-practices/"
      },
      {
        "number": 15,
        "category": "Kubernetesの脅威モデル",
        "prompt": "申請記録と実際の構成が一致しない。変更経緯を調べる初動として適切なものはどれか。",
        "choices": [
          "現在のPod数だけで担当者を決める",
          "該当時間帯の監査記録を保全し申請と照合する",
          "負荷グラフだけで変更理由を確定する",
          "最新の構成だけで承認済みと判断する"
        ],
        "correct": 1,
        "reasons": [
          "数から個人は特定できない。",
          "操作主体や時刻を比較できる。",
          "操作の根拠が不足する。",
          "承認の有無は照合が必要だ。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/"
      },
      {
        "number": 16,
        "category": "プラットフォームの保護",
        "prompt": "検証済みのイメージと同じ内容を本番でも使いたい。タグの付け替えに左右されない指定はどれか。",
        "choices": [
          "latestタグ",
          "リポジトリ名だけ",
          "承認済みのダイジェスト",
          "Podの名前"
        ],
        "correct": 2,
        "reasons": [
          "参照先が変わり得る。",
          "具体的な内容を固定できない。",
          "内容に基づく識別子で固定できる。",
          "イメージの中身を識別しない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/security-checklist/"
      },
      {
        "number": 17,
        "category": "プラットフォームの保護",
        "prompt": "NetworkPolicyの定義が保存できた。実際に通信制御を担う基盤側で確認すべき点はどれか。",
        "choices": [
          "レジストリの容量",
          "監査ログの保存期間",
          "ネットワークプラグインの対応状況",
          "画面の表示言語"
        ],
        "correct": 2,
        "reasons": [
          "通信規則を実施する機能ではない。",
          "記録の保持と制御は別だ。",
          "制御の実施には対応する実装が要る。",
          "通信制御に影響しない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/network-policies/"
      },
      {
        "number": 18,
        "category": "プラットフォームの保護",
        "prompt": "一つのPod内で認証情報を必要とするのは送信担当のコンテナだけだ。どの渡し方が適切か。",
        "choices": [
          "全コンテナに一律で配る",
          "共通のイメージに含める",
          "共有の案内文に記載する",
          "送信担当だけにSecretをマウントする"
        ],
        "correct": 3,
        "reasons": [
          "不要な利用先が増える。",
          "利用先ごとの分離が難しくなる。",
          "秘密情報の保護に適さない。",
          "利用先を必要な範囲に絞れる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/secrets-good-practices/"
      },
      {
        "number": 19,
        "category": "コンプライアンスとセキュリティフレームワーク",
        "prompt": "社内基準で要求者と操作を記録し、要求本文と応答本文は残さない。どの監査レベルが合うか。",
        "choices": [
          "Metadata",
          "None",
          "Request",
          "RequestResponse"
        ],
        "correct": 0,
        "reasons": [
          "主体や操作を記録し本文を含めない。",
          "必要な記録も残らない。",
          "要求本文も記録する。",
          "要求と応答の本文を記録する。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/"
      },
      {
        "number": 20,
        "category": "コンプライアンスとセキュリティフレームワーク",
        "prompt": "四半期ごとの権限棚卸しで、異動後も旧部署の権限が残っていないか確かめたい。どの証跡が最も直接的か。",
        "choices": [
          "研修の出席者一覧",
          "現担当者一覧とロールの割り当ての照合記録",
          "機器の購入履歴",
          "ポリシーの総数だけ"
        ],
        "correct": 1,
        "reasons": [
          "実際の付与状況は分からない。",
          "現業務と付与済み権限の差を示せる。",
          "APIの許可範囲を示さない。",
          "誰に付与されたか分からない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/rbac-good-practices/"
      },
      {
        "number": 21,
        "category": "クラウドネイティブセキュリティの概要",
        "prompt": "新しい外部サービスを採用する設計会議で、信頼の前提が変わる場所を明確にしたい。何を図に書き込むか。",
        "choices": [
          "サーバーの購入価格",
          "管理主体の境界とそこを通る情報",
          "画面の表示順",
          "担当者の勤務日"
        ],
        "correct": 1,
        "reasons": [
          "費用は信頼境界を示さない。",
          "どこで信頼の前提を見直すか分かる。",
          "利用者の操作順だけでは管理主体が分からない。",
          "勤務表は情報経路を示さない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/cloud-native-security/"
      },
      {
        "number": 22,
        "category": "クラウドネイティブセキュリティの概要",
        "prompt": "依存部品の更新通知を受けた。担当者の経験に依存せず継続的に対応できる運用はどれか。",
        "choices": [
          "通知の総数だけを月報に載せる",
          "導入時の一覧を毎年そのまま使う",
          "配布物の名前だけを確認する",
          "利用版を把握し影響確認と更新試験の担当を決める"
        ],
        "correct": 3,
        "reasons": [
          "使用中の版への影響が分からない。",
          "変更後の構成とずれる。",
          "同名の異なる版を区別できない。",
          "通知を実際の利用状況に結び付けて対応できる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/cloud-native-security/"
      },
      {
        "number": 23,
        "category": "クラウドネイティブセキュリティの概要",
        "prompt": "本番用イメージに開発用の補助ツールが多数残っている。保守対象を減らす設計はどれか。",
        "choices": [
          "実行に必要な部品だけを含める",
          "ファイル名を短くする",
          "イメージを圧縮する",
          "全チームの道具を一つにまとめる"
        ],
        "correct": 0,
        "reasons": [
          "不要な部品の点検や更新を減らせる。",
          "含まれる部品は変わらない。",
          "転送量が減っても部品は残る。",
          "用途ごとの不要な部品が増える。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/security-checklist/"
      },
      {
        "number": 24,
        "category": "クラスタ構成要素の保護",
        "prompt": "APIサーバーの監査対象を広げる。処理中の要求ごとに監査用の情報を保持するため、特に確認する資源はどれか。",
        "choices": [
          "アプリの画像容量",
          "利用者の画面解像度",
          "APIサーバーのメモリ",
          "DNSの登録件数"
        ],
        "correct": 2,
        "reasons": [
          "監査処理の一時情報を置く場所ではない。",
          "サーバーの処理量を示さない。",
          "要求の文脈を保持する分の消費が増える。",
          "名前解決の情報量だ。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/"
      },
      {
        "number": 25,
        "category": "クラスタ構成要素の保護",
        "prompt": "通常のAPI要求について、応答本体の送信が終わった段階を監査記録で区別したい。どの段階か。",
        "choices": [
          "RequestReceived",
          "ResponseStarted",
          "ResponseComplete",
          "Panic"
        ],
        "correct": 2,
        "reasons": [
          "要求を受け取った時点だ。",
          "長時間続く要求で応答を開始した段階だ。",
          "応答の送信完了を表す。",
          "異常が起きた段階だ。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/"
      },
      {
        "number": 26,
        "category": "クラスタ構成要素の保護",
        "prompt": "クラスタの保存領域にあるSecretを保護したい。通信の暗号化に加えて、どの設定を点検するか。",
        "choices": [
          "保存時の暗号化",
          "ログの表示順",
          "証明書の表示名",
          "Podの再起動回数"
        ],
        "correct": 0,
        "reasons": [
          "保存された内容の保護に直接関係する。",
          "保存データの形式は変わらない。",
          "保存内容を暗号化する機能ではない。",
          "稼働履歴から暗号化は判断できない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/secrets-good-practices/"
      },
      {
        "number": 27,
        "category": "クラスタ構成要素の保護",
        "prompt": "APIサーバーの監査イベントを、外部の承認済み集約先へ直接HTTP経由で送る。適した監査バックエンドはどれか。",
        "choices": [
          "ログファイル出力だけ",
          "スケジューラー",
          "CoreDNS",
          "Webhook"
        ],
        "correct": 3,
        "reasons": [
          "ファイルへの記録だけでは直接配送しない。",
          "配置を判断する。",
          "名前解決を行う。",
          "指定した外部の受信先へイベントを送れる。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/"
      },
      {
        "number": 28,
        "category": "Kubernetesセキュリティの基礎",
        "prompt": "営業と経理の別々の名前空間に同名のServiceAccountがある。権限台帳ではどう識別するか。",
        "choices": [
          "名前だけで一つにまとめる",
          "名前空間と名前を組にする",
          "Podの再起動回数で区別する",
          "作成日だけで区別する"
        ],
        "correct": 1,
        "reasons": [
          "同名の別主体が混ざる。",
          "名前空間ごとに別の主体として存在する。",
          "実行主体の識別子ではない。",
          "同日に複数作成できる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/service-accounts/"
      },
      {
        "number": 29,
        "category": "Kubernetesセキュリティの基礎",
        "prompt": "ServiceAccountを指定しなかった通常のPodについて、割り当てられた主体を確認する。標準動作ではどれか。",
        "choices": [
          "同じ名前空間のdefault",
          "作成した社員の個人ID",
          "全クラスタで一つの共通ID",
          "Podと同名の新規ID"
        ],
        "correct": 0,
        "reasons": [
          "明示しない場合に割り当てられる。",
          "作成者と実行主体は別だ。",
          "既定の主体は名前空間ごとにある。",
          "名前から自動作成されるわけではない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/service-accounts/"
      },
      {
        "number": 30,
        "category": "Kubernetesセキュリティの基礎",
        "prompt": "二つの部署で同じ閲覧権限の定義を再利用し、付与は部署ごとの名前空間に限定したい。どうするか。",
        "choices": [
          "全体に一つのClusterRoleBindingで付与する",
          "ClusterRoleだけを作る",
          "部署名のラベルだけ付ける",
          "共通のClusterRoleを各RoleBindingから参照する"
        ],
        "correct": 3,
        "reasons": [
          "他の名前空間にも範囲が広がる。",
          "主体への割り当てがない。",
          "ラベルは権限の付与にならない。",
          "権限定義を共有しながら付与範囲を限定できる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/rbac-good-practices/"
      },
      {
        "number": 31,
        "category": "Kubernetesセキュリティの基礎",
        "prompt": "帳票を生成するPodはKubernetes APIを利用しない。不要な認証情報を渡さない既定値として何が適切か。",
        "choices": [
          "期限を長くする",
          "トークンの自動マウントを無効にする",
          "共通のトークンを追加する",
          "Pod名を変える"
        ],
        "correct": 1,
        "reasons": [
          "不要な配布自体は残る。",
          "不要な資格情報をPodに持たせずに済む。",
          "不要な資格情報が増える。",
          "マウントの設定は変わらない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/security-checklist/"
      },
      {
        "number": 32,
        "category": "Kubernetesセキュリティの基礎",
        "prompt": "Linuxの一般業務用Podでホストのプロセス空間を共有する必要はない。Baselineに沿うレビュー判断はどれか。",
        "choices": [
          "読み取り中心なら共有してよい",
          "短時間なら共有してよい",
          "ホストのPID名前空間を共有しない",
          "台数が少なければ共有してよい"
        ],
        "correct": 2,
        "reasons": [
          "業務の種類だけで制限は変わらない。",
          "時間による条件ではない。",
          "ホストとの名前空間共有は制限対象だ。",
          "台数は共有可否の基準ではない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/pod-security-standards/"
      },
      {
        "number": 33,
        "category": "Kubernetesの脅威モデル",
        "prompt": "業務ログに誤って秘密情報が記録された可能性がある。調査中の二次拡散を防ぐ共有方法はどれか。",
        "choices": [
          "原本を全社向けに添付する",
          "秘密値を報告の件名に書く",
          "原本の閲覧を限定し報告には伏せた情報を使う",
          "原本を複数の共有場所に複製する"
        ],
        "correct": 2,
        "reasons": [
          "閲覧者が増える。",
          "一覧表示にも値が残る。",
          "調査資料を保全しつつ共有範囲を絞れる。",
          "管理するコピーが増える。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/secrets-good-practices/"
      },
      {
        "number": 34,
        "category": "Kubernetesの脅威モデル",
        "prompt": "長期間有効な固定トークンの管理負担を減らしたい。Podで使う認証情報の見直し案はどれか。",
        "choices": [
          "固定値を全環境で共有する",
          "有効期限のあるPodに紐づくトークンを使う",
          "固定値の名前だけ定期変更する",
          "無期限の予備を増やす"
        ],
        "correct": 1,
        "reasons": [
          "影響範囲が広がる。",
          "利用期間と対象を限定できる。",
          "値の有効期間は変わらない。",
          "管理対象が増える。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/security-checklist/"
      },
      {
        "number": 35,
        "category": "Kubernetesの脅威モデル",
        "prompt": "設定の担当者は通常の設定値を読めるが、認証情報を見る必要はない。情報の混在を防ぐ分け方はどれか。",
        "choices": [
          "両方を同じConfigMapにする",
          "同じファイル内で見出しだけ分ける",
          "値の並び順を変える",
          "通常値をConfigMap、認証情報を制限したSecretにする"
        ],
        "correct": 3,
        "reasons": [
          "通常値の閲覧者にも見えてしまう。",
          "閲覧の境界にならない。",
          "アクセス範囲は変わらない。",
          "閲覧範囲を別々に設定できる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/secrets-good-practices/"
      },
      {
        "number": 36,
        "category": "プラットフォームの保護",
        "prompt": "受付Podに入る通信と、受付Podから外へ出る通信を別々に審査する。後者を表す用語はどれか。",
        "choices": [
          "Egress",
          "Ingress",
          "Namespace",
          "Replica"
        ],
        "correct": 0,
        "reasons": [
          "対象Podから出る方向だ。",
          "対象Podに入る方向だ。",
          "管理上の区分だ。",
          "複製された稼働単位を表す。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/network-policies/"
      },
      {
        "number": 37,
        "category": "プラットフォームの保護",
        "prompt": "同じ宛先の同じポートで、HTTPのパスごとに利用可否を変えたい。標準NetworkPolicyだけで十分か。",
        "choices": [
          "ポート番号だけで区別できる",
          "宛先IPだけで区別できる",
          "Pod数で区別できる",
          "HTTPを解釈する別の制御も必要"
        ],
        "correct": 3,
        "reasons": [
          "同一ポートを使っている。",
          "宛先も共通だ。",
          "複製数はパスを示さない。",
          "標準の対象は主にIPやポートで、パスを判別しない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/network-policies/"
      },
      {
        "number": 38,
        "category": "プラットフォームの保護",
        "prompt": "開発チームにPodの制約水準を説明する。BaselineとRestrictedの関係はどれか。",
        "choices": [
          "両方は同じ内容だ",
          "Baselineの方が常に厳しい",
          "RestrictedはBaselineに追加の制約を設ける",
          "選ぶと監査ログの保持日数が決まる"
        ],
        "correct": 2,
        "reasons": [
          "制約の厳しさが異なる。",
          "関係が逆だ。",
          "基本の制約に加え強化策も求める。",
          "Podの構成に関する水準だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/pod-security-standards/"
      },
      {
        "number": 39,
        "category": "コンプライアンスとセキュリティフレームワーク",
        "prompt": "監査基準でリソース変更の要求本文を記録し、応答本文は含めないと定めた。適切なレベルはどれか。",
        "choices": [
          "Request",
          "Metadata",
          "RequestResponse",
          "None"
        ],
        "correct": 0,
        "reasons": [
          "要求の本文まで記録する。",
          "要求本文を含まない。",
          "応答本文まで含む。",
          "記録が残らない。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/"
      },
      {
        "number": 40,
        "category": "コンプライアンスとセキュリティフレームワーク",
        "prompt": "監査方針の見直しで、一つの要求が複数の規則に該当した。どの規則で記録レベルが決まるか。",
        "choices": [
          "最後に一致した規則",
          "最初に一致した規則",
          "最も詳細な規則",
          "規則名の文字順で最初のもの"
        ],
        "correct": 1,
        "reasons": [
          "後の一致で上書きしない。",
          "上から順に調べ、最初の一致で決まる。",
          "詳しさで自動選択しない。",
          "定義された順序が重要だ。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/"
      }
    ]
  }
};
