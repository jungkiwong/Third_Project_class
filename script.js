document.addEventListener('DOMContentLoaded', () => {
    // 1. 사용할 DOM 요소들 선택
    const todoForm = document.querySelector('.todo-form');
    const todoInput = document.querySelector('.todo-input');
    const todoList = document.querySelector('.todo-list');

    // 고유한 ID 생성을 위한 카운터 (기존 샘플 데이터가 1, 2를 쓰므로 3부터 시작)
    let todoIdCounter = 3;

    // 2. 할 일 추가 함수
    function addTodo(text) {
        // 새로운 li 요소 생성 및 클래스 부여
        const li = document.createElement('li');
        li.className = 'todo-item';

        // 현재 카운터로 고유 ID 생성
        const currentId = `todo-${todoIdCounter++}`;

        // 내부 구조 HTML 동적 생성 (체크박스, 라벨, 삭제 버튼)
        li.innerHTML = `
            <input type="checkbox" id="${currentId}">
            <label for="${currentId}">${text}</label>
            <button type="button" class="btn-delete">×</button>
        `;

        // 리스트 영역에 추가
        todoList.appendChild(li);

        // 삭제 버튼에 이벤트 리스너 추가
        const deleteBtn = li.querySelector('.btn-delete');
        deleteBtn.addEventListener('click', () => {
            li.remove();
        });
    }

    // 3. 폼 제출(등록) 이벤트 처리
    todoForm.addEventListener('submit', (e) => {
        // form의 기본 새로고침 동작 막기
        e.preventDefault();

        // 입력창 값 가져오기 및 공백 제거
        const todoText = todoInput.value.trim();

        // 빈 값이 아닐 때만 추가
        if (todoText !== '') {
            addTodo(todoText);
            todoInput.value = ''; // 입력창 초기화
            todoInput.focus();    // 입력창에 다시 포커스
        }
    });

    // 4. 기존에 있던 하드코딩된 샘플 데이터에도 삭제 기능 적용하기
    const existingItems = todoList.querySelectorAll('.todo-item');
    existingItems.forEach((item) => {
        // 기존 아이템 뒤에 삭제 버튼 동적 추가
        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'btn-delete';
        deleteBtn.innerHTML = '×';
        item.appendChild(deleteBtn);

        // 삭제 이벤트 연결
        deleteBtn.addEventListener('click', () => {
            item.remove();
        });
    });
    // ==========================================
    // 5. 포모도르 타이머 기능 추가
    // ==========================================
    
    // 타이머 관련 DOM 요소 선택
    const minutesDisplay = document.querySelector('.timer-display .minutes');
    const secondsDisplay = document.querySelector('.timer-display .seconds');
    const btnStart = document.querySelector('.btn-start');
    const btnStop = document.querySelector('.btn-stop');
    const btnReset = document.querySelector('.btn-reset');

    // 타이머 상태 변수
    let timerId = null;        // setInterval의 ID를 저장할 변수
    let timeLeft = 25 * 60;    // 기본 설정 시간: 25분 (1500초)
    let isRunning = false;     // 타이머가 작동 중인지 확인하는 플래그

    // 화면의 분:초 표시를 업데이트하는 함수
    function updateTimerDisplay() {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;

        //padStart를 사용하여 숫자가 1자리일 때 앞에 '0'을 붙여 MM:SS 형식 유지
        minutesDisplay.textContent = String(minutes).padStart(2, '0');
        secondsDisplay.textContent = String(seconds).padStart(2, '0');
    }

    // 1초마다 실행될 타이머 핵심 로직
    function startTimer() {
        if (isRunning) return; // 이미 작동 중이면 중복 실행 방지
        
        isRunning = true;
        
        timerId = setInterval(() => {
            if (timeLeft > 0) {
                timeLeft--; // 1초씩 감소
                updateTimerDisplay();
            } else {
                // 시간이 0이 되었을 때 (타이머 종료)
                clearInterval(timerId);
                timerId = null;
                isRunning = false;
                
                alert('집중 시간이 끝났습니다! 휴식을 취하세요.');
                
                // 알림 확인 후 타이머를 다시 25분으로 리셋
                resetTimer();
            }
        }, 1000); // 1000ms = 1초
    }

    // 타이머 일시 정지 함수
    function stopTimer() {
        if (!isRunning) return; // 이미 멈춰있으면 무시
        
        clearInterval(timerId);
        timerId = null;
        isRunning = false;
    }

    // 타이머 초기화 함수 (25분으로 되돌림)
    function resetTimer() {
        stopTimer();          // 먼저 작동 중인 타이머를 멈춤
        timeLeft = 25 * 60;   // 시간을 다시 25분(1500초)으로 세팅
        updateTimerDisplay(); // 화면 갱신
    }

    // 타이머 제어 버튼에 이벤트 리스너 연결
    btnStart.addEventListener('click', startTimer);
    btnStop.addEventListener('click', stopTimer);
    btnReset.addEventListener('click', resetTimer);

    // 페이지가 처음 로드되었을 때 초기 표시(25:00) 세팅
    updateTimerDisplay();
  
});