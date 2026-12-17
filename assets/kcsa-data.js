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
      },
      {
        "number": 41,
        "category": "クラウドネイティブセキュリティの概要",
        "prompt": "設計中の予約サービスで、個人情報を扱う処理が増えた。保護要件を設計に反映する適切な時期はいつか。",
        "choices": [
          "公開後の最初の障害時だけ",
          "機器の廃棄時だけ",
          "利用者が一定数を超えた時だけ",
          "設計時から検討し変更時にも見直す"
        ],
        "correct": 3,
        "reasons": [
          "公開まで要件が未確認になる。",
          "利用中の保護を設計できない。",
          "少人数でも保護が必要だ。",
          "扱うデータに応じて設計段階から対策を選べる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/cloud-native-security/"
      },
      {
        "number": 42,
        "category": "クラウドネイティブセキュリティの概要",
        "prompt": "アプリの配布元を確認した。クラスタを構成するソフトウェアの調達でも同じ確認が必要な理由はどれか。",
        "choices": [
          "実行基盤の部品も信頼の前提になる",
          "基盤とアプリは必ず同じ会社が作る",
          "基盤の確認でアプリの審査が不要になる",
          "配布元で稼働台数が決まる"
        ],
        "correct": 0,
        "reasons": [
          "配布経路の管理はアプリと基盤の両方に必要だ。",
          "提供元は異なる場合がある。",
          "各部品の確認は別に必要だ。",
          "台数は運用設計で決める。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/cloud-native-security/"
      },
      {
        "number": 43,
        "category": "クラスタ構成要素の保護",
        "prompt": "APIに届いた社員の要求について、どの利用者からの要求かを確かめる段階はどれか。",
        "choices": [
          "認可",
          "配置",
          "認証",
          "監査"
        ],
        "correct": 2,
        "reasons": [
          "その主体に操作を許すか判断する。",
          "稼働ノードを決める。",
          "提示された情報から主体を確認する。",
          "操作の記録を残す。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/controlling-access/"
      },
      {
        "number": 44,
        "category": "クラスタ構成要素の保護",
        "prompt": "本人確認には成功したが、営業担当に経理の更新権限がないため要求が拒否された。どの判断が働いたか。",
        "choices": [
          "認証",
          "認可",
          "名前解決",
          "暗号化"
        ],
        "correct": 1,
        "reasons": [
          "本人確認は済んでいる。",
          "主体と対象と操作の組み合わせを評価する。",
          "名前をアドレスに対応させる。",
          "情報の機密性を守る。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/controlling-access/"
      },
      {
        "number": 45,
        "category": "クラスタ構成要素の保護",
        "prompt": "権限のある担当者がPodを申請した。保存前に構成が組織の基準に適合するかを判定する仕組みはどれか。",
        "choices": [
          "利用者認証",
          "Admission Control",
          "ログのローテーション",
          "ノードの配置判定"
        ],
        "correct": 1,
        "reasons": [
          "誰からの要求かを確認する。",
          "認可後に要求の内容を審査できる。",
          "ログの世代を管理する。",
          "稼働先の選択が目的だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/controlling-access/"
      },
      {
        "number": 46,
        "category": "クラスタ構成要素の保護",
        "prompt": "監査ログをローカルファイルに記録している。1ファイルが大きくなりすぎないよう、世代交代の基準にしたい設定はどれか。",
        "choices": [
          "旧ファイルの保持日数",
          "旧ファイルの保持数",
          "ファイルの最大サイズ",
          "要求の記録レベル"
        ],
        "correct": 2,
        "reasons": [
          "何日残すかの設定だ。",
          "残す世代数の設定だ。",
          "大きさを基準に切り替えられる。",
          "何を記録するかの設定だ。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/"
      },
      {
        "number": 47,
        "category": "Kubernetesセキュリティの基礎",
        "prompt": "Linux用の業務コンテナにRestrictedを適用する。実行ユーザーについて設計時に要求すべき条件はどれか。",
        "choices": [
          "非rootで動作できること",
          "ユーザー名が短いこと",
          "全員が同じ表示名を使うこと",
          "担当者と同じ氏名を使うこと"
        ],
        "correct": 0,
        "reasons": [
          "管理者権限を前提としない実行が必要だ。",
          "名前の長さは権限を示さない。",
          "表示名の統一では実行権限を制限できない。",
          "社員名との一致は要件ではない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/pod-security-standards/"
      },
      {
        "number": 48,
        "category": "Kubernetesセキュリティの基礎",
        "prompt": "チームにPodの新基準を周知する。違反時は申請者にその場で警告を表示し、この基準だけでは拒否しない。どのモードか。",
        "choices": [
          "audit",
          "enforce",
          "Baseline",
          "warn"
        ],
        "correct": 3,
        "reasons": [
          "監査イベントに注釈を付ける。",
          "違反したPodを拒否する。",
          "適用モードではなく基準の水準だ。",
          "利用者に警告を返す。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/pod-security-admission/"
      },
      {
        "number": 49,
        "category": "Kubernetesセキュリティの基礎",
        "prompt": "利用者への警告とは別に、Podの基準違反を監査イベントの注釈で集計したい。どのモードを設定するか。",
        "choices": [
          "warn",
          "Restricted",
          "audit",
          "Privileged"
        ],
        "correct": 2,
        "reasons": [
          "申請者への警告が目的だ。",
          "制約の水準を指定する。",
          "違反情報を監査イベントに付ける。",
          "制限の少ない水準を表す。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/pod-security-admission/"
      },
      {
        "number": 50,
        "category": "Kubernetesセキュリティの基礎",
        "prompt": "Podの安全基準の改訂を検証してから採用したい。クラスタ更新で追従する基準が意図せず変わらないための指定はどれか。",
        "choices": [
          "モードごとに基準の版を固定する",
          "常にlatestを指定する",
          "名前空間の説明文に版を書く",
          "Podの複製数を固定する"
        ],
        "correct": 0,
        "reasons": [
          "適用するバージョンを明示できる。",
          "最新の基準に追従する。",
          "説明文は適用設定ではない。",
          "基準の版は変わらない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/pod-security-admission/"
      },
      {
        "number": 51,
        "category": "Kubernetesの脅威モデル",
        "prompt": "秘密情報を扱うアプリの障害通知を設計する。値そのものを残さず、処理を追跡しやすくするにはどうするか。",
        "choices": [
          "エラー件数だけを残す",
          "画面の色だけを記録する",
          "月単位の稼働率だけを残す",
          "処理IDと失敗した段階を記録する"
        ],
        "correct": 3,
        "reasons": [
          "個別の処理を追えない。",
          "処理の特定に使えない。",
          "個別の失敗箇所が分からない。",
          "秘密値を含めず関連する処理を探せる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/secrets-good-practices/"
      },
      {
        "number": 52,
        "category": "Kubernetesの脅威モデル",
        "prompt": "普段と異なるSecretの参照が通知された。定期作業だった可能性もある。初動で優先する照合はどれか。",
        "choices": [
          "件数だけで不正と断定する",
          "参照主体と時刻を承認済みの作業予定と比べる",
          "予定があるだけで正常と確定する",
          "月末の費用だけを調べる"
        ],
        "correct": 1,
        "reasons": [
          "正規の一括処理もあり得る。",
          "予定との一致や追加調査の要否を判断できる。",
          "実際の主体や対象の確認が必要だ。",
          "参照の正当性は判断できない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/secrets-good-practices/"
      },
      {
        "number": 53,
        "category": "Kubernetesの脅威モデル",
        "prompt": "操作の監査記録にRequestReceivedだけが残っている。調査報告でこの記録だけから断定できるのはどれか。",
        "choices": [
          "要求が監査処理に届いた",
          "要求が承認された",
          "変更が保存された",
          "利用者に応答が届いた"
        ],
        "correct": 0,
        "reasons": [
          "受け付けた段階の記録だ。",
          "認可結果までは分からない。",
          "受信だけでは保存完了を示さない。",
          "応答の送信より前の段階だ。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/"
      },
      {
        "number": 54,
        "category": "Kubernetesの脅威モデル",
        "prompt": "二つの業務が同じ実行主体を共有しており、必要な権限が大きく異なる。片方の変更が他方の権限に及ぶ範囲を狭める方法はどれか。",
        "choices": [
          "共通主体の表示名を変える",
          "両方に同じ広い権限を与える",
          "実行時刻だけを分ける",
          "業務別の主体に分け必要な権限だけ付与する"
        ],
        "correct": 3,
        "reasons": [
          "権限の共有は続く。",
          "不要な権限が残る。",
          "時間をずらしても付与範囲は変わらない。",
          "業務単位で権限を見直せる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/rbac-good-practices/"
      },
      {
        "number": 55,
        "category": "プラットフォームの保護",
        "prompt": "同じPodへの受信を選択する標準NetworkPolicyが二つある。一方は受付から、他方は集計からの通信を許可する。他の制限がない場合、受信側の許可範囲はどれか。",
        "choices": [
          "先に作った方だけ",
          "受付と集計の両方",
          "後に作った方だけ",
          "共通部分だけ"
        ],
        "correct": 1,
        "reasons": [
          "作成順で優先されない。",
          "許可された通信の集合を合わせる。",
          "後からの追加で前の許可は消えない。",
          "積集合ではない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/network-policies/"
      },
      {
        "number": 56,
        "category": "プラットフォームの保護",
        "prompt": "送信元の送信と宛先の受信がそれぞれNetworkPolicyで制限されている。新規通信に必要な許可はどれか。",
        "choices": [
          "送信元の送信だけ",
          "宛先の受信だけ",
          "送信元の送信と宛先の受信の両方",
          "送信元の受信と宛先の送信"
        ],
        "correct": 2,
        "reasons": [
          "宛先の受信条件もある。",
          "送信元の送信条件もある。",
          "双方の条件を満たす必要がある。",
          "新規通信の向きが逆だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/network-policies/"
      },
      {
        "number": 57,
        "category": "プラットフォームの保護",
        "prompt": "複数部署の共用クラスタで、部署ごとの名前空間に作成できるPodの総数に上限を設けたい。何を使うか。",
        "choices": [
          "NetworkPolicy",
          "ServiceAccount",
          "ResourceQuota",
          "Secret"
        ],
        "correct": 2,
        "reasons": [
          "通信の制御に使う。",
          "実行主体を表す。",
          "名前空間内の資源の総量を制限できる。",
          "機密情報を保持する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/policy/resource-quotas/"
      },
      {
        "number": 58,
        "category": "プラットフォームの保護",
        "prompt": "稼働中のPodが12個ある名前空間で、Pod数の上限を10個に変更した。既存Podへの影響をどう説明するか。",
        "choices": [
          "古い順に2個消える",
          "新しい順に2個消える",
          "全件が再作成される",
          "上限変更だけでは既存Podは削除されない"
        ],
        "correct": 3,
        "reasons": [
          "作成順で削除する仕組みではない。",
          "自動削除は行われない。",
          "上限変更は再配備の指示ではない。",
          "新しい要求への制約と既存資源の整理は別だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/policy/resource-quotas/"
      },
      {
        "number": 59,
        "category": "コンプライアンスとセキュリティフレームワーク",
        "prompt": "監査記録を30日分残す規程がある。保持日数を30日に設定したが、容量や世代数にも制限がある。監査で優先する確認はどれか。",
        "choices": [
          "実際に30日前までの必要な記録を参照できるか",
          "日数の設定画面だけで合格とする",
          "当日分の件数だけを数える",
          "ログ名の長さを比較する"
        ],
        "correct": 0,
        "reasons": [
          "別の制限で保持期間が短くなる可能性がある。",
          "実際の保持状況が未確認だ。",
          "過去の記録の有無は分からない。",
          "保持期間の証拠にはならない。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/"
      },
      {
        "number": 60,
        "category": "コンプライアンスとセキュリティフレームワーク",
        "prompt": "組織基準では本番の不適合Podを拒否する必要がある。監査で実際の強制適用を確認する証跡はどれか。",
        "choices": [
          "警告画面だけ",
          "適用水準とenforce設定、検証環境での拒否結果",
          "監査注釈だけ",
          "運用手順書の表紙だけ"
        ],
        "correct": 1,
        "reasons": [
          "警告と拒否は異なる。",
          "要求した基準と動作の両方を確認できる。",
          "記録されても拒否されたとは限らない。",
          "実際の設定や動作が分からない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/pod-security-admission/"
      },
      {
        "number": 61,
        "category": "クラウドネイティブセキュリティの概要",
        "prompt": "経理の月末集計が資源を使いすぎて別部署の処理が遅れる。共有基盤のどの課題か。",
        "choices": [
          "認証情報の期限切れ",
          "一部の利用者による資源の占有",
          "署名者の確認不足",
          "監査ログの保存期間不足"
        ],
        "correct": 1,
        "reasons": [
          "処理量に伴う資源の競合を説明しない。",
          "共有資源の競合が他の利用者に影響している。",
          "配布元の信頼に関する問題だ。",
          "過去の調査に影響する問題だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/multi-tenancy/"
      },
      {
        "number": 62,
        "category": "クラウドネイティブセキュリティの概要",
        "prompt": "二つの部署を名前空間で分けた。これだけでは部署別に独立しないものはどれか。",
        "choices": [
          "部署ごとのConfigMap",
          "部署ごとのSecret",
          "部署ごとのServiceAccount",
          "クラスタ全体で扱うNode"
        ],
        "correct": 3,
        "reasons": [
          "名前空間ごとに管理できる。",
          "名前空間に属する。",
          "名前空間単位の実行主体だ。",
          "Nodeは名前空間に所属しない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/multi-tenancy/"
      },
      {
        "number": 63,
        "category": "クラウドネイティブセキュリティの概要",
        "prompt": "異なる顧客の処理が同じノードのカーネルを共有しないことが要件だ。配置設計で何を分けるか。",
        "choices": [
          "顧客別の専用ノード群",
          "ログの出力先だけ",
          "名前空間の名称だけ",
          "コンテナの表示名だけ"
        ],
        "correct": 0,
        "reasons": [
          "異なる顧客の処理を同じノードに置かずに済む。",
          "実行場所は変わらない。",
          "配置先の分離は保証されない。",
          "同じカーネルで動き得る。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/multi-tenancy/"
      },
      {
        "number": 64,
        "category": "クラスタ構成要素の保護",
        "prompt": "KMSによるエンベロープ暗号化で、保存するデータと鍵をそれぞれ何で保護するか。",
        "choices": [
          "署名だけでデータを秘匿する",
          "証明書の期限でデータを保護する",
          "データ鍵でデータを暗号化し、鍵暗号化鍵でデータ鍵を保護する",
          "データ鍵の名前だけを暗号化する"
        ],
        "correct": 2,
        "reasons": [
          "署名だけでは内容を隠せない。",
          "有効期間は暗号化処理ではない。",
          "データと鍵の保護を階層化する。",
          "鍵本体の保護にならない。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/administer-cluster/kms-provider/"
      },
      {
        "number": 65,
        "category": "クラスタ構成要素の保護",
        "prompt": "保存時暗号化を新設した。過去に作成して更新していないSecretまで保護できたと判断する前に、何を確かめるか。",
        "choices": [
          "新規1件の保存に成功したかだけ",
          "稼働するPodの数だけ",
          "既存データの暗号化移行が完了したか",
          "Secretの名前の長さだけ"
        ],
        "correct": 2,
        "reasons": [
          "過去の保存状態は分からない。",
          "保存形式を示さない。",
          "設定後の新規書き込みだけでは過去のデータを証明できない。",
          "暗号化の有無とは無関係だ。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/administer-cluster/encrypt-data/"
      },
      {
        "number": 66,
        "category": "クラスタ構成要素の保護",
        "prompt": "鍵の更新後、旧鍵を廃止する前の確認として最も重要なのはどれか。",
        "choices": [
          "旧鍵を必要とするデータと復旧用コピーの有無",
          "新しい鍵の名前が短いか",
          "新しい鍵の登録日時だけ",
          "新規保存の処理時間だけ"
        ],
        "correct": 0,
        "reasons": [
          "読み出しや復旧に必要な鍵を失わないためだ。",
          "復旧可能性とは関係しない。",
          "既存データの移行は判断できない。",
          "旧鍵への依存は分からない。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/administer-cluster/encrypt-data/"
      },
      {
        "number": 67,
        "category": "クラスタ構成要素の保護",
        "prompt": "監査イベントをまとめて外部へ非同期配送し、要求ごとの送信待ちを減らしたい。Webhookのどの方式か。",
        "choices": [
          "blocking",
          "Metadata",
          "ResponseComplete",
          "batch"
        ],
        "correct": 3,
        "reasons": [
          "個々の処理で待ち合わせる。",
          "記録内容のレベルだ。",
          "要求処理の段階だ。",
          "イベントを蓄えてまとめて処理する。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/"
      },
      {
        "number": 68,
        "category": "クラスタ構成要素の保護",
        "prompt": "申請が集中した時間だけ外部の監査記録に欠落がある。非同期配送でまず確認する容量はどれか。",
        "choices": [
          "イメージの圧縮後容量",
          "配送待ちイベントのバッファ容量",
          "担当者のメール容量",
          "Pod名の文字数上限"
        ],
        "correct": 1,
        "reasons": [
          "監査の待ち行列ではない。",
          "到着が処理を上回り容量を超えると欠落し得る。",
          "監査の配送先とは別だ。",
          "イベントを蓄える容量を表さない。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/"
      },
      {
        "number": 69,
        "category": "Kubernetesセキュリティの基礎",
        "prompt": "Linux上で、業務コンテナが利用するシステムコールの種類を制限したい。どの仕組みを検討するか。",
        "choices": [
          "seccomp",
          "ResourceQuota",
          "NetworkPolicy",
          "RoleBinding"
        ],
        "correct": 0,
        "reasons": [
          "システムコールを制限する機能だ。",
          "資源の総量を制限する。",
          "ネットワーク通信を制御する。",
          "APIの権限を割り当てる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/linux-kernel-security-constraints/"
      },
      {
        "number": 70,
        "category": "Kubernetesセキュリティの基礎",
        "prompt": "Linuxでプロセスやファイルにセキュリティラベルを付け、ラベルに基づくアクセス制御を行いたい。どれが適するか。",
        "choices": [
          "DNS",
          "LimitRange",
          "Service",
          "SELinux"
        ],
        "correct": 3,
        "reasons": [
          "名前を解決する。",
          "資源量の範囲を定める。",
          "通信先を提供する。",
          "主体や対象のセキュリティラベルを使う。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/linux-kernel-security-constraints/"
      },
      {
        "number": 71,
        "category": "Kubernetesセキュリティの基礎",
        "prompt": "新しいLinuxノード群でも既存のAppArmorプロファイルを使いたい。移行前に確認する前提はどれか。",
        "choices": [
          "ノード名が以前と同じ",
          "ノード側で機能が有効で必要なプロファイルが利用可能",
          "名前空間に説明文がある",
          "Podの複製が偶数"
        ],
        "correct": 1,
        "reasons": [
          "名称だけで機能は決まらない。",
          "実行先が保護機能に対応している必要がある。",
          "カーネルの状態は変わらない。",
          "保護機能の前提ではない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/linux-kernel-security-constraints/"
      },
      {
        "number": 72,
        "category": "Kubernetesセキュリティの基礎",
        "prompt": "開発チームがCPU上限を書き忘れても、新規コンテナに部署の標準上限を設定したい。何を使うか。",
        "choices": [
          "ResourceQuotaの合計上限だけ",
          "Podの表示ラベル",
          "LimitRangeの既定上限",
          "監査ログの保持日数"
        ],
        "correct": 2,
        "reasons": [
          "個別の既定値を補う仕組みではない。",
          "資源量を設定しない。",
          "未指定のコンテナに既定値を適用できる。",
          "実行時の上限に関係しない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/policy/limit-range/"
      },
      {
        "number": 73,
        "category": "Kubernetesセキュリティの基礎",
        "prompt": "部署で1コンテナのメモリ上限を最大2Giと定めた。4Giを指定した新規申請をLimitRangeで審査するとどうなるか。",
        "choices": [
          "常に2Giに書き換えられる",
          "2個のコンテナに分割される",
          "制約違反で拒否される",
          "翌月から制限される"
        ],
        "correct": 2,
        "reasons": [
          "最大値は自動切り詰めではない。",
          "資源制約は構成を分割しない。",
          "明示された値が許容範囲を超える。",
          "新規申請時に検査される。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/policy/limit-range/"
      },
      {
        "number": 74,
        "category": "Kubernetesの脅威モデル",
        "prompt": "外部の監査画面に最新の記録がまだ見えない。非同期配送を利用している場合の初動はどれか。",
        "choices": [
          "操作がなかったと断定する",
          "配送の遅延や失敗を調べて対象時間を照合する",
          "利用者のミスと断定する",
          "過去の集計値で空欄を埋める"
        ],
        "correct": 1,
        "reasons": [
          "配送中の可能性がある。",
          "未到着と操作自体がなかった場合を区別できる。",
          "主体を示す根拠がない。",
          "事実に基づく記録にならない。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/"
      },
      {
        "number": 75,
        "category": "Kubernetesの脅威モデル",
        "prompt": "共用基盤で部署間の影響を評価する。CPUの利用上限を決めても、別途通信制御が必要な理由はどれか。",
        "choices": [
          "CPU上限が宛先を決めるから",
          "通信規則でCPU上限が決まるから",
          "部署名だけで全通信が分離されるから",
          "資源の使用量と通信できる相手は別の条件だから"
        ],
        "correct": 3,
        "reasons": [
          "CPU量は通信先を指定しない。",
          "通信の制御は資源割当ではない。",
          "名前だけで通信制御は保証されない。",
          "上限設定だけでは通信経路を限定できない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/multi-tenancy/"
      },
      {
        "number": 76,
        "category": "Kubernetesの脅威モデル",
        "prompt": "運用点検で、個人向けのSecret閲覧権限は限定されていた。継続的に変更を受け取れる主体も把握するには、どの操作権限を点検するか。",
        "choices": [
          "watch",
          "get",
          "create",
          "delete"
        ],
        "correct": 0,
        "reasons": [
          "変更の通知を継続して受ける操作だ。",
          "個別の取得に使う。",
          "新規作成の操作だ。",
          "削除の操作だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/secrets-good-practices/"
      },
      {
        "number": 77,
        "category": "プラットフォームの保護",
        "prompt": "社内の送信制御を見直す。許可済みの接続への応答パケットは、標準NetworkPolicyではどう扱われるか。",
        "choices": [
          "全て新しい独立接続になる",
          "常に拒否される",
          "逆方向の新規接続も全て許可される",
          "その接続の応答として許可される"
        ],
        "correct": 3,
        "reasons": [
          "元の接続への応答と新規通信は異なる。",
          "許可済みの通信には応答できる。",
          "応答の許可は独立した接続に及ばない。",
          "許可された接続の戻り通信も認められる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/network-policies/"
      },
      {
        "number": 78,
        "category": "プラットフォームの保護",
        "prompt": "各テナントが独自にクラスタ全体のリソースを管理したい。名前空間による分離より管理負担は増えても、制御面を分けたい。候補はどれか。",
        "choices": [
          "共有画面の色分け",
          "個別のCPU上限だけ",
          "テナントごとの仮想コントロールプレーン",
          "ログの出力形式統一"
        ],
        "correct": 2,
        "reasons": [
          "管理対象は分離されない。",
          "資源量しか制約しない。",
          "名前空間に属さないリソースの管理を分けられる。",
          "管理権限の分離にはならない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/multi-tenancy/"
      },
      {
        "number": 79,
        "category": "コンプライアンスとセキュリティフレームワーク",
        "prompt": "本番ではBaselineを強制し、次に採用予定のRestrictedとの差を監査したい。どの設計が合うか。",
        "choices": [
          "強制と監査で異なる水準を指定する",
          "両方ともBaselineだけを指定する",
          "両方ともRestrictedを指定する",
          "注意事項を文書に記すだけ"
        ],
        "correct": 0,
        "reasons": [
          "モードごとに水準を選べる。",
          "次の基準との差が分からない。",
          "強制する水準まで変わる。",
          "監査結果が残らない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/pod-security-admission/"
      },
      {
        "number": 80,
        "category": "コンプライアンスとセキュリティフレームワーク",
        "prompt": "長時間続く監視要求で、応答ヘッダーは送信済みだが本文は送信中だ。この時点を示す監査段階はどれか。",
        "choices": [
          "ResponseComplete",
          "ResponseStarted",
          "RequestReceived",
          "Panic"
        ],
        "correct": 1,
        "reasons": [
          "本文の送信完了を指す。",
          "長時間の要求で応答開始を記録する。",
          "要求を受け取った時点だ。",
          "異常時の段階だ。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/"
      },
      {
        "number": 81,
        "category": "クラウドネイティブセキュリティの概要",
        "prompt": "新規アプリが共通の安全確認表をすべて満たした。扱う情報が特に機密性の高いものなら、次に何をするか。",
        "choices": [
          "確認項目の数だけで十分とする",
          "別のアプリの合格結果を流用する",
          "導入後の評価を不要とする",
          "そのアプリ固有のリスクと追加対策を評価する"
        ],
        "correct": 3,
        "reasons": [
          "数は網羅性を示さない。",
          "情報や利用条件が違う。",
          "環境やリスクは変化する。",
          "共通の確認表だけでは固有の要件まで保証できない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/application-security-checklist/"
      },
      {
        "number": 82,
        "category": "クラウドネイティブセキュリティの概要",
        "prompt": "配布するアプリが通信制御機能を前提にしている。導入先ごとに基盤が異なる場合、利用者に伝えるべき情報はどれか。",
        "choices": [
          "必要な通信と基盤が満たすべき制御要件",
          "開発チームの人数",
          "検証時の画面サイズ",
          "配布物の容量だけ"
        ],
        "correct": 0,
        "reasons": [
          "導入先で前提を確認できる。",
          "制御の要件を示さない。",
          "通信の可否とは無関係だ。",
          "通信先も制御条件も分からない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/application-security-checklist/"
      },
      {
        "number": 83,
        "category": "クラウドネイティブセキュリティの概要",
        "prompt": "署名確認とイメージ検査をリリース審査に組み込む。両方を行う理由はどれか。",
        "choices": [
          "署名だけで全ての不具合が分かる",
          "部品の検査で発行者が必ず証明される",
          "配布元の確認と内容の点検は目的が異なる",
          "両方とも容量を減らすため"
        ],
        "correct": 2,
        "reasons": [
          "署名は内容の安全性を保証しない。",
          "発行者の検証には別の根拠が要る。",
          "信頼する発行元の配布物にも更新対象の部品があり得る。",
          "どちらも圧縮処理ではない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/application-security-checklist/"
      },
      {
        "number": 84,
        "category": "クラスタ構成要素の保護",
        "prompt": "APIの認可審査で、単一のPodを名前で取得する要求と、Pod一覧を取得する要求を区別する。操作名は順にどれか。",
        "choices": [
          "list、get",
          "get、list",
          "watch、get",
          "get、create"
        ],
        "correct": 1,
        "reasons": [
          "順序が逆だ。",
          "個別取得と一覧取得を分けて認可する。",
          "継続監視は個別取得と異なる。",
          "一覧取得は作成ではない。"
        ],
        "reference": "https://kubernetes.io/docs/reference/access-authn-authz/authorization/"
      },
      {
        "number": 85,
        "category": "クラスタ構成要素の保護",
        "prompt": "同じ名前のConfigMapが複数部署にある。APIの認可判断で、名前と種類のほかに対象部署を区別する属性はどれか。",
        "choices": [
          "要求の送信時間だけ",
          "名前空間",
          "応答のサイズ",
          "利用端末の表示言語"
        ],
        "correct": 1,
        "reasons": [
          "時刻は対象の所属を示さない。",
          "同名の対象でも名前空間別に判定できる。",
          "認可前に対象を識別する情報ではない。",
          "対象の所属とは独立している。"
        ],
        "reference": "https://kubernetes.io/docs/reference/access-authn-authz/authorization/"
      },
      {
        "number": 86,
        "category": "クラスタ構成要素の保護",
        "prompt": "APIサーバーに監査方針を設定した。監査イベントを後日読めるようにするため、記録内容とは別に何を点検するか。",
        "choices": [
          "規則の行数だけ",
          "Podの表示順",
          "出力先の設定と実際の保存状況",
          "利用者のログイン回数だけ"
        ],
        "correct": 2,
        "reasons": [
          "出力先への到達は分からない。",
          "監査記録を保管しない。",
          "何を記録するかと、どこに届くかは別に確認する。",
          "記録の保存を証明できない。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/"
      },
      {
        "number": 87,
        "category": "クラスタ構成要素の保護",
        "prompt": "監査イベントの配送先が一時的に応答しなかった。最初の失敗から次の試行までの待ち時間について調べる設定はどれか。",
        "choices": [
          "Webhookの初期バックオフ",
          "ログファイルの最大サイズ",
          "監査イベントの記録レベル",
          "バックアップの世代数"
        ],
        "correct": 0,
        "reasons": [
          "初回失敗後の再試行までの待ち時間を定める。",
          "ファイルの世代交代に使う。",
          "記録する内容を決める。",
          "過去のファイルをいくつ残すかを決める。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/"
      },
      {
        "number": 88,
        "category": "Kubernetesセキュリティの基礎",
        "prompt": "書き込み不要の配布ファイルを含むコンテナで、ルートファイルシステムを読み取り専用にしたい。何を指定するか。",
        "choices": [
          "runAsUser",
          "runAsGroup",
          "fsGroup",
          "readOnlyRootFilesystem"
        ],
        "correct": 3,
        "reasons": [
          "実行ユーザーを決める。",
          "実行グループを決める。",
          "ボリュームのグループ権限などに関係する。",
          "ルートファイルシステムの書き込みを制限する。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/configure-pod-container/security-context/"
      },
      {
        "number": 89,
        "category": "Kubernetesセキュリティの基礎",
        "prompt": "一つのPodの中で、集計用コンテナだけに別の実行ユーザーを設定したい。どの範囲に設定するか。",
        "choices": [
          "Pod全体の共通設定だけ",
          "Serviceの通信設定",
          "集計用コンテナのsecurityContext",
          "名前空間の表示ラベルだけ"
        ],
        "correct": 2,
        "reasons": [
          "他のコンテナにも既定値として及ぶ。",
          "実行ユーザーを指定できない。",
          "そのコンテナだけに設定できる。",
          "実行主体の設定にならない。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/configure-pod-container/security-context/"
      },
      {
        "number": 90,
        "category": "Kubernetesセキュリティの基礎",
        "prompt": "Pod共通の実行ユーザーは1000、集計コンテナでは同じ項目を2000に設定した。両方が許可されている場合、集計側の実行ユーザーはどれか。",
        "choices": [
          "2000",
          "1000",
          "3000",
          "1500"
        ],
        "correct": 0,
        "reasons": [
          "重なる項目ではコンテナ側の設定が優先される。",
          "共通設定は個別指定のない場合に使われる。",
          "識別番号は合算しない。",
          "平均で決める仕組みではない。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/configure-pod-container/security-context/"
      },
      {
        "number": 91,
        "category": "Kubernetesセキュリティの基礎",
        "prompt": "Linuxで特定の機能だけを必要とする処理がある。権限設計でまず検討することはどれか。",
        "choices": [
          "全処理に一律の管理者権限を与える",
          "担当者の役職で実行権限を決める",
          "ログの量で権限を決める",
          "必要な能力を個別に特定して最小限にする"
        ],
        "correct": 3,
        "reasons": [
          "不要な権限が広がる。",
          "処理が必要とする機能を表さない。",
          "出力量と必要な権限は別だ。",
          "Linuxの権限を機能別に扱える。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/linux-kernel-security-constraints/"
      },
      {
        "number": 92,
        "category": "Kubernetesの脅威モデル",
        "prompt": "秘密情報の取り扱いに関する警告が出た。チームは記録に値そのものを含めずに影響範囲を調べたい。何を照合するか。",
        "choices": [
          "クラスタの総CPU数だけ",
          "対象の識別子と利用先、該当期間の参照記録",
          "全社の社員数だけ",
          "直近の配布物の容量だけ"
        ],
        "correct": 1,
        "reasons": [
          "対象の利用先を示さない。",
          "影響し得る処理と主体を絞り込める。",
          "参照した主体は分からない。",
          "参照関係を示さない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/secrets-good-practices/"
      },
      {
        "number": 93,
        "category": "Kubernetesの脅威モデル",
        "prompt": "障害調査で一つのAPI要求について受信と応答完了の2段階が記録された。担当者が操作件数を集計するときの注意点はどれか。",
        "choices": [
          "同じ要求の各段階をまとめて1件と数える",
          "記録が2行なら必ず2操作とする",
          "受信記録があれば成功とする",
          "応答完了は必ず変更成功とする"
        ],
        "correct": 0,
        "reasons": [
          "一つの要求から複数の監査イベントが生じる。",
          "処理段階を重複計上する。",
          "受信だけでは成否は不明だ。",
          "エラー応答も完了し得る。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/"
      },
      {
        "number": 94,
        "category": "Kubernetesの脅威モデル",
        "prompt": "複数の顧客が使うサービスで、分離を強める範囲を決めたい。設計の前提として最初に比較するのはどれか。",
        "choices": [
          "顧客名の長さ",
          "契約書のページ数",
          "画面のテーマ数",
          "顧客間の信頼関係と共有を許容する資源"
        ],
        "correct": 3,
        "reasons": [
          "信頼関係を示さない。",
          "分離要件そのものではない。",
          "基盤の共有範囲を決められない。",
          "必要な分離の強さを判断できる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/multi-tenancy/"
      },
      {
        "number": 95,
        "category": "プラットフォームの保護",
        "prompt": "機密性の高い処理だけに、通常より分離の強い実行環境を用意した。対応するランタイムをPodごとに選ぶ仕組みはどれか。",
        "choices": [
          "StorageClass",
          "RuntimeClass",
          "PriorityClass",
          "ServiceAccount"
        ],
        "correct": 1,
        "reasons": [
          "ストレージの提供方法を表す。",
          "構成済みの実行環境をワークロードに応じて選べる。",
          "スケジューリングの優先度を表す。",
          "実行主体を表す。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/application-security-checklist/"
      },
      {
        "number": 96,
        "category": "プラットフォームの保護",
        "prompt": "新しいLimitRangeを設定した後、以前から稼働しているコンテナの上限も変わったかを確認する。標準動作はどれか。",
        "choices": [
          "既存分も直ちに全て再設定される",
          "古いPodだけが停止する",
          "既存のコンテナには遡って適用されない",
          "使用量の多い順に再起動する"
        ],
        "correct": 2,
        "reasons": [
          "作成済みの内容を一括変更しない。",
          "作成時刻で停止させない。",
          "既存構成は別に確認する必要がある。",
          "再起動の制御ではない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/policy/limit-range/"
      },
      {
        "number": 97,
        "category": "プラットフォームの保護",
        "prompt": "標準NetworkPolicyで、同じ名前空間の受付Podだけを送信元として選びたい。Podに付けた役割ラベルを照合する項目はどれか。",
        "choices": [
          "namespaceSelector",
          "ipBlock",
          "podSelector",
          "ports"
        ],
        "correct": 2,
        "reasons": [
          "名前空間のラベルを選ぶ。",
          "アドレス範囲を指定する。",
          "Podのラベルで選択する。",
          "通信ポートを指定する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/network-policies/"
      },
      {
        "number": 98,
        "category": "プラットフォームの保護",
        "prompt": "部署のPod数上限は20、現在は18個だ。停止中の入れ替えはなく、さらに1個ずつ3回作成を申請する。ほかの制約がないとき、何件目が最初に上限を超えるか。",
        "choices": [
          "1件目",
          "2件目",
          "全件が上限内",
          "3件目"
        ],
        "correct": 3,
        "reasons": [
          "19個で上限内だ。",
          "20個ちょうどは許容範囲だ。",
          "空きは2個分しかない。",
          "21個目になるため上限を超える。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/policy/resource-quotas/"
      },
      {
        "number": 99,
        "category": "コンプライアンスとセキュリティフレームワーク",
        "prompt": "Deploymentの申請で警告が出たが、定義は保存された。Podの安全基準の強制が機能しているか、次に何を見るか。",
        "choices": [
          "実際に作られるPodの受付結果",
          "Deploymentの保存だけで判断する",
          "名前空間の作成日だけを見る",
          "テンプレートの行数を数える"
        ],
        "correct": 0,
        "reasons": [
          "強制適用はPodの受付時に行われる。",
          "テンプレートの警告とPodの拒否は別だ。",
          "適用結果を示さない。",
          "基準への適合を示さない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/pod-security-admission/"
      },
      {
        "number": 100,
        "category": "コンプライアンスとセキュリティフレームワーク",
        "prompt": "社内基準で、変更要求の受信から処理完了までを追える必要がある。監査の受入試験として最も適切なのはどれか。",
        "choices": [
          "ログファイルの存在だけを見る",
          "承認済みの試験操作で受信と完了の記録を突き合わせる",
          "完了時刻だけを控える",
          "規程の版番号だけを確認する"
        ],
        "correct": 1,
        "reasons": [
          "必要な段階の記録があるか不明だ。",
          "要求の両段階を実際に追えるか確かめられる。",
          "受信からの経過を追えない。",
          "記録が要件を満たす証拠ではない。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/"
      }
    ]
  }
};
