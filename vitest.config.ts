import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    coverage: {
      include: ["src/**/*.ts"],
      // Estes dois só leem a entrada e mostram o resultado. A regra fica nos outros arquivos.
      exclude: ["src/cli.ts", "src/validar-dados.ts"],
      reporter: ["text"],
      // Abaixo de 80% o comando falha, e o CI bloqueia o merge.
      thresholds: { lines: 80, functions: 80, branches: 80, statements: 80 },
    },
  },
});
