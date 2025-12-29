const typingForm = document.querySelector(".typing_form");
const chatList = document.querySelector(".chat_list");
const input = document.querySelector(".typing_input");

let userMessage = "";

// typing effect
const showTypingEffect = (text, element) => {
  element.innerHTML = "";
  let index = 0;

  const interval = setInterval(() => {
    element.innerHTML += text.charAt(index);
    index++;
    window.scrollTo(0, chatList.scrollHeight);

    if (index === text.length) clearInterval(interval);
  }, 30);
};

// loading bubble
const showLoading = () => {
  const div = document.createElement("div");
  div.classList.add("message", "incoming", "loading");

  div.innerHTML = `
    <div class="message_content">
      <img src="Google-Gemini-Symbol.png">
      <p class="text"></p>
      <div class="loading_indicoator">
        <div class="loading_bar"></div>
        <div class="loading_bar"></div>
        <div class="loading_bar"></div>
      </div>
    </div>
    <span class="material-symbols-outlined copy">content_copy</span>
  `;

  chatList.appendChild(div);
  window.scrollTo(0, chatList.scrollHeight);
  return div;
};

// call backend
const generateResponse = async (div) => {
  const textElement = div.querySelector(".text");

  try {
    const res = await fetch("http://localhost:3000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: userMessage })
    });

    const data = await res.json();
    showTypingEffect(data.reply, textElement);

  } catch (err) {
    textElement.innerText = "Error connecting to AI.";
  }

  div.classList.remove("loading");
};

// outgoing message
const handleSubmit = () => {
  userMessage = input.value.trim();
  if (!userMessage) return;

  const div = document.createElement("div");
  div.classList.add("message", "outgoing");

  div.innerHTML = `
    <div class="message_content">
      <img src="image.jpg">
      <p class="text">${userMessage}</p>
    </div>
  `;

  chatList.appendChild(div);
  typingForm.reset();
  window.scrollTo(0, chatList.scrollHeight);

  const loadingDiv = showLoading();
  generateResponse(loadingDiv);
};

// copy button
chatList.addEventListener("click", (e) => {
  if (e.target.classList.contains("copy")) {
    const text = e.target.parentElement.querySelector(".text").innerText;
    navigator.clipboard.writeText(text);
    e.target.innerText = "done";
    setTimeout(() => e.target.innerText = "content_copy", 1000);
  }
});

typingForm.addEventListener("submit", (e) => {
  e.preventDefault();
  handleSubmit();
});


