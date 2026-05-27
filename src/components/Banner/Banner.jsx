import styles from "./Banner.module.css"
import bannerImg from "../../assets/bannerImagem.png"

const Banner = () => {
    return (
        <div className={styles.banner}>
            <div>
                <h1 className={styles.tituloBanner}>The Power of Two</h1>
                <p className={styles.paragrafoBanner}>Battle for Dream Island: The Power of Two (BFDI: TPOT ou simplesmente TPOT) é a quinta temporada da série Battle for Dream Island e a sequência direta de Battle for BFDI (BFB). A temporada é atualmente apresentada por Two, que atua como o host principal da competição.</p>
            </div>
            <div className={styles.imagens}>
                <img className={styles.bannerImg} src={bannerImg} alt="Imagem de Two de TPOT" />
            </div>
        </div>
    )
}

export default Banner;