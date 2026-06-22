import Dialog from '@mui/material/Dialog';

type Props = {
  open: boolean;
  onClose: () => void;
  children?: React.ReactNode;
};

export function MenuPositionQuickChange({ open, onClose, children }: Props) {
  return (
    <Dialog
      fullWidth
      maxWidth={false}
      open={open}
      onClose={onClose}
      PaperProps={{ sx: { maxWidth: 720 } }}
    >
      {children}
    </Dialog>
  );
}
