'use strict';

// HTMLの部品をJavaScriptで使えるように取得します。
const destinationInput = document.getElementById('destination');
const memoInput = document.getElementById('memo');
const addButton = document.getElementById('addButton');
const memoList = document.getElementById('memoList');

// 追加ボタンが押されたときに実行する処理です。
addButton.addEventListener('click', () => {
  // 入力された文字を取得し、前後の余分な空白を取り除きます。
  const destination = destinationInput.value.trim();
  const memo = memoInput.value.trim();

  // どちらかが未入力なら、一覧に追加しないで知らせます。
  if (destination === '' || memo === '') {
    alert('旅行先とメモを入力してください。');
    return;
  }

  // 新しいリスト項目を作ります。
  const listItem = document.createElement('li');
  listItem.className = 'memo-item';

  // 旅行先名を表示する見出しを作ります。
  const destinationTitle = document.createElement('h3');
  destinationTitle.textContent = destination;

  // メモ本文を表示する段落を作ります。
  const memoText = document.createElement('p');
  memoText.textContent = memo;

  // 作った見出しと本文をリスト項目に入れます。
  listItem.appendChild(destinationTitle);
  listItem.appendChild(memoText);

  // メモ一覧の最後に、新しいリスト項目を追加します。
  memoList.appendChild(listItem);

  // 次のメモを入力しやすいように、入力欄を空にします。
  destinationInput.value = '';
  memoInput.value = '';
  destinationInput.focus();
});
