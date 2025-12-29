export function List(){
    const todos = ["Estudar Algoritmo", "Estudar Estrutura de Dados", "Estudar Banco de Deus"];

    return (
        <ul>
            {todos.map((todo, index) => (
                <li key={index}>{todo}</li>
            ))}
        </ul>
    );
}