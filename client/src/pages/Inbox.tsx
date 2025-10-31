import { useState } from "react";
import { Sidebar } from "../components/Sidebar";
import { Header } from "../components/Header";
import MailList from "../components/MailList";
import { CreateMail } from "../components/CreateMail";

export function Inbox({ email }: { email: string }) {
    const [showCompose, setShowCompose] = useState(false);

    return (
        <div style={{ display: "flex", justifyContent: "start", position: "relative" }}>
            <Sidebar onCompose={() => setShowCompose(true)} />

            <div style={{ flex: "1", display: "flex", flexDirection: "column" }}>
                <Header userEmail={email}/>
                <MailList email={email}/>
            </div>

            {showCompose && (
                <CreateMail userMail={email} onClose={() => setShowCompose(false)}/>
            )}
        </div>
    );
}