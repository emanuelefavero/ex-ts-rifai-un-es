import './Input.css';
import { cx } from '@/lib/utils';

type InputProps = React.ComponentProps<'input'>;

export const Input = ({
  type = 'text',
  className = '',
  ...props
}: InputProps) => (
  <input type={type} className={cx('input', className)} {...props} />
);
