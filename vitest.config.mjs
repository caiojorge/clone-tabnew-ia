import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    // Faz o build, liga o servidor antes dos testes e o desliga no final.
    globalSetup: "./tests/servidor.js",
    // A home só termina de responder depois da consulta à API (até 5 s).
    testTimeout: 15_000,
  },
});
