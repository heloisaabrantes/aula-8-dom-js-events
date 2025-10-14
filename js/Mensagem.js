class Mensagem {
    constructor(nome, email, mensagem){
        this.nome = nome;
        this.email = email;
        this.mensagem = mensagem;
    } 

    criarMensagem(){
        let mensagemDiagramada = `---- Contato do Site ----
Nome: ${this.nome}
Email: ${this.email}
Mensagem: ${this.mensagem}
----------------------`;

        return mensagemDiagramada;
    }

    enviar(){
        const numero = '55169093275';
        const texto = this.criarMensagem();
        
        let url = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
        window.open(url, '_blank');
    }
}