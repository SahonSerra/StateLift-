function Saudacao({nome}){

    function gerarSaudacao(algumNome){

        return `Olá, ${algumNome} seja vem-vindo(a)!`


    }

    return <>

       <p>{nome && gerarSaudacao(nome)}</p>


    </>

}
export default Saudacao