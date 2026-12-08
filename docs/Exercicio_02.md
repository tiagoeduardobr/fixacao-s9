# Exercício 2 — Faxina no cofre 🧹

## Em duplas · 25 minutos

## Objetivo

O cofre funciona: ele abre travado e só mostra o segredo depois da autenticação por digital. O código, porém, está sujo. Refatore-o aplicando as regras de código limpo, sem mudar o comportamento.

## Convenções do projeto

- Código e identificadores em inglês.
- Comentários e documentação em português.
- Tipos centralizados em `src/types/index.ts`, quando houver tipos novos.

> Este exercício continua o Laboratório da digital. Use o mesmo projeto Expo e o mesmo ambiente de teste.

## Código antes da refatoração (trecho)

```tsx
const [x, setX] = useState(true);
const [m, setM] = useState('');
const [n, setN] = useState(0);

// função que faz as coisas
async function f() {
  const a = await LA.hasHardwareAsync();
  const b = await LA.isEnrolledAsync();
  if (a) {
    if (b) {
      if (n < 3) {
        const r = await LA.authenticateAsync(...);
        if (r.success) {
          setX(false);
        } else {
          setN(n + 1);
          if (r.error === 'user_cancel') {
            setM('Você cancelou.');
          } else { ... }
        }
      } else { setM('Errou 3 vezes.'); }
    } else { setM('Cadastre uma digital.'); }
  } else { setM('Sem leitor.'); }
}
```

Os trechos `...` aparecem no slide. Use os trechos originais do projeto.

## Passo 1 — Teste antes de mexer

Cole o código no `App.tsx` e teste antes de alterar. Anote o que ele faz em cada situação:

| Situação | Comportamento observado |
| --- | --- |
| Aparelho sem leitor | |
| Leitor sem digital cadastrada | |
| Digital correta | |
| Digital errada | |
| Cancelar a janela | |
| Errar 3 vezes e tentar de novo | |

Essa tabela é a referência para o teste final.

## Passo 2 — Regra 1: nomes que falam

Troque `x`, `m`, `n`, `f` e `LA` por nomes claros.

| Original | Sugestão | Significado |
| --- | --- | --- |
| `x` | `isLocked` | Cofre travado |
| `m` | `message` | Mensagem mostrada ao usuário |
| `n` | `attempts` | Tentativas com erro |
| `f` | `unlock` | Tenta destravar o cofre |
| `LA` | `LocalAuthentication` | Módulo de autenticação |
| `a` | `hasHardware` | Aparelho tem leitor |
| `b` | `isEnrolled` | Há biometria cadastrada |
| `r` | `result` | Resultado da autenticação |

## Passo 3 — Regra 3: constantes e objeto `REASONS`

O número `3` e os textos de erro viram constantes e um objeto `REASONS` (`MOTIVOS` no slide).

```typescript
const MAX_ATTEMPTS = 3;

/** Mensagens exibidas quando o cofre não abre. */
const REASONS = {
  noReader: 'Sem leitor.',
  noFingerprint: 'Cadastre uma digital.',
  tooManyAttempts: 'Errou 3 vezes.',
  cancelled: 'Você cancelou.',
};
```

Se o `3` estiver no texto "Errou 3 vezes.", você pode montar a mensagem com `MAX_ATTEMPTS`.

## Passo 4 — Regra 4: retorno antecipado

Acabe com a escadinha de `if` aninhados. Verifique cada problema, avise e saia da função.

```tsx
if (!hasHardware) {
  setMessage(REASONS.noReader);
  return;
}
```

## Passo 5 — Regra 2: separe funções com nome

Tire `celularTemDigital()` e `explicarErro()` de dentro da função principal.

```typescript
import * as LocalAuthentication from 'expo-local-authentication';

/** Retorna o motivo do problema do aparelho, ou null se estiver pronto. */
async function getDeviceProblem(): Promise<string | null> {
  const hasHardware = await LocalAuthentication.hasHardwareAsync();
  if (!hasHardware) return REASONS.noReader;

  const isEnrolled = await LocalAuthentication.isEnrolledAsync();
  if (!isEnrolled) return REASONS.noFingerprint;

  return null;
}

/** Converte o erro da autenticação em uma mensagem. */
function explainError(error?: string): string {
  if (error === 'user_cancel') return REASONS.cancelled;

  // Mantenha aqui o comportamento do trecho "..." do código original.
  return error ?? '';
}
```

> `getDeviceProblem` corresponde à função `celularTemDigital()` do slide. O nome foi adaptado porque ela devolve o motivo do problema, e não apenas `true` ou `false`.

## Passo 6 — Regra 5: apague os comentários que mentem

O comentário `// função que faz as coisas` não ajuda. Com o nome `unlock`, ele fica desnecessário. Apague-o.

Mantenha apenas comentários que explicam o motivo de uma decisão.

## Sugestão de resultado

```tsx
const [isLocked, setIsLocked] = useState(true);
const [message, setMessage] = useState('');
const [attempts, setAttempts] = useState(0);

async function unlock() {
  const deviceProblem = await getDeviceProblem();
  if (deviceProblem) {
    setMessage(deviceProblem);
    return;
  }

  if (attempts >= MAX_ATTEMPTS) {
    setMessage(REASONS.tooManyAttempts);
    return;
  }

  const result = await LocalAuthentication.authenticateAsync({
    promptMessage: 'Confirme que é você',
  });

  if (result.success) {
    setIsLocked(false);
    return;
  }

  setAttempts(attempts + 1);
  setMessage(explainError(result.error));
}
```

A ordem das verificações permanece igual à do código original: leitor, cadastro, limite de tentativas e autenticação.

## Passo 7 — Teste de novo

Repita a tabela do Passo 1. O cofre deve fazer exatamente a mesma coisa em cada situação.

| Situação | Igual ao comportamento anotado? |
| --- | --- |
| Aparelho sem leitor | |
| Leitor sem digital cadastrada | |
| Digital correta | |
| Digital errada | |
| Cancelar a janela | |
| Errar 3 vezes e tentar de novo | |

## Trabalho em dupla

- Uma pessoa mexe no código, e a outra confere as regras.
- Troquem os papéis a cada regra.
- Antes de cada mudança, expliquem em voz alta o motivo.

## Checklist de conclusão

- [ ] Código colado no `App.tsx`.
- [ ] Comportamento original anotado antes de mexer.
- [ ] Regra 1: nomes que falam.
- [ ] Regra 3: constante `MAX_ATTEMPTS` e objeto `REASONS`.
- [ ] Regra 4: retornos antecipados no lugar da escadinha.
- [ ] Regra 2: funções `getDeviceProblem` e `explainError` separadas.
- [ ] Regra 5: comentários inúteis apagados.
- [ ] Teste final com o mesmo comportamento do original.
