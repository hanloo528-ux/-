const form = document.getElementById('contactForm');
const thankYou = document.getElementById('thankYouMessage');

form.addEventListener('submit', function (event) {
  event.preventDefault(); // 기본 전송 막기

  // “감사합니다” 메시지 표시
  thankYou.style.display = 'block';

  // 입력란 초기화
  form.reset();

  // 3초 후 메시지 숨기기
  setTimeout(() => {
    thankYou.style.display = 'none';
  }, 3000);
});