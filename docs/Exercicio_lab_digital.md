# Exercício 1 — Laboratório da digital

## Expo Go · 15 minutos

## Objetivo

Crie uma tela que consulta os recursos de biometria do aparelho e testa a autenticação por digital. A tela deve mostrar se o aparelho tem leitor, se há biometria cadastrada, quais tipos estão disponíveis e o resultado do teste.

## Convenções do projeto

- Código e identificadores em inglês.
- Comentários e documentação em português.
- Tipos centralizados em `src/types/index.ts`.

> Os nomes do slide foram adaptados: `temLeitor` corresponde a `hasHardware`, `temCadastro` a `isEnrolled` e `tipos` a `types`.

## 0. Instale a dependência

No projeto de fixação, instale:

```bash
npx expo install expo-local-authentication
```

Depois, cole o código no `App.tsx`, conforme o enunciado. Se o projeto usar Expo Router, coloque o código na tela escolhida, por exemplo `src/app/index.tsx`.

Inicie o projeto:

```bash
npx expo start
```

Teste em um aparelho físico com o Expo Go. Emuladores podem não ter biometria disponível.

## 1. Defina o tipo e o objeto de nomes

Em `src/types/index.ts`:

```typescript
/** Resultado do teste de autenticação. */
export type AuthTestResult = {
  success: boolean;
  error?: string;
};
```

Crie um objeto para traduzir os números dos tipos em texto. Use um objeto no lugar de vários `if`, como pede a regra 3 do enunciado.

```typescript
import * as LocalAuthentication from 'expo-local-authentication';

/** Nomes amigáveis dos tipos de autenticação. */
const TYPE_NAMES: Record<number, string> = {
  [LocalAuthentication.AuthenticationType.FINGERPRINT]: 'Digital 👆',
  [LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION]: 'Rosto 🙂',
};
```

No enunciado, `1` corresponde a Digital e `2` a Rosto.

## 2. Faça as 3 perguntas em um `useEffect`

Dentro de um `useEffect`, consulte:

1. O aparelho tem leitor?
2. Há biometria cadastrada?
3. Quais tipos de autenticação estão disponíveis?

Guarde as respostas em estados com nomes claros:

```tsx
const [hasHardware, setHasHardware] = useState(false);
const [isEnrolled, setIsEnrolled] = useState(false);
const [types, setTypes] = useState<number[]>([]);

useEffect(() => {
  async function checkDevice() {
    setHasHardware(await LocalAuthentication.hasHardwareAsync());
    setIsEnrolled(await LocalAuthentication.isEnrolledAsync());
    setTypes(
      await LocalAuthentication.supportedAuthenticationTypesAsync(),
    );
  }

  checkDevice();
}, []);
```

## 3. Mostre as respostas na tela

Exiba `✅ sim` ou `❌ não` para as duas perguntas:

```tsx
const yesNo = (value: boolean) => (value ? '✅ sim' : '❌ não');
```

Na referência visual, a tela mostra:

```text
Tem leitor? ✅ sim
Tem digital? ✅ sim
Tipos: Digital 👆
```

## 4. Traduza os tipos com o objeto

Transforme a lista de números em texto:

```tsx
const typeNames = types.map((type) => TYPE_NAMES[type]).join(', ');
```

Se a lista estiver vazia ou houver um tipo sem nome no objeto, trate o caso na tela para evitar texto vazio ou `undefined`.

## 5. Crie o botão "Testar a digital"

O botão chama `authenticateAsync` e mostra o resultado:

- Se funcionar: `✅ Era você!`
- Se falhar: `❌ Não deu:` seguido do `error`.

```tsx
const [message, setMessage] = useState('');

async function testFingerprint() {
  const result = await LocalAuthentication.authenticateAsync({
    promptMessage: 'Confirme que é você',
  });

  setMessage(
    result.success
      ? '✅ Era você!'
      : `❌ Não deu: ${result.error}`,
  );
}
```

## 6. Teste o cancelamento

Toque em "Testar a digital" e cancele a janela. Veja qual `error` aparece na tela e anote o valor.

Em muitos aparelhos, o cancelamento retorna `user_cancel`, mas o valor pode variar. Confirme no seu aparelho.

## Teste de aceitação

1. Abra o aplicativo no Expo Go, em um aparelho físico.
2. Confira as respostas de "Tem leitor?" e "Tem digital?".
3. Confira os tipos disponíveis.
4. Toque em "Testar a digital" e autentique com sucesso.
5. Confira a mensagem `✅ Era você!`.
6. Toque novamente e cancele a janela.
7. Confira a mensagem iniciada por `❌ Não deu:` e anote o `error`.

## Checklist de conclusão

- [ ] `expo-local-authentication` instalado.
- [ ] Código colocado em `App.tsx` ou na tela escolhida.
- [ ] `useEffect` fazendo as 3 perguntas.
- [ ] Estados com nomes claros: `hasHardware`, `isEnrolled` e `types`.
- [ ] Respostas exibidas com ✅ e ❌.
- [ ] Objeto traduzindo os tipos em texto.
- [ ] Botão "Testar a digital" chamando `authenticateAsync`.
- [ ] Mensagem de sucesso ou falha com `error`.
- [ ] Erro do cancelamento observado e anotado.
