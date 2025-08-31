import './CarrosselAlt.css'
import iconezinNetflix from '../img/iconezinNetflix.png'

import kitty from '../img/kitty.webp'
import squidgame from '../img/squidgame.webp'
import sakamoto from '../img/sakamoto.jpg'
import indomavel from '../img/indomavel.webp'
import perfalso from '../img/perfalso.jpeg'
import knight from '../img/knight.jpg'
import pets from '../img/pets.jpg'
import action from '../img/action.jpg'
import ma from '../img/ma.jpeg'
import minion from '../img/minion.jpeg'

function CarrosselAlt(){
    return(
        <div className='CarrosselAlt'>
            <div className='scrollsdiv'>
                <div className='altposicao'>
                    <span className='spanNum'>1</span>
                    <div className='divcarrosselALT'>
                        <img src={kitty} className='imgALT1'/>
                        <img src={iconezinNetflix} className='imgALT2'/>
                    </div>
                </div>  
            </div>

            <div className='scrollsdiv'>
                <div className='altposicao'>
                    <span className='spanNum'>2</span>
                    <div className='divcarrosselALT'>
                        <img src={squidgame} className='imgALT1'/>
                        <img src={iconezinNetflix} className='imgALT2'/>
                    </div>
                </div>  
            </div>

            <div className='scrollsdiv'>
                <div className='altposicao'>
                    <span className='spanNum'>3</span>
                    <div className='divcarrosselALT'>
                        <img src={sakamoto} className='imgALT1'/>
                        <img src={iconezinNetflix} className='imgALT2'/>
                    </div>
                </div>  
            </div>

            <div className='scrollsdiv'>
                <div className='altposicao'>
                    <span className='spanNum'>4</span>
                    <div className='divcarrosselALT'>
                        <img src={indomavel} className='imgALT1'/>
                        <img src={iconezinNetflix} className='imgALT2'/>
                    </div>
                </div>  
            </div>

            <div className='scrollsdiv'>
                <div className='altposicao'>
                    <span className='spanNum'>5</span>
                    <div className='divcarrosselALT'>
                        <img src={perfalso} className='imgALT1'/>
                        <img src={iconezinNetflix} className='imgALT2'/>
                    </div>
                </div>  
            </div>

            <div className='scrollsdiv'>
                <div className='altposicao'>
                    <span className='spanNum'>6</span>
                    <div className='divcarrosselALT'>
                        <img src={knight} className='imgALT1'/>
                        <img src={iconezinNetflix} className='imgALT2'/>
                    </div>
                </div>  
            </div>

            <div className='scrollsdiv'>
                <div className='altposicao'>
                    <span className='spanNum'>7</span>
                    <div className='divcarrosselALT'>
                        <img src={pets} className='imgALT1'/>
                        <img src={iconezinNetflix} className='imgALT2'/>
                    </div>
                </div>  
            </div>

            <div className='scrollsdiv'>
                <div className='altposicao'>
                    <span className='spanNum'>8</span>
                    <div className='divcarrosselALT'>
                        <img src={action} className='imgALT1'/>
                        <img src={iconezinNetflix} className='imgALT2'/>
                    </div>
                </div>  
            </div>

            <div className='scrollsdiv'>
                <div className='altposicao'>
                    <span className='spanNum'>9</span>
                    <div className='divcarrosselALT'>
                        <img src={ma} className='imgALT1'/>
                        <img src={iconezinNetflix} className='imgALT2'/>
                    </div>
                </div>  
            </div>

            <div className='scrollsdiv'>
                <div className='altposicao'>
                    <span className='spanNum'>10</span>
                    <div className='divcarrosselALT'>
                        <img src={minion} className='imgALT1'/>
                        <img src={iconezinNetflix} className='imgALT2'/>
                    </div>
                </div>  
            </div>
        </div>
    );
}

export default CarrosselAlt;