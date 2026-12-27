/** Joins classNames/removes falsy values: `cx('a', true && 'b') === 'a b'` */
export const cx = (...classes: (string | false | null | undefined)[]) =>
  classes.filter(Boolean).join(' ');

export const delay = (ms = 300) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));
