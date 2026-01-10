import gsap from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
import NavBar from './sections/NavBar';
import Hero from './sections/Hero';
import ComingSoon from './sections/ComingSoon';



const App = () => {
  return (
    <main>
        <ComingSoon />
        <NavBar />
        <Hero />
   </main>
  )
}

export default App