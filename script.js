// 입력창
const eventInput = document.querySelector(".event-input");

// 버튼
const addButton = document.querySelector(".add-button");

// calendar
const calendar = document.querySelector(".calendar");

// 선택 날짜 텍스트
const selectedDateText = document.querySelector(".selected-date");

// 월 제목
const monthTitle = document.querySelector(".month-title");

// 이전달 버튼
const prevMonthButton = document.querySelector("#prev-month");

// 다음달 버튼
const nextMonthButton = document.querySelector("#next-month");

const eventlist = document.querySelector(".event-list");

// 테마 버튼
const themeButton = document.querySelector(".theme-button");

// 현재 월
let currentMonth = 4;

// 현재 선택 날짜
let selectedDay = null;

// 월 이름 배열
const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

// 이벤트 저장 객체
let events = {};

// localStorage 데이터 불러오기
const savedEvents = localStorage.getItem("calendarEvents");

if (savedEvents) {
  events = JSON.parse(savedEvents);
}

// 오늘 날짜
const today = new Date().getDate();

// 기본 텍스트
selectedDateText.textContent = `Today: ${today} | Selected Date: none`;

// 달력 생성 함수
function renderCalendar() {
  // 기존 달력 삭제
  calendar.innerHTML = "";

  // 월 제목 변경
  monthTitle.textContent = `${monthNames[currentMonth]} 2026`;

  // 현재 월 마지막 날짜
  const daysInMonth = new Date(2026, currentMonth + 1, 0).getDate();
  const firstDay = new Date(2026, currentMonth, 1).getDay();

  // 빈칸 생성
  for (let i = 0; i < firstDay; i++) {
    const emptyDay = document.createElement("div");

    emptyDay.classList.add("empty-day");

    calendar.appendChild(emptyDay);
  }

  // 날짜 생성
  for (let i = 1; i <= daysInMonth; i++) {
    // 날짜칸 생성
    const day = document.createElement("div");

    day.classList.add("day");

    // 오늘 날짜 강조
    if (i === today && currentMonth === 4) {
      day.classList.add("today");
    }

    // 숫자 div
    const dayNumber = document.createElement("div");

    dayNumber.classList.add("day-number");

    dayNumber.textContent = i;

    day.appendChild(dayNumber);

    // 날짜 키 생성
    const dateKey = `${currentMonth}-${i}`;
    // 이벤트 있으면 dot 표시
    if (events[dateKey] && events[dateKey].length > 0) {
      const eventDot = document.createElement("div");

      eventDot.classList.add("event-dot");

      day.appendChild(eventDot);
    }
    // 저장된 이벤트 표시
    //if (events[dateKey]) {
    //events[dateKey].forEach((eventText) => {
    //const savedEvent = document.createElement("div");

    //savedEvent.classList.add("event-text");

    //savedEvent.textContent = eventText;

    //day.appendChild(savedEvent);
    //});
    //}

    // 날짜 클릭
    day.addEventListener("click", () => {
      // active 제거
      document.querySelectorAll(".day").forEach((d) => {
        d.classList.remove("active");
      });

      // active 추가
      day.classList.add("active");

      // 선택 날짜 표시
      selectedDateText.textContent = `Today: ${today} | Selected Date: ${i}`;

      // 선택 날짜 저장
      selectedDay = day;

      //날짜 키 생성
      const dateKey = `${currentMonth}-${i}`;

      // 이벤트 리스트 표시
      renderEventList(dateKey);
    });

    // calendar에 추가
    calendar.appendChild(day);
  }
}

// 최초 실행
renderCalendar();

// 이전달 버튼
prevMonthButton.addEventListener("click", () => {
  currentMonth--;

  if (currentMonth < 0) {
    currentMonth = 11;
  }

  renderCalendar();
});

// 다음달 버튼
nextMonthButton.addEventListener("click", () => {
  currentMonth++;

  if (currentMonth > 11) {
    currentMonth = 0;
  }

  renderCalendar();
});

