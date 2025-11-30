const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('../models/User');

const MONGO = 'modo offline'; // string de conexão com o MongoDB

async function main(){
  try{
    await mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Conectado ao MongoDB');

    const existing = await User.findOne({ email: 'admin' });
    const hashed = await bcrypt.hash('admin', 10);

    if(existing){
      existing.senha = hashed;
      existing.role = 'admin';
      existing.nomeCompleto = existing.nomeCompleto || 'Administrador';
      await existing.save();
      console.log('Usuário admin atualizado (email: admin)');
    } else {
      const u = new User({
        nomeCompleto: 'Administrador',
        celular: '',
        email: 'admin',
        senha: hashed,
        profissao: '',
        dataNascimento: new Date(),
        endereco: '',
        role: 'admin'
      });
      await u.save();
      console.log('Usuário admin criado (email: admin, senha: admin)');
    }

    process.exit(0);
  } catch(err){
    console.error('Erro:', err);
    process.exit(1);
  }
}

main();