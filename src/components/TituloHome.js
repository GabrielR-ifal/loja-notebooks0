import './TituloHome.css';
import tituloround6 from '../img/tituloround6.png';
import iconezinNetflix from '../img/iconezinNetflix.png';
import { FaPlay } from "react-icons/fa";
import { IoIosInformationCircleOutline } from "react-icons/io";
import A16 from '../img/A16.png'
import { IoVolumeHighOutline } from "react-icons/io5";

function TituloHome(){
    return(
        <div className='divPAItitulo'>
            <div>
                <div className='divFILHOtitulo'>
                    <img src={iconezinNetflix} className='iconezinNetflix'/>
                    <span className='spaniconezin'>S É R I E</span>
                </div>

                <img src={tituloround6} className='imgtitulo' />
            
                <div className='botoes'>
                    <button type='button' className='botaoASS'>
                        <FaPlay className='imgASS'/>
                        <span className='spanASS'>Assistir</span>
                    </button>

                    <button type='button' className='botaoINFO'>
                        <IoIosInformationCircleOutline  className='imgINFO'/>
                        <span className='spanINFO'>Mais informações</span>
                    </button>
                </div>
            </div>

            <div className='classIDADEVOL'>
                <IoVolumeHighOutline className='volumeICON'/>
                <div className='DIVidadeICON'>
                    <img  className='idadeICON' src={A16}/>
                </div>         
            </div>
        </div>
    );
}

export default TituloHome;