import gsap from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
import NavBar from './sections/NavBar';
import Hero from './sections/Hero';
import ComingSoon from './sections/ComingSoon';
import Final from './sections/Final';
import FirstVideo from './sections/FirstVideo';
import SecondVideo from './sections/SecondVideo';
import PostCard from './sections/PostCard';
import Outro from './sections/Outro';
import Lucia from './sections/Lucia';
import Jason from './sections/Jason';



const App = () => {
  return (
    <main>
        <ComingSoon />
        <NavBar />
        <Hero />
        <FirstVideo />
        <SecondVideo />
        <PostCard />
        <Jason />
        <Lucia />
        <Final />
        <Outro /> 
   </main>
  )
}

export default App