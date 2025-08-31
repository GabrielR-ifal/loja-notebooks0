import {Link} from 'react-router-dom'
import './Cardperfil.css';
// import fotoperfil from './perfilnetflix.jpg';

function CardPerfil( {usuario} ){
    return(
        <Link to={'/home'} className='card-perfil'>
            <img src={usuario.foto} className='perfilfoto'/>
            <span className='nome'>{usuario.nome}</span>
        </Link>
    );
}

export default CardPerfil;