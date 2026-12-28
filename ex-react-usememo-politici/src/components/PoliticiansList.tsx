import type { Politician } from '@/types';
import { PoliticianCard } from './PoliticianCard';
import './PoliticiansList.css';

type PoliticiansListProps = {
  politicians: Politician[];
};

export const PoliticiansList = ({ politicians }: PoliticiansListProps) =>
  politicians.length > 0 && (
    <ul className='politicians-list'>
      {politicians.map((politician) => (
        <li key={politician.id}>
          <PoliticianCard {...politician} />
        </li>
      ))}
    </ul>
  );
