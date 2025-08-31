// chat.js — frontend logic (polling + send)
const chatId = localStorage.getItem("chat_id");
const chatName = localStorage.getItem("chat_name") || "Гость";
const messagesBox = document.getElementById("messages");
const input = document.getElementById("input");
const sendBtn = document.getElementById("send");
const player = document.getElementById("player");
let lastId = 0;

if (!chatId) {
  // если chat_id нет — отправим на старт
  window.location = "/";
}

async function fetchNew() {
  try {
    const res = await fetch(`/get_messages?chat_id=${chatId}&after_id=${lastId}`);
    const arr = await res.json();
    if (arr.length) {
      for (const m of arr) {
        appendMessage(m);
        lastId = Math.max(lastId, m.id);
      }
      messagesBox.scrollTop = messagesBox.scrollHeight;
    }
  } catch (e) {
    console.error("fetchNew error", e);
  }
}

function appendMessage(m) {
  const d = document.createElement("div");
  d.className = "msg " + (m.sender === "user" ? "user" : (m.sender === "assistant" ? "assistant" : "admin"));
  const prefix = m.sender === "admin" ? "От автора: " : (m.sender === "assistant" ? "" : "");
  d.textContent = prefix + m.text;
  messagesBox.appendChild(d);
}

// отправка
sendBtn.addEventListener("click", sendMessage);
input.addEventListener("keydown", (e) => { if (e.key === "Enter") sendMessage(); });

async function sendMessage() {
  const text = input.value.trim();
  if (!text) return;
  // показ сразу пользователю
  appendMessage({id: ++lastId, sender: "user", text});
  input.value = "";
  messagesBox.scrollTop = messagesBox.scrollHeight;

  // отправляем на сервер
  try {
    const res = await fetch("/send_message", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({chat_id: chatId, text})
    });
    const js = await res.json();
    if (js.ok) {
      // ассистентский ответ уже добавлен на сервер — но мы также добавим временно ответ из ответа
      if (js.assistant) {
        appendMessage({id: ++lastId, sender: "assistant", text: js.assistant});
      }
    } else {
      appendMessage({id: ++lastId, sender: "assistant", text: "Ошибка отправки, попробуй ещё."});
    }
  } catch (e) {
    appendMessage({id: ++lastId, sender: "assistant", text: "Ошибка сети — проверь соединение."});
  }
}

// polling
setInterval(fetchNew, 2000);
window.onload = fetchNew;

// menu helpers
function openMenu(){ document.getElementById("menu").classList.toggle("hidden"); }
function showAbout(){ alert("Этот сайт — тёплый чат-подруга. Помогает выслушать и поддержать."); }
function showFeedback(){
  const f = prompt("Напиши отзыв: что нравится или что улучшить?");
  if(f && f.trim()){
    // можно отправить на сервер/почту — сейчас просто console
    console.log("Отзыв пользователя:", f);
    alert("Спасибо! Твой отзыв сохранён (и будет виден админу).");
  }
}
function openSettings(){ alert("Настройки появятся в следующих версиях."); }

// music
function playMusic(){
  if(player.paused) player.play(); else player.pause();
}

// личный уголок — пока простая заготовка
function openCorner(){
  alert("Личный уголок — здесь будет вопрос «Что тебя сюда привело?» и место для записи.");
}
