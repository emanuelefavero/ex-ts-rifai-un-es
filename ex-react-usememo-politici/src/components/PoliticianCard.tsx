import { memo } from 'react';
import type { Politician } from '@/types';
import { Badge } from './ui/Badge';
import { Card } from './ui/Card';
import './PoliticianCard.css';

const FALLBACK_IMAGE = '/image-placeholder.svg';

type PoliticianCardProps = Pick<
  Politician,
  'name' | 'image' | 'position' | 'biography'
>;

export const PoliticianCard = memo(
  ({ name, image, position, biography }: PoliticianCardProps) => {
    console.log('Rendering card:', name);

    return (
      <Card className='politician-card'>
        <Card.Header className='header'>
          <Card.Image
            src={image || FALLBACK_IMAGE}
            alt={name}
            onError={({ currentTarget: image }) => {
              if (image.getAttribute('src') !== FALLBACK_IMAGE) {
                image.src = FALLBACK_IMAGE;
              }
            }}
          />
          <Card.Title>{name}</Card.Title>
        </Card.Header>
        <Card.Content className='content'>
          <p>
            <Badge>{position}</Badge>
          </p>
          <p>{biography}</p>
        </Card.Content>
      </Card>
    );
  },
);
