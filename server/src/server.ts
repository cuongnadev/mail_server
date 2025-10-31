import fs from 'fs';
import net from 'net';
import path from "path";
import { readUser, createMailFile, listUserMails, readUserMail, createUser } from './db.js';
import { getLocalIPs, PORT } from './config.js';

const clients = new Map<string, net.Socket>();

const ips = getLocalIPs();
console.log('Local IPs:', ips);
const host = ips[0] || '0.0.0.0';

const server = net.createServer((socket) => {
    console.log(`🟢 Client connected from ${socket.remoteAddress}`);

    socket.on('data', (data) => {
        try {
            const msg = JSON.parse(data.toString());
            handleMessage(socket, msg);
        } catch {
            socket.write(JSON.stringify({ error: 'Invalid JSON format' }));
        }
    });

    socket.on('end', () => {
        console.log(`🔴 Client disconnected: ${socket.remoteAddress}`);
        for (const [email, s] of clients.entries()) {
            if (s === socket) {
                clients.delete(email);
                break;
            }
        }
    });
});

function reply(socket: net.Socket, data: any) {
    socket.write(JSON.stringify(data) + '\n');
}

function handleMessage(socket: net.Socket, msg: any) {
    const { action, payload } = msg;

    switch (action) {
        case 'register': {
            const { email, username, password } = payload;
            if (!email || !password)
                return reply(socket, { ok: false, error: 'Missing fields' });

            const userDir = path.join('./data', email);
            if (fs.existsSync(userDir)) {
                return reply(socket, { ok: false, error: 'Email already exists' });
            }


            const newUser = createUser(email, username, password);

            createMailFile(
                'no-reply@kiwamemail.com',
                email,
                'Chào mừng bạn đến với Kiwame Mail ✨',
                'Xin chào! Cảm ơn bạn đã đăng ký Kiwame Mail. Đây là thư đầu tiên của bạn. Hãy tận hưởng trải nghiệm nhé!'
            );

            return reply(socket, { ok: true, user: newUser });
        }

        case 'login': {
            const { email, password } = payload;
            if (!email || !password)
                return reply(socket, { ok: false, error: 'Missing fields' });

            try {
                const user = readUser(email);

                if (!user || user.password !== password) {
                    return reply(socket, { ok: false, error: 'Invalid credentials' });
                }

                clients.set(email, socket);
                console.log(`✅ ${email} đã đăng nhập`);

                return reply(socket, { ok: true, user });
            } catch (err) {
                return reply(socket, { ok: false, error: 'User not found' });
            }
        }

        case 'sendMail': {
            const { from, to, subject, body } = payload;
            if (!from || !to || !subject || !body)
                return reply(socket, { ok: false, error: 'Missing fields' });

            const { mailData } = createMailFile(from, to, subject, body);
            reply(socket, { ok: true, mail: mailData });

            const receiverSocket = clients.get(to);
            if (receiverSocket && receiverSocket.writable) {
                receiverSocket.write(
                    JSON.stringify({
                        type: "newMail",
                        data: mailData,
                    }) + "\n"
                );
                console.log(`📨 Realtime mail pushed to ${to}`);
            }

            break;
        }

        case 'listMail': {
            const { email } = payload;
            if (!email) return reply(socket, { ok: false, error: 'Missing email' });

            const mails = listUserMails(email);
            return reply(socket, { ok: true, mails });
        }

        case 'readMail': {
            const { email, mailId } = payload;
            if (!email || !mailId)
                return reply(socket, { ok: false, error: 'Missing fields' });

            const mail = readUserMail(email, mailId);
            if (!mail) return reply(socket, { ok: false, error: 'Mail not found' });

            return reply(socket, { ok: true, mail });
        }

        default:
            reply(socket, { ok: false, error: `Unknown action: ${action}` });
    }
}

server.listen(PORT, host, () => {
    console.log(`📨 TCP Mail Server running at ${host}:${PORT}`);
});
