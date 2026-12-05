const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const chatDisplay = document.getElementById("chatContainer");
const greeting = document.getElementById("greeting");
const themeToggle = document.getElementById("themeToggle");
const clearBtn = document.getElementById("clearBtn");
const videoBtn = document.getElementById("videoBtn");
const imageBtn = document.getElementById("imageBtn");

let isVideoMode = false;
let isImageMode = false;

const DEFAULT_VIDEOS = [
    "https://www.w3schools.com/html/mov_bbb.mp4",
    "https://vjs.zencdn.net/v/oceans.mp4",
    "https://media.w3.org/2010/05/sintel/trailer.mp4"
];

const DEFAULT_IMAGES = [
    "https://images.dog.ceo/breeds/retriever-golden/n02099601_3004.jpg",
    "https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg",
    "https://images.pexels.com/photos/45201/kitty-cat-baby-entity-free-45201.jpeg"
];



// ==========================
// OpenRouter API Key
// ==========================

const API_KEY = "YOUR_API_KEY";

// ==========================
// Load Saved Chats
// ==========================
window.onload = () => {

    const savedChats = localStorage.getItem("chatHistory");

    if (savedChats) {

        chatDisplay.innerHTML = savedChats;

        greeting.style.display = "none";

        attachCopyEvents();
    }
};


// ==========================
// Save Chats
// ==========================
function saveChats() {

    localStorage.setItem(
        "chatHistory",
        chatDisplay.innerHTML
    );
}


// ==========================
// Theme Toggle
// ==========================
themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    // Change icon
    if (document.body.classList.contains("light-mode")) {

        themeToggle.innerHTML = "🌙";

    } else {

        themeToggle.innerHTML = "☀️";
    }
});

// ==========================
// Clear Chat
// ==========================
clearBtn.addEventListener("click", () => {

    if (confirm("Clear all chats?")) {

        chatDisplay.innerHTML = "";

        localStorage.removeItem("chatHistory");

        greeting.style.display = "block";
    }
});


// ==========================
// Video & Image Toggles
// ==========================
videoBtn.addEventListener("click", () => {
    isVideoMode = !isVideoMode;
    if (isVideoMode) isImageMode = false;

    videoBtn.classList.toggle("active", isVideoMode);
    imageBtn.classList.remove("active");
    updatePlaceholder();
});

imageBtn.addEventListener("click", () => {
    isImageMode = !isImageMode;
    if (isImageMode) isVideoMode = false;

    imageBtn.classList.toggle("active", isImageMode);
    videoBtn.classList.remove("active");
    updatePlaceholder();
});

function updatePlaceholder() {
    if (isVideoMode) {
        userInput.placeholder = "Describe the video you want to generate...";
    } else if (isImageMode) {
        userInput.placeholder = "Describe the image you want to generate...";
    } else {
        userInput.placeholder = "Enter a prompt here...";
    }
}

// ==========================
// SIMULATED Video Generation
// ==========================
async function generateVideo(prompt) {
    console.log("🛠️ Simulation Mode: Generating video for:", prompt);
    const lowerPrompt = prompt.toLowerCase();
    
    return new Promise((resolve) => {
        setTimeout(() => {
            let videoUrl;
            
            if (lowerPrompt.includes("display flower") || lowerPrompt.includes("garden")) {
                videoUrl = "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";
            } else if (lowerPrompt.includes("rabbit eating") || lowerPrompt.includes("animal")) {
                videoUrl = "https://www.pexels.com/download/video/37363685/";
            } else if (lowerPrompt.includes("water with birds") || lowerPrompt.includes("ocean")) {
                videoUrl = "https://vjs.zencdn.net/v/oceans.mp4";
            } else if (lowerPrompt.includes("sitar playing") || lowerPrompt.includes("spiderman")) {
                videoUrl = "https://www.pexels.com/download/video/37459766/";
            } else if (lowerPrompt.includes("funny dog") || lowerPrompt.includes("car")) {
                videoUrl = "https://www.pexels.com/download/video/7615425/";
            } else if (lowerPrompt.includes("showing mobile with photo") || lowerPrompt.includes("nature")) {
                videoUrl = "https://www.pexels.com/download/video/35576671/";
            } else if (lowerPrompt.includes("display the wallpaper on the wall") || lowerPrompt.includes("robot")) {
                videoUrl = "https://www.pexels.com/download/video/7598832/";
            } else if (lowerPrompt.includes("flow of river") || lowerPrompt.includes("animation")) {
                videoUrl = "https://www.pexels.com/download/video/27513734/";
            } else if (lowerPrompt.includes("writing a letter") || lowerPrompt.includes("phone")) {
                videoUrl = "https://www.pexels.com/download/video/15764765/";
            } else if (lowerPrompt.includes("sunrise view") || lowerPrompt.includes("run")) {
                videoUrl = "https://www.pexels.com/download/video/19125578/";
            } else {
                videoUrl = "https://www.pexels.com/download/video/28055539/";
            }
            
            resolve("VIDEO_URL:" + videoUrl);
        }, 2500);
    });
}

