window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "仮想マシンのデプロイ",
        "prompt": "同じLinuxイメージから複数の仮想マシンを配備する。イメージは作り直さず、各インスタンスの初回起動時にクラウドが渡すユーザーデータを読み取り、個別のホスト名を設定したい。ゲストOS側でこの初期化を担うものはどれか。",
        "choices": [
          "Packer",
          "cloud-init",
          "qemu-img",
          "virsh"
        ],
        "correct": 1,
        "reasons": [
          "共通のマシンイメージを構築するためのツールで、各ゲストの初回起動時にユーザーデータを読む役割とは異なる。",
          "ゲスト内でメタデータやユーザーデータを読み、ホスト名などの初期設定を行える。",
          "仮想ディスクイメージの作成や変換、情報表示を行う。",
          "libvirtを通じて仮想マシンの起動や停止などを管理するクライアントである。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 2,
        "category": "仮想マシンの管理",
        "prompt": "同じ物理サーバーで、異なる版のLinuxカーネルを同時に起動して動作を比較したい。各環境に独立したカーネルが必要なとき、どの構成を選ぶか。",
        "choices": [
          "通常のLinuxコンテナを2個作る",
          "ディレクトリを二つに分ける",
          "ログイン利用者を二人に分ける",
          "ゲストOSを持つ仮想マシンを2台用意する"
        ],
        "correct": 3,
        "reasons": [
          "ホストのカーネルを共用する。",
          "ファイルの置き場所を変えてもカーネルは分かれない。",
          "利用者が異なっても同じOSが動作する。",
          "それぞれのゲストが自分のカーネルを起動できる。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 3,
        "category": "仮想マシンの管理",
        "prompt": "保守対象の物理ホストから別のホストへ、稼働中の仮想マシンのメモリ状態も引き継ぎ、停止時間をできるだけ短くしたい。両ホストは移行要件を満たしている。どの方式か。",
        "choices": [
          "ライブマイグレーション",
          "コールドマイグレーション",
          "ディスクの複製",
          "テンプレートからの新規作成"
        ],
        "correct": 0,
        "reasons": [
          "稼働中に状態を転送して切り替え時の停止を短くする。",
          "停止した状態で移すので移行中の停止が必要になる。",
          "ディスクだけでは実行中のメモリ状態を引き継げない。",
          "既存の処理を継続する環境にはならない。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 4,
        "category": "仮想マシンの管理",
        "prompt": "標準的なXen構成で、起動時に最初に作成され、他のドメインを管理するツールが動く管理用ドメインはどれか。",
        "choices": [
          "DomU",
          "Xenハイパーバイザー",
          "Dom0",
          "xl"
        ],
        "correct": 2,
        "reasons": [
          "通常のゲストドメインの呼称である。",
          "ドメインの下で資源を管理する層でありドメイン自体ではない。",
          "管理ツールやデバイス制御などを担う特別なドメインである。",
          "管理作業を行うコマンドの名称である。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 5,
        "category": "仮想マシンの管理",
        "prompt": "Linux上のQEMUで、ホストと同じCPUアーキテクチャのゲストを動かす。CPUの仮想化支援機能をLinuxカーネル経由で使うアクセラレーターはどれか。",
        "choices": [
          "TCG",
          "VNC",
          "KVM",
          "qcow2"
        ],
        "correct": 2,
        "reasons": [
          "命令をソフトウェアで変換して実行する。",
          "画面表示や入力を遠隔で扱う仕組みである。",
          "Linuxの仮想化機能を通じてハードウェア支援を利用する。",
          "仮想ディスクの形式である。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 6,
        "category": "仮想マシンの管理",
        "prompt": "libvirtで登録済みの仮想マシンを棚卸しする。停止中も含むドメインの一覧を端末で確認したい。どれを選ぶか。",
        "choices": [
          "virsh list",
          "virsh list --all",
          "virsh net-list --all",
          "virsh pool-list --all"
        ],
        "correct": 1,
        "reasons": [
          "既定では稼働中のドメインに限られる。",
          "稼働中と停止中のドメインをまとめて表示する。",
          "仮想ネットワークを列挙する。",
          "ストレージプールを列挙する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 7,
        "category": "仮想マシンの管理",
        "prompt": "libvirtで複数の仮想ディスクをまとめて管理する。個々のディスクをボリュームと呼ぶとき、その格納領域をまとめる管理単位はどれか。",
        "choices": [
          "ドメイン",
          "仮想ネットワーク",
          "スナップショット",
          "ストレージプール"
        ],
        "correct": 3,
        "reasons": [
          "仮想マシンを表す単位である。",
          "仮想マシン間などの通信を扱う。",
          "特定時点の状態を記録する。",
          "ボリュームを収容する領域を抽象化する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 8,
        "category": "仮想マシンの管理",
        "prompt": "libvirtで管理する仮想マシンの構成をレビューする。対象ドメインの仮想CPUやデバイス構成をXMLとして出力するvirshのサブコマンドはどれか。",
        "choices": [
          "dumpxml",
          "domstate",
          "domiflist",
          "domblklist"
        ],
        "correct": 0,
        "reasons": [
          "ドメインの構成をXMLで表示する。",
          "ドメインの実行状態を表示する。",
          "ネットワークインターフェースの一覧に限られる。",
          "ブロックデバイスの一覧に限られる。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 9,
        "category": "仮想マシンの管理",
        "prompt": "停止済みの仮想マシンのディスクイメージを受け取った。変換前に形式と仮想容量、実際のディスク使用量を確認したい。どれを使うか。",
        "choices": [
          "qemu-img convert",
          "qemu-img info",
          "qemu-img resize",
          "qemu-img create"
        ],
        "correct": 1,
        "reasons": [
          "別形式への変換などで出力イメージを作る。",
          "形式や仮想サイズとディスク使用量を表示する。",
          "イメージの仮想サイズを変更する。",
          "新しいイメージを作成する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 10,
        "category": "コンテナ仮想化",
        "prompt": "同一ホストのコンテナごとにCPUやメモリの使用量を集計し、上限を管理したい。Linuxでこれを支える機能はどれか。",
        "choices": [
          "cgroups",
          "PID名前空間",
          "OverlayFS",
          "ブリッジ"
        ],
        "correct": 0,
        "reasons": [
          "プロセス群の資源消費を計測し制限できる。",
          "プロセス番号の見え方を分ける。",
          "複数のファイル層を重ねて見せる。",
          "ネットワーク上のフレームを中継する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 11,
        "category": "コンテナ仮想化",
        "prompt": "複数のLinuxコンテナがそれぞれ独自のホスト名を持てるようにする。ホスト名の見え方を分ける名前空間はどれか。",
        "choices": [
          "IPC",
          "Mount",
          "Network",
          "UTS"
        ],
        "correct": 3,
        "reasons": [
          "共有メモリなどのプロセス間通信資源を分離する。",
          "マウントポイントの見え方を分離する。",
          "通信インターフェースや経路表などを分離する。",
          "ホスト名やNISドメイン名を分離する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 12,
        "category": "コンテナ仮想化",
        "prompt": "従来のLXCツールを使う管理端末で、ホスト上の複数のコンテナ名と稼働状態を表形式で一覧にしたい。どれが適切か。",
        "choices": [
          "lxc-info -n",
          "lxc-console",
          "lxc-ls --fancy",
          "lxc-wait"
        ],
        "correct": 2,
        "reasons": [
          "後に指定する個別コンテナの情報を調べる。",
          "特定のコンテナのコンソールに接続する。",
          "コンテナの名前や状態などを列に分けて表示する。",
          "指定した状態になるまで待機する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 13,
        "category": "コンテナ仮想化",
        "prompt": "LXCのシステムコンテナを設計する。起動時にゲストのルートとして見せるOSのファイル群を指定する設定項目はどれか。",
        "choices": [
          "lxc.rootfs.path",
          "lxc.uts.name",
          "lxc.start.auto",
          "lxc.net.0.type"
        ],
        "correct": 0,
        "reasons": [
          "ルートファイルシステムの場所を指定する。",
          "コンテナのホスト名を指定する。",
          "自動起動の対象を指定する。",
          "最初のネットワークデバイスの種類を指定する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 14,
        "category": "コンテナ仮想化",
        "prompt": "Dockerでアプリを更新する際にコンテナを作り直す。利用者が登録した画像はコンテナの寿命と切り離し、Dockerに保存領域を管理させたい。どれを選ぶか。",
        "choices": [
          "コンテナの書き込み層",
          "tmpfsマウント",
          "イメージのタグ",
          "名前付きボリューム"
        ],
        "correct": 3,
        "reasons": [
          "コンテナの削除に伴って失われる。",
          "停止を越えてデータを保持する用途には向かない。",
          "イメージへの参照名であり画像データの格納領域ではない。",
          "同じボリュームを新しいコンテナにも接続できる。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 15,
        "category": "コンテナ仮想化",
        "prompt": "Dockerfileでビルド時に依存パッケージを導入し、その結果をイメージに含めたい。ビルド中にコマンドを実行する指令はどれか。",
        "choices": [
          "CMD",
          "ENTRYPOINT",
          "RUN",
          "WORKDIR"
        ],
        "correct": 2,
        "reasons": [
          "コンテナ起動時の既定のコマンドや引数を定める。",
          "起動時に実行するプログラムを定める。",
          "ビルド工程としてコマンドを実行する。",
          "後続の処理の作業ディレクトリを定める。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 16,
        "category": "コンテナ仮想化",
        "prompt": "コンテナイメージの再現性を確保したい。同じタグが後日更新されても、レジストリ内の特定のイメージ内容を参照する識別子はどれか。",
        "choices": [
          "latestタグ",
          "ダイジェスト",
          "リポジトリ名",
          "コンテナ名"
        ],
        "correct": 1,
        "reasons": [
          "別のイメージを指すよう更新できる。",
          "内容に基づく識別子で対象を固定できる。",
          "複数の版を収容する名前である。",
          "作成されたコンテナの識別に使う。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 17,
        "category": "コンテナ仮想化",
        "prompt": "Kubernetes上のアプリを複数の環境に配備する。マニフェストのひな型と既定値をチャートにまとめ、環境ごとに値を変えてリリースを管理したい。何を使うか。",
        "choices": [
          "Docker Compose",
          "Docker Swarm",
          "LXC",
          "Helm"
        ],
        "correct": 3,
        "reasons": [
          "複数コンテナをサービスとして定義するがチャートの管理は担わない。",
          "Dockerのクラスタを管理する仕組みである。",
          "Linuxのシステムコンテナを扱う。",
          "チャートからKubernetesのリソースを構成しリリースを管理する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 18,
        "category": "仮想マシンのデプロイ",
        "prompt": "開発環境の仮想ネットワークとVMを宣言的に定義し、プロバイダーを通じて構築する。適用前に現在の状態と構成の差から変更計画を確認できるツールはどれか。",
        "choices": [
          "Packer",
          "Terraform",
          "cloud-init",
          "qemu-img"
        ],
        "correct": 1,
        "reasons": [
          "配備前のマシンイメージを構築する。",
          "宣言した構成からインフラの変更計画を作成できる。",
          "インスタンス起動時の初期設定を担う。",
          "仮想ディスクイメージを操作する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 19,
        "category": "仮想マシンのデプロイ",
        "prompt": "社内の標準OSと共通ソフトを含むマシンイメージを、複数のクラウド向けに同じ構築手順から反復作成したい。主にこの工程を担うものはどれか。",
        "choices": [
          "cloud-init",
          "virsh",
          "Packer",
          "Docker Compose"
        ],
        "correct": 2,
        "reasons": [
          "起動したインスタンスの初期化を担当する。",
          "libvirtが管理するリソースを操作する。",
          "ビルダーやプロビジョナーを組み合わせてイメージを構築する。",
          "コンテナを組み合わせたサービス構成を扱う。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 20,
        "category": "仮想マシンのデプロイ",
        "prompt": "Vagrantでチームの開発用VMを共有する。使用するBoxやネットワーク、プロビジョニングの指定をプロジェクトに保存する標準ファイルはどれか。",
        "choices": [
          "Vagrantfile",
          "Dockerfile",
          "compose.yaml",
          "user-data"
        ],
        "correct": 0,
        "reasons": [
          "環境の定義を記述してチームで共有できる。",
          "コンテナイメージのビルド手順を記述する。",
          "Composeのサービス構成を記述する。",
          "cloud-initなどに渡す初期化データである。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      }
    ]
  }
};
