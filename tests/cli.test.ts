import { spawnSync } from "node:child_process";
import { expect, test } from "vitest";

// Roda o programa de verdade, como a pessoa faz no terminal.
function rodar(...argumentos: string[]) {
  return spawnSync(process.execPath, ["--import", "tsx", "src/cli.ts", ...argumentos], { encoding: "utf-8" });
}

test("programa usa o filtro de prazo", () => {
  const semPrazo = rodar("barra de porta");
  const comPrazo = rodar("barra de porta", "--ate", "5");

  expect(semPrazo.stdout).toContain("Mercado Sol");
  expect(comPrazo.stdout).toContain("Casa Boa");
  expect(comPrazo.stdout).toContain("Loja Azul");
  expect(comPrazo.stdout).not.toContain("Mercado Sol");
});

test.each([[["--ate", "cinco"]], [["--ate"]]])("programa explica como informar o prazo: %j", (prazo) => {
  const resultado = rodar("barra de porta", ...prazo);

  expect(resultado.stderr).toContain("informe um número inteiro de dias");
  expect(resultado.stderr).not.toContain("TypeError");
  expect(resultado.stdout).toBe("");
  expect(resultado.status).toBe(1);
});

test("programa avisa que há ofertas, mas nenhuma chega no prazo", () => {
  expect(rodar("fone", "--ate", "2").stdout).toContain('Há ofertas para "fone", mas nenhuma chega em até 2 dias.');
});
