import './Avls.css';
import estrelas from '../img/5estrelasNET.png';
import sapo from '../img/sapo.jpg';
import abelha from '../img/abelha.webp';
import barata from '../img/barata.avif';
import rino from '../img/rino.jpg';

function Avls(){
    return(
        <div>
            <div className='spanavl'>
                <span>Avaliações(4)</span>
            </div>

            <div className='divprinci'>
                <div className='avl1'>
                    <div className='usuario'>
                        <img src={sapo} alt='' className='sapo'/>
                        <span>Sapâo135</span>
                    </div>

                    <div>
                        <img src={estrelas} alt='' className='estrel1'/>
                        <div className='comentario'>
                            <span>Incrível série que prende do início ao fim</span>
                            <span>Personagens complexos e trama surpreendente sempre</span>
                            <span>Efeitos visuais impressionantes deixam tudo mais real</span>
                            <span>Recomendo para todos que amam suspense intenso</span>
                        </div>
                    </div>
                </div>

                
                <div className='avl2'>
                   <div className='usuario'>
                        <img src={abelha} alt='' className='sapo'/>
                        <span>Abelhão357</span>
                    </div>

                    <div>
                        <img src={estrelas} alt='' className='estrel1'/>
                        <div className='comentario'>
                            <span>História envolvente que não te deixa piscar</span>
                            <span>Cada episódio traz mistérios novos e fortes</span>
                            <span>Atuações impecáveis elevam a série a outro nível</span>
                            <span>Ansioso pelo próximo capítulo sem nenhuma dúvida</span>
                        </div>
                    </div>
                </div>

                
                <div className='avl3'>
                   <div className='usuario'>
                        <img src={barata} alt='' className='sapo'/>
                        <span>BaratonaMalhada</span>
                    </div>

                    <div>
                        <img src={estrelas} alt='' className='estrel1'/>
                        <div className='comentario'>
                            <span>Suspense e drama equilibrados de forma perfeita</span>
                            <span>Roteiro inteligente que prende sem complicações</span>
                            <span>Cenas intensas que fazem o coração disparar</span>
                            <span>Uma das melhores séries que já assisti</span>
                        </div>
                    </div>
                </div>

                
                <div className='avl4'>
                   <div className='usuario'>
                        <img src={rino} alt='' className='sapo'/>
                        <span>InsetoPeçonhento</span>
                    </div>

                    <div>
                        <img src={estrelas} alt='' className='estrel1'/>
                        <div className='comentario'>
                            <span>Trama cheia de reviravoltas que surpreende sempre</span>
                            <span>Personagens cativantes que você passa a torcer</span>
                            <span>Direção e fotografia de altíssimo nível técnico</span>
                            <span>Série obrigatória para quem gosta de qualidade</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )    
}

export default Avls;

