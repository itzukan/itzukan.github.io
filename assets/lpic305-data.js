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
      },
      {
        "number": 21,
        "category": "コンテナ仮想化",
        "prompt": "Dockerで稼働中の自社アプリのログを確認する。docker logsで時刻範囲を指定せず、末尾の50行だけを一度表示するにはどのオプションを選ぶか。",
        "choices": [
          "--follow",
          "--since 50m",
          "--tail 50",
          "--timestamps"
        ],
        "correct": 2,
        "reasons": [
          "新しい出力を継続して追跡するため、一度だけの表示には合わない。",
          "直近50分間を対象にするので行数は決まらない。",
          "末尾から表示する行数を50行に制限する。",
          "各行に時刻を付けるが行数は制限しない。"
        ],
        "reference": "https://docs.docker.com/reference/cli/docker/container/logs/"
      },
      {
        "number": 22,
        "category": "仮想マシンの管理",
        "prompt": "仮想マシンのバックアップ対象を棚卸しする。libvirtの特定ドメインについて、仮想ディスクのターゲット名と接続元ファイルの対応を一覧にするvirshのサブコマンドはどれか。",
        "choices": [
          "domblklist",
          "domiflist",
          "pool-list",
          "domstate"
        ],
        "correct": 0,
        "reasons": [
          "ドメインのブロックデバイスについてターゲットとソースを表示する。",
          "ネットワークインターフェースの情報を表示する。",
          "ストレージプールの一覧であり、個々のゲストへの接続関係は示さない。",
          "仮想マシンの稼働状態を表示する。"
        ],
        "reference": "https://www.libvirt.org/manpages/virsh.html#domblklist"
      },
      {
        "number": 23,
        "category": "コンテナ仮想化",
        "prompt": "開発用PCの単一のDockerホストで、Webアプリとデータベースの2サービスを一つのYAMLファイルに定義し、まとめて起動・停止したい。クラスタを構築せずに使える専用ツールはどれか。",
        "choices": [
          "Dockerfile",
          "Docker Compose",
          "Helm",
          "Docker Swarm"
        ],
        "correct": 1,
        "reasons": [
          "イメージのビルド手順を記述するファイルである。",
          "複数サービスの構成を定義し、プロジェクト単位で起動や停止ができる。",
          "Kubernetes上のアプリをチャートとして管理する。",
          "複数のサービスをクラスタとして運用するための仕組みである。"
        ],
        "reference": "https://docs.docker.com/compose/"
      },
      {
        "number": 24,
        "category": "仮想マシンのデプロイ",
        "prompt": "Vagrantで新しい開発用VMを作る。チームで再利用するベースイメージをパッケージにしたものを何と呼ぶか。",
        "choices": [
          "Provider",
          "Provisioner",
          "Vagrantfile",
          "Box"
        ],
        "correct": 3,
        "reasons": [
          "VirtualBoxなど仮想マシンを実際に動かす基盤との連携を担う。",
          "ゲスト内のソフトウェア導入などを自動化する。",
          "利用するイメージ名や環境設定を記述するファイルである。",
          "仮想マシンの作成元として再利用する基本イメージをまとめたものである。"
        ],
        "reference": "https://developer.hashicorp.com/vagrant/docs/boxes"
      },
      {
        "number": 25,
        "category": "仮想マシンの管理",
        "prompt": "Xenの運用担当者が、ホスト上で動いている各ドメインの名前、ID、メモリ、仮想CPU数を一覧で確認したい。どれを使うか。",
        "choices": [
          "xl info",
          "xl list",
          "xl dmesg",
          "xl console"
        ],
        "correct": 1,
        "reasons": [
          "ホスト全体のCPUやメモリなどの情報を示す。",
          "ドメインごとに名前やID、割り当て資源、状態を表示する。",
          "Xenハイパーバイザーのメッセージを表示する。",
          "指定したドメインのコンソールに接続する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 26,
        "category": "仮想マシンの管理",
        "prompt": "QEMUのゲストで、従来の物理機器を模倣する方式に比べてディスクやネットワークの入出力の負荷を抑えたい。仮想化を前提に設計されたデバイスと対応するゲストドライバーの組み合わせはどれか。",
        "choices": [
          "VNC",
          "UEFI",
          "QCOW2",
          "VirtIO"
        ],
        "correct": 3,
        "reasons": [
          "遠隔で画面や入力をやり取りする仕組みである。",
          "OSの起動などに使うファームウェアの仕様である。",
          "仮想ディスクの格納形式でありネットワーク機器を扱わない。",
          "仮想環境向けの共通インターフェースでゲストとホストが協調する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 27,
        "category": "仮想マシンの管理",
        "prompt": "QEMUの仮想マシンをバックアップする際、管理基盤からゲストOSと連携して対応ファイルシステムを一時的に静止し、処理後に再開したい。ゲスト内で要求を受けるものはどれか。",
        "choices": [
          "QEMU Guest Agent",
          "qemu-img",
          "virsh",
          "VNCビューアー"
        ],
        "correct": 0,
        "reasons": [
          "ゲスト内で動きファイルシステムの静止や解除の要求に応じる。",
          "ディスクイメージを扱うユーティリティである。",
          "管理側からlibvirtを操作するクライアントである。",
          "遠隔の画面を表示するクライアントである。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 28,
        "category": "仮想マシンの管理",
        "prompt": "libvirtに永続定義した仮想マシンを、次回以降ホストの起動時に自動で起動したい。対象ドメインに設定するvirshのサブコマンドはどれか。",
        "choices": [
          "start",
          "resume",
          "autostart",
          "dominfo"
        ],
        "correct": 2,
        "reasons": [
          "停止中のドメインをその場で起動する。",
          "一時停止中の処理を再開する。",
          "ホスト起動時などにドメインが自動起動するよう設定する。",
          "ドメインの情報を表示する。"
        ],
        "reference": "https://www.libvirt.org/manpages/virsh.html#autostart"
      },
      {
        "number": 29,
        "category": "仮想マシンの管理",
        "prompt": "物理LAN上の他の端末と同じレイヤー2のネットワークに仮想マシンを参加させたい。有線の物理NICとゲストの仮想NICを仮想スイッチでつなぐ構成はどれか。",
        "choices": [
          "ホストでのNAT接続",
          "外部接続のない隔離ネットワーク",
          "物理NICを含むブリッジ接続",
          "ゲスト内のループバック"
        ],
        "correct": 2,
        "reasons": [
          "別のアドレス空間からアドレス変換を介して通信する。",
          "物理LANへ転送する接続がない。",
          "同じリンク上でEthernetフレームを転送できる。",
          "ゲスト自身の内部通信に限られる。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 30,
        "category": "仮想マシンの管理",
        "prompt": "libvirtで稼働中の仮想マシンが参照する仮想ディスクについて、読み書きの回数やバイト数を確認したい。virshでブロックデバイスの入出力統計を返すものはどれか。",
        "choices": [
          "domblklist",
          "domifstat",
          "dommemstat",
          "domblkstat"
        ],
        "correct": 3,
        "reasons": [
          "ディスクの接続先やソースを列挙する。",
          "ネットワークの送受信統計を取得する。",
          "メモリに関する統計を取得する。",
          "指定ディスクの読み書きの統計を取得する。"
        ],
        "reference": "https://www.libvirt.org/manpages/virsh.html#domblkstat"
      },
      {
        "number": 31,
        "category": "仮想マシンの管理",
        "prompt": "研修用VMを共通の読み取り専用ベースイメージから複数作成した。各VMの変更分だけを別のqcow2ファイルに保存している。別ホストへ移す際の注意点はどれか。",
        "choices": [
          "差分が参照するベースも用意し参照関係を保つ",
          "差分ファイルだけを移せば常に完結する",
          "ベースだけを移せば各自の編集も残る",
          "同じ容量の空ディスクをベースにする"
        ],
        "correct": 0,
        "reasons": [
          "未変更部分はベースから読み取るので差分だけでは完結しない。",
          "差分に未変更部分のデータが含まれるとは限らない。",
          "個別に書き込んだ内容は差分側にある。",
          "容量が同じでも元のデータは復元されない。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 32,
        "category": "仮想マシンの管理",
        "prompt": "更新前のVMでスナップショットを取得した。元ディスクと差分は同じストレージ装置上にある。装置全体の故障にも備えるために必要な対策はどれか。",
        "choices": [
          "同じ装置で取得間隔だけを短くする",
          "別の障害領域に復元可能なバックアップを作成し復元を確認する",
          "同じ装置内で差分の名前を変える",
          "仮想マシンの構成XMLだけを別途保管する"
        ],
        "correct": 1,
        "reasons": [
          "復旧時点を細かくしても装置故障の影響は共通である。",
          "元の装置を失っても必要なデータと構成を取り戻せるか検証できる。",
          "ファイル名を変えても保存先は変わらない。",
          "構成だけではディスク内の業務データは戻らない。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 33,
        "category": "コンテナ仮想化",
        "prompt": "Linuxコンテナの設計で、プロセス群が利用できるシステムコールを用途に応じて制限する仕組みを選びたい。どれが直接この役割を担うか。",
        "choices": [
          "seccomp",
          "cgroups",
          "UTS名前空間",
          "OverlayFS"
        ],
        "correct": 0,
        "reasons": [
          "システムコールをフィルターする仕組みである。",
          "CPUやメモリなどの資源使用量を管理する。",
          "ホスト名などの見え方を分ける。",
          "複数のファイルシステム層を重ねる。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 34,
        "category": "コンテナ仮想化",
        "prompt": "従来のLXCツールで、起動に時間のかかるコンテナが指定の状態になった後に次の管理処理へ進みたい。一定秒数を決め打ちせず状態の変化を待つものはどれか。",
        "choices": [
          "lxc-info",
          "lxc-ls",
          "lxc-console",
          "lxc-wait"
        ],
        "correct": 3,
        "reasons": [
          "状態などの情報をその時点で表示する。",
          "コンテナを一覧にする。",
          "コンテナのコンソールに接続する。",
          "対象が指定状態になるまで待機できる。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 35,
        "category": "コンテナ仮想化",
        "prompt": "開発チームがDockerイメージのビルド時間を短縮したい。依存関係の定義は月に一度、アプリのソースは毎日変わる。依存関係の導入にソース本体が不要なら、キャッシュを活用しやすい順序はどれか。",
        "choices": [
          "ソース全体をコピーした後で依存関係を導入する",
          "依存定義だけをコピーし、依存導入後にソースをコピーする",
          "毎回キャッシュを使わずに依存関係を導入する",
          "毎回異なる時刻を書き込んだファイルを導入前にコピーする"
        ],
        "correct": 1,
        "reasons": [
          "日々の変更で導入より前の層が変わる。",
          "ソースだけが変わる場合は導入までの層を再利用できる。",
          "既存の導入結果を活用できない。",
          "内容の変化で後続の処理も再実行されやすい。"
        ],
        "reference": "https://docs.docker.com/build/cache/optimize/"
      },
      {
        "number": 36,
        "category": "コンテナ仮想化",
        "prompt": "Dockerでビルド用のコンパイラーと実行用の環境を分けたい。最終イメージには生成した実行ファイルと必要なランタイムだけを含める。適した設計はどれか。",
        "choices": [
          "ビルド環境をそのまま最終イメージにしてタグを変える",
          "起動時のコマンドだけを変更する",
          "複数のFROMで段階を分け、後段へ成果物だけをコピーする",
          "全ソースを含むイメージの公開ポートだけを変更する"
        ],
        "correct": 2,
        "reasons": [
          "タグを変えてもコンパイラーは残る。",
          "実行内容が変わっても格納済みのファイルは変わらない。",
          "ビルド用の環境を最終段階に丸ごと含めずに済む。",
          "通信設定はイメージに含めるファイルを選別しない。"
        ],
        "reference": "https://docs.docker.com/build/building/multi-stage/"
      },
      {
        "number": 37,
        "category": "コンテナ仮想化",
        "prompt": "同じDockerホストの2つのコンテナを、IPアドレスを固定せずコンテナ名で通信させたい。外部DNSや古いリンク機能を使わない場合、適した構成はどれか。",
        "choices": [
          "既定のbridgeに接続するだけにする",
          "同じ名前付きボリュームを接続する",
          "同じユーザー定義ブリッジネットワークに接続する",
          "両方をネットワークなしで起動する"
        ],
        "correct": 2,
        "reasons": [
          "既定のブリッジでは同じ自動名前解決は提供されない。",
          "ストレージの共有は通信相手の名前を解決しない。",
          "組み込みの名前解決を利用して相手を名前で指定できる。",
          "互いに通信するネットワークがない。"
        ],
        "reference": "https://docs.docker.com/engine/network/drivers/bridge/"
      },
      {
        "number": 38,
        "category": "コンテナ仮想化",
        "prompt": "Kubernetesで同一アプリのPodを3個に保ちつつ、イメージを段階的に更新したい。複製数とローリング更新の方針を宣言する対象はどれか。",
        "choices": [
          "Deployment",
          "Service",
          "ConfigMap",
          "Job"
        ],
        "correct": 0,
        "reasons": [
          "ReplicaSetを管理しながら指定した複製数と更新方針を反映する。",
          "通信先のPodへの安定した窓口を提供する。",
          "アプリの設定データを保持する。",
          "完了するまで実行する処理を管理する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
      },
      {
        "number": 39,
        "category": "仮想マシンのデプロイ",
        "prompt": "Packerで同じOSの初期設定を複数のイメージに組み込みたい。ビルド用VMの起動後にパッケージを導入し、ファイルを配置する処理をどの要素に持たせるか。",
        "choices": [
          "Builder",
          "Post-processor",
          "Variable",
          "Provisioner"
        ],
        "correct": 3,
        "reasons": [
          "対象プラットフォームでマシンを起動しイメージを作る基盤を担う。",
          "ビルドの出力を受けて追加処理を行う。",
          "テンプレートに渡す値を定義する。",
          "イメージの作成中にゲスト内の設定作業を行う。"
        ],
        "reference": "https://developer.hashicorp.com/packer/docs/provisioners"
      },
      {
        "number": 40,
        "category": "仮想マシンのデプロイ",
        "prompt": "Vagrantでホスト側のソースを編集し、同じ変更を開発用VM内からも利用したい。対応するプロバイダーでホストのディレクトリとゲストのパスを対応付ける機能はどれか。",
        "choices": [
          "Forwarded Ports",
          "Synced Folders",
          "Box",
          "Provider"
        ],
        "correct": 1,
        "reasons": [
          "ホストのポートからゲストのサービスへ通信を転送する。",
          "ホストとゲストの間で作業ディレクトリを共有できる。",
          "VMの作成元となるイメージを提供する。",
          "仮想マシンを動かす基盤との連携を担う。"
        ],
        "reference": "https://developer.hashicorp.com/vagrant/docs/synced-folders"
      },
      {
        "number": 41,
        "category": "コンテナ仮想化",
        "prompt": "自社のWebアプリはプロセスが動いていても応答が返らないことがある。コンテナ起動後に定期的に応答を確認し、Dockerが正常性を判定できるようにするDockerfileの指令はどれか。",
        "choices": [
          "EXPOSE",
          "HEALTHCHECK",
          "STOPSIGNAL",
          "LABEL"
        ],
        "correct": 1,
        "reasons": [
          "アプリが待ち受けるポートを示すが、応答の確認は行わない。",
          "定期実行する検査を定義し、その終了状態からコンテナの正常性を判定できる。",
          "停止時に送るシグナルを指定する。",
          "イメージに説明などのメタデータを付ける。"
        ],
        "reference": "https://docs.docker.com/reference/dockerfile/#healthcheck"
      },
      {
        "number": 42,
        "category": "仮想マシンの管理",
        "prompt": "古い業務ソフトの検証用に、手元のx86サーバーとは異なる命令セットのCPU向けに作られたOSを、そのまま動かしたい。QEMUで命令を変換しながら実行する仕組みはどれか。",
        "choices": [
          "TCGによるエミュレーション",
          "KVMによるハードウェア支援だけを使う",
          "仮想ディスク形式の変換",
          "仮想CPU数の増加"
        ],
        "correct": 0,
        "reasons": [
          "異なるCPU向けの命令をホストで実行できる形に変換する。",
          "異なる命令セットを変換する機能ではない。",
          "ディスク形式が変わってもプログラムの命令は変換されない。",
          "処理単位を増やしても異なる命令セットには対応できない。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 43,
        "category": "仮想マシンの管理",
        "prompt": "Xenの構成図で、ゲストのフロントエンドと管理側のバックエンドがデバイスの構成情報や接続状態を共有する階層型の情報ストアはどれか。",
        "choices": [
          "Xenのイベントチャネル",
          "仮想ディスク",
          "XenStore",
          "xl"
        ],
        "correct": 2,
        "reasons": [
          "相手へのイベント通知を担い、構成情報を階層管理しない。",
          "主にゲストのファイルシステムなどを保持する。",
          "ドメイン間で設定や状態などの情報を交換する。",
          "管理者がドメインを操作するツールである。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 44,
        "category": "仮想マシンの管理",
        "prompt": "QEMUで動くVMの設定をレビューする。ゲストに見せるプロセッサーのソケット数、コア数、スレッド数を指定する項目はどれか。",
        "choices": [
          "-m",
          "-smp",
          "-name",
          "-boot"
        ],
        "correct": 1,
        "reasons": [
          "ゲストのメモリ容量を指定する。",
          "仮想CPU数やCPUトポロジーを指定する。",
          "仮想マシンの名前を指定する。",
          "起動デバイスの順序などを指定する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 45,
        "category": "仮想マシンの管理",
        "prompt": "libvirtで稼働中のVMの次回起動用設定を変更した。現在の設定と混同せず、永続定義のXMLを読み出すvirshの操作はどれか。",
        "choices": [
          "稼働中に通常のdumpxmlを使う",
          "domstateで状態を調べる",
          "net-dumpxmlを使う",
          "dumpxmlに--inactiveを付ける"
        ],
        "correct": 3,
        "reasons": [
          "現在有効な実行時の構成が表示される。",
          "稼働状態は分かるが構成XMLは出力されない。",
          "仮想ネットワークの定義が対象である。",
          "現在の実行状態ではなく次回の起動に使う非稼働時の定義を表示する。"
        ],
        "reference": "https://www.libvirt.org/manpages/virsh.html#dumpxml"
      },
      {
        "number": 46,
        "category": "仮想マシンの管理",
        "prompt": "libvirtで複数の管理対象ホストを切り替えている。現在のvirsh対話セッションがどの接続先を使用しているか、接続URIそのものを確認したい。どのサブコマンドを使うか。",
        "choices": [
          "hostname",
          "uri",
          "nodeinfo",
          "version"
        ],
        "correct": 1,
        "reasons": [
          "接続先のホスト名のみでURI全体は表示しない。",
          "現在の接続の正規化されたURIを表示する。",
          "ホストのCPUやメモリなどを表示する。",
          "ライブラリやハイパーバイザーの版を表示する。"
        ],
        "reference": "https://www.libvirt.org/manpages/virsh.html#uri"
      },
      {
        "number": 47,
        "category": "仮想マシンの管理",
        "prompt": "ホストの増設後、各VMに割り当てたメモリ量とは別に、特定のゲストから報告されるメモリ統計を点検したい。対応するバルーンドライバーと統計収集は設定済みである。virshで何を使うか。",
        "choices": [
          "domblkstat",
          "domifstat",
          "dommemstat",
          "freecell"
        ],
        "correct": 2,
        "reasons": [
          "仮想ディスクの入出力統計を表示する。",
          "ネットワークの通信統計を表示する。",
          "対象ドメインの利用可能なメモリ統計を取得する。",
          "ホストのNUMAセルの空きメモリを表示する。"
        ],
        "reference": "https://www.libvirt.org/manpages/virsh.html#dommemstat"
      },
      {
        "number": 48,
        "category": "仮想マシンの管理",
        "prompt": "libvirtのディレクトリ型ストレージプールに管理者が別のツールでディスクイメージを追加した。ファイルは存在するがボリューム一覧に出てこない。プールの内容を再走査するvirshの操作はどれか。",
        "choices": [
          "pool-list",
          "vol-info",
          "pool-autostart",
          "pool-refresh"
        ],
        "correct": 3,
        "reasons": [
          "プールを一覧表示するだけで内容の再走査を指示しない。",
          "認識済みボリュームの情報を取得する。",
          "プールの自動起動を設定する。",
          "プールを再確認して管理中のボリューム情報を更新する。"
        ],
        "reference": "https://www.libvirt.org/manpages/virsh.html#pool-refresh"
      },
      {
        "number": 49,
        "category": "仮想マシンの管理",
        "prompt": "停止したVMのディスクを、移行先が受け付けるraw形式の別ファイルとして用意したい。元のqcow2イメージを残したまま形式を変えるqemu-imgのサブコマンドはどれか。",
        "choices": [
          "convert",
          "info",
          "resize",
          "compare"
        ],
        "correct": 0,
        "reasons": [
          "入力を読み指定した出力形式のイメージを作る。",
          "既存イメージの情報を読み取る。",
          "仮想容量を変更する。",
          "二つのイメージの内容を比較する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 50,
        "category": "コンテナ仮想化",
        "prompt": "コンテナ内からはアプリがプロセス番号1に見え、ホストからは同じプロセスが別の番号に見える。番号の見え方を分けるLinuxの仕組みはどれか。",
        "choices": [
          "UTS名前空間",
          "マウント名前空間",
          "PID名前空間",
          "ネットワーク名前空間"
        ],
        "correct": 2,
        "reasons": [
          "ホスト名などを分ける。",
          "マウントの一覧を分ける。",
          "階層ごとにプロセス番号を割り当てられる。",
          "ネットワーク機器や経路などを分ける。"
        ],
        "reference": "https://man7.org/linux/man-pages/man7/pid_namespaces.7.html"
      },
      {
        "number": 51,
        "category": "コンテナ仮想化",
        "prompt": "Linuxのコンテナ基盤で、OCIのランタイム仕様に沿ったバンドルからコンテナを生成・実行する低水準ランタイムの例はどれか。",
        "choices": [
          "Helm",
          "Docker Compose",
          "レジストリ",
          "runc"
        ],
        "correct": 3,
        "reasons": [
          "Kubernetesアプリのチャートを管理する。",
          "複数サービスの構成を扱う。",
          "イメージなどの保管と配布を担う。",
          "OCIの仕様に従いコンテナの実行を担う。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 52,
        "category": "コンテナ仮想化",
        "prompt": "LXDで研修用コンテナを多数管理する。共通のデバイス設定や資源制限をひとまとめにし、複数の既存インスタンスに適用して一元管理したい。何を使うか。",
        "choices": [
          "プロファイル",
          "イメージの別名",
          "スナップショット",
          "ストレージプール"
        ],
        "correct": 0,
        "reasons": [
          "設定とデバイスをまとめて複数のインスタンスから参照できる。",
          "イメージに分かりやすい参照名を付ける。",
          "ある時点のインスタンスの状態を保存する。",
          "ボリュームの格納領域を管理する。"
        ],
        "reference": "https://documentation.ubuntu.com/lxd/latest/profiles/"
      },
      {
        "number": 53,
        "category": "コンテナ仮想化",
        "prompt": "LXDのコンテナで、CPU数の制限は変えずに使用できるメモリ量の上限を指定したい。どの設定キーが対応するか。",
        "choices": [
          "limits.cpu",
          "limits.memory",
          "limits.processes",
          "boot.autostart"
        ],
        "correct": 1,
        "reasons": [
          "使用するCPUの数や集合を指定する。",
          "インスタンスが使用できるメモリ量を制限する。",
          "プロセス数を制限する。",
          "自動起動の有無を設定する。"
        ],
        "reference": "https://documentation.ubuntu.com/lxd/latest/reference/instance_options/"
      },
      {
        "number": 54,
        "category": "コンテナ仮想化",
        "prompt": "Dockerの保守担当者が、停止したコンテナの終了コードとマウント情報を、再起動せずに構造化された形式で確認したい。どの操作が適切か。",
        "choices": [
          "docker container inspect",
          "docker container logs",
          "docker image history",
          "docker volume ls"
        ],
        "correct": 0,
        "reasons": [
          "停止したコンテナの状態やマウント情報をJSONで取得できる。",
          "標準出力や標準エラーなどのログを読む。",
          "イメージの構築履歴を表示する。",
          "ボリュームを列挙するが終了コードは得られない。"
        ],
        "reference": "https://docs.docker.com/reference/cli/docker/container/inspect/"
      },
      {
        "number": 55,
        "category": "コンテナ仮想化",
        "prompt": "Dockerの開発環境でホスト側の既存のソースディレクトリをコンテナ内から直接参照したい。ホストの編集結果をイメージの再構築なしで反映する方式はどれか。",
        "choices": [
          "DockerfileのCOPY",
          "tmpfsマウント",
          "イメージへのタグ追加",
          "バインドマウント"
        ],
        "correct": 3,
        "reasons": [
          "ビルド時点の内容を取り込むため後の変更には追従しない。",
          "一時的なメモリ上の領域を用意する。",
          "参照名を追加するだけでホストのファイルは共有しない。",
          "指定したホストのパスをコンテナのパスに対応付ける。"
        ],
        "reference": "https://docs.docker.com/engine/storage/bind-mounts/"
      },
      {
        "number": 56,
        "category": "コンテナ仮想化",
        "prompt": "Dockerfileで実行時の既定値を設定したい。起動時に別の値を渡さない限り、アプリが環境変数として受け取れる指令はどれか。",
        "choices": [
          "ARG",
          "ENV",
          "LABEL",
          "WORKDIR"
        ],
        "correct": 1,
        "reasons": [
          "ビルド時の変数であり単独では実行時の環境変数にならない。",
          "イメージに環境変数の既定値を保存する。",
          "イメージのメタデータを設定する。",
          "作業ディレクトリを設定する。"
        ],
        "reference": "https://docs.docker.com/reference/dockerfile/#env"
      },
      {
        "number": 57,
        "category": "コンテナ仮想化",
        "prompt": "Kubernetesの社内アプリで、更新によりPodのIPが変わっても他のPodから安定した名前で接続させたい。通常のクラスタ内通信用に用意するものはどれか。",
        "choices": [
          "ConfigMap",
          "Job",
          "ClusterIP型のService",
          "PersistentVolumeClaim"
        ],
        "correct": 2,
        "reasons": [
          "アプリの設定値を保持する。",
          "完了を目標に処理を実行する。",
          "安定したサービス名と仮想IPで対象のPodに接続できる。",
          "永続ストレージの割り当てを要求する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
      },
      {
        "number": 58,
        "category": "仮想マシンのデプロイ",
        "prompt": "OpenStackの運用分担表で、仮想マシンの起動や配置を担当するコンピュートサービスを選びたい。どれか。",
        "choices": [
          "Neutron",
          "Glance",
          "Nova",
          "Cinder"
        ],
        "correct": 2,
        "reasons": [
          "仮想ネットワークを管理する。",
          "マシンイメージを管理する。",
          "仮想マシンなどの計算資源を管理する。",
          "ブロックストレージを提供する。"
        ],
        "reference": "https://docs.openstack.org/nova/latest/"
      },
      {
        "number": 59,
        "category": "仮想マシンのデプロイ",
        "prompt": "cloud-initを使うイメージの初回起動テストで、初期設定の完了を確認してからアプリの動作確認を始めたい。外部のテスト処理からゲスト内で実行し、完了まで待機するのはどれか。",
        "choices": [
          "cloud-init status --wait",
          "cloud-init status",
          "cloud-init --version",
          "cloud-init analyze show"
        ],
        "correct": 0,
        "reasons": [
          "初期化の終了まで待って状態を返す。",
          "待機指定がなく現在の状態を返す。",
          "インストール済みの版を表示する。",
          "記録された起動処理の時間を分析する。"
        ],
        "reference": "https://cloudinit.readthedocs.io/en/latest/reference/cli.html"
      },
      {
        "number": 60,
        "category": "仮想マシンのデプロイ",
        "prompt": "Vagrantの開発用VMで動くWebサービスにホストのブラウザーから接続したい。ホスト側の指定ポートへの通信をゲストのWeb用ポートへ渡す機能はどれか。",
        "choices": [
          "Synced Folders",
          "Box",
          "Provisioner",
          "Forwarded Ports"
        ],
        "correct": 3,
        "reasons": [
          "ファイルの共有を設定する。",
          "仮想マシンの作成元を提供する。",
          "パッケージの導入などの初期設定を行う。",
          "ホストとゲストのポートを対応付けて通信を転送する。"
        ],
        "reference": "https://developer.hashicorp.com/vagrant/docs/networking/forwarded_ports"
      },
      {
        "number": 61,
        "category": "仮想マシンの管理",
        "prompt": "保守前に、libvirtが管理する特定の仮想マシンにどの時点のスナップショットがあるか確認したい。状態を変更せず名前と作成日時を一覧にするvirshのサブコマンドはどれか。",
        "choices": [
          "snapshot-list",
          "snapshot-current",
          "domblklist",
          "pool-list"
        ],
        "correct": 0,
        "reasons": [
          "指定ドメインのスナップショット名や作成日時、取得時の状態を一覧表示する。",
          "現在のスナップショットを調べるもので、全履歴は列挙しない。",
          "仮想ディスクの接続先とソースを一覧にする。",
          "ストレージプールを列挙する。"
        ],
        "reference": "https://www.libvirt.org/manpages/virsh.html#snapshot-list"
      },
      {
        "number": 62,
        "category": "仮想マシンの管理",
        "prompt": "複数の仮想ディスクを持つVMを他の仮想化製品へ引き渡す。ディスクだけでなく仮想ハードウェアの構成も記述して配布するための標準形式はどれか。",
        "choices": [
          "raw",
          "qcow2",
          "VMDK",
          "OVF"
        ],
        "correct": 3,
        "reasons": [
          "ディスク内容を直接格納する形式である。",
          "QEMUで使われる仮想ディスク形式である。",
          "仮想ディスクの形式でありVM全体の配布仕様ではない。",
          "仮想システムの構成と関連ファイルをまとめて記述する仕様である。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 63,
        "category": "仮想マシンの管理",
        "prompt": "保管庫にある停止済みの自社VMについて、ゲストを起動せずにOSの種類や版を調べ、結果をXMLで台帳に取り込みたい。どれを使うか。",
        "choices": [
          "virt-filesystems",
          "virt-diff",
          "virt-inspector",
          "qemu-img info"
        ],
        "correct": 2,
        "reasons": [
          "ファイルシステムやパーティションを列挙する。",
          "二つのディスクのファイル差分を調べる。",
          "ディスク内のOS情報などを調べXMLで出力する。",
          "イメージ形式や容量などを表示する。"
        ],
        "reference": "https://libguestfs.org/virt-inspector.1.html"
      },
      {
        "number": 64,
        "category": "仮想マシンの管理",
        "prompt": "VMのディスクイメージを別形式へ変換した。停止中の変換元と変換先で、ゲストから見えるディスクの内容が一致するかを形式の違いにかかわらず確認したい。qemu-imgのどの機能を使うか。",
        "choices": [
          "check",
          "compare",
          "info",
          "measure"
        ],
        "correct": 1,
        "reasons": [
          "一つの対応イメージの内部整合性を調べる。",
          "二つのイメージの論理的な内容を比較する。",
          "形式や容量の一致だけではデータの一致を確認できない。",
          "変換後に必要となる領域を見積もる。"
        ],
        "reference": "https://www.qemu.org/docs/master/tools/qemu-img.html"
      },
      {
        "number": 65,
        "category": "仮想マシンの管理",
        "prompt": "libvirtで排他利用する仮想ディスクを複数のVMが同時に書き込み用に開かないようにしたい。ロック用のドライバーとしてlockdを選んだ構成で、資源のロックを管理するデーモンはどれか。",
        "choices": [
          "virtlogd",
          "virtlockd",
          "dnsmasq",
          "radvd"
        ],
        "correct": 1,
        "reasons": [
          "仮想マシンのログを管理する。",
          "仮想マシンが使う資源のロックを管理する。",
          "仮想ネットワークでDNSやDHCPなどを提供する。",
          "IPv6のルーター広告を送る。"
        ],
        "reference": "https://libvirt.org/manpages/virtlockd.html"
      },
      {
        "number": 66,
        "category": "仮想マシンの管理",
        "prompt": "libvirtの仮想ネットワークで、ゲストに対してIPv4アドレスの自動配布とローカルの名前解決を提供する。標準的な構成で両方を担当するものはどれか。",
        "choices": [
          "dnsmasq",
          "virtlogd",
          "virtlockd",
          "qemu-img"
        ],
        "correct": 0,
        "reasons": [
          "DHCPとDNSの機能を提供できる。",
          "ゲストのログを扱う。",
          "資源の排他管理を担う。",
          "仮想ディスクを操作する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 67,
        "category": "仮想マシンの管理",
        "prompt": "QEMUで動作するゲストの状態を対話的に確認したい。QEMU自身が提供し、実行中の状態や仮想デバイスについて問い合わせられる管理用インターフェースはどれか。",
        "choices": [
          "ゲストのログインシェル",
          "VNCの画面表示",
          "仮想ディスクのイメージ",
          "QEMUモニター"
        ],
        "correct": 3,
        "reasons": [
          "ゲストOS内の通常操作を行う。",
          "ゲストのグラフィカルな画面を転送する。",
          "データの保存先であり対話用の窓口ではない。",
          "仮想マシンの内部状態などを管理側から確認できる。"
        ],
        "reference": "https://www.qemu.org/docs/master/system/monitor.html"
      },
      {
        "number": 68,
        "category": "仮想マシンの管理",
        "prompt": "Xenの準仮想化方式で、ゲストOSが仮想化環境を認識してハイパーバイザーに処理を依頼する呼び出しを何というか。",
        "choices": [
          "システムコール",
          "DNSクエリ",
          "ハイパーコール",
          "ルーター広告"
        ],
        "correct": 2,
        "reasons": [
          "通常はアプリからOSカーネルへ処理を要求する。",
          "名前解決などを要求する。",
          "ゲストOSからハイパーバイザーへサービスを要求する。",
          "IPv6ネットワークの情報を通知する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 69,
        "category": "コンテナ仮想化",
        "prompt": "Linuxコンテナごとに異なるファイルシステムのマウント構成を見せたい。マウントポイントの一覧を分離する機能はどれか。",
        "choices": [
          "マウント名前空間",
          "UTS名前空間",
          "PID名前空間",
          "IPC名前空間"
        ],
        "correct": 0,
        "reasons": [
          "プロセス群ごとに異なるマウント構成を持てる。",
          "ホスト名などを分離する。",
          "プロセス番号の見え方を分離する。",
          "共有メモリやメッセージキューなどを分離する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man7/mount_namespaces.7.html"
      },
      {
        "number": 70,
        "category": "コンテナ仮想化",
        "prompt": "コンテナ化した社内アプリに必要な特権操作が一つだけある。プロセスに与える特権を機能単位で分け、必要な範囲だけを許可するLinuxの仕組みはどれか。",
        "choices": [
          "cgroups",
          "OverlayFS",
          "ケーパビリティ",
          "PID名前空間"
        ],
        "correct": 2,
        "reasons": [
          "資源の割り当てや使用量を管理する。",
          "ファイルシステムの層を重ねる。",
          "従来の特権を複数の権限単位に分割する。",
          "プロセス番号を分離する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man7/capabilities.7.html"
      },
      {
        "number": 71,
        "category": "コンテナ仮想化",
        "prompt": "LXDで複数の開発チームの環境を管理する。チームごとにインスタンスなどの資源を論理的に分け、チーム単位で使用量に上限を設けたい。どの管理単位を使うか。",
        "choices": [
          "プロファイル",
          "イメージ",
          "スナップショット",
          "プロジェクト"
        ],
        "correct": 3,
        "reasons": [
          "複数のインスタンスに設定を共有するがチーム全体の使用量を合算する単位ではない。",
          "インスタンスを作る元のデータである。",
          "ある時点の状態を記録する。",
          "関連する資源をまとめ、プロジェクト全体に制限を設定できる。"
        ],
        "reference": "https://documentation.ubuntu.com/lxd/latest/projects/"
      },
      {
        "number": 72,
        "category": "コンテナ仮想化",
        "prompt": "LXDで標準イメージから新しいコンテナを作る。起動前に構成をレビューするため、作成だけを済ませて停止状態にしておきたい。どの操作が合うか。",
        "choices": [
          "lxc launch",
          "lxc init",
          "lxc start",
          "lxc list"
        ],
        "correct": 1,
        "reasons": [
          "作成に続いて起動する。",
          "インスタンスを作成するが起動しない。",
          "作成済みのインスタンスを起動する。",
          "既存インスタンスを一覧表示する。"
        ],
        "reference": "https://documentation.ubuntu.com/lxd/latest/reference/manpages/lxc/init/"
      },
      {
        "number": 73,
        "category": "コンテナ仮想化",
        "prompt": "Dockerホストの定時報告に稼働中のコンテナのCPU使用率とメモリ消費量を記載する。継続表示せずに一回分の統計を取得する操作はどれか。",
        "choices": [
          "docker ps",
          "docker system df",
          "docker stats --no-stream",
          "docker top"
        ],
        "correct": 2,
        "reasons": [
          "コンテナの状態や名前を一覧にする。",
          "イメージなどのディスク使用量を表示する。",
          "使用量の最初の結果を取得して終了する。",
          "コンテナ内のプロセスを表示する。"
        ],
        "reference": "https://docs.docker.com/reference/cli/docker/container/stats/"
      },
      {
        "number": 74,
        "category": "コンテナ仮想化",
        "prompt": "Dockerでイメージを更新する前に、コンテナの作成後に書き込み層で追加・変更・削除されたファイルのパスを一覧にしたい。どれを使うか。",
        "choices": [
          "docker image history",
          "docker container logs",
          "docker volume inspect",
          "docker container diff"
        ],
        "correct": 3,
        "reasons": [
          "イメージ構築時の履歴を表示する。",
          "アプリが出力したログを取得する。",
          "ボリュームの構成情報を表示する。",
          "作成時からのファイルの差分を種類別に表示する。"
        ],
        "reference": "https://docs.docker.com/reference/cli/docker/container/diff/"
      },
      {
        "number": 75,
        "category": "コンテナ仮想化",
        "prompt": "自社のDockerレジストリに登録済みのイメージを夜間に配備先へ取得し、起動は翌朝の作業まで行わない。イメージ取得だけを行う操作はどれか。",
        "choices": [
          "docker image push",
          "docker image pull",
          "docker container run",
          "docker image load"
        ],
        "correct": 1,
        "reasons": [
          "ローカルからレジストリへ送る。",
          "レジストリからローカルにイメージを取得する。",
          "コンテナの作成と起動まで行う。",
          "保存されたアーカイブからイメージを読み込む。"
        ],
        "reference": "https://docs.docker.com/reference/cli/docker/image/pull/"
      },
      {
        "number": 76,
        "category": "コンテナ仮想化",
        "prompt": "Docker Swarmで日中はサービスのタスクを5個、夜間は2個にしたい。ノード数にかかわらず希望するタスク数を指定できるサービスモードはどれか。",
        "choices": [
          "replicated",
          "global",
          "global-job",
          "replicated-job"
        ],
        "correct": 0,
        "reasons": [
          "指定した数のタスクをクラスタ内に配置する。",
          "対象ノードごとに一つずつタスクを配置する。",
          "各対象ノードで完了する処理を実行する。",
          "完了するタスクの数を管理するため常駐サービスには向かない。"
        ],
        "reference": "https://docs.docker.com/engine/swarm/how-swarm-mode-works/services/"
      },
      {
        "number": 77,
        "category": "仮想マシンのデプロイ",
        "prompt": "OpenStackでアプリ用VMに接続し、VMの入れ替え後も保持できる独立した永続ブロックボリュームを作成したい。どのサービスを利用するか。",
        "choices": [
          "Glance",
          "Neutron",
          "Keystone",
          "Cinder"
        ],
        "correct": 3,
        "reasons": [
          "起動元などのイメージを管理する。",
          "ネットワークを管理する。",
          "利用者の認証やサービスカタログを担当する。",
          "VMに接続可能なブロックストレージを管理する。"
        ],
        "reference": "https://docs.openstack.org/cinder/latest/"
      },
      {
        "number": 78,
        "category": "仮想マシンのデプロイ",
        "prompt": "Packerでテンプレートの設定を点検する。必要なプラグインは導入済みで、実際にマシンイメージを構築する前に構文や設定の妥当性を検査したい。どれを使うか。",
        "choices": [
          "packer validate",
          "packer build",
          "packer fmt",
          "packer inspect"
        ],
        "correct": 0,
        "reasons": [
          "テンプレートの構文や設定を検証する。",
          "イメージの構築を実行する。",
          "記述形式を整える。",
          "テンプレートの構成要素を一覧にする。"
        ],
        "reference": "https://developer.hashicorp.com/packer/docs/commands/validate"
      },
      {
        "number": 79,
        "category": "仮想マシンのデプロイ",
        "prompt": "cloud-initで初回起動時にディストリビューションのリポジトリから指定のソフトを導入したい。cloud-configでインストール対象のパッケージ名を列挙するキーはどれか。",
        "choices": [
          "package_update",
          "packages",
          "package_upgrade",
          "mounts"
        ],
        "correct": 1,
        "reasons": [
          "パッケージ情報を更新するか指定する。",
          "導入したいパッケージを指定する。",
          "既存パッケージの更新を制御する。",
          "マウントするファイルシステムを指定する。"
        ],
        "reference": "https://docs.cloud-init.io/en/latest/reference/modules.html"
      },
      {
        "number": 80,
        "category": "仮想マシンのデプロイ",
        "prompt": "VagrantでWeb用とデータベース用の2台のVMを一つのプロジェクトにまとめ、別々の名前と設定を持たせたい。Vagrantfileで各マシンを定義するためのものはどれか。",
        "choices": [
          "config.vm.box",
          "config.vm.hostname",
          "config.vm.define",
          "config.vm.synced_folder"
        ],
        "correct": 2,
        "reasons": [
          "使用するベースイメージを指定する。",
          "ゲストOSのホスト名を設定する。",
          "名前ごとにマシンの設定を記述できる。",
          "ホストとゲストの共有フォルダーを設定する。"
        ],
        "reference": "https://developer.hashicorp.com/vagrant/docs/multi-machine"
      },
      {
        "number": 81,
        "category": "仮想マシンの管理",
        "prompt": "標準VMの更新前後に保管した二つの停止済みディスクイメージがある。ゲストを起動せず、追加や削除などの差分をゲスト内のファイルパス単位で一覧にしたい。どれを選ぶか。",
        "choices": [
          "qemu-img compare",
          "virt-filesystems",
          "virt-diff",
          "virt-inspector"
        ],
        "correct": 2,
        "reasons": [
          "ディスクの論理的な内容を比較するが、差分をファイルパスごとには列挙しない。",
          "ファイルシステムやパーティションを列挙する。",
          "二つの仮想マシンのファイルを比較し、追加や削除などをパス単位で報告する。",
          "ゲストのOSやインストール済みアプリなどを調査する。"
        ],
        "reference": "https://libguestfs.org/virt-diff.1.html"
      },
      {
        "number": 82,
        "category": "仮想マシンの管理",
        "prompt": "停止した自社VMのイメージを移行する前に、内部のパーティションや論理ボリューム、ファイルシステムの一覧を取得したい。どれを選ぶか。",
        "choices": [
          "virt-filesystems",
          "virsh domblklist",
          "qemu-img measure",
          "virt-diff"
        ],
        "correct": 0,
        "reasons": [
          "ゲストのディスク内部にある各種ストレージ構造を列挙できる。",
          "VMに接続されたディスクの一覧が対象である。",
          "イメージ変換に必要な領域を見積もる。",
          "二つのイメージ内のファイルを比較する。"
        ],
        "reference": "https://libguestfs.org/virt-filesystems.1.html"
      },
      {
        "number": 83,
        "category": "仮想マシンの管理",
        "prompt": "停止済みの研修用VMのディスクをguestmountで読み取り専用でマウントした。確認を終え、専用の対になるツールでマウントを解除したい。どれを使うか。",
        "choices": [
          "guestfish",
          "guestunmount",
          "virt-cat",
          "virt-inspector"
        ],
        "correct": 1,
        "reasons": [
          "イメージを扱う対話型シェルである。",
          "guestmountで作成したマウントの解除に対応する。",
          "ゲスト内のファイルを表示する。",
          "ゲストのOS情報などを調査する。"
        ],
        "reference": "https://libguestfs.org/guestunmount.1.html"
      },
      {
        "number": 84,
        "category": "仮想マシンの管理",
        "prompt": "QEMUの仮想マシンで、ゲストの画面とは別に起動順を指定したい。ファームウェアが利用する起動デバイスの順序に関わるオプションはどれか。",
        "choices": [
          "-smp",
          "-m",
          "-name",
          "-boot"
        ],
        "correct": 3,
        "reasons": [
          "仮想CPUの構成を指定する。",
          "ゲストに割り当てるメモリ量を指定する。",
          "仮想マシンの識別名を設定する。",
          "ブート順や起動メニューなどを指定する。"
        ],
        "reference": "https://www.qemu.org/docs/master/system/invocation.html"
      },
      {
        "number": 85,
        "category": "仮想マシンの管理",
        "prompt": "Xenでホストを増設した。各ドメインへの割り当てを決める前に、物理ホストのCPU数、総メモリ量、Xenの版をまとめて調べたい。どれが適切か。",
        "choices": [
          "xl list",
          "xl console",
          "xl info",
          "xl block-list"
        ],
        "correct": 2,
        "reasons": [
          "主にドメインごとの状態を一覧にする。",
          "対象ドメインのコンソールに接続する。",
          "ホストの資源やXenのバージョンを表示する。",
          "対象ドメインの仮想ブロックデバイスを表示する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 86,
        "category": "仮想マシンの管理",
        "prompt": "libvirtの管理端末から、稼働中のVMに割り当てられたIPアドレスを確認したい。アドレス情報はゲストエージェントから取得可能である。virshのどのサブコマンドで取得元にagentを指定するか。",
        "choices": [
          "domifaddr",
          "domiflist",
          "domifstat",
          "net-list"
        ],
        "correct": 0,
        "reasons": [
          "ゲストのインターフェースに割り当てられたIPアドレスを取得する。",
          "接続先やMACアドレスなどの構成を一覧にする。",
          "ネットワークの通信量やエラー数などを表示する。",
          "管理中の仮想ネットワークを一覧にする。"
        ],
        "reference": "https://libvirt.org/manpages/virsh.html#domifaddr"
      },
      {
        "number": 87,
        "category": "仮想マシンの管理",
        "prompt": "libvirtで仮想ネットワークの定義を他のホストと比較する。個々のVMの設定ではなく、対象ネットワークのブリッジやDHCP範囲が記載されたXMLを取り出すにはどれを使うか。",
        "choices": [
          "virsh dumpxml",
          "virsh net-dumpxml",
          "virsh pool-dumpxml",
          "virsh net-list"
        ],
        "correct": 1,
        "reasons": [
          "仮想マシンの定義を出力する。",
          "指定した仮想ネットワークの定義をXMLで出力する。",
          "ストレージプールの定義を出力する。",
          "ネットワーク名や状態の一覧を表示する。"
        ],
        "reference": "https://libvirt.org/manpages/virsh.html#net-dumpxml"
      },
      {
        "number": 88,
        "category": "仮想マシンの管理",
        "prompt": "libvirtのQEMUゲストで仮想シリアルコンソールの出力をファイルへ記録し、世代管理を行う。libvirtのログ管理専用デーモンはどれか。",
        "choices": [
          "virtlockd",
          "dnsmasq",
          "radvd",
          "virtlogd"
        ],
        "correct": 3,
        "reasons": [
          "仮想ディスクなどの排他制御を担当する。",
          "仮想ネットワークでDNSやDHCPを提供する。",
          "IPv6ルーター広告を送信する。",
          "仮想マシンのコンソールログの記録やローテーションを管理する。"
        ],
        "reference": "https://libvirt.org/manpages/virtlogd.html"
      },
      {
        "number": 89,
        "category": "仮想マシンの管理",
        "prompt": "ホストの保守計画で、VMの仮想CPUが特定の物理CPUだけに割り当てられているか調べたい。virshで変更用の引数を付けず、仮想CPUごとのCPUアフィニティを確認するものはどれか。",
        "choices": [
          "vcpupin",
          "vcpucount",
          "nodeinfo",
          "dommemstat"
        ],
        "correct": 0,
        "reasons": [
          "各仮想CPUが実行可能なホストCPUの集合を表示できる。",
          "仮想CPUの数を確認する。",
          "ホスト全体のCPUやメモリの構成を示す。",
          "ゲストのメモリ統計を取得する。"
        ],
        "reference": "https://libvirt.org/manpages/virsh.html#vcpupin"
      },
      {
        "number": 90,
        "category": "コンテナ仮想化",
        "prompt": "コンテナごとに独立した経路表と通信インターフェースを用意する。これらを分離するLinuxカーネルの機能はどれか。",
        "choices": [
          "UTS名前空間",
          "マウント名前空間",
          "ネットワーク名前空間",
          "IPC名前空間"
        ],
        "correct": 2,
        "reasons": [
          "ホスト名などを分ける。",
          "マウント構成を分ける。",
          "経路表やネットワークデバイスなどの見え方を分ける。",
          "共有メモリなどのプロセス間通信資源を分ける。"
        ],
        "reference": "https://man7.org/linux/man-pages/man7/network_namespaces.7.html"
      },
      {
        "number": 91,
        "category": "コンテナ仮想化",
        "prompt": "Linuxのコンテナ運用で、組織が用意した実行プログラムごとのプロファイルに従って、パスを基準にファイルへのアクセスを制限したい。どの仕組みが該当するか。",
        "choices": [
          "cgroups",
          "seccomp",
          "OverlayFS",
          "AppArmor"
        ],
        "correct": 3,
        "reasons": [
          "プロセス群の資源消費を制御する。",
          "主にシステムコールをフィルターする。",
          "複数のファイル層を統合して表示する。",
          "プログラムのプロファイルにパスごとの許可を記述できる。"
        ],
        "reference": "https://docs.docker.com/engine/security/apparmor/"
      },
      {
        "number": 92,
        "category": "コンテナ仮想化",
        "prompt": "LXDでインスタンスに複数のプロファイルを適用している。継承された設定と個別設定を合わせた結果を確認するには、lxc config showにどのオプションを付けるか。",
        "choices": [
          "--help",
          "--expanded",
          "--version",
          "--quiet"
        ],
        "correct": 1,
        "reasons": [
          "コマンドの使い方を表示する。",
          "プロファイルから継承した内容を含めて表示する。",
          "ツールの版を表示する。",
          "進み具合などの表示を抑える。"
        ],
        "reference": "https://documentation.ubuntu.com/lxd/latest/reference/manpages/lxc/config/show/"
      },
      {
        "number": 93,
        "category": "コンテナ仮想化",
        "prompt": "従来のLXCツールで特定のコンテナの状態、プロセス番号、IPアドレスなどを確認したい。その時点の個別情報をまとめて取得するものはどれか。",
        "choices": [
          "lxc-wait",
          "lxc-console",
          "lxc-info",
          "lxc-config"
        ],
        "correct": 2,
        "reasons": [
          "特定の状態になるまで待機する。",
          "コンソールに接続する。",
          "名前を指定したコンテナの状態やPIDなどを表示する。",
          "LXCのシステム設定項目を照会する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-305-objectives/"
      },
      {
        "number": 94,
        "category": "コンテナ仮想化",
        "prompt": "Dockerで社内アプリの配布用イメージをファイルとして保存し、別の環境でタグとレイヤーを含めて読み込みたい。対応する操作の組み合わせはどれか。",
        "choices": [
          "docker export と docker import",
          "docker image save と docker image load",
          "docker image tag と docker image ls",
          "docker pull と docker push"
        ],
        "correct": 1,
        "reasons": [
          "コンテナのファイルシステムから新しいイメージを作るため元のレイヤー構成は保てない。",
          "イメージをアーカイブ化しレイヤーやタグを含めて読み込める。",
          "参照名の付与と一覧表示でありファイルには保存しない。",
          "レジストリとの転送であり指定したファイルを介する方法ではない。"
        ],
        "reference": "https://docs.docker.com/reference/cli/docker/image/save/"
      },
      {
        "number": 95,
        "category": "コンテナ仮想化",
        "prompt": "Dockerfileでアプリのビルド前に、後続のRUNや相対パスで指定するCOPYのコピー先に共通する作業ディレクトリを設定したい。どの指令を使うか。",
        "choices": [
          "USER",
          "ARG",
          "LABEL",
          "WORKDIR"
        ],
        "correct": 3,
        "reasons": [
          "後続の処理を実行する利用者を指定する。",
          "ビルド時に参照する変数を定義する。",
          "イメージにメタデータを付ける。",
          "後続の指令が基準とする作業ディレクトリを設定する。"
        ],
        "reference": "https://docs.docker.com/reference/dockerfile/#workdir"
      },
      {
        "number": 96,
        "category": "コンテナ仮想化",
        "prompt": "Docker Composeでデータベースのプロセス起動から接続受付までに時間がかかる。データベースには接続可否を判定するhealthcheckがある。起動時にアプリ側のdepends_onで待つ条件はどれか。",
        "choices": [
          "service_healthy",
          "service_started",
          "service_completed_successfully",
          "条件なしの短い書式"
        ],
        "correct": 0,
        "reasons": [
          "依存先のヘルスチェックが成功するまで待つ。",
          "依存先の起動を待つだけで接続可能とは限らない。",
          "依存先の正常終了を待つため常駐型のデータベースには合わない。",
          "起動の順序は指定できるが正常性の確認は待たない。"
        ],
        "reference": "https://docs.docker.com/compose/how-tos/startup-order/"
      },
      {
        "number": 97,
        "category": "コンテナ仮想化",
        "prompt": "Kubernetesの各対象ノードに監視用エージェントのPodを一つずつ配置し、対象ノードの追加にも追従させたい。どのリソースを使うか。",
        "choices": [
          "DaemonSet",
          "Deployment",
          "Job",
          "Service"
        ],
        "correct": 0,
        "reasons": [
          "条件に合う各ノードにPodを配置する。",
          "希望する複製数を管理するが各ノードに一つずつとは限らない。",
          "完了する作業を管理する。",
          "Podへの通信の窓口を提供する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/daemonset/"
      },
      {
        "number": 98,
        "category": "仮想マシンのデプロイ",
        "prompt": "OpenStackで新しいVMの起動元となるOSイメージを登録し、名前や形式などの情報を検索できるようにしたい。担当するサービスはどれか。",
        "choices": [
          "Cinder",
          "Neutron",
          "Keystone",
          "Glance"
        ],
        "correct": 3,
        "reasons": [
          "ブロックボリュームを管理する。",
          "ネットワークを管理する。",
          "認証やサービスのカタログを担当する。",
          "イメージの登録や検索、取得を担う。"
        ],
        "reference": "https://docs.openstack.org/glance/latest/"
      },
      {
        "number": 99,
        "category": "仮想マシンのデプロイ",
        "prompt": "Packerでビルド済みの成果物を圧縮し、配布用の形式に整えたい。ビルダーが出力した成果物を入力として扱う要素はどれか。",
        "choices": [
          "Provisioner",
          "Post-processor",
          "Variable",
          "Data source"
        ],
        "correct": 1,
        "reasons": [
          "イメージ作成中のマシンにソフトなどを導入する。",
          "ビルド後に成果物を処理する。",
          "テンプレートに渡す値を定義する。",
          "外部の情報を取得してテンプレートで利用する。"
        ],
        "reference": "https://developer.hashicorp.com/packer/docs/post-processors"
      },
      {
        "number": 100,
        "category": "仮想マシンのデプロイ",
        "prompt": "Vagrantで複数台の開発用VMを定義している。作業開始前に、各VMが起動中か停止中かを現在のプロジェクトに絞って一覧表示したい。どれを選ぶか。",
        "choices": [
          "vagrant global-status",
          "vagrant box list",
          "vagrant status",
          "vagrant ssh-config"
        ],
        "correct": 2,
        "reasons": [
          "他のプロジェクトも含めて利用者の環境を一覧にする。",
          "利用可能なベースイメージを列挙する。",
          "現在の環境で管理するマシンの状態を示す。",
          "接続設定を表示する。"
        ],
        "reference": "https://developer.hashicorp.com/vagrant/docs/cli/status"
      }
    ]
  }
};
