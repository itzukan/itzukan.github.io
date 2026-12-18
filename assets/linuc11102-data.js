window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "1.08.2 シェルスクリプト",
        "prompt": "月曜から金曜までの5個のファイル名をリストにしてある。シェルスクリプトで各要素を順に変数へ受け取り、同じ集計処理を行いたい。リストの反復を直接表す構文はどれか。",
        "choices": [
          "if",
          "case",
          "for",
          "trap"
        ],
        "correct": 2,
        "reasons": [
          "条件の成否で処理を選ぶ。",
          "値が一致するパターンに応じて処理を選ぶ。",
          "リストの各要素を変数に割り当てて処理を繰り返す。",
          "シグナルの受信時などに行う処理を登録する。"
        ],
        "reference": "https://linuc.org/linuc1/range/102.html"
      },
      {
        "number": 2,
        "category": "1.09.3 ネットワークの問題解決",
        "prompt": "社内サービスの移転後、DNSサーバーが返すIPv4アドレスを確認したい。レコード種別にAを指定してDNS応答の詳細を調べられるものはどれか。",
        "choices": [
          "dig",
          "ping",
          "ss",
          "ip route"
        ],
        "correct": 0,
        "reasons": [
          "指定した種類のDNSレコードを問い合わせて応答を表示する。",
          "主に相手との到達性を確認する。",
          "端末のソケットの状態を表示する。",
          "端末の経路情報を扱う。"
        ],
        "reference": "https://linuc.org/linuc1/range/102.html"
      },
      {
        "number": 3,
        "category": "1.10.1 アカウント管理",
        "prompt": "ローカル利用者のログインシェルとホームディレクトリを台帳と照合したい。両方の項目が同じ利用者の行に記録されているファイルはどれか。",
        "choices": [
          "/etc/group",
          "/etc/shadow",
          "/etc/shells",
          "/etc/passwd"
        ],
        "correct": 3,
        "reasons": [
          "グループ名や所属メンバーを扱う。",
          "パスワードの有効期限などの認証情報を扱う。",
          "ログインシェルとして使えるパスを列挙する。",
          "利用者の基本情報としてホームとシェルの欄を持つ。"
        ],
        "reference": "https://linuc.org/linuc1/range/102.html"
      },
      {
        "number": 4,
        "category": "1.11.2 システムログ",
        "prompt": "再起動後にサービスの動作を点検する。systemdのジャーナルから、今回の起動に属する記録に絞って時系列で読みたい。どれを選ぶか。",
        "choices": [
          "journalctl -b -1",
          "journalctl -b",
          "journalctl --list-boots",
          "systemctl list-units"
        ],
        "correct": 1,
        "reasons": [
          "一つ前の起動の記録を選ぶ。",
          "起動の指定を省略した-bは現在の起動の記録を選ぶ。",
          "記録が残っている起動の一覧を表示する。",
          "ユニットの状態を一覧にする。"
        ],
        "reference": "https://linuc.org/linuc1/range/102.html"
      },
      {
        "number": 5,
        "category": "1.12.1 ローカルセキュリティ",
        "prompt": "運用担当者に許可した保守作業をsudoで管理している。管理者が権限定義を編集し、保存時に構文も検査したい。専用ツールはどれか。",
        "choices": [
          "passwd",
          "chsh",
          "chgrp",
          "visudo"
        ],
        "correct": 3,
        "reasons": [
          "利用者のパスワードなどを管理する。",
          "利用者のログインシェルを変更する。",
          "ファイルなどの所有グループを変更する。",
          "sudoersの編集を排他制御し構文も検査する。"
        ],
        "reference": "https://linuc.org/linuc1/range/102.html"
      },
      {
        "number": 6,
        "category": "1.13.2 クラウド環境の基礎",
        "prompt": "クラウド上のLinux仮想マシンを毎晩作り直す。ローカルの一時ディスクは仮想マシン削除時に消える契約である。翌日も必要な集計結果をどこへ保存するか。",
        "choices": [
          "一時ディスク上の別ディレクトリ",
          "一時ディスクに保存した圧縮ファイル",
          "仮想マシンの削除後も残る独立した永続ストレージ",
          "仮想マシンのメモリ上のファイルシステム"
        ],
        "correct": 2,
        "reasons": [
          "同じディスクが消えるので場所を変えても残らない。",
          "圧縮してもディスクの保持条件は変わらない。",
          "仮想マシンと保存先の寿命を分けて結果を引き継げる。",
          "メモリの内容は仮想マシンの終了を越えて残らない。"
        ],
        "reference": "https://linuc.org/linuc1/range/102.html"
      },
      {
        "number": 7,
        "category": "1.08.1 シェル環境",
        "prompt": "Bashで値を設定した通常のシェル変数を、これから起動する集計プログラムにも同名の環境変数として渡したい。どの組み込みコマンドを使うか。",
        "choices": [
          "echo",
          "export",
          "unset",
          "alias"
        ],
        "correct": 1,
        "reasons": [
          "値を標準出力に表示するだけで継承の指定はしない。",
          "変数をエクスポート対象にして子プロセスの環境に含める。",
          "変数の定義を取り除く。",
          "コマンド名に対する置き換えを定義する。"
        ],
        "reference": "https://linuc.org/linuc1/range/102.html"
      },
      {
        "number": 8,
        "category": "1.09.4 ファイル転送",
        "prompt": "SSH接続を許可された社内サーバーへ日報を一度だけ送る。コピー元と宛先を引数に指定してSSH経由でファイルをコピーする専用コマンドはどれか。",
        "choices": [
          "scp",
          "ssh-keygen",
          "dig",
          "ping"
        ],
        "correct": 0,
        "reasons": [
          "ローカルとリモートのパスを指定しSSH接続上でコピーできる。",
          "SSHの鍵の作成や管理に使う。",
          "DNSにレコードを問い合わせる。",
          "応答の有無や往復時間を調べる。"
        ],
        "reference": "https://linuc.org/linuc1/range/102.html"
      },
      {
        "number": 9,
        "category": "1.10.2 ジョブスケジューリング",
        "prompt": "systemdのタイマーで日次処理を管理している。有効なタイマーについて次回と前回の起動時刻をまとめて点検したい。どれが適切か。",
        "choices": [
          "crontab -l",
          "systemctl get-default",
          "journalctl -b",
          "systemctl list-timers"
        ],
        "correct": 3,
        "reasons": [
          "利用者のcron登録を表示する。",
          "既定の起動ターゲットを調べる。",
          "今回の起動中のログを表示するが次回予定の一覧は得られない。",
          "読み込まれたタイマーの次回予定と前回の作動時刻を一覧で確認できる。"
        ],
        "reference": "https://linuc.org/linuc1/range/102.html"
      },
      {
        "number": 10,
        "category": "1.11.1 時刻同期",
        "prompt": "chronydを使う端末で、同期候補ごとの到達状況や現在選択中の時刻源を一覧で調べたい。どれを使うか。",
        "choices": [
          "date",
          "hwclock --show",
          "chronyc sources",
          "timedatectl list-timezones"
        ],
        "correct": 2,
        "reasons": [
          "現在のシステム日時を表示できるが同期候補は列挙しない。",
          "ハードウェア時計を読み取る。",
          "各時刻源の選択状態と到達状況をchronydから取得する。",
          "設定可能なタイムゾーンの一覧を出す。"
        ],
        "reference": "https://linuc.org/linuc1/range/102.html"
      },
      {
        "number": 11,
        "category": "1.13.1 コンテナの基礎",
        "prompt": "昨日の集計用コンテナが停止済みか確認したい。削除されていないコンテナを、終了したものも含めて一覧にする操作はどれか。",
        "choices": [
          "docker container ls -a",
          "docker container ls",
          "docker image ls",
          "docker volume ls"
        ],
        "correct": 0,
        "reasons": [
          "全状態を対象とし、終了したコンテナの状態も表示する。",
          "既定では実行中のコンテナだけを表示する。",
          "起動元のイメージの一覧であり、個々の実行状態は分からない。",
          "データを保持するボリュームを列挙する。"
        ],
        "reference": "https://linuc.org/linuc1/range/102.html"
      },
      {
        "number": 12,
        "category": "1.13.2 クラウド環境",
        "prompt": "社内規程で顧客データの保存先はバックアップも含め国内に限られる。クラウドのリージョン選定でこの条件を直接確認できる情報はどれか。",
        "choices": [
          "管理画面の表示言語",
          "本体と複製先のリージョンの所在地",
          "利用料金の請求通貨",
          "利用端末からの応答時間"
        ],
        "correct": 1,
        "reasons": [
          "日本語表示を選べてもデータの保管場所は決まらない。",
          "すべての保存先が国内という条件を満たすか照合できる。",
          "円建てで支払えても保管場所を示すものではない。",
          "通信経路などにも左右され、複製先の所在地までは分からない。"
        ],
        "reference": "https://linuc.org/linuc1/range/102.html"
      },
      {
        "number": 13,
        "category": "1.08.2 終了ステータス",
        "correct": 2,
        "prompt": "集計処理の終了ステータスを直後のBashで確認したい。直前のフォアグラウンドパイプラインの結果を示すものはどれか。",
        "choices": [
          "$#",
          "$1",
          "$?",
          "$$"
        ],
        "reasons": [
          "位置パラメータの個数を表す。",
          "最初の位置パラメータを表す。",
          "直前の終了ステータスを表す。",
          "シェルのプロセスIDを表す。"
        ],
        "reference": "https://linuc.org/linuc1/range/102.html"
      },
      {
        "number": 14,
        "category": "1.09.2 経路表",
        "correct": 3,
        "prompt": "Linux端末のIPv4の既定経路を調べたい。メイン経路表を表示するコマンドはどれか。",
        "choices": [
          "ip link",
          "ip address",
          "hostname",
          "ip route"
        ],
        "reasons": [
          "リンクの状態を表示する。",
          "アドレスの割り当てを表示する。",
          "ホスト名を表示する。",
          "通常はメイン経路表を表示しdefaultの行を確認できる。"
        ],
        "reference": "https://linuc.org/linuc1/range/102.html"
      },
      {
        "number": 15,
        "category": "1.10.3 ロケール",
        "correct": 1,
        "prompt": "同じ帳票で利用者ごとに日付の表記が異なる。現在のシェルで有効なロケールの各項目を確認するコマンドはどれか。",
        "choices": [
          "date",
          "locale",
          "who",
          "pwd"
        ],
        "reasons": [
          "日時を表示する。",
          "LC_TIMEなどの現在値を一覧表示する。",
          "ログイン中の利用者を調べる。",
          "現在のディレクトリを表示する。"
        ],
        "reference": "https://linuc.org/linuc1/range/102.html"
      },
      {
        "number": 16,
        "category": "1.11.2 システムログ",
        "correct": 0,
        "prompt": "日次処理の完了メッセージをシェルからsyslogに渡したい。どれを選ぶか。",
        "choices": [
          "logger",
          "journalctl",
          "tail",
          "logrotate"
        ],
        "reasons": [
          "システムログにメッセージを送る。",
          "ジャーナルを検索・表示する。",
          "ファイル末尾を読む。",
          "ログの世代を管理する。"
        ],
        "reference": "https://linuc.org/linuc1/range/102.html"
      },
      {
        "number": 17,
        "category": "1.12.3 SSH鍵の管理",
        "correct": 3,
        "prompt": "SSHの公開鍵認証で、登録した秘密鍵をメモリ上に保持し、SSHクライアントからの署名要求に応じるプログラムはどれか。",
        "choices": [
          "ssh-add",
          "ssh-keygen",
          "scp",
          "ssh-agent"
        ],
        "reasons": [
          "エージェントに鍵を登録するクライアント。",
          "鍵の作成や管理に使う。",
          "ファイル転送に使う。",
          "鍵を保持して署名処理を担当する。"
        ],
        "reference": "https://linuc.org/linuc1/range/102.html"
      },
      {
        "number": 18,
        "category": "1.13.1 仮想化環境",
        "correct": 2,
        "prompt": "研修用Linuxの実行環境が仮想マシンかコンテナかを、systemd付属の専用ツールで判別したい。どれか。",
        "choices": [
          "lspci",
          "lsblk",
          "systemd-detect-virt",
          "lsusb"
        ],
        "reasons": [
          "PCI機器の一覧を調べる。",
          "ブロックデバイスを調べる。",
          "認識可能な仮想化環境の種類を報告する。",
          "USB機器を列挙する。"
        ],
        "reference": "https://linuc.org/linuc1/range/102.html"
      },
      {
        "number": 19,
        "category": "1.09.1 通信プロトコル",
        "prompt": "業務アプリで、送ったバイト列を順番どおりに受け取りたい。欠落したデータの再送と順序の制御を提供するトランスポート層のプロトコルはどれか。",
        "choices": [
          "TCP",
          "UDP",
          "ICMP",
          "IP"
        ],
        "correct": 0,
        "reasons": [
          "順序番号や確認応答を使い、順序を保つバイトストリームを提供する。",
          "データグラムを送り、再送や順序保証を標準では行わない。",
          "通信上のエラー通知や診断に用いる。",
          "パケットの宛先指定や配送を担い、再送による順序制御は行わない。"
        ],
        "reference": "https://linuc.org/linuc1/range/102.html"
      },
      {
        "number": 20,
        "category": "1.12.2 サービス管理",
        "prompt": "廃止が承認された社内用サービスを整理する。依存先の確認は済み、systemdでほかのユニットから起動される設定もない。現在の稼働を終え、次回起動時の自動開始も取りやめるにはどの組み合わせが適切か。",
        "choices": [
          "停止だけ行う",
          "自動起動だけ無効にする",
          "停止と自動起動の無効化を行う",
          "設定ファイルの再読み込みだけ行う"
        ],
        "correct": 2,
        "reasons": [
          "現在は止まるが自動起動設定は残る。",
          "実行中のサービスはそのまま動き続ける。",
          "現在の動作と次回起動時の設定の両方に対応できる。",
          "停止も自動起動の解除も指定していない。"
        ],
        "reference": "https://linuc.org/linuc1/range/102.html"
      },
      {
        "number": 21,
        "category": "1.12.2 通信の許可範囲",
        "prompt": "社内の閲覧用サーバーで、業務端末のネットワークからHTTPSだけを受け付けたい。既定で受信を拒否する環境で、必要最小限の許可ルールはどれか。",
        "choices": [
          "全送信元からHTTPSを許可",
          "業務端末のネットワークからHTTPSだけを許可",
          "業務端末のネットワークから全サービスを許可",
          "業務端末のネットワークからHTTPだけを許可"
        ],
        "correct": 1,
        "reasons": [
          "利用対象外のネットワークまで許可してしまう。",
          "送信元とサービスの両方を業務要件に絞れる。",
          "閲覧以外のサービスまで対象となる。",
          "必要なHTTPSの通信が許可されない。"
        ],
        "reference": "https://linuc.org/linuc1/range/102.html"
      },
      {
        "number": 22,
        "category": "1.09.1 ポート番号",
        "prompt": "社内の時刻同期に使うNTPサーバーを運用台帳に登録する。NTPが標準で使用するサーバー側のUDPポート番号はどれか。",
        "choices": [
          "53",
          "25",
          "443",
          "123"
        ],
        "correct": 3,
        "reasons": [
          "DNSで使う標準ポートである。",
          "SMTPによるメール転送で使う標準のTCPポートである。",
          "HTTPSで使う代表的なポートである。",
          "NTPの時刻同期要求を受け付ける標準のUDPポートである。"
        ],
        "reference": "https://linuc.org/linuc1/range/102.html"
      },
      {
        "number": 23,
        "category": "1.10.1 グループ管理",
        "prompt": "新しい制作チームのため、ローカルに共同作業用グループを新設する。利用者アカウントの作成は不要である。どのコマンドを選ぶか。",
        "choices": [
          "groupmod",
          "groupadd",
          "useradd",
          "id"
        ],
        "correct": 1,
        "reasons": [
          "既存のグループの属性を変更する。",
          "新しいグループを登録する。",
          "新しい利用者アカウントを作成する。",
          "利用者の識別番号や所属グループを表示する。"
        ],
        "reference": "https://linuc.org/linuc1/range/102.html"
      },
      {
        "number": 24,
        "category": "1.10.2 ジョブ管理",
        "prompt": "atで明日の集計を一度だけ予約した。予約を変更せず、自分の実行待ちジョブの番号と予定時刻を一覧で確かめたい。どれを使うか。",
        "choices": [
          "atq",
          "crontab -l",
          "jobs",
          "systemctl list-timers"
        ],
        "correct": 0,
        "reasons": [
          "atの待ち行列から実行待ちのジョブを表示する。",
          "cronの登録内容を表示し、atの予約は含まない。",
          "現在のシェルが管理しているジョブを表示する。",
          "systemdのタイマーを表示し、atの予約は含まない。"
        ],
        "reference": "https://linuc.org/linuc1/range/102.html"
      }
    ]
  }
};
