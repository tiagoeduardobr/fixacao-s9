# Exercício 0 — Configuração do ambiente

## Pré-requisito dos exercícios "Clean Code" e "Laboratório da digital" · 20 minutos

## Objetivo

Prepare o computador e o celular para executar os dois exercícios:

- **Clean Code** (`aluno.js`): refatoração de um código JavaScript simples, executado com Node.js.
- **Laboratório da digital**: aplicativo Expo com TypeScript que usa `expo-local-authentication`, testado no Expo Go.

## Convenções do projeto

- Código e identificadores em inglês.
- Comentários e documentação em português.
- Tipos centralizados em `src/types/index.ts`.

## O que você vai precisar

| Item | Para quê |
| --- | --- |
| Node.js LTS | Executar o `aluno.js` e o Expo |
| Editor de código (VS Code) | Editar os arquivos |
| Celular físico com biometria | Testar a digital |
| Aplicativo Expo Go | Abrir o projeto no celular |
| Conta gratuita no Expo | Entrar no Expo Go e no terminal |
| Mesma rede Wi-Fi | Conectar computador e celular |

## 1. Instale e confira o Node.js

Instale a versão **LTS** em [nodejs.org](https://nodejs.org). Depois, confira no terminal:

```bash
node --version
npm --version
```

## 2. Crie a conta e entre no Expo Go

1. Crie uma conta gratuita em [expo.dev](https://expo.dev).
2. Instale o Expo Go no celular.
3. Entre no Expo Go com a mesma conta.

> Em iOS físico, o Expo Go só abre o projeto quando o Expo CLI e o Expo Go estão conectados à mesma conta.

## 3. Parte A — Ambiente do Clean Code

Crie uma pasta e o arquivo `aluno.js`:

```bash
mkdir clean-code
cd clean-code
```

Crie `aluno.js` com o código do exercício e uma chamada de teste ao final:

```javascript
console.log(v(, 80)); // Esperado: Passou[7][8][9]
console.log(v(, 70)); // Esperado: Não passou[7][8][9]
```

Execute:

```bash
node aluno.js
```

Depois da refatoração, troque `v` pelo novo nome da função (por exemplo, `getResult`) e rode novamente. A saída deve continuar a mesma.

## 4. Parte B — Ambiente do Laboratório da digital

Crie o projeto com o template `blank-typescript`:

```bash
npx create-expo-app@latest fingerprint-lab --template blank-typescript
cd fingerprint-lab
```

O template cria um projeto TypeScript mínimo, com `App.tsx` na raiz e sem Expo Router.

Instale a biblioteca de autenticação:

```bash
npx expo install expo-local-authentication
```

Entre na conta pelo terminal, com a mesma conta do Expo Go:

```bash
npx expo login
```

Inicie o servidor:

```bash
npx expo start
```

> Use sempre `npx expo install` para instalar bibliotecas do Expo. Não é necessário instalar o `expo-cli` globalmente.

## 5. Abra o projeto no celular

- **Android:** abra o Expo Go e escaneie o QR Code.
- **iOS:** abra a câmera do iPhone e aponte para o QR Code.

O celular e o computador devem estar na mesma rede Wi-Fi.

## 6. Organize os arquivos

Cole o código do Laboratório da digital no `App.tsx`, como pede o enunciado. Crie a pasta `src/types` para os tipos:

```text
fingerprint-lab/
├── App.tsx
├── src/
│   └── types/
│       └── index.ts
├── app.json
├── tsconfig.json
└── package.json
```

Em `src/types/index.ts`:

```typescript
/** Resultado do teste de autenticação. */
export type AuthTestResult = {
  success: boolean;
  error?: string;
};
```

No `App.tsx`, importe os tipos assim:

```typescript
import type { AuthTestResult } from './src/types';
```

> Como o `App.tsx` fica na raiz, o caminho é `./src/types`. Se mover o código para dentro de `src`, ajuste o caminho.

## 7. Cuidados importantes com a biometria

- Teste em um aparelho físico. Emuladores podem não ter biometria configurada.
- Cadastre uma digital ou outra biometria nas configurações do celular antes de testar. Sem cadastro, a pergunta "Tem digital?" retornará "não".
- No iOS, a autenticação por Face ID não é suportada no Expo Go. Para testar Face ID, é preciso criar um development build.
- A digital funciona normalmente no Android com Expo Go.

## 8. Resolva problemas comuns

| Problema | O que verificar |
| --- | --- |
| O QR Code não abre o projeto | Celular e computador na mesma rede; mesma conta no Expo Go e no terminal |
| O Expo Go informa SDK incompatível | Recrie o projeto sem `--template` ou use o Expo Go compatível com o SDK do projeto |
| `node` não reconhecido | Reinstale o Node.js e reabra o terminal |
| "Tem digital?" retorna não | Cadastre a biometria nas configurações do aparelho |
| Face ID não funciona no iPhone | Limitação do Expo Go; use um development build |
| Biblioteca não encontrada | Rode `npx expo install expo-local-authentication` dentro da pasta do projeto |
| Erro de tipo no TypeScript | Confira se o `tsconfig.json` existe e se a importação usa `import type` |

## Teste final do ambiente

1. `node --version` mostra uma versão LTS.
2. `node aluno.js` imprime os resultados esperados.
3. `npx expo start` mostra o QR Code.
4. O Expo Go abre o aplicativo no celular.
5. Qualquer mudança no `App.tsx` atualiza o aplicativo no celular.

## Checklist de conclusão

- [ ] Node.js LTS instalado.
- [ ] Editor de código instalado.
- [ ] Conta Expo criada.
- [ ] Expo Go instalado e conectado à conta.
- [ ] Pasta `clean-code` criada com `aluno.js`.
- [ ] `node aluno.js` executando com sucesso.
- [ ] Projeto criado com `--template blank-typescript`.
- [ ] `expo-local-authentication` instalado com `npx expo install`.
- [ ] Login feito com `npx expo login`.
- [ ] Servidor iniciado com `npx expo start`.
- [ ] Aplicativo aberto no Expo Go.
- [ ] Biometria cadastrada no celular.
