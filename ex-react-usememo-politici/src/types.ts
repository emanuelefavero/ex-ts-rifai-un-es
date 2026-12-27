export type AsyncState<T> =
  | { step: 'idle' }
  | { step: 'loading' }
  | { step: 'success'; data: T }
  | { step: 'error'; error: string };

export type Politician = {
  id: number;
  name: string;
  image: string;
  position: string;
  biography: string;
};

export type PoliticiansFilter = {
  search: string;
  position: string;
};
