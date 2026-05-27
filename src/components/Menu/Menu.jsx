import MenuLink from "../MenuLink/MenuLink";
import styles from "./Menu.module.css";
import logo from "../../assets/logo.png"

const Menu = () => {
  return (
    <header className={styles.cabecalho}>
        <img className={styles.logo} src={logo} alt="logo Two de TPOT" />
      <nav className={styles.navegacao}>
        <MenuLink to="/">Home</MenuLink>
        <MenuLink to="/salarotacao">Sala Rotação</MenuLink>
        <MenuLink to="/personagemRecomendado">Personagem Recomendado</MenuLink>
      </nav>
    </header>
  );
};

export default Menu;
