const MIN_ATTENDANCE = 75;
const MIN_AVERAGE = 7;

/** Calcula a média das notas informadas. */
function calculateAverage(grades: number[]): number {
  const sum = grades.reduce((total, grade) => total + grade, 0);

  return sum / grades.length;
}

/** Indica se o aluno atende aos critérios mínimos de aprovação. */
function hasPassed(grades: number[], attendance: number): boolean {
  if (attendance < MIN_ATTENDANCE) {
    return false;
  }

  return calculateAverage(grades) >= MIN_AVERAGE;
}

/** Retorna o resultado final do aluno. */
function getResult(grades: number[], attendance: number): string {
  return hasPassed(grades, attendance) ? 'Passou' : 'Não passou';
}
