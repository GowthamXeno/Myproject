import './App.css';
import Background from './components/Background';
import DockMenu from './components/DockMenu';
import Clock from "./components/Clock";
import AnimatedCursor from "react-animated-cursor";

function App() {
 
  return (
    <div className="App">
     

      <DockMenu />
      <Clock />
      <Background />
    </div>
  );
}

export default App;
