import sanitize from 'sanitize-filename';
import { v4 as uuidv4 } from 'uuid'
import { ensureUserMailDir, writeMailFile } from './db.js';


export function createMailFile(from: string, to: string, subject: string, body: string) {
    const id = uuidv4();
    const safeSubject = sanitize(subject || 'no-subject').slice(0, 60) || 'no-subject';
    const filename = `${Date.now()}-${safeSubject}-${id}.json`;

    ensureUserMailDir(to);

    const mail = {
        id,
        from,
        to,
        subject,
        body,
        timestamp: new Date().toISOString()
    };
    writeMailFile(to, filename, JSON.stringify(mail, null, 2));

    return { filename, meta: { ...mail } };
}