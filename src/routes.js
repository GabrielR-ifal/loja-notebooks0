import {Routes, Route} from 'react-router-dom'
import Profiles from './pages/Profiles'
import Home from './pages/Home'
import Avaliacao from './pages/Avaliacao'

function MainRoutes(){
    return(
        <Routes>
            <Route path='/' element={<Profiles />}/>
            <Route path='/home' element={<Home />} />
            <Route path='/Infoserie' element={<Avaliacao />} />

        </Routes>
    );
}

export default MainRoutes;