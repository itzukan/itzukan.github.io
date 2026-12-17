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
      }
    ]
  }
};