// Add Event 버튼
addButton.addEventListener("click", () => {
  // 입력값
  const eventText = eventInput.value.trim();

  // 날짜 선택 안 했으면 종료
  if (selectedDay === null) {
    alert("Please select a date.");
    return;
  }

  // 입력값 비었으면 종료
  if (eventText === "") {
    alert("Please enter an event.");
    return;
  }

  // 이벤트 생성
  //const event = document.createElement("div");

  //event.classList.add("event-text");

  //event.textContent = eventText;

  // 선택 날짜에 추가
  //selectedDay.appendChild(event);

  // 날짜 숫자 가져오기
  const selectedDate = selectedDay.querySelector(".day-number").textContent;

  // 날짜 키
  const dateKey = `${currentMonth}-${selectedDate}`;

  // events 저장
  if (!events[dateKey]) {
    events[dateKey] = [];
  }
  //add event
  events[dateKey].push(eventText);
  renderEventList(dateKey);
  // 달력 다시 렌더링
  renderCalendar();
  // localStorage 저장
  localStorage.setItem("calendarEvents", JSON.stringify(events));

  // 입력창 비우기
  eventInput.value = "";

  // 달력 다시 렌더링
  renderCalendar();
});

//상세 일정표시 함수 제작
function renderEventList(dateKey) {
  // 이벤트 리스트 초기화
  eventlist.innerHTML = "";
  //이벤트 없으면
  if (!events[dateKey]) {
    eventlist.textContent = "No events for this date.";
    return;
  }
  // 이벤트 표시
  events[dateKey].forEach((eventText, index) => {
    // 이벤트 카드
    const eventItem = document.createElement("div");

    eventItem.classList.add("event-item");

    // 이벤트 텍스트
    const eventTextElement = document.createElement("span");

    eventTextElement.textContent = eventText;

    // 수정 버튼
    const editButton = document.createElement("button");

    editButton.textContent = "Edit";

    editButton.classList.add("edit-button");

    // 수정 클릭
    editButton.addEventListener("click", () => {
      // 새 텍스트 입력
      const newText = prompt("Edit your event:", eventText);

      // 취소하면 종료
      if (newText === null) {
        return;
      }

      // 공백 제거
      const trimmedText = newText.trim();

      // 빈값이면 종료
      if (trimmedText === "") {
        return;
      }

      // 배열 수정
      events[dateKey][index] = trimmedText;

      // localStorage 저장
      localStorage.setItem("calendarEvents", JSON.stringify(events));

      // 다시 렌더링
      renderEventList(dateKey);
    });
    // 삭제 버튼
    const deleteButton = document.createElement("button");

    deleteButton.textContent = "✕";

    deleteButton.classList.add("delete-button");

    // 삭제 클릭
    deleteButton.addEventListener("click", () => {
      // 배열에서 삭제
      events[dateKey] = events[dateKey].filter((_, i) => {
        return i !== index;
      });

      // localStorage 업데이트
      localStorage.setItem("calendarEvents", JSON.stringify(events));

      // 화면 다시 렌더링
      renderEventList(dateKey);
      // 달력 다시 렌더링
      renderCalendar();
    });

    // 이벤트 카드에 추가
    eventItem.appendChild(eventTextElement);

    eventItem.appendChild(editButton);

    eventItem.appendChild(deleteButton);

    // 목록에 추가
    eventlist.appendChild(eventItem);
  });
}
// 저장된 테마 불러오기
const savedTheme = localStorage.getItem("theme");

// dark 저장돼 있으면 적용
if (savedTheme === "dark") {
  document.body.classList.add("dark");
}

// 버튼 클릭
themeButton.addEventListener("click", () => {
  // dark 클래스 토글
  document.body.classList.toggle("dark");

  // 현재 상태 저장
  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});
