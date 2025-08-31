
import './MenuLateral.css';

//----------------- IMPORT CASA ---------------------
import { PiHouseLight } from "react-icons/pi";
import { PiHouseFill } from "react-icons/pi";

//----------------- IMPORT CARTÃO CRÉDITO -----------
import { AiOutlineCreditCard } from "react-icons/ai";
import { AiFillCreditCard } from "react-icons/ai";

//----------------- IMPORT ESCUDO -------------------
import { BiCheckShield } from "react-icons/bi";
import { BiSolidCheckShield } from "react-icons/bi";

//----------------- IMPORT APARELHOS ----------------
import { PiDevices } from "react-icons/pi";
import { PiDevicesFill } from "react-icons/pi";

//----------------- IMPORT ROSTINHO -----------------
import { FaRegFaceGrinTongueWink } from "react-icons/fa6";
import { FaFaceGrinTongueWink } from "react-icons/fa6";


function MenuLateral(){
    return(
        <div className='divpai'>
            <div className='div'>
                <img src={PiHouseLight} className='Vimg'></img>
                <span className='txt'>Visão</span>
            </div>

            <div className='div'>
                <img src={AiOutlineCreditCard} className='ASSimg'></img>
                <span className='txt'>Assinatura</span>
            </div>

            <div className='div'>
                <img src={BiCheckShield} className='SEGimg'></img>
                <span className='txt'>Segurança</span>
            </div>

            <div className='div'>
                <img src={PiDevices} className='APimg'></img>
                <span className='txt'>Aparelhos</span>
            </div>

            <div className='div'>
                <img src={FaRegFaceGrinTongueWink} className='PFimg'></img>
                <span className='txt'>Perfis</span>
            </div>

        </div>
    )
}

export default MenuLateral;