import { cx } from '@/lib/utils';
import './Button.css';

const buttonVariant = Object.freeze({
  primary: 'primary',
  danger: 'danger',
  warning: 'warning',
  ghost: 'ghost',
});

type ButtonProps = React.ComponentProps<'button'> & {
  variant?: keyof typeof buttonVariant;
};

export const Button = ({
  variant = buttonVariant.primary,
  type = 'button',
  className = '',
  ...props
}: ButtonProps) => (
  <button type={type} className={cx('button', variant, className)} {...props} />
);

Button.variant = buttonVariant;
