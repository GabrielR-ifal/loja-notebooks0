import './NavBar.css'
import logo from '../img/netflix-logo-transparente.png'
import { FaRegUser } from "react-icons/fa6";
import { Link } from 'react-router-dom';


// As entradas de um componente devem estar entre chaves.
// Isso é uma exigência do React
function NavBar(){

    return (
        <div className='DIVnav'>   

            <div className='nav-bar'>
                <img className='logotipo' src={logo} />
                <Link to="/home" className="">
                    <a className='link'> Início </a>
                </Link>
                <a className='link'> Séries </a>
                <a className='link'> Filmes </a>
                <a className='link'> Originais </a>
                <a className='link'> Adicionados recentemente </a>
                <a className='link'> Minha lista </a>
            </div>

            <div className='conta'>
                <FaRegUser className='contaICON'/>
                <span className='spanICON'>Conta</span>
            </div>



        </div>
    );
}

export default NavBar;