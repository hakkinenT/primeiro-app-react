import { useState } from "react";
import { Status } from "./Status";
import { List } from "./List";

export function Main() {
    const [logged, setLogged] = useState(false);

    function handleSubmit(){
        setLogged(!logged)
    }

    return (
        <main>
            <Status logged={logged}/>
            <button className="button button1" 
                    onClick={handleSubmit}>
                Logar
            </button>
            <List/>
        </main>
    );
}