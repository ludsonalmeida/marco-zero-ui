import { createRoot } from 'react-dom/client';
import 'marco-zero-ui/estilo.css';
import './exemplos.css';
import { Avisos, Idioma } from 'marco-zero-ui';
import { TelaReservas } from './TelaReservas';

createRoot(document.getElementById('root')!).render(
  <Idioma locale="pt-BR">
    <Avisos>
      <TelaReservas />
    </Avisos>
  </Idioma>,
);
