import { Loader2Icon } from 'lucide-react';
import { cx } from '@/lib/utils';
import './Spinner.css';

const Icon = Loader2Icon;

type SpinnerProps = Omit<React.ComponentProps<typeof Icon>, 'role'>;

export const Spinner = ({ className = '', ...props }: SpinnerProps) => (
  <div className='spinner' role='status'>
    <Icon className={cx('loader', className)} aria-label='Loading' {...props} />
  </div>
);
