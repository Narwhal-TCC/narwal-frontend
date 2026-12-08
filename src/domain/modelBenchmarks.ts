/** Desempenho na avaliação de referência (75 alvos MILCO). */

export interface EndToEndConfusionRow {
  predictedMilco: number
  predictedNombo: number
  missed: number
}

export interface ModelBenchmark {
  /** Resumo curto exibido na aba Modelo do resultado */
  summary: string
  /** Orientação em linguagem clara para o operador */
  narrative: string
  milcoTruth: EndToEndConfusionRow
  nomboTruth: EndToEndConfusionRow
  minesFound: number
  falseAlarms: number
  totalMines: number
}

const TOTAL_MINES = 75

export const MODEL_BENCHMARKS: Record<string, ModelBenchmark> = {
  'yolo-fusion-v3': {
    minesFound: 50,
    falseAlarms: 21,
    totalMines: TOTAL_MINES,
    summary: '50 de 75 minas localizadas · 21 falsos alarmes',
    narrative:
      'Detector YOLO A com fusão ConvNeXt/EdgeNeXt. Na avaliação de referência, localizou 50 de 75 minas, com 21 falsos alarmes.',
    milcoTruth: { predictedMilco: 50, predictedNombo: 3, missed: 22 },
    nomboTruth: { predictedMilco: 1, predictedNombo: 21, missed: 12 },
  },
}

export function benchmarkForModel(modelId: string): ModelBenchmark | null {
  return MODEL_BENCHMARKS[modelId] ?? null
}

/**
 * Métricas só do classificador em recortes reais (sem perdas do detector).
 * Não são comparáveis com MODEL_BENCHMARKS.
 */
export interface ClassifierBenchmark {
  summary: string
  narrative: string
}

export const CLASSIFIER_BENCHMARKS: Record<string, ClassifierBenchmark> = {
  'yolo-fusion-mobilevit': {
    summary:
      'Classificador: 72 de 75 MILCO e 25 de 34 NOMBO corretos nos recortes de teste',
    narrative:
      'Usa o mesmo detector da v3. Ainda sem avaliação de referência completa: estes números medem só a classificação dos recortes e não contam minas que o detector deixa passar.',
  },
}

export function classifierBenchmarkForModel(
  modelId: string,
): ClassifierBenchmark | null {
  return CLASSIFIER_BENCHMARKS[modelId] ?? null
}
