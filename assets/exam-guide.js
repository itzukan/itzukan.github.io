document.addEventListener('DOMContentLoaded', () => {
  const id = location.pathname.split('/')[2];
  const guide = window.dojoExamGuides?.[id];
  if (!guide || !window.HTMLDialogElement) return;

  const dialog = document.createElement('dialog');
  dialog.className = 'exam-guide';
  dialog.setAttribute('aria-labelledby', 'exam-guide-title');
  dialog.innerHTML = `
    <div class="exam-guide-bar">
      <h2 id="exam-guide-title">この資格で身につくこと</h2>
      <button type="button" autofocus>閉じる</button>
    </div>
    <p class="exam-guide-name"></p>
    <h3>こんな人に</h3>
    <p class="exam-guide-audience"></p>
    <h3>学ぶとできるようになること</h3>
    <p class="exam-guide-example"></p>
    <a target="_blank" rel="noopener noreferrer">公式の試験情報を見る（別タブ）</a>`;
  dialog.querySelector('.exam-guide-name').textContent = guide.role;
  dialog.querySelector('.exam-guide-audience').textContent = guide.audience;
  dialog.querySelector('.exam-guide-example').textContent = guide.example;
  if (guide.notice) {
    const notice = document.createElement('p');
    notice.textContent = guide.notice;
    dialog.querySelector('.exam-guide-name').after(notice, dialog.querySelector('a'));
  }
  const link = dialog.querySelector('a');
  link.href = guide.url;
  if (guide.linkLabel) link.textContent = guide.linkLabel;
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  document.body.append(dialog);

  let trigger;
  dialog.addEventListener('close', () => trigger?.focus({ preventScroll: true }));
  // Both source panels have their own visibility rules. Keep the button outside forms.
  for (const settings of document.querySelectorAll('#ipa-settings, #dojo-materials')) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'exam-guide-open';
    button.setAttribute('aria-haspopup', 'dialog');
    button.innerHTML = '<span aria-hidden="true">ⓘ</span> この資格で身につくこと';
    button.addEventListener('click', () => {
      trigger = button;
      dialog.showModal();
      dialog.scrollTop = 0;
    });
    settings.prepend(button);
  }
}, { once: true });
