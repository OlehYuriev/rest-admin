import { Card } from '@mui/material';

export type Props = {
  children: React.ReactNode;
};

export function TableCard({ children }: Props) {
  return <Card sx={{ overflow: 'visible' }}>{children}</Card>;
}
