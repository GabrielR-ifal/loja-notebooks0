import './Profiles.css'
import SelecaoPerfil from '../components/SelecaoPerfil'
import user1 from '../img/netflix1.jpg';
import user2 from '../img/netflix2.png';
import user3 from '../img/netflix3.webp';
import user4 from '../img/netflix4.jpg';
import user5 from '../img/netflix5.jpg';

function Profiles(){

    // ---------------------------------------------------------
    const usuario1 = {nome: 'Alexa', foto: user1}
    const usuario2 = {nome: 'José', foto: user2}
    const usuario3 = {nome: 'João', foto: user3}
    const usuario4 = {nome: 'Maria', foto: user4}
    const usuario5 = {nome: 'Gabriel', foto: user5}
    const usuarios = [usuario1, usuario2, usuario3, usuario4, usuario5];
    // ---------------------------------------------------------

    return(
        <SelecaoPerfil listaDeUsuarios={usuarios}/>
    );
}

export default Profiles;
