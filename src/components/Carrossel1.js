import './Carrossel1.css';
import iconezinNetflix from '../img/iconezinNetflix.png'
import { Link } from 'react-router-dom';

import ilhadoSsolteiros from '../img/ilhadoSsolteiros.jpg'
import killerparadox from '../img/killerparadox.webp'
import parasite from '../img/parasite.jpg'
import vincenzo from '../img/vincenzo.webp'
import Advogada from '../img/UmaAdvogadaExtraordinaria.webp'

function Carrossel1(){
    return(
        <div className='Carrossel1'>
            <div className='divcarrossel'>
                <img src={ilhadoSsolteiros} className='img1'/>
                <img src={iconezinNetflix} className='iconezinn'/>
            </div>

            <div className='divcarrossel'>
                <img src={killerparadox} className='img1'/>
                <img src={iconezinNetflix} className='iconezinn'/>
            </div>

          <Link to="/Infoserie" className="divcarrossel">
                <img src={parasite} className='img1'/>
                <img src={iconezinNetflix} className='iconezinn'/>
            </Link>
            
            <div className='divcarrossel'>
                <img src={vincenzo} className='img1'/>
                <img src={iconezinNetflix} className='iconezinn'/>
            </div>

            <div className='divcarrossel'>
                <img src={Advogada} className='img1'/>
                <img src={iconezinNetflix} className='iconezinn'/>
            </div>

            <div className='divcarrossel'>
                <img src={ilhadoSsolteiros} className='img1'/>
                <img src={iconezinNetflix} className='iconezinn'/>
            </div>

            <div className='divcarrossel'>
                <img src={killerparadox} className='img1'/>
                <img src={iconezinNetflix} className='iconezinn'/>
            </div>

          <Link to="/Infoserie" className="divcarrossel">
                <img src={parasite} className='img1'/>
                <img src={iconezinNetflix} className='iconezinn'/>
            </Link>
            
            <div className='divcarrossel'>
                <img src={vincenzo} className='img1'/>
                <img src={iconezinNetflix} className='iconezinn'/>
            </div>

            <div className='divcarrossel'>
                <img src={Advogada} className='img1'/>
                <img src={iconezinNetflix} className='iconezinn'/>
            </div>
        </div>
    );
}

export default Carrossel1;