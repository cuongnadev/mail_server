import fs from 'fs';
import path from "path";
import { v4 as uuidv4 } from 'uuid';
import { fileURLToPath } from 'url';
import { User } from "./types.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const DATA_DIR = path.join(ROOT_DIR, 'data');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
// const USER_FILE = path.join(DATA_DIR, 'user.json');
// const MAIL_DIR = path.join(DATA_DIR, 'mails');
// if (!fs.existsSync(USER_FILE)) fs.writeFileSync(USER_FILE, '[]');
// if (!fs.existsSync(MAIL_DIR)) fs.mkdirSync(MAIL_DIR, { recursive: true });

function getUserDir(email: string) {
    return path.join(DATA_DIR, email);
}

function getUserFile(email: string) {
    return path.join(getUserDir(email), 'user.json');
}

function getUserMailDir(email: string) {
    return path.join(getUserDir(email), 'mails');
}

export function createUser(email: string, username: string, password: string) {
    const userDir = getUserDir(email);

    if (!fs.existsSync(userDir)) {
        fs.mkdirSync(userDir, { recursive: true });
    }

    const userFile = getUserFile(email);

    if (!fs.existsSync(userFile)) {
        const userData = {
            email,
            username,
            password,
            timestamp: new Date().toISOString(),
            welcome: `Xin chào ${username}! 🎉 Tài khoản Kiwame Mail của bạn đã được tạo thành công.`,
        };

        fs.writeFileSync(userFile, JSON.stringify(userData, null, 2), 'utf8');
        return userData;
    } else {
        return JSON.parse(fs.readFileSync(userFile, 'utf8'));
    }
}

export function readUser(email: string): User {
    const userFile = getUserFile(email);
    return JSON.parse(fs.readFileSync(userFile, 'utf8'));
}

export function writeUser(email: string, data: unknown) {
    const userFile = getUserFile(email);
    fs.writeFileSync(userFile, JSON.stringify(data, null, 2), 'utf8');
}

export function createMailFile(from: string, to: string, subject: string, body: string) {
    const mailDir = getUserMailDir(to);
    if (!fs.existsSync(mailDir)) fs.mkdirSync(mailDir, { recursive: true });
    
    const filename = `${uuidv4()}.json`;
    const meta = {
        id: filename.replace('.json', ''),
        from,
        to,
        subject,
        timestamp: new Date().toISOString(),
    };

    const mailData = { meta, body };
    const filePath = path.join(mailDir, filename);
    fs.writeFileSync(filePath, JSON.stringify(mailData, null, 2), 'utf8');
    return { mailData: mailData };
}

export function listUserMails(email: string) {
    const mailDir = getUserMailDir(email);
    if (!fs.existsSync(mailDir)) return [];
    return fs
        .readdirSync(mailDir)
        .filter(f => f.endsWith('.json'))
        .map(f => {
            const content = JSON.parse(fs.readFileSync(path.join(mailDir, f), 'utf8'));
            return {
                id: content.meta.id,
                from: content.meta.from,
                subject: content.meta.subject,
                body: content.body,
                timestamp: content.meta.timestamp,
            };
        });
}

export function readUserMail(email: string, mailId: string) {
    const mailDir = getUserMailDir(email);
    const file = path.join(mailDir, `${mailId}.json`);
    if (!fs.existsSync(file)) return null;
    return JSON.parse(fs.readFileSync(file, 'utf8'));
}



