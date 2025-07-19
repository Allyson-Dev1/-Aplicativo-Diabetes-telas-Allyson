# Aplicativo Diabetes - Feature v2

Este é um aplicativo React Native desenvolvido com Expo para gerenciamento de pacientes com diabetes.

## 🚀 Como executar

### Pré-requisitos
- Node.js (versão 16 ou superior)
- npm ou yarn
- Expo CLI (`npm install -g @expo/cli`)
- Expo Go app no seu dispositivo móvel

### Instalação

1. Clone o repositório
2. Navegue até a pasta do projeto:
   ```bash
   cd Aplicativo-Diabetes-feature-v2
   ```

3. Instale as dependências:
   ```bash
   npm install
   ```

4. Inicie o servidor de desenvolvimento:
   ```bash
   npm start
   ```

5. Escaneie o QR code com o app Expo Go no seu dispositivo móvel

## 📱 Funcionalidades

### Telas implementadas:

1. **Cadastrar Paciente** (`/cadastrarPaciente`)
   - Formulário para cadastro de informações pessoais
   - Validação de CPF e data de nascimento
   - Campos obrigatórios e opcionais
   - Interface moderna e responsiva

2. **Informações Clínicas** (`/infosClinicas`)
   - Seleção de tempo de enfermidade
   - Fatores de risco
   - Complicações e comorbidades
   - Possibilidade de adicionar itens customizados
   - Interface com checkboxes e inputs dinâmicos

## 🛠️ Tecnologias utilizadas

- **React Native** - Framework para desenvolvimento mobile
- **Expo** - Plataforma para desenvolvimento React Native
- **TypeScript** - Linguagem de programação tipada
- **Expo Router** - Roteamento baseado em arquivos
- **AsyncStorage** - Armazenamento local de dados
- **Expo Checkbox** - Componente de checkbox
- **Expo Vector Icons** - Ícones

## 📁 Estrutura do projeto

```
Aplicativo-Diabetes-feature-v2/
├── app/                    # Telas do aplicativo (Expo Router)
│   ├── cadastrarPaciente.tsx
│   ├── infosClinicas.tsx
│   └── ...
├── components/             # Componentes reutilizáveis
│   ├── Button/
│   ├── Card/
│   └── CustomInput/
├── utils/                  # Utilitários e funções auxiliares
│   └── formatters.ts
├── styles/                 # Estilos e cores
│   └── colors.tsx
└── types/                  # Definições de tipos TypeScript
    └── index.d.ts
```

## 🔧 Componentes criados

### CustomInput
Componente de input customizado com suporte a:
- Labels obrigatórios e opcionais
- Ícones
- Validação de erros
- Texto de ajuda

### Card
Componente de card reutilizável com:
- Header com ícone e título
- Conteúdo customizável
- Estilo consistente

### ButtonWithIcon
Botão customizado com:
- Ícone opcional
- Cores customizáveis
- Estados disabled
- Responsividade

## 📊 Armazenamento de dados

Os dados são salvos localmente usando AsyncStorage:
- Dados do paciente: `@paciente`
- Informações clínicas: `@paciente` (merge)

## 🎨 Design System

### Cores principais:
- `darkBlue500`: #0056b3 (azul escuro)
- `softblue500`: #b3d7ff (azul claro)

### Estilos:
- Cards com sombras e bordas arredondadas
- Inputs com bordas e ícones
- Botões com feedback visual
- Interface responsiva para diferentes tamanhos de tela

## 🚀 Próximos passos

- Implementar tela de medicamentos
- Adicionar validações mais robustas
- Implementar persistência de dados mais robusta
- Adicionar testes unitários
- Melhorar acessibilidade

## 📝 Notas

- O projeto está configurado para rodar no Expo Go
- Todas as dependências estão atualizadas
- O código foi refatorado para melhor organização e reutilização
- Validações foram implementadas para CPF e data de nascimento 