// ==========================
// Fake Image Generation
// ==========================
async function getFakeImageResponse(prompt) {
    console.log("🛠️ Simulation Mode: Generating image for:", prompt);
    const lowerPrompt = prompt.toLowerCase();

    return new Promise((resolve) => {
        setTimeout(() => {
            let imageUrl;

            if (lowerPrompt.includes("nature view")) {
                imageUrl = "https://wallpapers.com/images/hd/nature-landscape-pictures-hg4ndx87jp1rsvth.jpg";
            } else if (lowerPrompt.includes("parrot") || lowerPrompt.includes("kitty")) {
                imageUrl = "https://tse2.mm.bing.net/th/id/OIP.WzDdTmnzPjmismH0tUz9fwAAAA?w=470&h=626&rs=1&pid=ImgDetMain&o=7&rm=3";
            } else if (lowerPrompt.includes("school") || lowerPrompt.includes("scool") || lowerPrompt.includes("girl")) {
                imageUrl = "https://images.pexels.com/photos/159844/cellular-education-classroom-159844.jpeg";
            } else if (lowerPrompt.includes("bus")) {
                imageUrl = "https://images.pexels.com/photos/385997/pexels-photo-385997.jpeg";
            } else if (lowerPrompt.includes("dog") || lowerPrompt.includes("puppy")) {
                imageUrl = "https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg";
            } else {
                // Default fallback
                imageUrl = DEFAULT_IMAGES[Math.floor(Math.random() * DEFAULT_IMAGES.length)];
            }

            resolve("IMAGE_URL:" + imageUrl);
        }, 1500); // 1.5 second delay
    });
}

// ==========================
// Copy Text
// ==========================
function copyToClipboard(text) {

    navigator.clipboard.writeText(text);

    alert("Copied!");
}


// ==========================
// Reattach Copy Events
// ==========================
function attachCopyEvents() {

    document.querySelectorAll(".copy-btn")
        .forEach(btn => {

            btn.onclick = () => {

                const target =
                    document.getElementById(
                        btn.dataset.target
                    );

                copyToClipboard(
                    target.innerText
                );
            };
        });
}


// ==========================
// Add Message
// ==========================
function addMessage(
    text,
    className,
    id = ""
) {

    const messageDiv =
        document.createElement("div");

    messageDiv.className =
        `message ${className}`;

    const time =
        new Date().toLocaleTimeString([], {

            hour: "2-digit",
            minute: "2-digit"
        });

    // ======================
    // BOT MESSAGE
    // ======================
    if (className === "bot") {

        messageDiv.innerHTML = `

            <div class="msg-content">

                <div id="${id}">
                    ${text}
                </div>

                <div class="msg-footer">

                    <span class="time">
                        ${time}
                    </span>

                    <button
                        class="copy-btn"
                        data-target="${id}">
                        📋 Copy
                    </button>

                </div>

            </div>
        `;

    } else {

        // ======================
        // USER MESSAGE
        // ======================
        messageDiv.innerHTML = `

            <div class="msg-content">

                <div>
                    ${text}
                </div>

                <div class="time">
                    ${time}
                </div>

            </div>
        `;
    }

    // ======================
    // MEDIA CONTENT SUPPORT
    // ======================
    if (text.startsWith("VIDEO_URL:")) {
        const videoUrl = text.replace("VIDEO_URL:", "").trim();
        const botId = id || ("bot-" + Date.now());
        messageDiv.innerHTML = `
            <div class="msg-content">
                <div id="${botId}">
                    <div class="video-message">
                        <video src="${videoUrl}" controls autoplay loop></video>
                    </div>
                </div>
                <div class="msg-footer">
                    <span class="time">${time}</span>
                    <button class="copy-btn" data-target="${botId}">📋 Copy URL</button>
                </div>
            </div>
        `;
    } else if (text.startsWith("IMAGE_URL:")) {
        const imageUrl = text.replace("IMAGE_URL:", "").trim();
        const botId = id || ("bot-" + Date.now());
        messageDiv.innerHTML = `
            <div class="msg-content">
                <div id="${botId}">
                    <div class="image-message">
                        <img src="${imageUrl}" alt="Generated Image">
                    </div>
                </div>
                <div class="msg-footer">
                    <span class="time">${time}</span>
                    <button class="copy-btn" data-target="${botId}">📋 Copy URL</button>
                </div>
            </div>
        `;
    }

    // ======================
    // Animation
    // ======================
    messageDiv.style.opacity = "0";

    messageDiv.style.transform =
        "translateY(20px)";

    chatDisplay.appendChild(messageDiv);

    setTimeout(() => {

        messageDiv.style.transition =
            "all 0.3s ease";

        messageDiv.style.opacity = "1";

        messageDiv.style.transform =
            "translateY(0)";

    }, 50);

    attachCopyEvents();

    saveChats();

    chatDisplay.scrollTop =
        chatDisplay.scrollHeight;
}


