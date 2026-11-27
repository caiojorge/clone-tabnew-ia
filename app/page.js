import Image from "next/image";
import goldenRetriever from "./golden-retriever.jpg";

export default function Home() {
  return (
    <main>
      <Image src={goldenRetriever} alt="Golden retriever olhando para cima" preload />
      <h1>Oi, mamãe! Que bom ter você em casa! 🐶❤️</h1>
      <footer>
        Foto:{" "}
        <a href="https://commons.wikimedia.org/wiki/File:Golden_Retriever_head_portrait_looking_up.jpg">
          Candeadly / Wikimedia Commons
        </a>
        , <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> (redimensionada)
      </footer>
    </main>
  );
}
