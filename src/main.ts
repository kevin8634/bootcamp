import './styles/tokens.css';
import './styles/deck.css';
import './styles/slides.css';
import { startDeck } from './deck/deck';
import { SLIDES } from './slides';
import { mountBgm } from './features/bgm/bgm';

startDeck({ slides: SLIDES });

mountBgm();
