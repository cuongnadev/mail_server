export interface User {
    email: string;
    username: string;
    password: string;
    timestamp: string;
}

export interface MailMeta {
    id: string;
    from: string;
    to: string;
    subject: string;
    body: string;
    timestamp: string;
}