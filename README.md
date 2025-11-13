# 📱 MOBSOLUTION TEST - React Native App

Aplicativo React Native desenvolvido para o teste técnico da MobSolution, utilizando TypeScript e Expo.

## 🚀 Tecnologias Utilizadas

- **React Native** (0.81.5)
- **TypeScript** (5.2.2)
- **Expo** (~54.0.2)
- **React Navigation** (Stack Navigator)
- **Axios** (para requisições HTTP)
- **AsyncStorage** (para persistência de dados)
- **React Hook Form** + **Zod** (validação de formulários)
- **Expo Linear Gradient** (gradientes)

## 📋 Funcionalidades

### ✅ Login
- Formulário de login com validação
- Integração com API de autenticação
- Persistência de sessão
- Redirecionamento automático para tela de estatísticas

### ✅ Esqueci a Senha
- Fluxo completo de recuperação de senha
- Validação de código (código fixo: "12345" para testes)
- Validação de pré-requisitos da nova senha:
  - Mínimo de 8 caracteres
  - Pelo menos um número
  - Pelo menos uma letra
  - Pelo menos um caractere especial (!@#$%^&*)
- Tela de sucesso após redefinição

### ✅ Estatísticas
- **Visão Geral**: Total de questões, acertos, erros, média de acertos e temas mais/menos dominados
- **Por Tema**: Lista de temas com filtros de ordenação (dropdown)
- Logout funcional

## 🛠️ Instalação

### Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn
- Expo CLI instalado globalmente (opcional)
- Android Studio (para Android) ou Xcode (para iOS)

### Passos

1. **Clone o repositório** ou navegue até a pasta do projeto

2. **Instale as dependências**:
   ```bash
   npm install
   ```

3. **Configure a variável de ambiente**:
   
   Crie um arquivo `.env` na raiz do projeto com:
   ```
   API_BASE_URL=https://utisoftsandbox.appws.com.br/
   ```

4. **Inicie o servidor de desenvolvimento**:
   ```bash
   npm start
   ```

   Ou para executar diretamente no dispositivo/emulador:
   ```bash
   npm run android  # Para Android
   npm run ios      # Para iOS
   ```

## 🔑 Credenciais de Teste

- **Email**: `generico1MobSolution@gmail.com`
- **Senha**: `generico1@`
- **Código de recuperação**: `12345`
- **ID do usuário padrão**: `8`

## 📁 Estrutura do Projeto

```
src/
├── components/
│   └── Statistics/
│       ├── BarraProgresso.tsx
│       ├── IconPlaceholder.tsx
│       └── CardTema.tsx
├── screens/
│   ├── Statistics/
│   │   ├── StatisticsByTheme.tsx (limpo, sem estilos inline)
│   │   ├── StatisticsByTheme.styles.ts
│   │   ├── StatisticsScreen.tsx (limpo, sem estilos inline)
│   │   └── StatisticsScreen.styles.ts
│   ├── Login/
│   │   ├── LoginScreen.tsx (limpo, sem estilos inline)
│   │   └── LoginScreen.styles.ts
│   └── ForgotPassword/
│       ├── ForgotPasswordScreen.tsx (limpo, sem estilos inline)
│       └── ForgotPasswordScreen.styles.ts
└── utils/
    └── formatters.ts
```

## 🔌 API

O aplicativo consome a API disponível em:
- **Base URL**: `https://utisoftsandbox.appws.com.br/`

### Endpoints Utilizados

- `POST /conexao/perfil/acessar` - Login
- `POST /conexao/perfil/smsRecuperar` - Solicitar recuperação de senha
- `POST /conexao/perfil/smsValidar` - Validar código de recuperação
- `POST /conexao/perfil/modificarSenha` - Redefinir senha
- `POST /conexao/totalizadores/dadosgerais` - Estatísticas gerais
- `POST /conexao/totalizadores/secoesTemas` - Estatísticas por tema

## 🧪 Testes

Para testar o aplicativo:

1. **Login**: Use as credenciais fornecidas acima
2. **Esqueci a Senha**: 
   - Insira um email válido
   - Use o código "12345" para validar
   - Defina uma nova senha que atenda aos pré-requisitos
3. **Estatísticas**: 
   - Visualize as estatísticas gerais
   - Navegue para "Por tema" e teste os filtros de ordenação
   - Teste o logout

## 📝 Observações

- O token de autenticação é automaticamente adicionado nas requisições após o login
- A sessão é persistida no AsyncStorage
- O código de recuperação "12345" é fixo conforme especificação do teste
- O usuário padrão utilizado é sempre o ID 8

## 🐛 Troubleshooting

### Erro de conexão com a API
- Verifique se o arquivo `.env` está configurado corretamente
- Verifique sua conexão com a internet

### Erro ao instalar dependências
- Limpe o cache: `npm cache clean --force`
- Delete `node_modules` e `package-lock.json`, depois execute `npm install` novamente

### Erro no Expo
- Execute `npx expo start --clear` para limpar o cache

## 📄 Licença

Este projeto foi desenvolvido para fins de teste técnico.

---



