import './InfoFilmeAVL.css';
import parasite from '../img/parasyteTHEgrey.avif';
import estrelas from '../img/5estrelasNET.png';
import { FaTrophy } from "react-icons/fa6";
import { IoIosArrowUp } from "react-icons/io";
import { FaPlay } from "react-icons/fa";

function InfoFilmeAVL(){
    return(
        <div className='divprincipal'>
            <div className='blocaotexto'>
                <span className='titulo1'>Parasite: The grey</span>
                <div className='divFilho1'>
                    <img src={estrelas} alt='' className='estrela'/>
                    <span className='span'>2024</span>
                    <span className='tipo1'>TV-MA</span>
                    <span className='span'>1 temporada</span>
                    <span className='tipo2'>HD</span>
                    <span className='tipo2'>5.1</span>
                </div>
                <div className='sinopse'>
                    <span>Parasitas alienígenas invadem a Terra.</span>
                    <span>O caos toma conta da Coreia do Sul.</span>
                    <span>Uma jovem luta entre ser humana e monstro.</span>
                </div>
                <div className='divPremios'>
                    <FaTrophy className='trophy'/>
                    <div className='sinopse2'>
                        <span>Série ganhadora de 2 prêmios incluindo</span>
                        <span>Series Film Award, 28º Bucheon International Fantastic Film Festival BIFAN</span>
                        <span>Melhores Efeitos Visuais no Asia Contents Awards & Global OTT Awards</span>
                    </div>

                </div>
                    <div className='conjuntobotoes'>
                        <button type='button' className='botaoASS2'>
                            <FaPlay className='imgASS2'/>
                            <span className='spanASS2'>Assistir</span>
                        </button>

                        <button type='button' className='botaoLIST'>
                            <IoIosArrowUp  className='imgLIST'/>
                            <span className='spanLIST'>Adicionar à lista</span>
                        </button>
                    </div>
                </div>

            <div className='blocaoimagemfilme'>
                <img src={parasite} alt='' className='parasita1'/>
            </div>

        </div>
    )
}

export default InfoFilmeAVL;