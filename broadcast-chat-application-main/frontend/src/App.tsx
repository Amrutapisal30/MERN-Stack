import { useEffect, useRef, useState } from "react";

type ChatPayload = {
    name?: string;
    message: string;
};

type ChatMessage = {
    type: "chat";
    payload: ChatPayload;
};

type Message = ChatMessage[];

export default function App() {
    const [socket, setSocket] = useState<WebSocket | null>(null);
    const [messages, setMessages] = useState<Message>([]);
    const [connected, setConnected] = useState(false);

    const roomIdRef = useRef<HTMLInputElement>(null);
    const nameRef = useRef<HTMLInputElement>(null);
    const messageRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const ws = new WebSocket("ws://localhost:8080");

        ws.onopen = () => {
            setSocket(ws);
        };

        ws.onmessage = async (e) => {
            let rawData;

            if (e.data instanceof Blob) {
                rawData = await e.data.text();
            } else {
                rawData = e.data;
            }

            try {
                const data = JSON.parse(rawData);
                setMessages(data);
            } catch (err) {
                console.error("Error parsing message:", err);
            }
        };

        ws.onclose = () => {
            setSocket(null);
            setConnected(false);
        };

        return () => {
            ws.close();
        };
    }, []);

    const joinRoom = () => {
        const roomId = roomIdRef.current?.value?.trim();
        const name = nameRef.current?.value?.trim();

        if (!roomId || !name) {
            alert("Room ID and Name are required.");
            return;
        }

        if (socket?.readyState === WebSocket.OPEN) {
            socket.send(
                JSON.stringify({
                    type: "join",
                    payload: { roomId, name },
                })
            );
            setConnected(true);
        } else {
            alert("WebSocket is not open.");
        }
    };

    const sendMessage = () => {
        const name = nameRef.current?.value?.trim() || "Anonymous";
        const message = messageRef.current?.value?.trim();

        if (!message) return alert("Please type something");

        if (socket?.readyState === WebSocket.OPEN) {
            socket.send(
                JSON.stringify({
                    type: "chat",
                    payload: { name, message },
                })
            );
            messageRef.current!.value = "";
        } else {
            alert("WebSocket is not open.");
        }
    };

    return (
        <div className="h-screen bg-gray-900 text-white flex flex-col">
            <div className="p-4 flex gap-2 border-b border-gray-800">
                <input
                    type="text"
                    ref={roomIdRef}
                    placeholder="Room ID"
                    className="border p-2 rounded bg-gray-700 text-white"
                    disabled={connected}
                />
                <input
                    type="text"
                    ref={nameRef}
                    placeholder="Your Name"
                    className="border p-2 rounded bg-gray-700 text-white"
                    disabled={connected}
                />
                <button
                    onClick={joinRoom}
                    disabled={connected}
                    className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded text-white"
                >
                    {connected ? "Joined" : "Join Room"}
                </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-2 bg-gray-800">
                {messages.map((msg, i) => (
                    <div
                        key={i}
                        className="bg-gray-700 p-3 rounded-lg max-w-md text-sm"
                    >
                        <span className="text-blue-400 font-bold">
                            {msg.payload.name || "Anonymous"}:
                        </span>{" "}
                        {msg.payload.message}
                    </div>
                ))}
            </div>

            {connected && (
                <div className="p-4 flex gap-2 border-t border-gray-800">
                    <input
                        type="text"
                        ref={messageRef}
                        placeholder="Type a message..."
                        className="flex-1 border p-2 rounded bg-gray-700 text-white"
                        onKeyDown={(e) => {
                            if (e.key === "Enter") sendMessage();
                        }}
                    />
                    <button
                        onClick={sendMessage}
                        className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded text-white"
                    >
                        Send
                    </button>
                </div>
            )}
        </div>
    );
}
