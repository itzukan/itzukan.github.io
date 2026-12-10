(() => {
  const panel = document.querySelector('#ipa-public');
  const start = panel.querySelector('#ipa-start');
  const run = panel.querySelector('#ipa-run');
  const prompt = panel.querySelector('#ipa-prompt');
  const choices = panel.querySelector('#ipa-choices');
  const feedback = panel.querySelector('#ipa-feedback');
  const next = panel.querySelector('#ipa-next');
  const source = panel.querySelector('#ipa-source');
  const study = panel.querySelector('#ipa-study');
  const labels = ['ア', 'イ', 'ウ', 'エ'];
  const series7 = [
    { number: 57, page: 27, correct: 1, topic: 'HTTPプロキシ',
      url: '/materials/topics/forward-proxy/',
      prompt: 'HTTPプロキシサーバは何をしますか？',
      choices: ['PCが使うグローバルIPアドレスを割り当てる', 'PCに代わってWebサーバに接続し、通信を中継する', 'Webサーバのドメイン名に対応するIPアドレスを返す', '検索順位を上げるためにWebページを書き換える'],
      reasons: ['IPアドレスなどの割り当てはDHCPなどの役割です。', 'PCの代わりにWebサーバに接続し、要求と応答を中継します。', 'ドメイン名からIPアドレスを調べるのはDNSの役割です。', '検索順位を上げるためのコンテンツ編集は、HTTPプロキシの役割ではありません。'] },
    { number: 58, page: 28, correct: 2, topic: 'DHCPとDNS',
      url: '/materials/it-passport/dhcp-dns/',
      prompt: 'DNSの役割に当てはまるものはどれですか？',
      choices: ['ネットワークにつなぐ端末にIPアドレスなどを自動で割り当てる', 'ブラウザーとWebサーバの間の通信を暗号化する', 'ホスト名やドメイン名をIPアドレスに対応付ける', 'ホスト名やドメイン名をMACアドレスに対応付ける'],
      reasons: ['端末にIPアドレスを自動で割り当てるのはDHCPです。', 'HTTPSではTLSで通信を保護します。', 'DNSに問い合わせると、接続先のドメイン名に対応するIPアドレスを調べられます。', 'MACアドレスは同じネットワーク区間での配送に使います。この問いのDNSが返すのはIPアドレスです。'] },
    { number: 77, page: 37, correct: 1, topic: 'ネットワークを守る仕組み',
      url: '/materials/network/firewall/',
      prompt: 'ネットワークやホストを監視し、不正アクセスや不審な通信を検知して報告する仕組みはどれですか？',
      choices: ['DMZ', 'IDS', 'アンチパスバック', 'ボット'],
      reasons: ['DMZは公開サーバなどを置くために、社内ネットワークから分けた区画です。', 'IDSは侵入検知システムです。不審な活動を見つけ、管理者などに知らせます。', 'アンチパスバックは、入退室の順序を確認し、入館証の使い回しなどを防ぐ仕組みです。', 'ボットは処理を自動で行うプログラムの総称です。ここで問われている仕組みはIDSです。'] }
  ];
  const series8 = [
    { number: 59, page: 28, correct: 2, topic: '公共Wi-FiとHTTPS',
      url: '/materials/topics/public-wifi-and-https/',
      prompt: '無線LANのWPA2が行うことはどれですか？',
      choices: ['2本のアンテナを使って送受信を高速化する', 'アクセスポイントのSSIDを見えにくくする', '無線LANの通信データを暗号化する', '登録済みのMACアドレス以外の接続を拒否する'],
      reasons: ['複数アンテナを用いる高速化はMIMOなどの技術です。', 'SSIDを隠す機能はWPA2の暗号化とは別の設定です。', 'WPA2は端末とアクセスポイント間の無線通信を暗号化します。', 'MACアドレスで接続を制限するのはMACアドレスフィルタリングです。'] },
    { number: 60, page: 29, correct: 0, topic: 'HTMLとJavaScript',
      url: '/materials/html-javascript/',
      prompt: 'レスポンシブWebデザインの例はどれですか？',
      choices: ['PCやスマホの画面サイズに合わせてサイトの配置が変わる', '動画再生で利用者に適した配信サーバからデータを受け取る', 'スマホの加速度センサーなどを使って歩数を測る', 'マウスを重ねると操作説明をポップアップで表示する'],
      reasons: ['画面幅に応じて列数や配置を変えることで、それぞれの端末で読みやすくできます。', '配信サーバの選択は通信負荷や応答速度の改善です。', '端末のセンサーから値を取得する機能です。', '説明を表示するツールチップの例です。'] },
    { number: 61, page: 29, correct: 1, topic: 'CPUとGPUの違い',
      url: '/materials/topics/cpu-and-gpu/',
      prompt: '画像など、PCの画面表示に使うデータを保持する専用メモリはどれですか？',
      choices: ['EEPROM', 'VRAM', 'キャッシュメモリ', 'フラッシュメモリ'],
      reasons: ['EEPROMは電源を切っても内容を保持し、電気的に書き換えられるメモリです。', 'VRAMは画像や画面表示に使うデータを保持します。', 'キャッシュメモリは、よく使うデータへのアクセスを速くするために使います。', 'フラッシュメモリは電源を切っても内容を保持し、SSDやUSBメモリなどに使われます。'] },
    { number: 62, page: 30, correct: 3,
      prompt: 'システムの性能を測るベンチマークテストには、どの方法が当てはまりますか？',
      choices: ['同じデータとプログラムを別の模擬環境で実行する', 'システムの動きをモデル化し、別の模擬環境で動かす', '処理のステップ数や入出力の回数などから処理時間を計算する', '標準の処理を行う評価用プログラムを、評価したいシステム上で実行して測る'],
      reasons: ['この方法で測るのは模擬環境上での動作です。', 'モデルを別の環境で動かす方法はシミュレーションです。', '実測値を得る方法ではなく、計算による見積もりです。', '評価対象で共通の処理を実行すれば、所要時間や処理量を同じ条件で比較できます。'] },
    { number: 63, page: 30, correct: 2, topic: 'バックアップから復元する',
      url: '/materials/fe-b-security/backup-restore/',
      prompt: 'ランサムウェアでPC内のファイルが使えなくなった場合に備えて、被害を小さくする対策はどれですか？',
      choices: ['UPSを導入する', 'データを暗号化して保存する', 'データのバックアップを取る', 'ログインパスワードを変更する'],
      reasons: ['UPSは停電時に電力を供給します。使えなくなったファイルを復元する装置ではありません。', '保管時の暗号化は盗み見対策です。ランサムウェアで使用不能になったファイルの復元にはバックアップが必要です。', '感染前のデータをバックアップから復元できます。バックアップ自体も巻き込まれないよう、保存先を隔離します。', 'パスワード変更はアカウント保護に役立ちますが、使えなくなったファイルは元に戻りません。'] },
    { number: 64, page: 30, correct: 2, topic: 'ネットワーク入門',
      url: '/materials/network/',
      prompt: 'キャリアアグリゲーションは、どんな方法で通信を改善しますか？',
      choices: ['移動する携帯電話の接続先を次の基地局に切り替える', '携帯電話の通信のセキュリティを強化する', '異なる周波数帯の電波を束ねて無線通信を高速化する', 'アクセスポイントを経由して無線LANの端末同士が通信する'],
      reasons: ['基地局の切り替えはハンドオーバーです。', 'キャリアアグリゲーションの目的は通信容量や速度の向上です。', '複数の周波数帯などの搬送波を同時に使い、データを送れる幅を広げます。', 'アクセスポイントを介した端末の通信は無線LANの構成例です。'] },
    { number: 65, page: 31, correct: 3, topic: 'DHCPとDNS',
      url: '/materials/it-passport/dhcp-dns/',
      prompt: 'DNSサーバが担当する処理はどれですか？',
      choices: ['PCの代わりにインターネット上のWebサーバへ接続して応答を中継する', 'サーバとPCの間でファイルを転送する', 'PCにIPアドレスを割り当て、サブネットマスクやゲートウェイを通知する', 'ドメイン名からIPアドレスを調べたり、IPアドレスから対応するドメイン名を調べたりする'],
      reasons: ['PCの代理でWeb通信を中継するのはフォワードプロキシです。', 'ファイル転送はFTPなどの役割です。', 'アドレスやゲートウェイの設定を配るのはDHCPです。', 'DNSは正引きでドメイン名からIPアドレスを調べます。逆引きには、対象のIPアドレスに対応するPTRレコードが必要です。'] },
    { number: 66, page: 31, correct: 1,
      prompt: '複雑な設定を進めるとき、画面の質問に順番に答えると作業が進む機能はどれですか？',
      choices: ['アーカイブ', 'ウィザード', 'オートコンプリート', 'ポップアップウィンドウ'],
      reasons: ['アーカイブはファイルなどをまとめて保管することです。', 'ウィザードは、設定やインストールを手順ごとの画面で案内します。', 'オートコンプリートは、入力中の文字から候補を補う機能です。', 'ポップアップウィンドウは、画面の上に別の窓を表示する方式です。質問を順番に出す機能を示す用語はウィザードです。'] },
    { number: 68, page: 33, correct: 3,
      prompt: 'メールソフトが使う送信用と受信用のプロトコルの組合せはどれですか？',
      choices: ['送信 IMAP4 ／ 受信 POP3', '送信 IMAP4 ／ 受信 SMTP', '送信 POP3 ／ 受信 SMTP', '送信 SMTP ／ 受信 IMAP4'],
      reasons: ['IMAP4とPOP3はどちらもメールを受け取る側で使います。', 'SMTPが送信、IMAP4が受信の役割を担います。', 'POP3でメールを取得し、SMTPで送信します。この選択肢は役割が逆です。', 'SMTPで宛先へメールを送り、IMAP4でメールサーバ上の受信メールを読みます。'] },
    { number: 69, page: 33, correct: 2, topic: 'データベースの正規化',
      url: '/materials/it-passport/normalization/',
      prompt: 'データの重複を減らす正規化について、目的と表の変化の組合せはどれですか？',
      choices: ['圧縮率を上げる ／ 表を分ける', '圧縮率を上げる ／ 表をまとめる', 'データの一貫性を保つ ／ 表を分ける', 'データの一貫性を保つ ／ 表をまとめる'],
      reasons: ['表を分けても、圧縮率の改善が目的ではありません。', '正規化はデータの圧縮方式ではありません。', '例えば顧客住所を顧客表にまとめ、注文表から顧客IDで参照すると、住所の更新漏れを防ぎやすくなります。', '目的は合っていますが、重複を減らすには役割ごとに表を分けます。'] },
    { number: 70, page: 34, correct: 3, topic: 'インシデントと問題管理',
      url: '/materials/it-passport/incident-problem/',
      prompt: 'ISMSで情報セキュリティ上の出来事を管理する手順として適切なのはどれですか？',
      choices: ['事前の手順を作らず、対応した内容だけを記録する', '対応から得た知識を、再発予防のための対策には使わない', '報告された出来事は評価する前に全てインシデントとして扱う', '適切な管理者に速やかに報告できるよう、連絡経路を事前に決める'],
      reasons: ['対応記録に加え、起きたときに迷わないよう手順を用意します。', '対応から得た知見は、対策や手順を見直す材料になります。', 'まず出来事を評価して、インシデントとして扱う必要があるか判断します。', '連絡先と経路を決めておくと、担当者が変わっても速やかに報告できます。'] },
    { number: 71, page: 34, correct: 0, topic: '二要素認証',
      url: '/materials/it-passport/two-factor-auth/',
      prompt: 'ネットバンキングなどのリスクベース認証に該当する例はどれですか？',
      choices: ['普段と違うPCからログインされたため、追加で本人確認する', 'ログイン後に操作がないため、自動でログアウトする', 'パスワードを何度も間違えたため、アカウントをロックする', 'パスワードが長期間同じなので、利用者に変更を促す'],
      reasons: ['いつもと異なる端末をリスクの手掛かりとして、追加の本人確認を求めています。', '操作がない状態を検知してセッションを終了する例です。', 'ログイン失敗回数に応じて試行を止める例です。', '利用期間を基準にパスワード変更を促す例で、ログイン時に追加認証する例ではありません。'] },
    { number: 72, page: 35, correct: 1, topic: '主キーと外部キー',
      url: '/materials/it-passport/primary-foreign-key/',
      prompt: '新しい顧客が口座を開き、同時に1万円を入金します。口座は顧客番号で顧客を、取引明細は口座番号で口座を参照します。参照先を先に登録する場合、表に行を追加する順序はどれですか？',
      choices: ['口座 → 顧客 → 取引明細', '顧客 → 口座 → 取引明細', '顧客 → 取引明細 → 口座', '取引明細 → 口座 → 顧客'],
      reasons: ['口座を登録する時点で、参照する顧客がまだありません。', '顧客を作成してから口座を作成すると、その口座を参照する入金明細を登録できます。', '顧客は先に作成できていますが、明細の参照先である口座が未登録です。', '最初の取引明細が参照する口座がまだありません。'] },
    { number: 73, page: 35, correct: 3,
      prompt: 'OSSを改変したソフトウェアを配る場合、コピーレフトの説明に当てはまるものはどれですか？',
      choices: ['元の作成者はソフトウェアの著作権を放棄する', '著作権者は利用者に利用料を求める義務がある', '改変部分のソースコードを非公開のまま配れる', '改変したソフトウェアを配るときは元と同じライセンスを適用する'],
      reasons: ['著作権を保持したうえで、ライセンスに利用や配布の条件を定めます。', '利用料を求める義務を定める考え方ではありません。', 'コピーレフトの対象となる改変版を配る際は、元のライセンスのソースコード公開条件に従います。', '改変版を受け取る人にも元と同じ自由が引き継がれるようにします。具体的な適用範囲はライセンスごとに確認します。'] },
    { number: 75, page: 37, correct: 3, topic: '違う相手に送る前の確認',
      url: '/materials/fe-b-security/wrong-recipient/',
      prompt: 'メールのBccに入れた宛先の扱いで正しいものはどれですか？',
      choices: ['Bccの受信者からToとCcの宛先が見えなくなる', 'Bccの受信者にだけ自動で暗号化して送る', 'Bccの受信者には添付ファイルを外して送る', 'ToやCcの受信者からBccの宛先は見えない'],
      reasons: ['Bccの受信者は、通常メールのToやCcに表示された宛先を見られます。', 'Bccは宛先の表示を制御する欄です。暗号化は別の仕組みです。', 'Bccを指定しても、添付ファイルは自動で外れません。', 'ToやCcの受信者には、Bccに指定されたアドレスが表示されません。'] },
    { number: 76, page: 37, correct: 3,
      prompt: 'IoTで使うLPWAは、無線LANと比べた通信範囲、4Gと比べた消費電力にどんな特徴がありますか？',
      choices: ['範囲が狭い ／ 消費電力が多い', '範囲が狭い ／ 消費電力が少ない', '範囲が広い ／ 消費電力が多い', '範囲が広い ／ 消費電力が少ない'],
      reasons: ['範囲と消費電力の両方が逆です。', '省電力ですが、離れた機器と通信できる広い範囲も特徴です。', '通信範囲は合っていますが、消費電力は少ない方式です。', '少量のデータを遠くへ低消費電力で送るため、電池駆動のセンサーなどに向いています。'] },
    { number: 77, page: 38, correct: 2, topic: '情報セキュリティの3要素',
      url: '/materials/it-passport/security-cia/',
      prompt: 'サーバ室に入る際、暗証番号に加えて虹彩で本人確認することで無許可の入室を防ぎます。どの要素を高める対策ですか？',
      choices: ['可用性', '完全性', '機密性', '否認防止'],
      reasons: ['可用性は、必要なときに情報やサービスを使えることです。', '完全性は、情報が正確で意図せず変更されていないことです。', '許可された人だけがサーバ室に入れるようにし、情報への無許可のアクセスを防ぎます。', '否認防止は、後から操作や送信をしていないと否定されるのを防ぐことです。'] },
    { number: 78, page: 38, correct: 3,
      prompt: 'IoT機器で外気温を測り、サーバからの指示で窓を開閉します。外気温を電気信号に変える部品はどれですか？',
      choices: ['アクチュエーター', 'エッジコンピューティング', 'キャリアアグリゲーション', 'センサー'],
      reasons: ['アクチュエーターは指示を受けて窓を動かす側です。', '機器に近い場所でデータを処理する方式です。', '複数の搬送波を束ねて無線通信を高速化する技術です。', '温度センサーが外気温を検出し、機器が扱える電気信号に変換します。'] },
    { number: 79, page: 38, correct: 2,
      prompt: '企業がサイバーセキュリティのリスク対策を進めるとき、経営者に求められる役割はどれですか？',
      choices: ['部門ごとの方針と実施をIT部門の担当者に全て任せる', 'CISOを任命し、実行や判断を全て任せる', '方針や予算・人員を決め、実施状況を確認して課題に対応する', '分析と対策推進の権限・責任を外部の専門家に委ねる'],
      reasons: ['IT部門の専門性は必要ですが、会社全体の方針や資源配分は経営が関わります。', 'CISOの任命は役割を明確にする手段です。経営者には方針や実施状況を把握する役割もあります。', 'セキュリティ対策を経営課題として扱い、方針・資源・進捗の判断を主導します。', '外部の助言は使えますが、自社のリスク対策に対する経営の責任は続きます。'] },
    { number: 80, page: 39, correct: 3,
      prompt: '生体認証で、安全性を重視するなら他人受入率をどう設定しますか？ また、本人の使いやすさを重視するなら本人拒否率をどう設定しますか？',
      choices: ['他人受入率を高く ／ 本人拒否率を高く', '他人受入率を高く ／ 本人拒否率を低く', '他人受入率を低く ／ 本人拒否率を高く', '他人受入率を低く ／ 本人拒否率を低く'],
      reasons: ['他人を通す割合も、本人を拒否する割合も増えます。', '本人を拒否しにくくなりますが、安全性を重視する場面では他人を通す割合を下げます。', '他人を通しにくくする点は合っていますが、本人拒否率が高いと本人が使いにくくなります。', '安全性を優先する設定と利便性を優先する設定で、どちらの誤りを減らすかを問う問題です。実際には判定のしきい値で両者にトレードオフが生じます。'] },
    { number: 81, page: 39, correct: 0,
      prompt: 'Bluetoothの規格のうち、デバイス間で省電力通信を行う方式はどれですか？',
      choices: ['BLE', 'LPWA', 'LTE', 'PLC'],
      reasons: ['BLEはBluetooth Low Energyの略で、電池で動作するセンサーなどにも使われます。', 'LPWAは広い範囲を低消費電力でカバーする無線方式の総称です。', 'LTEは携帯電話の移動体通信の規格です。', 'PLCは電力線を通信にも使う方式です。'] },
    { number: 82, page: 39, correct: 0,
      prompt: 'ニューラルネットワークを学習させるとき、バックプロパゲーション（誤差逆伝播）は何のために使いますか？',
      choices: ['誤差を小さくするように重みを調整する', '重みを調整して最適な活性化関数を選ぶ', 'ノードの数を変えて誤差を小さくする', 'ノードを減らすなどして処理を高速化する'],
      reasons: ['出力の誤差が各重みにどう影響されるかを逆向きに計算し、重みの更新に使います。', '活性化関数の選択はモデル設計の判断です。', 'ノードの数の変更はモデル構成の変更です。', '処理の高速化を目的にノード数を変える操作とは異なります。'] },
    { number: 83, page: 40, correct: 0,
      prompt: '職場PCのマルウェア感染を防ぐ対策を選んでください。a：OSにセキュリティ修正を適用、b：起動ドライブにパスワードを設定、c：長く複雑なログインパスワードを使う。',
      choices: ['aだけ', 'aとb', 'bだけ', 'cだけ'],
      reasons: ['OSの脆弱性を修正し、既知の弱点を突いた感染を防ぐ対策です。', 'aは該当します。bはドライブへの無許可アクセスを制限する対策です。', 'ドライブへの無許可アクセス対策です。OSの弱点は修正されません。', 'ログインパスワードは不正ログインへの対策です。ここではマルウェア感染を直接防ぐ対策を選びます。'] },
    { number: 84, page: 40, correct: 3,
      prompt: '一般的なルールを個別の事例に当てはめる演繹推論は、どの例ですか？',
      choices: ['HDDとSSDは記憶装置で、HDDの台数を増やすと容量が増える。だからSSDも台数を増やすと容量が増える。', 'HDDの台数を増やすと容量が増える。記憶装置も台数を増やすと容量が増える。だからHDDは記憶装置である。', 'HDDもSSDも記憶容量がある。だから全ての記憶装置に記憶容量がある。', '全ての記憶装置に記憶容量がある。HDDは記憶装置なので、HDDには記憶容量がある。'],
      reasons: ['HDDとSSDの共通点から、片方の特徴が他方にも当てはまると推測しています。', '同じ特徴があることから、その分類に属すると結論づけています。前提だけからは確定できません。', 'いくつかの事例から一般的なルールを推測する帰納推論です。', '全ての記憶装置に当てはまるルールを、記憶装置であるHDDに適用しています。'] },
    { number: 85, page: 41, correct: 3,
      prompt: '正の整数 num が素数か判定します。約数候補 div を2にし、条件a「num が2［　］」なら偽を返します。次に条件b「num が div［　］」の間、割り切れれば偽を返し、そうでなければ div を1増やします。繰り返しが終われば真を返すとき、aとbはどの組合せですか？',
      choices: ['a：以下 ／ b：と等しい', 'a：以下 ／ b：より大きい', 'a：より小さい ／ b：と等しい', 'a：より小さい ／ b：より大きい'],
      reasons: ['最初の判定で素数の2まで偽になります。さらに等しいときだけ調べると、2より大きい数を検査できません。', '割り算の繰り返し条件は合っていますが、2まで偽になります。', '1は正しく除外できますが、例えば num が4で最初の div が2なら両者は等しくないので、割り切れるかを調べず真になります。', '最初に1を除外します。2以上の数は、自分自身より小さい候補で割り切れるかを調べ、割り切れる候補がなければ素数です。'] },
    { number: 86, page: 42, correct: 3, topic: 'バックアップから復元する',
      url: '/materials/fe-b-security/backup-restore/',
      prompt: '土曜の業務終了後にフルバックアップを取り、日曜から金曜は最後のフルバックアップ以降の変更を全て含む差分バックアップを取ります。水曜の障害から火曜の業務終了時点に戻すために最低限必要なのはどれですか？',
      choices: ['日・月・火の差分', '火曜の差分だけ', '土曜のフルと日・月・火の差分', '土曜のフルと火曜の差分'],
      reasons: ['差分を適用する出発点となる土曜のフルバックアップがありません。', '変更分だけでは、変わらなかったデータを復元できません。', 'この組合せでも復元できますが、火曜の差分に日曜・月曜以降の変更も含まれています。', '土曜時点の全データを戻し、火曜までの変更をまとめて適用します。'] },
    { number: 87, page: 42, correct: 0,
      prompt: 'PCやスマホからネットワーク経由で利用するNASはどんな装置ですか？',
      choices: ['ネットワークに直接つなぐ外部記憶装置', '書き込んだ順序にかかわらず目的のデータへ直接アクセスできるファイル形式', '複数の記憶装置にデータを分散し高速化や耐障害性を図る技術', '無線LANを識別するために使う文字列'],
      reasons: ['NASはネットワークに接続した記憶装置で、複数の端末からファイルを共有できます。', 'ファイル内のデータへのアクセス方式の説明です。', '複数の記憶装置を組み合わせるRAIDの説明です。NASに搭載されることもあります。', '無線LANのネットワークを識別する文字列はSSIDです。'] },
    { number: 88, page: 43, correct: 0,
      prompt: 'ロボットがペンを下ろし、カウンタをaで初期化します。1m進む、右にb度回る、カウンタに1を足す、という処理を行い、カウンタが6未満なら処理を繰り返します。正六角形を描くaとbの組合せはどれですか？',
      choices: ['a＝0 ／ b＝60度', 'a＝0 ／ b＝120度', 'a＝1 ／ b＝60度', 'a＝1 ／ b＝120度'],
      reasons: ['0から数えれば6回進み、進行方向を毎回60度変えると6辺で一周します。', '6回進みますが、毎回120度回ると3辺で一周し、三角形の経路を繰り返します。', '60度は合っていますが、1から数えると6までに5回しか進みません。', '1から数えると5回で終了し、120度の方向転換では六角形になりません。'] },
    { number: 89, page: 44, correct: 1,
      prompt: '情報資産に悪い影響を及ぼし得る原因をa、情報資産に損害を与えることにつながる弱点をbとします。aとbの用語の組合せはどれですか？',
      choices: ['a：インシデント ／ b：リスク', 'a：脅威 ／ b：脆弱性', 'a：脆弱性 ／ b：インシデント', 'a：リスク ／ b：脅威'],
      reasons: ['インシデントは起きた出来事です。リスクは将来の影響の可能性を考えるときに使います。', 'たとえば侵入を試みる攻撃者は脅威で、修正されていないシステムの弱点は脆弱性です。', '脆弱性は原因側の脅威ではなく、守る対象の弱点です。', '脅威は悪影響を引き起こし得る原因であり、弱点を指す言葉ではありません。'] },
    { number: 90, page: 44, correct: 2, topic: 'HTTPSと偽サイト',
      url: '/materials/topics/https-and-fake-sites/',
      prompt: 'PKI（公開鍵基盤）で、電子証明書と鍵を信頼する仕組みの説明はどれですか？',
      choices: ['共通鍵の所有者を確かめる方法を提供する', '知人が署名した鍵を信頼する仕組みだけで公開鍵の正当性を確かめる', '認証局が電子証明書に署名し、公開鍵と証明書の対象との対応を確認できるようにする', '秘密鍵を安全に公開する方法を提供する'],
      reasons: ['この問題のPKIが対象とするのは公開鍵です。共通鍵の所有者を確認する仕組みを問う選択肢ではありません。', 'これは知人同士の署名をたどる「信頼の輪」の説明です。', '認証局の署名や証明書チェーンを検証して、信頼できる認証局が発行した証明書かを確認します。', '公開するのは公開鍵です。秘密鍵は所有者が保護します。'] }
  ];
  const year = panel.querySelector('#ipa-year');
  const answerSource = panel.querySelector('#ipa-answer-source');
  let questions = [];
  let index = 0;
  let score = 0;

  function showQuestion() {
    const question = questions[index];
    year.disabled = true;
    run.hidden = false;
    start.hidden = true;
    panel.querySelector('#ipa-step').textContent = '第' + (index + 1) + '問 / 全' + questions.length + '問';
    prompt.textContent = question.prompt;
    const edition = year.value === '8' ? '2026r08' : '2025r07';
    const sourceBase = 'https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/' + edition;
    source.href = sourceBase + '_ip_qs.pdf#page=' + question.page;
    answerSource.href = sourceBase + '_ip_ans.pdf#page=1';
    source.textContent = 'IPA 令和' + year.value + '年度・問' + question.number;
    feedback.hidden = true;
    next.hidden = true;
    choices.replaceChildren(...question.choices.map((choice, position) => {
      const button = document.createElement('button');
      button.type = 'button';
      const label = document.createElement('span');
      label.className = 'ipa-choice-label';
      label.textContent = labels[position];
      const answer = document.createElement('span');
      answer.textContent = choice;
      button.append(label, answer);
      button.addEventListener('click', () => {
        const correct = position === question.correct;
        score += Number(correct);
        for (const item of choices.children) item.disabled = true;
        panel.querySelector('#ipa-verdict').textContent =
          (correct ? '✓ 正解' : '✕ 不正解') + '　正解は ' + labels[question.correct];
        panel.querySelector('#ipa-reasons').replaceChildren(...question.reasons.map((reason, i) => {
          const item = document.createElement('li');
          item.textContent = labels[i] + (i === question.correct ? '（正解）' : '') + '　' + reason;
          return item;
        }));
        study.hidden = !question.url;
        if (question.url) {
          study.href = question.url;
          study.textContent = question.topic + 'の教材で復習';
        }
        feedback.dataset.correct = String(correct);
        feedback.hidden = false;
        next.textContent = index === questions.length - 1 ? '結果を見る' : '次の問題';
        next.hidden = false;
        panel.querySelector('#ipa-verdict').focus();
      });
      return button;
    }));
    prompt.focus();
  }

  start.addEventListener('click', () => {
    panel.querySelector('#ipa-summary').textContent = '';
    const pool = [...(year.value === '8' ? series8 : series7)];
    for (let i = pool.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    questions = pool.slice(0, 3);
    index = 0;
    score = 0;
    showQuestion();
  });
  next.addEventListener('click', () => {
    index += 1;
    if (index < questions.length) {
      showQuestion();
      return;
    }
    run.hidden = true;
    year.disabled = false;
    start.hidden = false;
    start.textContent = 'もう一度3問解く';
    const result = panel.querySelector('#ipa-summary');
    result.textContent = questions.length + '問完了　' + score + '問正解';
    result.focus();
  });
})();
