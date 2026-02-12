const input = document.getElementById("msg");

input.addEventListener("keypress", function(e) {
    if (e.key === "Enter") sendMessage();
});


function getTime() {
    let now = new Date();
    return now.getHours().toString().padStart(2, '0') + ":" +
           now.getMinutes().toString().padStart(2, '0');
}


function addMessage(text, sender, showTicks = false) {

    let box = document.getElementById("chat-box");

    let msg = document.createElement("div");
    msg.classList.add("message", sender);

    let time = getTime();

    msg.innerHTML = `
        ${text}
        <div class="time">
            ${time}
            ${showTicks ? '<span class="tick">✔✔</span>' : ''}
        </div>
    `;

    box.appendChild(msg);
    box.scrollTop = box.scrollHeight;
}


function showTyping() {
    let box = document.getElementById("chat-box");

    let typing = document.createElement("div");
    typing.classList.add("message", "bot", "typing");
    typing.id = "typing";
    typing.innerText = "Bot typing...";

    box.appendChild(typing);
    box.scrollTop = box.scrollHeight;
}


function removeTyping() {
    let typing = document.getElementById("typing");
    if (typing) typing.remove();
}


async function sendMessage() {

    let text = input.value.trim();
    if (!text) return;

    addMessage(text, "user", true);
    input.value = "";

    showTyping();

    let ingredients = text.split(",");

    try {

        let res = await fetch("http://127.0.0.1:8000/recipe", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({ ingredients })
        });

        let data = await res.json();

        removeTyping();

        if (data.source === "dataset") {

            let recipe = data.data;

            let reply =
                recipe.name + "\n\nSteps:\n" +
                recipe.steps.map(s => "- " + s).join("\n");

            addMessage(reply, "bot");

        } else {
            addMessage(data.data, "bot");
        }

    } catch (err) {
        removeTyping();
        addMessage("Server error. Try again.", "bot");
    }
}
