// Marco Zero UI · você fala a tela, ela sai pronta.
// Importe o estilo uma vez na entrada do projeto: import 'marco-zero-ui/estilo.css';
export * from './entrada';
export * from './dados';
export * from './navegacao';
export * from './retorno';
export * from './marca';
export { Faisca, Caminhos } from './icones';
export { parseDate as lerData, today as hoje, getLocalTimeZone as fusoDoAparelho, CalendarDate as DataDoCalendario } from '@internationalized/date';
export { I18nProvider as Idioma } from 'react-aria-components';
