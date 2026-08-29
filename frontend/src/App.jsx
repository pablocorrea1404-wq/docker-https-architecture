import { useEffect, useState } from "react";

function App() {
    const [msg, setMsg] = useState("");

    useEffect(() => {
        fetch("/api/saludo") // Nginx hará el proxy al backend
            .then(res => res.json())
            .then(data => setMsg(data.mensaje))
            .catch(console.error);
    }, []);

    return (
        <div>
            <h1>Frontend React + Vite</h1>
            <p>Mensaje desde backend: {msg}</p>
        </div>
    );
}

export default App;
