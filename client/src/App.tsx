import { useState } from "react"
import { ConnectServer } from "./pages/ConnectServer";
import { Register } from "./pages/Register";
import { Login } from "./pages/Login";
import { Inbox } from "./pages/Inbox";

function App() {
  const [connected, setConnected] = useState(!!sessionStorage.getItem("server_ip"));
  const [loginedIn, setLoginedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [showRegister, setShowRegister] = useState(false);

  if(!connected) return <ConnectServer onConnected={() => setConnected(true)} />
  if(!loginedIn) 
    return showRegister ? (
      <Register onSwitch={() => setShowRegister(false)} />
    ) : (
      <Login onSwitch={() => setShowRegister(true)} onLogin={(email) => { setLoginedIn(true); setEmail(email) }}/>
    )

  return <Inbox  email={email}/>
}

export default App
