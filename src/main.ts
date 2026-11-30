import './styles/tokens.css';
import './styles/deck.css';
import './styles/slides.css';
import { startDeck } from './deck/deck';
import { SLIDES } from './slides';

startDeck({ slides: SLIDES });
