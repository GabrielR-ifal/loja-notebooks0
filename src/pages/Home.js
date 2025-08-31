import "./Home.css";
import NavBar from "../components/NavBar";
import TituloHome from "../components/TituloHome"
import Carrossel1 from "../components/Carrossel1";
import Carrossel2 from "../components/Carrossel2";
import Carrossel3 from "../components/Carrossel3";
import CarrosselAlt from "../components/CarrosselAlt";

function Home(){
    return(
        <div className="body">
            <div className="homeclasse">
                <div className="navbar">
                    <NavBar />
                </div>
                <div className="divTituloHome">
                    <TituloHome />
                </div>

                <div className="scrolls1">
                    <div className="divspam">
                        <span className="spamestrang">Séries estrangeiras dubladas em português</span>
                    </div>
                    <Carrossel1 />
                </div>

                <div className="scrolls2">
                    <div className="divspam">
                        <span className="spamestrang">Novidades na Netflix</span>
                    </div>
                    <Carrossel2 />
                </div>

                <div className="scrolls3">
                    <div className="divspam">
                        <span className="spamestrang">Descubra suas próximas histórias</span>
                    </div>
                    <Carrossel3 />
                </div>

                <div className="scrolls4">
                    <div className="divspamALT">
                        <span className="spamestrang">Brasil: top 10 em séries hoje</span>
                    </div>
                    <div>
                        <CarrosselAlt />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home;