function sendMessage() {
  const friendName = document.getElementById("friendName").value.trim();
  const message = document.getElementById("messageInput").value.trim();
  const output = document.getElementById("output");

  if (friendName && message) {
    const msgBox = document.createElement("p");
    msgBox.textContent = `Message to ${friendName}: ${message}`;
    output.appendChild(msgBox);

    document.getElementById("friendName").value = "";
    document.getElementById("messageInput").value = "";
  } else {
    alert("Please enter both name and message!");
  }
}