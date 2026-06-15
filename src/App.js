import { react , Browserouter  ,Routes , Route , Link , useState , useEffect} from "react"
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import CustomNavbar from './component/Navbar';
import Herosection from './component/Herosection';
// import MultipleItems from "./component/slider";
import Skills from "./component/Skills";
import Projects from "./component/Projects";
function App() {
 
 return(
<>
<CustomNavbar/>
<Herosection/>
<Skills/>
<Projects/>
</>
 )
}

export default App;
