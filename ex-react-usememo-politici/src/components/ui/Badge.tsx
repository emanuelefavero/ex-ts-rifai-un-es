import { cx } from '@/lib/utils';
import './Badge.css';

const badgeVariant = Object.freeze({
  default: 'default',
  warning: 'warning',
  danger: 'danger',
});

type BadgeProps = React.ComponentProps<'span'> & {
  variant?: keyof typeof badgeVariant;
};

export const Badge = ({
  variant = badgeVariant.default,
  className = '',
  ...props
}: BadgeProps) => (
  <span className={cx('badge', 'text-xs', variant, className)} {...props} />
);

Badge.variant = badgeVariant;
