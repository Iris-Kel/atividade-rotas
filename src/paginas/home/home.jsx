import styles from "./home.module.css";

const Home = () => {
  return (
    <>
      <h1 className={styles.tituloHome}>Sobre TPOT</h1>
      <p className={styles.paragrafoHome}>
        A temporada é apresentada por Two, um Algebralien, e foi oficialmente
        anunciada em "The Escape from Four". TPOT reúne 40 competidores vindos
        da temporada anterior, BFB, além de dois personagens recomendados pelo
        público — Winner e Price Tag —, dois EXITors — Pencil e Liy —, e também
        Teardrop, totalizando 45 competidores. Enquanto isso, os outros 14
        participantes que não trocaram de lado permaneceram competindo em BFB. O
        grande prêmio da temporada é o poder de Two, que atualmente se encontra
        sob posse de One, restando apenas uma fração do poder com Snowball. A
        série teve seu episódio de estreia lançado em 10 de janeiro de 2021 e
        continua recebendo novos episódios até os dias atuais. Além disso,
        estima-se que a temporada tenha menos de 32 episódios ao todo.
      </p>

      <p className={styles.paragrafoHome}>
        Atualmente, restam apenas 13 participantes dos 45 competidores
        originais, já que, em cada episódio, ocorre uma votação que elimina dois
        personagens — seja de equipes diferentes ou da mesma equipe. A série é
        publicada no canal oficial Jacknjellify. Além disso, esta é a primeira
        temporada da franquia a explorar de forma mais profunda a história e a
        trama por trás dos Algebraliens. Esse
        desenvolvimento narrativo ganha destaque com a introdução de One em
        "Outbreak At Stake", assumindo o papel de principal antagonista da
        temporada.
      </p>
    </>
  );
};

export default Home;
