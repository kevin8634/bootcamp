import './styles/tokens.css';
import './styles/deck.css';
import './styles/slides.css';
import { startDeck } from './deck/deck';
import { SLIDES } from './slides';
import { mountBgm } from './features/bgm/bgm';
import { mountPreload } from './features/preload/preload';

startDeck({ slides: SLIDES });

mountBgm();
mountPreload(document.querySelector<HTMLElement>('.hud-btns'));
