# TCC

Este projeto foi desenvolvido como parte de um Trabalho de Conclusão de Curso (TCC) e tem como objetivo criar um sistema de gerenciamento de consultas e usuários. A aplicação utiliza tecnologias modernas para oferecer uma interface intuitiva e funcionalidades robustas.

## Sumário

- [Estrutura do Projeto](#estrutura-do-projeto)
- [Funcionalidades](#funcionalidades)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Configuração do Ambiente](#configuração-do-ambiente)
- [Estrutura de Diretórios](#estrutura-de-diretórios)
- [Rotas Principais](#rotas-principais)
- [Arquitetura](#arquitetura)
- [Licença](#licença)
- [Autores](#autores)

## Estrutura do Projeto

```
TCC/
├── controllers/
│ ├── appointmentController.js
│ ├── authController.js
│ └── userController.js
├── factories/
│ └── AppointmentFactory.js
├── middlewares/
│ ├── adminMiddleware.js
│ └── authMiddleware.js
├── models/
│ ├── Appointment.js
│ └── User.js
├── public/
│ ├── css/
│ ├── js/
│ └── imagens/
├── services/
│ ├── AppointmentService.js
│ └── UserService.js
├── views/
│ ├── index.ejs
│ ├── login.ejs
│ └── ...
├── index.js
├── package.json
└── README.md
```

## Funcionalidades

- **Autenticação de Usuários**:

  - Login seguro com validação de credenciais.
  - Geração de tokens JWT para autenticação.
  - Middleware para proteger rotas com base em permissões.

- **Gerenciamento de Consultas**:

  - Criação, edição e finalização de consultas.
  - Exibição de consultas em um calendário interativo.
  - Busca de consultas por critérios específicos.

- **Gerenciamento de Usuários**:

  - Cadastro de novos usuários.
  - Atualização de informações de usuários.
  - Listagem de usuários com permissões administrativas.

- **Diário de Tratamento**:

  - Usuários podem registrar, editar e remover entradas do diário de tratamento.

- **Interface do Usuário**:
  - Páginas dinâmicas renderizadas com EJS.
  - Integração com arquivos estáticos (CSS, JS) para estilização e interatividade.

## Tecnologias Utilizadas

- **Backend**:

  - Node.js
  - Express
  - MongoDB (Mongoose)

- **Frontend**:

  - EJS (Embedded JavaScript Templates)
  - HTML/CSS/JavaScript

- **Outras Bibliotecas**:
  - `bcrypt` para hashing de senhas.
  - `jsonwebtoken` para autenticação baseada em tokens.
  - `cookie-parser` para manipulação de cookies.

## Configuração do Ambiente

1. **Clone o repositório**:

   ```bash
   git clone https://github.com/********
   cd TCC
   ```

2. **Instale as dependências**:

   ```bash
   npm install
   ```

3. **Configure o banco de dados**:
   Certifique-se de que o MongoDB está instalado e rodando em `mongodb://127.0.0.1:27017/agendamento`.

4. **Inicie o servidor**:

   ```bash
   node index.js
   ```

5. **Acesse a aplicação**:
   Abra o navegador e acesse `http://localhost:8080`.

## Estrutura de Diretórios

- **`controllers/`**: Controladores responsáveis por lidar com as requisições HTTP.
- **`middlewares/`**: Middlewares para autenticação e autorização.
- **`models/`**: Modelos do MongoDB.
- **`public/`**: Arquivos estáticos como CSS, JS e imagens.
- **`services/`**: Lógica de negócios e interação com o banco de dados.
- **`views/`**: Templates EJS para renderização no frontend.

## Arquitetura

A aplicação segue o padrão MVC (Model-View-Controller):

- **Controllers**: Recebem as requisições, processam dados e interagem com os services.
- **Services**: Centralizam a lógica de negócio e o acesso ao banco de dados.
- **Models**: Definem a estrutura dos dados no MongoDB.
- **Views**: Renderizam as páginas dinâmicas usando EJS.
- **Middlewares**: Garantem autenticação e autorização nas rotas protegidas.

## Rotas Principais

### Autenticação

- `POST /login`: Realiza o login do usuário.
- `GET /logout`: Realiza o logout do usuário.

### Usuários

- `GET /listaUsuarios`: Lista todos os usuários (apenas para administradores).
- `POST /updateUser`: Atualiza informações de um usuário.
- `GET /listaUsuarios`: Lista todos os usuários (**apenas para administradores**).
- `POST /updateUser`: Atualiza informações de um usuário.
- `POST /salvar-pdf`: Cadastra um novo usuário (anamnese/cadastro).
- `GET /updateUser/:id`: Exibe o formulário de atualização de usuário.
- `POST /finishUser`: Exclui um usuário.

### Consultas

- `POST /create`: Cria uma nova consulta.
- `GET /getcalendar`: Retorna todas as consultas em formato JSON.
- `POST /update`: Atualiza informações de uma consulta.
- `GET /update/:id`: Exibe o formulário de atualização de consulta.
- `POST /finish`: Finaliza uma consulta.

### Diário do Usuário

- `POST /usuario/diario`: Adiciona uma nova entrada ao diário do usuário autenticado.
- `POST /usuario/diario/delete`: Remove uma entrada do diário do usuário.
- `POST /usuario/diario/edit`: Edita uma entrada do diário do usuário.

### Busca

- `GET /searchUser`: Busca usuários pelo nome, email ou celular.
- `GET /searchresult`: Busca consultas por critério.

### Atualização de Dados Pessoais

- `GET /userUpdate/:id`: Exibe o formulário de atualização de dados pessoais do usuário autenticado.
- `POST /userUpdate`: Atualiza dados pessoais e senha do usuário autenticado.

### Visualização de Consulta

- `GET /event/:id`: Exibe detalhes de uma consulta específica (**apenas para administradores**).

### Outras

- `GET /home`: Página inicial.
- `GET /usuario`: Espaço do usuário autenticado.
- `GET /cadastroAnamnese`: Página de cadastro/anamnese para novos usuários.
- `GET /cadastro`: Página de agendamento de consultas (**admin**).
- `GET /list`: Lista de consultas.
- `GET /`: Página principal do calendário (**admin**).

## Observações

- **Permissões**: Algumas rotas são protegidas por autenticação (`authMiddleware`) e/ou exigem perfil de administrador (`adminMiddleware`).
- **Senhas**: O sistema exige senhas com pelo menos 8 caracteres, uma letra maiúscula e um número.
- **Diário de Tratamento**: Apenas usuários autenticados podem registrar, editar ou remover entradas do diário. É uma funcionalidade específica do usuário cadastrado, não do admin.

---

**Autores**: Leonardo Lessi, Rafael Jamil e André Felipe

**VERSÃO DEMO**


