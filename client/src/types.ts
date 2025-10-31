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


export interface MailMessage {
    action: 'register' | 'login' | 'sendMail' | 'listMail' | 'readMail';
    payload: Record<string, unknown>;
}

export interface LoginResponse {
    ok: boolean;
    user: User;
}

export interface MailResponse {
    ok: boolean;
    mail?: MailMeta;
    error?: string;
}

export interface ListMailsResponse {
    ok: boolean;
    mails: MailMeta[];
}

export interface MailReceiver {
  meta: {
    id: string;
    from: string;
    to: string;
    subject: string;
    timestamp: string;
  };
  body: string;
}