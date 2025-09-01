import './styles/theme.css';
import './styles/global.css';

import { Container } from './components/Container';
import { Logo } from './components/Logo';
import { Menu } from './components/Menu';
import { CountDown } from './components/CountDown';
import { DefaultInput } from './components/DefaultInput';
import { Cyles } from './components/Cyles';
import { DefaultButton } from './components/DefaultButton';
import { PlayCircleIcon } from 'lucide-react';
import { Footer } from './components/Footer';




export function App() {

  return (
    <>
    <div className="container-fluid">
      <Container>
       <Logo/>
      </Container>

      <Container>
        <Menu/>
      </Container>

      <Container>
        <CountDown/>
      </Container>

      <Container>
        <form className='form' action="">
          <div className="formRow">
            <DefaultInput id='meuForm' labelText='Entre com sua tarefa' placeholder='Tarefa' type='text'/>
          </div>

          <div className="formRow">
            <p>
              Lorem ipsum dolor sit amet.
            </p>
          </div>

           <div className="formRow">
            <Cyles/>
          </div>

           <div className="formRow">
           <DefaultButton color='green' icon={<PlayCircleIcon/>}/>
          </div>
        </form>
      </Container>

      <Container>
        <Footer/>
      </Container>
    </div>    
    </>
  );
}
