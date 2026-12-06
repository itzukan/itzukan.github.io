(() => {
  const panel = document.querySelector('.daily-question');
  const questions = [
    {
      text: '社内ポータルの名前を社内のDNSだけに登録しました。社内のDNSと公開DNSでは、どんな結果になりますか？',
      choices: ['どちらも社内用のIPを返す', '社内のDNSは社内用のIPを返し、公開DNSでは名前が見つからない', '公開DNSだけが社内用のIPを返す'],
      answer: 1,
      explanation: '社内ポータルの名前は社内のDNSに登録されています。そのため、公開DNSに問い合わせても見つかりません。',
      url: '/materials/topics/private-dns/#dns-scope-title',
      theme: '公開DNSとプライベートDNS'
    },
    {
      text: '駅前にオフィスができ、パン屋の前を通る人が増えそうです。パン屋にとって、SWOT分析のどれに当たりますか？',
      choices: ['強み', '機会', '脅威'],
      answer: 1,
      explanation: '店の外で起きる、店にとって有利な変化なので「機会」です。',
      url: '/materials/it-passport/swot/',
      theme: 'SWOT分析'
    },
    {
      text: '顧客と注文をLEFT JOINしました。注文がない顧客の注文件数を0件と数えるには、どちらを使いますか？',
      choices: ['COUNT(*)', 'COUNT(注文ID)'],
      answer: 1,
      explanation: 'COUNT(注文ID) は NULL を数えません。注文がない顧客の行は残りますが、その行の注文IDは NULL です。',
      url: '/materials/fe/left-join/',
      theme: 'SQLのLEFT JOIN'
    },
    // BEGIN GENERATED QUESTIONS
    {"text": "PCがWi-Fiに接続したとき、自分のIPアドレスを自動で受け取りました。この仕組みはどれ？", "choices": ["DHCP", "DNS", "HTTPS"], "answer": 0, "explanation": "DHCPで、接続したPCが自分のIPアドレスなどの設定を受け取ります。", "url": "/materials/it-passport/dhcp-dns/", "theme": "DHCPとDNS"},
    {"text": "空のキューにA、Bを順に入れ、1回取り出します。次にCを入れて、もう1回取り出すと何が出ますか？", "choices": ["C", "A", "何も出ない", "B"], "answer": 3, "explanation": "最初はAが出て、Bが残ります。Cを追加してもBが先に入っているので、次はBです。", "url": "/materials/fe/stack-queue/#quiz-title", "theme": "キュー"},
    {"text": "注文ファイルの中身を、復号に必要な鍵を持つ配送担当者だけに読ませたい。何を使いますか？", "choices": ["ハッシュ化", "暗号化", "ファイル名の変更"], "answer": 1, "explanation": "受け取った担当者が中身を読むため、鍵で元に戻せる暗号化を使います。", "url": "/materials/it-passport/hash-vs-encryption/#quiz-title", "theme": "ハッシュ化と暗号化"},
    {"text": "ジュースの販売価格は1杯300円、材料とカップ代は1杯100円、出店料は4,000円です。何杯売ると利益が0円になりますか？", "choices": ["15杯", "20杯", "40杯"], "answer": 1, "explanation": "1杯あたり200円が残るので、4,000円 ÷ 200円 ＝ 20杯です。", "url": "/materials/it-passport/break-even/#quiz-title", "theme": "損益分岐点"},
    {"text": "2つの4ビット列 1100 と 1010 を、同じ位置ごとにANDで演算した結果はどれですか？", "choices": ["0110", "1110", "1000", "0000"], "answer": 2, "explanation": "両方が1なのは左端だけなので1000です。", "url": "/materials/fe/bit-operations/#quiz-title", "theme": "ビット演算"},
    {"text": "ネットショップで決済が止まり、担当者が予備の決済経路に切り替えて注文を再開しました。この活動はどれですか？", "choices": ["問題管理", "インシデント管理", "サービスレベル合意"], "answer": 1, "explanation": "予備経路への切り替えでサービスを早く復旧させる活動は、インシデント管理です。", "url": "/materials/it-passport/incident-problem/#quiz-title", "theme": "インシデント管理"},
    {"text": "1,000回のアクセスのうち、キャッシュに見つからなかったのが250回でした。ヒット率は何%ですか？", "choices": ["25%", "50%", "75%", "80%"], "answer": 2, "explanation": "ヒットは1,000 − 250 ＝ 750回です。750 ÷ 1,000 × 100 ＝ 75%です。", "url": "/materials/fe/cache-hit/#quiz-title", "theme": "キャッシュのヒット率"},
    {"text": "写真撮影に4日、紹介文の作成に3日かかり、同時に始めます。両方終えてから掲載に1日かかるとき、公開は最短で何日後ですか？", "choices": ["4日後", "5日後", "8日後"], "answer": 1, "explanation": "写真撮影が最後に終わるので、4日（撮影）＋1日（掲載）＝5日です。", "url": "/materials/it-passport/project-schedule/#quiz-title", "theme": "プロジェクトの作業日程"},
    {"text": "注文表の注文502には商品ID 102が入っています。商品ID 102の「みかん」を「温州みかん」に改名するとき、どの行を編集しますか？", "choices": ["注文表の注文ID 502の行", "商品表の商品ID 102の行", "注文表と商品表の両方"], "answer": 1, "explanation": "商品表の102を変更すると、注文502から新しい商品名を参照できます。", "url": "/materials/it-passport/normalization/#quiz-title", "theme": "データベースの正規化"},
    // END GENERATED QUESTIONS
  ];

  // Each date shares a shuffled order, so reloads preserve the same question.
  function shuffledCycle(cycle) {
    const order = [...questions];
    let seed = cycle >>> 0;
    for (let index = order.length - 1; index > 0; index--) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const swap = Math.floor(seed / 4294967296 * (index + 1));
      [order[index], order[swap]] = [order[swap], order[index]];
    }
    return order;
  }

  function questionForDay(day) {
    const cycle = Math.floor(day / questions.length);
    const order = shuffledCycle(cycle);
    if (order[0] === shuffledCycle(cycle - 1).at(-1)) {
      [order[0], order[1]] = [order[1], order[0]];
    }
    return order[day % order.length];
  }

  const dayLength = 24 * 60 * 60 * 1000;
  const tokyoOffset = 9 * 60 * 60 * 1000;
  const firstAnswerKey = 'itzukan-daily-question-first-measured-answer';
  const returnKey = 'itzukan-daily-question-last-measured-return';
  let currentDay;
  let question;
  let storageKey;
  let timer;
  const form = panel.querySelector('form');
  const choices = panel.querySelector('.daily-choices');
  const result = panel.querySelector('.daily-result');
  const lesson = panel.querySelector('.daily-lesson');
  const theme = panel.querySelector('.daily-theme strong');
  const content = panel.querySelector('#daily-question-content');
  const toggle = panel.querySelector('.daily-toggle');

  function setExpanded(expanded) {
    content.hidden = !expanded;
    toggle.setAttribute('aria-expanded', String(expanded));
    toggle.textContent = expanded ? '回答済み · 閉じる' : '回答済み · 解説を見る';
  }

  toggle.addEventListener('click', () => setExpanded(content.hidden));

  lesson.textContent = '図解で詳しく見る →';

  function canMeasure() {
    const query = new URLSearchParams(location.search);
    return window.itzukanAnalyticsOptOut === false &&
      typeof window.gtag === 'function' &&
      query.get('it_admin') !== '1' &&
      query.get('utm_source')?.trim().toLowerCase() !== 'itzukan_qa' &&
      query.get('utm_medium')?.trim().toLowerCase() !== 'qa';
  }

  function measureReturnVisit() {
    refreshQuestion();
    if (!canMeasure()) return;
    try {
      const firstAnswer = localStorage.getItem(firstAnswerKey);
      const lastReturn = localStorage.getItem(returnKey);
      if (firstAnswer !== null && Number(firstAnswer) < currentDay && lastReturn !== String(currentDay)) {
        localStorage.setItem(returnKey, String(currentDay));
        window.gtag('event', 'daily_question_return');
      }
    } catch {}
  }

  function refreshQuestion() {
    const tokyoTime = Date.now() + tokyoOffset;
    const day = Math.floor(tokyoTime / dayLength);
    clearTimeout(timer);
    timer = setTimeout(refreshQuestion, Math.ceil(dayLength - (tokyoTime % dayLength)));
    if (day === currentDay) return false;

    currentDay = day;
    question = questionForDay(day);
    theme.textContent = question.theme;
    storageKey = 'itzukan-daily-question:' + day + ':' + question.url;
    form.querySelector('legend').textContent = question.text;
    form.querySelector('fieldset').disabled = false;
    form.querySelector('button').hidden = false;
    result.textContent = '';
    delete result.dataset.correct;
    lesson.href = question.url;
    lesson.hidden = true;
    toggle.hidden = true;
    setExpanded(true);
    choices.replaceChildren(...question.choices.map((choice, index) => {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'answer';
      input.value = index;
      input.required = true;
      label.append(input, document.createTextNode(choice));
      return label;
    }));
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved !== null && question.choices[Number(saved)]) showResult(Number(saved));
    } catch {}
    return true;
  }

  function showResult(answer) {
    const correct = answer === question.answer;
    form.elements.answer[answer].checked = true;
    form.querySelector('fieldset').disabled = true;
    form.querySelector('button').hidden = true;
    result.dataset.correct = correct;
    result.textContent = (correct ? '✓ 正解。' : '✕ 不正解。正解は「' + question.choices[question.answer] + '」です。') + question.explanation;
    lesson.hidden = false;
    toggle.hidden = false;
    setExpanded(false);
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (refreshQuestion() || form.querySelector('fieldset').disabled) return;
    const selection = new FormData(form).get('answer');
    if (selection === null) return;
    const answer = Number(selection);
    showResult(answer);
    toggle.focus();
    const measure = canMeasure();
    try {
      localStorage.setItem(storageKey, String(answer));
      if (measure && localStorage.getItem(firstAnswerKey) === null) {
        localStorage.setItem(firstAnswerKey, String(currentDay));
      }
    } catch {}
    if (measure) window.gtag('event', 'daily_question_answer');
  });

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) refreshQuestion();
  });
  window.addEventListener('pageshow', measureReturnVisit);
  refreshQuestion();
  panel.hidden = false;
})();
