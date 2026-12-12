import { execFileSync, spawn } from "node:child_process";
import { once } from "node:events";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import { setTimeout as esperar } from "node:timers/promises";

// Chamado direto pelo Node, sem npx, para o sinal chegar ao próprio servidor.
const NEXT = createRequire(import.meta.url).resolve("next/dist/bin/next");

// O Vitest define NODE_ENV=test, que não vale para o build nem para o servidor.
const env = { ...process.env, NODE_ENV: "production" };

async function portaLivre() {
  const servidor = createServer().listen(0);
  await once(servidor, "listening");
  const { port } = servidor.address();
  servidor.close();
  await once(servidor, "close");
  return port;
}

function estaRodando(processo) {
  return processo.exitCode === null && processo.signalCode === null;
}

async function desligar(processo) {
  if (!estaRodando(processo)) return;

  const encerrado = once(processo, "exit");
  processo.kill("SIGTERM");
  // Se não encerrar por bem em 5 s, força.
  const forcar = setTimeout(() => processo.kill("SIGKILL"), 5000);
  await encerrado;
  clearTimeout(forcar);
}

async function aguardar(url, processo) {
  const limite = Date.now() + 30_000;

  while (Date.now() < limite) {
    if (!estaRodando(processo)) {
      throw new Error("O servidor encerrou antes de responder");
    }
    try {
      // Um endereço inexistente responde sem depender da API do TabNews.
      await fetch(`${url}/aguardando`, { signal: AbortSignal.timeout(1000) });
      return;
    } catch {
      await esperar(200);
    }
  }

  throw new Error("O servidor não respondeu em 30 s");
}

export default async function setup(project) {
  execFileSync(process.execPath, [NEXT, "build"], { env, stdio: "inherit" });

  const porta = await portaLivre();
  const url = `http://localhost:${porta}`;
  const servidor = spawn(process.execPath, [NEXT, "start", "-p", `${porta}`], {
    env,
    stdio: "inherit",
  });

  try {
    await aguardar(url, servidor);
  } catch (erro) {
    await desligar(servidor);
    throw erro;
  }

  project.provide("url", url);

  return () => desligar(servidor);
}
