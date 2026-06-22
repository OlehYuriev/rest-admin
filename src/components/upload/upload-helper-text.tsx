import Typography from '@mui/material/Typography';

import { fData } from 'src/utils/format-number';

import { MAX_FILE_SIZE } from 'src/constants';

type Props = {
  formats: string;
  ratio: string;
};
export function UploadHelperText({ formats, ratio }: Props) {
  return (
    <Typography
      variant="caption"
      sx={{
        mt: 3,
        mx: 'auto',
        display: 'block',
        textAlign: 'center',
        color: 'text.disabled',
      }}
    >
      Дозволено: {formats}
      <br /> Максимальний розмір зображення до {fData(MAX_FILE_SIZE)}
      <br /> Співвідношення сторін: {ratio}
    </Typography>
  );
}
