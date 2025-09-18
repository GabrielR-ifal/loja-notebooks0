import "./Avaliacao.css";
import InfoFilmeAVL from "../components/InfoFilmeAVL";
import Avls from "../components/Avls";
import NavBar from "../components/NavBar";

function Avaliacao(){
    return(
        <div>
            <div className="navbardiv">
                <div className="navbar">
                    <NavBar />
                </div>
            </div>
            <div>
                <InfoFilmeAVL />
                <Avls />
            </div>

        </div>
    )
}

export default Avaliacao;