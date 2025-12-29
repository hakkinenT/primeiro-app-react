export function Status({logged}){
    return (
        <div>
            {logged ? <p>Bem-vindo!</p> : <p>Faça login</p>}
        </div>
    );
}
