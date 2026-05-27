import Card from "../../components/Card/Card";
import listaParticipantes from "../../json/dados.json";
import styles from "./salarotacao.module.css"

const SalaRotacao = () => {
  return(  
     <div>
       
        <div className={styles.cards}>
          {listaParticipantes.map((item) => (
            <div key={item.id}> 
              <Card 
                imagem = {item.img}
                descricao = {item.descricao}
              />
            </div>
          ))}
        </div>
     </div>
  )
}

export default SalaRotacao;
