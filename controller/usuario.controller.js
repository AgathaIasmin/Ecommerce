const Usuario = require('../models/Usuario')

const cadastrar = async(req,res)=>{
    const valores = req.body
    if( !valores.nome || 
        !valores.email ||
        !valores.senha ||
        !valores.cpf ||
        !valores.tipo_usuario){

        return res.status(400).json({message: 'Todos os campos são obrigatórios!'})
    }
    try{
        const dados = await Usuario.create(valores)
        res.status(202).json(dados)
    }catch(err){
        console.error('Erro ao cadastrar', err)
        res.status(500).json({message:'ERRO ao cadastrar'})
    }
}

module.exports = cadastrar