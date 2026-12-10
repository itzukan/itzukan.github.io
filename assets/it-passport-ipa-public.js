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
    { number: 75, page: 37, correct: 3, topic: '違う相手に送る前の確認',
      url: '/materials/fe-b-security/wrong-recipient/',
      prompt: 'メールのBccに入れた宛先の扱いで正しいものはどれですか？',
      choices: ['Bccの受信者からToとCcの宛先が見えなくなる', 'Bccの受信者にだけ自動で暗号化して送る', 'Bccの受信者には添付ファイルを外して送る', 'ToやCcの受信者からBccの宛先は見えない'],
      reasons: ['Bccの受信者は、通常メールのToやCcに表示された宛先を見られます。', 'Bccは宛先の表示を制御する欄です。暗号化は別の仕組みです。', 'Bccを指定しても、添付ファイルは自動で外れません。', 'ToやCcの受信者には、Bccに指定されたアドレスが表示されません。'] }
  ];
  const year = panel.querySelector('#ipa-year');
  const answerSource = panel.querySelector('#ipa-answer-source');
  let questions = series8;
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
        study.href = question.url;
        study.textContent = question.topic + 'の教材で復習';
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
    questions = year.value === '8' ? series8 : series7;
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
