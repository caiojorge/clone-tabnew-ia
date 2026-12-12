import { describe, expect, inject, test } from "vitest";

const url = inject("url");

describe("páginas", () => {
  test('a home retorna 200 e mostra "Em construção"', async () => {
    const resposta = await fetch(url);

    expect(resposta.status).toBe(200);
    // Confere o título visível, não só o <title> da aba.
    expect(await resposta.text()).toMatch(/<h1[^>]*>Em construção<\/h1>/);
  });

  test("um endereço que não existe retorna 404", async () => {
    const resposta = await fetch(`${url}/endereco-que-nao-existe`);

    expect(resposta.status).toBe(404);
  });
});
