import type { ImageMetadata } from 'astro';
import presentation from '../assets/galeria/apresentacao-do-elenco.jpg';
import celebration from '../assets/galeria/comemoracao-no-campo.jpg';
import cup from '../assets/galeria/copa-bola-de-prata.jpg';
import trophy from '../assets/galeria/elenco-com-trofeu.jpg';
import friendly from '../assets/galeria/elenco-no-amistoso.jpg';
import field from '../assets/galeria/jogo-no-campo.jpg';
import visit from '../assets/galeria/visita-ao-panico-futsal.jpg';

interface GalleryPhoto {
  id: string;
  title: string;
  alt: string;
  image: ImageMetadata;
  post: string;
  position?: string;
}

const posts = 'https://www.instagram.com/p/';
const festival = posts + 'DU7C5NJgCyV/';
const launch = posts + 'C6uUiu1PjUA/';

export const trophyPhoto: GalleryPhoto = {
  id: 'elenco-com-trofeu',
  title: 'Elenco com o troféu',
  alt: 'Jogadores do Donos da Capital posam ao redor de um troféu no gramado.',
  image: trophy,
  post: festival,
};

export const celebrationPhoto: GalleryPhoto = {
  id: 'comemoracao-no-campo',
  title: 'Comemoração no campo',
  alt: 'Dois jogadores de uniforme preto e vermelho comemoram de braços dados.',
  image: celebration,
  post: festival,
  position: '50% 35%',
};

export const cupPhoto: GalleryPhoto = {
  id: 'copa-bola-de-prata',
  title: 'Copa Bola de Prata',
  alt: 'Elenco do Donos da Capital reunido para uma foto na quadra coberta.',
  image: cup,
  post: posts + 'Dgk4LM9J2TU/',
};

export const gallery: GalleryPhoto[] = [
  trophyPhoto,
  celebrationPhoto,
  cupPhoto,
  {
    id: 'visita-ao-panico-futsal',
    title: 'Visita ao Pânico Futsal',
    alt: 'Jogadores reunidos sobre a linha central de uma quadra de madeira.',
    image: visit,
    post: posts + 'DgnBRTdyr1G/',
  },
  {
    id: 'apresentacao-do-elenco',
    title: 'Apresentação do elenco',
    alt: 'Atletas do Donos da Capital posam em duas filas à frente do gol.',
    image: presentation,
    post: launch,
  },
  {
    id: 'jogo-no-campo',
    title: 'Jogo no campo',
    alt: 'Jogadores conversam durante um jogo noturno em um campo de grama sintética.',
    image: field,
    post: launch,
    position: '50% 40%',
  },
  {
    id: 'elenco-no-amistoso',
    title: 'Elenco no amistoso',
    alt: 'Jogadores posam com a bola no gramado em uma foto com moldura do clube.',
    image: friendly,
    post: posts + 'C8lCWjjRu7O/',
  },
];
