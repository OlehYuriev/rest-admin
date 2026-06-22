import { Scrollbar } from './scrollbar';

export type Props = {
  dense: boolean;
  children: React.ReactNode;
};

export function ScrollbarWithTransform({ children, dense }: Props) {
  return <Scrollbar sx={{ mt: dense ? '-38px' : '-58px' }}> {children}</Scrollbar>;
}
