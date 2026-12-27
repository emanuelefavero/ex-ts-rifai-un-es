import { cx } from '@/lib/utils';
import './Card.css';

type CardProps = React.ComponentProps<'div'>;
type CardTitleProps = React.ComponentProps<'h2'>;
type CardImageProps = React.ComponentProps<'img'>;

export const Card = ({ className, ...props }: CardProps) => (
  <div {...props} className={cx('card', className)} />
);

const CardHeader = ({ className, ...props }: CardProps) => (
  <div {...props} className={cx('card-header', className)} />
);

const CardTitle = ({ className, ...props }: CardTitleProps) => (
  <h2
    {...props}
    className={cx('card-title text-xl font-semibold', className)}
  />
);

const CardContent = ({ className, ...props }: CardProps) => (
  <div {...props} className={cx('card-content', className)} />
);

const CardImage = ({ className, ...props }: CardImageProps) => (
  <img {...props} className={cx('card-image', className)} />
);

Card.Header = CardHeader;
Card.Title = CardTitle;
Card.Content = CardContent;
Card.Image = CardImage;
