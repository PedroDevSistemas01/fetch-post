export default function App() {
  const addUser = async () => {
    try {
      const response = await fetch("http://localhost:3000/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" }, // o tipo de "documento que será lido"
        body: JSON.stringify({ name: "Henrique", email: "henrique@gmail.com" }),
      });

      const data = await response.json();
      console.log("Usuário Criado!", data);
    } catch (error) {
      console.error("Erro: Erro ao adicionar", error);
    }
  };

  return <button onClick={addUser}>Adicionar</button>;
}
