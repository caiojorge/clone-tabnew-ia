import { Suspense } from "react";
import { connection } from "next/server";
import Confetti from "./confetti";

// A API informa o total no cabeçalho de paginação, então basta pedir um item.
// A estratégia "new" conta todas as publicações (comentários ficam de fora).
const CONTENTS_URL =
  "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1";

async function getTotalContents() {
  try {
    const response = await fetch(CONTENTS_URL, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const total = Number(
      response.headers.get("x-pagination-total-rows") ?? NaN,
    );
    if (!Number.isInteger(total)) throw new Error("total ausente na resposta");

    return total;
  } catch (error) {
    console.error("Falha ao consultar a API do TabNews:", error);
    return null;
  }
}

async function TotalContents() {
  // Renderiza a cada acesso, nunca no build.
  await connection();
  const total = await getTotalContents();

  if (total === null) {
    return "Não foi possível consultar o total de conteúdos publicados agora.";
  }

  return (
    <>
      <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos publicados no
      TabNews
    </>
  );
}

export default function Home() {
  return (
    <main>
      <Confetti />
      <h1>Em construção</h1>
      <p>
        Estamos nesse exato momento reconstruíndo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>
      <p>
        {/* O restante da página é enviado sem esperar pela API. */}
        <Suspense fallback="Consultando o total de conteúdos…">
          <TotalContents />
        </Suspense>
      </p>
      <p>
        <a href="https://www.tabnews.com.br">
          Acessar o site oficial do TabNews
        </a>
      </p>
    </main>
  );
}
