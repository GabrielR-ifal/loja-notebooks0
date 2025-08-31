/* Crie o componente Config */
/* Ele será a nossa página de configurações do Netflix */
// Por enquanto, essa página só terá o menu lateral

import "./Config.css";
import MenuLateral from "../components/MenuLateral";

function Config(){
    return(
        <div>
            <MenuLateral />
        </div>
    )
}

export default Config;