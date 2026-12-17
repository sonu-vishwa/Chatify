let stompClient = null;
let username = null;

function connect() {
    username = document.getElementById('username').value.trim();

    if (username) {
        // Hide login screen, show chat screen
        document.getElementById('username-page').classList.add('hidden');
        document.getElementById('chat-page').classList.remove('hidden');

        // Connect to the Spring Boot WebSocket endpoint
        let socket = new SockJS('/ws');
        stompClient = Stomp.over(socket);

        stompClient.connect({}, onConnected, onError);
    }
}

function onConnected() {
    // Listen for incoming messages from the backend broker
    stompClient.subscribe('/topic/public', onMessageReceived);

    // Tell the backend that a new user has joined
    stompClient.send("/app/chat.addUser",
        {},
        JSON.stringify({ sender: username, type: 'JOIN' })
    );
}

function onError(error) {
    alert('Could not connect to WebSocket server. Make sure your Spring Boot backend is running!');
}

function sendMessage() {

    let input = document.getElementById("message");
    let content = input.value.trim();

    console.log("Sending:", content);

    if(content && stompClient) {

        stompClient.send(
            "/app/chat.sendMessage",
            {},
            JSON.stringify({
                sender: username,
                content: content,
                type: "CHAT"
            })
        );

        input.value = "";
    }
}

function onMessageReceived(payload) {
    let message = JSON.parse(payload.body);
    let messageArea = document.getElementById('message-area');
    let messageElement = document.createElement('div');

    if (message.type === 'JOIN') {
        messageElement.classList.add('system-message');
        messageElement.innerText = message.sender + ' joined the chat!';
    } else if (message.type === 'LEAVE') {
        messageElement.classList.add('system-message');
        messageElement.innerText = message.sender + ' left the chat!';
    } else {
        messageElement.classList.add('message');

        let senderElement = document.createElement('span');
        senderElement.classList.add('sender');
        senderElement.innerText = message.sender + ': ';

        let textElement = document.createElement('span');
        textElement.innerText = message.content;

        messageElement.appendChild(senderElement);
        messageElement.appendChild(textElement);
    }

    messageArea.appendChild(messageElement);
    messageArea.scrollTop = messageArea.scrollHeight; // Auto-scroll to bottom
}
