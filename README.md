# 📝 Sobre o Projeto
Este projeto é uma aplicação **fullstack de gerenciamento de tarefas (To-Do List)**, onde os usuários podem criar, listar, editar e excluir tarefas.  
O backend foi desenvolvido em **Node.js com Express e Sequelize**, enquanto o frontend utiliza **Angular** para a interface do usuário.

---

## ⚙️ Instruções para inicializar os projetos

### 🔹 Backend
1. Entre na pasta `be-todo-app`:

2. Altere o arquivo `.env.example` para `.env` e configure as variáveis de ambiente conforme necessário.

3. Instale as dependências:
  
   npm install
 
4. Execute as migrações do banco de dados:
   
   npx sequelize-cli db:migrate
   
5. Inicie o servidor em modo desenvolvimento:
  
   npm run dev

6. A API estará disponível em: **http://localhost:3000**

---

### 🔹 Frontend
1. Entre na pasta `fe-todo-app`:

2. Se não possuir o Angular CLI instalado globalmente, execute:
 
   npm install -g @angular/cli

3. Instale as dependências:

   npm install

4. Inicie o servidor de desenvolvimento:

   ng serve --watch

5. A aplicação estará disponível em: **http://localhost:4200**

---

## 🧪 Testes
O projeto conta com **testes unitários** utilizando **Jest** para o backend.  
A cobertura de testes obtida é **superior a 50% do código**.

Para executar os testes, rode:

npm test
