import { useRecoilState } from 'recoil'
import './App.css'
import counterAtom from './states/CounterAtom';
import {ComA} from './components/ComA';
import {ComB} from './components/ComB';
import ThemeToggle from './components/ThemeToggle';

function App() {
  const [value, setValue] = useRecoilState(counterAtom);

  function handleChange() {
    setValue(value + 1);
  }

  return (
    <>
      <h1>Recoil Counter</h1>
      <ComA/>
      <ComB handleChange={handleChange}/>
      <ThemeToggle/>
    </>
  );
}

export default App;