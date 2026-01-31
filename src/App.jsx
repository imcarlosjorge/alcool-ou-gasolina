import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import './App.css';
import { useDecimalInput } from './hooks/useDecimalInput';
import { ButtonComponent } from './components/ButtonComponent';
import { Calcular } from './utils/Calcular';
import { HiddenDiv } from './components/HiddenDiv';
import { useState, useRef } from 'react';

function App() {
  const alcoolInput = useDecimalInput();
  const gasolinaInput = useDecimalInput();
  const [msg, setMsg] = useState("");
  const timeoutRef = useRef(null);


  return (
    <>
      <div className='container'>

        <h1>
         ⛽ É melhor utilizar Álcool ou Gasolina?
        </h1>

        <Form>
          <Form.Label htmlFor="alcool">Preço do Álcool</Form.Label>
          <InputGroup className="mb-3">
            <InputGroup.Text>R$</InputGroup.Text>
            <Form.Control
              id="alcool"
              {...alcoolInput.inputProps}
            />
          </InputGroup>

          <Form.Label htmlFor="gasoline">Preço da Gasolina</Form.Label>
          <InputGroup className="mb-3">
            <InputGroup.Text>R$</InputGroup.Text>
            <Form.Control id="gasoline"
              {...gasolinaInput.inputProps}
            />
          </InputGroup>
        </Form>

        {msg && (
          <HiddenDiv
            texto={msg}
          />
        )}

        <ButtonComponent
          titulo="Calcular"
          acao={() => {
            setMsg(Calcular(alcoolInput.inputProps.value, gasolinaInput.inputProps.value));

            // limpa timeout anterior (evita bug de clique rápido)
            if (timeoutRef.current) {
              clearTimeout(timeoutRef.current);
            }

            timeoutRef.current = setTimeout(() => {
              setMsg("");
              alcoolInput.reset();
              gasolinaInput.reset();
            }, 3000); // 3 segundos
          }}
        />

      </div>
    </>
  )
}

export default App
