const demo = document.querySelector('.opaque-demo');
const packet = demo.querySelector('.opaque-packet');
const status = demo.querySelector('[role="status"]');
const server = demo.querySelector('[data-server-state]');
const pauseButton = demo.querySelector('[data-playback]');
const stage = demo.querySelector('.opaque-stage');
let playback = 0;
let animation;

async function send(label, message, fromServer) {
  animation?.cancel();
  packet.textContent = label;
  status.textContent = message;
  packet.hidden = false;
  const distance = Math.min(85, stage.clientWidth / 4);
  const from = fromServer ? distance : -distance;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const end = reducedMotion ? 'none' : `translateX(${-from}px)`;
  animation = packet.animate(
    [
      { transform: reducedMotion ? 'none' : `translateX(${from}px)` },
      { transform: end, offset: 0.25 },
      { transform: end },
    ],
    { duration: 4000, fill: 'forwards' },
  );
  await animation.finished;
}

async function play(matches) {
  const current = ++playback;
  animation?.cancel();
  pauseButton.disabled = false;
  pauseButton.textContent = '一時停止';
  delete demo.dataset.result;
  server.textContent = '確認中';
  try {
    await send('① 問い合わせ', '端末はパスワードをもとに、サーバーから元のパスワードが分からない形に加工した問い合わせを送ります。', false);
    if (current !== playback) return;
    await send('② 応答', 'サーバーが登録時の記録を使って返事を作ります。端末では、入力が合っていれば認証に必要な鍵を取り出せます。', true);
    if (current !== playback) return;
    if (matches) {
      await send('③ 認証タグ', '端末は鍵を使って今回の通信専用の確認データ（認証タグ）を作り、サーバーに送ります。', false);
      if (current !== playback) return;
    }
    animation?.cancel();
    packet.hidden = true;
    pauseButton.disabled = true;
    pauseButton.textContent = '一時停止';
    demo.dataset.result = matches ? 'success' : 'failure';
    server.textContent = matches ? '✓ ログイン成功' : '✕ ログインできない';
    status.textContent = matches
      ? 'サーバーが認証タグを照合し、ログイン成功。パスワードは送られませんでした。'
      : '入力が違うと端末は認証に必要な鍵を取り出せず、③の認証タグは送られません。';
  } catch (error) {
    if (current === playback) throw error;
  }
}

demo.querySelectorAll('[data-match]').forEach(button => {
  button.addEventListener('click', () => play(button.dataset.match === 'true'));
});


pauseButton.addEventListener('click', () => {
  if (animation.playState === 'paused') {
    animation.play();
    pauseButton.textContent = '一時停止';
  } else {
    animation.pause();
    pauseButton.textContent = '再開';
  }
});
