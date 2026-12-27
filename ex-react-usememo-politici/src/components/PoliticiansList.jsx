import { PoliticianCard } from './PoliticianCard';
import './PoliticiansList.css';

export const PoliticiansList = ({ politicians }) =>
  politicians.length > 0 && (
    <ul className='politicians-list'>
      {politicians.map((politician) => (
        <li key={politician.id}>
          <PoliticianCard {...politician} />
        </li>
      ))}
    </ul>
  );
