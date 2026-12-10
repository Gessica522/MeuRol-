
# 🌿 Meu Rolê

Aplicativo mobile desenvolvido com React Native e Expo para registrar e organizar lugares visitados, guardando informações e lembranças de cada experiência.

## 📱 Sobre o projeto

O Meu Rolê permite que o usuário cadastre lugares que visitou, adicione descrições e fotos, registre sua localização e consulte a temperatura atual do local por meio de uma API externa.

O projeto foi desenvolvido como atividade acadêmica, com integração entre interface mobile, backend, banco de dados, API externa e recursos nativos do dispositivo.

## ✨ Funcionalidades

- Cadastro de lugares visitados.
- Seleção de categoria: Praia, Natureza, Restaurante, Turismo ou Outro.
- Adição de descrição.
- Captura de fotos pela câmera.
- Seleção de imagens da galeria.
- Captura da localização atual por GPS.
- Consulta da temperatura atual do local.
- Listagem dos lugares cadastrados.
- Filtro de lugares por categoria.
- Exclusão de registros.

## 🛠️ Tecnologias utilizadas

### Aplicativo mobile
- React Native
- Expo
- TypeScript
- Expo Router
- Expo Image Picker
- Expo Location

### Backend
- Node.js
- Express
- JavaScript
- SQLite
- API REST

### API externa
- Open-Meteo: consulta da temperatura atual com base nas coordenadas geográficas.

### Ferramentas
- Visual Studio Code
- Git e GitHub
- Expo Go

## 🏗️ Arquitetura

O projeto possui três partes principais:

1. **Frontend:** aplicativo mobile desenvolvido com React Native e Expo, responsável pela interface e interação com o usuário.
2. **Backend:** API desenvolvida com Node.js e Express, responsável por receber as requisições e realizar operações com os dados.
3. **Banco de dados:** SQLite, utilizado para armazenar os lugares cadastrados.

O aplicativo também consome a API externa Open-Meteo para obter a temperatura atual do local informado.

## 📂 Estrutura do projeto

```text
MeuRole/
├── backend/
│   ├── database.js
│   ├── server.js
│   └── package.json
├── src/
│   ├── app/
│   │   ├── index.tsx
│   │   ├── explore.tsx
│   │   ├── add.tsx
│   │   └── _layout.tsx
│   ├── components/
│   └── services/
│       └── api.ts
├── assets/
├── app.json
├── package.json
└── README.md
```

## ⚙️ Como executar o projeto

### 1. Pré-requisitos

- Node.js instalado.
- npm instalado.
- Expo Go instalado no celular.
- Computador e celular conectados à mesma rede Wi-Fi.

### 2. Clonar o repositório

```bash
git clone https://github.com/Gessica522/MeuRol-.git
```

Entre na pasta:

```bash
cd MeuRol-
```

### 3. Instalar as dependências do aplicativo

Na pasta principal do projeto, execute:

```bash
npm install
```

### 4. Configurar o endereço da API

Abra o arquivo:

```text
src/services/api.ts
```

Configure o endereço IP do computador na rede local:

```typescript
import { Platform } from 'react-native';

const API_URL = Platform.OS === 'web'
  ? 'http://localhost:3000'
  : 'http://SEU_IP:3000';

export default API_URL;
```

Substitua `SEU_IP` pelo endereço IPv4 do computador.

### 5. Instalar as dependências do backend

Abra outro terminal na pasta principal e execute:

```bash
cd backend
npm install
```

### 6. Iniciar o backend

Ainda dentro da pasta `backend`, execute:

```bash
node server.js
```

O servidor será iniciado na porta 3000. O banco SQLite e a tabela serão criados automaticamente quando necessário.

### 7. Iniciar o aplicativo

Em outro terminal, volte para a pasta principal do projeto:

```bash
cd ..
npx expo start
```

Escaneie o QR Code com o Expo Go para abrir o aplicativo no celular.

**Importante:** mantenha o backend e o Expo em execução enquanto estiver utilizando o aplicativo.

## 🌡️ API externa

O projeto utiliza a API [Open-Meteo](https://open-meteo.com/) para consultar a temperatura atual de acordo com as coordenadas geográficas capturadas pelo dispositivo.

## 👩‍💻 Desenvolvimento

Projeto acadêmico desenvolvido para demonstrar a integração entre aplicativo mobile, backend, banco de dados, consumo de API externa e recursos nativos do dispositivo.
