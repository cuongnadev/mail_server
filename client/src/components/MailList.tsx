import { useEffect, useState } from 'react';
import { MailItem } from './MailItem';
import { newMail, sendData } from '../services/tcpClient';
import type { ListMailsResponse, MailMeta, MailReceiver } from '../types';
import { Mail } from './Mail';

export default function MailList({ email }: { email: string }) {
  const [mails, setMails] = useState<MailMeta[]>([]);
  const [selectedMail, setSelectedMail] = useState<MailMeta | null>(null);

  useEffect(() => {
    const fetchMails = async () => {
      const res = await sendData<ListMailsResponse>('listMail', { email });

      if (res?.mails) {
        setMails(res.mails);
      }
    };

    fetchMails();

    const receriveMail = newMail((mail: MailReceiver) => {
      const newMail: MailMeta = {
        id: mail.meta.id,
        from: mail.meta.from,
        to: mail.meta.to,
        subject: mail.meta.subject,
        timestamp: mail.meta.timestamp,
        body: mail.body
      }
      if (newMail.to === email) {
        setMails((prev) => [newMail, ...prev]);
      }
    });

    return () => {
      receriveMail?.();
    }
  }, [email]);

  return (
    <div
      style={{
        position: "relative",
        display: 'flex',
        height: '100vh',
        background: '#fffaf3',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
      }}
    >
      {/* 📨 list mail */}
      <div
        style={{
          flex: 1,
          borderRight: '1px solid #e0c39a',
          overflowY: 'auto',
          padding: '10px 0px 100px 0px',
          background: '#fffdf8',
        }}
      >
        {mails.map((mail) => (
          <MailItem
            key={mail.id}
            id={mail.id}
            from={mail.from}
            time={mail.timestamp}
            subject={mail.subject}
            preview={mail.body.slice(0, 50) + '...'}
            onClick={(id) => setSelectedMail(mails.find((m) => m.id === id) || null)}
          />
        ))}
      </div>

      {selectedMail && (
        <Mail mail={selectedMail} onSelectedMail={() => setSelectedMail(null)}/>
      )}
    </div>
  );
}
