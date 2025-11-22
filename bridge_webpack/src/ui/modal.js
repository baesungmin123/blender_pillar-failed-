import './modal.css';

export function showClearModal() {
  const overlay = document.createElement('div');
  overlay.id = 'modal-overlay';

  overlay.innerHTML = `
    <div id="modal-box">
      🎉 축하합니다! 🎉<br/>
      마지막 플랫폼에 도달했습니다!
      <button id="modal-btn">닫기</button>
    </div>
  `;

  document.body.append(overlay);

  document.querySelector('#modal-btn').addEventListener('click', () => {
    overlay.remove();
  });
}