// ==========================
// Fast AI Response
// ==========================
async function getAIResponse(prompt) {

    try {

        const response = await fetch(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                method: "POST",

                headers: {

                    "Authorization":
                        `Bearer ${API_KEY}`,

                    "Content-Type":
                        "application/json",

                    "HTTP-Referer":
                        window.location.href,

                    "X-Title":
                        "Gemini Clone"
                },

                body: JSON.stringify({

                    model: "openrouter/auto",

                    messages: [
                        {
                            role: "user",
                            content: prompt
                        }
                    ],

                    max_tokens: 300
                })
            }
        );

        const data = await response.json();

        console.log(data);

        // ======================
        // ERROR
        // ======================
        if (!response.ok) {

            return (
                data.error?.message ||
                "API Error"
            );
        }

        // ======================
        // SUCCESS
        // ======================
        if (
            data.choices &&
            data.choices.length > 0
        ) {

            return data
                .choices[0]
                .message
                .content;
        }

        return "No response.";

    } catch (error) {

        console.error(error);

        return "Connection failed.";
    }
}


// ==========================
// Typing Animation
// ==========================
function startTypingAnimation(id) {

    const el =
        document.getElementById(id);

    if (!el) return;

    el.innerHTML = `

        <div class="typing-loader">

            <span></span>
            <span></span>
            <span></span>

        </div>
    `;
}


// ==========================
// Typewriter Effect
// ==========================
function typeWriterEffect(
    element,
    text
) {

    let index = 0;

    element.innerHTML = "";

    function type() {

        if (index < text.length) {

            element.innerHTML +=
                text.charAt(index);

            index++;

            chatDisplay.scrollTop =
                chatDisplay.scrollHeight;

            setTimeout(type, 8);
        }
    }

    type();
}


// ==========================
// Handle Chat
// ==========================
async function handleChat() {

    const text =
        userInput.value.trim();

    if (!text) return;

    greeting.style.display =
        "none";

    // ======================
    // USER MESSAGE
    // ======================
    addMessage(
        text,
        "user"
    );

    userInput.value = "";

    // Disable Button
    sendBtn.disabled = true;

    // ======================
    // BOT PLACEHOLDER
    // ======================
    const botMsgId =
        "bot-" + Date.now();

    addMessage(
        "Typing...",
        "bot",
        botMsgId
    );

    // Typing Animation
    startTypingAnimation(
        botMsgId
    );

    // ======================
    // AI / MEDIA RESPONSE
    // ======================
    let response;

    const lowerText = text.toLowerCase();
    const isAutoVideo = lowerText.includes("generate video") || lowerText.includes("make a video") || lowerText.includes("create video");
    const isAutoImage = lowerText.includes("generate image") || lowerText.includes("make an image") || lowerText.includes("create image");

    if (isVideoMode || isAutoVideo) {
        const botElement = document.getElementById(botMsgId);
        botElement.innerHTML = `<div class="video-loader-container">
            <div class="loader"></div>
            <div class="video-loader-text">Generating your video... please wait (30-60s)</div>
        </div>`;

        const apiPrompt = text.replace(/generate video|make a video|create video/gi, "").trim() || text;
        response = await generateVideo(apiPrompt);

        if (response.startsWith("VIDEO_URL:")) {
            const videoUrl = response.replace("VIDEO_URL:", "").trim();
            botElement.innerHTML = `
                <div class="video-message">
                    <video src="${videoUrl}" controls autoplay loop></video>
                </div>
            `;
        } else {
            typeWriterEffect(botElement, response);
        }
    } else if (isImageMode || isAutoImage) {
        const botElement = document.getElementById(botMsgId);
        
        const apiPrompt = text.replace(/generate image|make an image|create image/gi, "").trim() || text;
        response = await getFakeImageResponse(apiPrompt);

        const imageUrl = response.replace("IMAGE_URL:", "").trim();
        botElement.innerHTML = `
            <div class="image-message">
                <img src="${imageUrl}" alt="Generated Image">
            </div>
        `;
    } else {
        response = await getAIResponse(text);
        const botElement = document.getElementById(botMsgId);
        typeWriterEffect(botElement, response);
    }

    // Enable Button
    sendBtn.disabled = false;

    saveChats();
}


// ==========================
// EVENTS
// ==========================
sendBtn.addEventListener(
    "click",
    handleChat
);

userInput.addEventListener(
    "keypress",
    (e) => {

        if (
            e.key === "Enter"
        ) {

            handleChat();
        }
    }
);
