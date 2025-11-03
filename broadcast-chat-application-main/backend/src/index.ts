import { WebSocketServer, WebSocket } from "ws";

const wss = new WebSocketServer({ port: 8080 });

interface joinMessagePayload {
    type: "join";
    payload: {
        roomId: string;
        name?: string;
    };
}

interface chatMessagePayload {
    type: "chat";
    payload: {
        name?: string;
        message: string;
    };
}

let rooms = new Map<string, WebSocket[]>();
let roomMessages: Record<string, chatMessagePayload[]> = {};

wss.on("connection", (socket) => {
    socket.on("message", (e) => {
        const parsedMessage: joinMessagePayload | chatMessagePayload =
            JSON.parse(e.toString());

        if (parsedMessage.type === "join") {
            rooms.set(parsedMessage.payload.roomId, [
                ...(rooms.get(parsedMessage.payload.roomId) || []),
                socket,
            ]);

            for (const [roomId, sockets] of rooms.entries()) {
                if (sockets.includes(socket)) {
                    sockets.forEach((s) => {
                        s.send(JSON.stringify(roomMessages[roomId]));
                    });
                }
            }
        } else if (parsedMessage.type === "chat") {
            for (const [roomId, sockets] of rooms.entries()) {
                if (sockets.includes(socket)) {
                    if (!roomMessages[roomId]) {
                        roomMessages[roomId] = [];
                    }
                    roomMessages[roomId].push(parsedMessage);
                    sockets.forEach((s) => {
                        s.send(JSON.stringify(roomMessages[roomId]));
                    });
                }
            }
        }
    });

    socket.on("close", () => {
        for (const [roomId, sockets] of rooms) {
            const idx = sockets.indexOf(socket);
            if (idx !== -1) {
                sockets.splice(idx, 1);
                if (sockets.length === 0) {
                    rooms.delete(roomId);
                } else {
                    rooms.set(roomId, sockets);
                }
            }
            break;
        }
    });
});

/*
connect 
{
    "type": "join",
    "payload" : {
        "roomId": "edm",
        "name": "Omkar Mandhare"
    }
}

chat
{
    "type": "chat",
    "payload":{
        "name": "Omkar Mandhare",
        "message": "Hello there, I'm Omkar Mandhare"
    }
}


*/
