# Exercício — Clean Code

## Tempo: 10 minutos

## Objetivo

O código do arquivo `aluno.js` funciona: ele informa se o aluno passou. Porém, ele quebra as 5 regras de código limpo. Refatore o código aplicando uma regra por vez.

## Convenções do projeto

- Código e identificadores em inglês.
- Comentários e documentação em português.
- Tipos centralizados em `src/types/index.ts`, quando o código for migrado para TypeScript.

## Código original

```javascript
// verifica
function v(n, f) {
  // soma as notas
  let s = 0;
  for (let i = 0; i < n.length; i++) {
    s = s + n[i];
  }
  if (f >= 75) {
    if (s / n.length >= 7) {
      return 'Passou';
    } else {
      return 'Não passou';
    }
  } else {
    return 'Não passou';
  }
}
```

## Regras

### Regra 1 — Nomes melhores

Dê um nome melhor para `v`, `n` e `f`.

Sugestão de renomeação:

| Original | Sugestão | Significado |
| --- | --- | --- |
| `v` | `getResult` | Resultado final do aluno |
| `n` | `grades` | Lista de notas |
| `f` | `attendance` | Frequência em porcentagem |
| `s` | `sum` | Soma das notas |

### Regra 2 — Uma função, uma tarefa

A função `v` faz coisas demais: soma as notas, calcula a média, confere a frequência e decide o resultado. Separe pelo menos uma função com nome claro, como `calculateAverage`.

### Regra 3 — Sem número mágico

Qual é o número mágico? Que nome você daria a ele?

O código tem dois números sem nome:

- `75`: frequência mínima.
- `7`: média mínima.

Sugestão:

```javascript
const MIN_ATTENDANCE = 75;
const MIN_AVERAGE = 7;
```

### Regra 4 — Retorno antecipado

Reescreva sem o `if` dentro do `if`. Verifique primeiro o caso que reprova e retorne logo.

### Regra 5 — Comentários

Qual comentário você apagaria? Por quê?

Os comentários `// verifica` e `// soma as notas` repetem o que o código já diz. Com bons nomes de função e variável, eles ficam desnecessários.

## Sugestão de solução

Tente refazer sozinho antes de consultar.

```javascript
const MIN_ATTENDANCE = 75;
const MIN_AVERAGE = 7;

/** Calcula a média das notas. */
function calculateAverage(grades) {
  const sum = grades.reduce((total, grade) => total + grade, 0);
  return sum / grades.length;
}

/** Indica se o aluno atende à frequência e à média mínimas. */
function hasPassed(grades, attendance) {
  if (attendance < MIN_ATTENDANCE) return false;

  return calculateAverage(grades) >= MIN_AVERAGE;
}

/** Retorna o texto do resultado do aluno. */
function getResult(grades, attendance) {
  return hasPassed(grades, attendance) ? 'Passou' : 'Não passou';
}
```

### O que mudou

- Os nomes passaram a dizer o que cada valor representa.
- Cada função tem uma única responsabilidade.
- Os números `75` e `7` têm nomes.
- O retorno antecipado removeu o `if` aninhado.
- Os comentários que repetiam o código foram removidos.
- Os comentários de documentação explicam o objetivo de cada função.

## Pontos de atenção

- Com uma lista de notas vazia, `calculateAverage` divide por zero e retorna `NaN`. O resultado da comparação será falso. Decida se esse caso precisa de tratamento específico.
- A regra de negócio original permanece igual: frequência mínima de 75 e média mínima de 7.

## Teste rápido

| Notas | Frequência | Resultado esperado |
| --- | --- | --- |
| `[8, 7, 9]` | 80 | Passou |
| `[8, 7, 9]` | 70 | Não passou |
| `[5, 6, 4]` | 90 | Não passou |
| `[7, 7, 7]` | 75 | Passou |

## Checklist de conclusão

- [ ] Funções e variáveis com nomes claros.
- [ ] Cálculo da média separado em uma função.
- [ ] Constantes para frequência e média mínimas.
- [ ] `if` aninhado substituído por retorno antecipado.
- [ ] Comentários redundantes removidos.
- [ ] Comportamento preservado nos casos de teste.
