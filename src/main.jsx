/*
 * ARQUIVO: main.jsx
 *
 * RESPONSABILIDADE:
 * Ponto de entrada da aplicação React.
 *
 * FUNCIONALIDADES:
 * - Importa os estilos globais da aplicação.
 * - Obtém o elemento HTML onde o React será renderizado.
 * - Inicializa a aplicação utilizando ReactDOM.
 * - Renderiza o componente principal App dentro do elemento root.
 *
 * MANUTENÇÃO:
 * Alterações na inicialização do React, na renderização da aplicação
 * ou na importação dos estilos globais devem ser feitas neste arquivo.
 *
 * OBSERVAÇÃO:
 * Este arquivo não contém a lógica das funcionalidades do Meu GPS.
 * Sua responsabilidade é inicializar a aplicação.
 */

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
