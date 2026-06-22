import type { FileType } from 'src/hooks/use-remove-file';
import type { IAboutGeneralInfo } from 'src/types/about-general-info';

import { useFormContext } from 'react-hook-form';

import { Box } from '@mui/material';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';

import { useLanguageTabs } from 'src/hooks/use-language-tabs';

import { MAX_FILE_SIZE } from 'src/constants';
import { TRANSLATION_LANGUAGES } from 'src/constants/translations-languages';

import { Field } from 'src/components/hook-form';
import { UploadHelperText } from 'src/components/upload';
import { LanguagesTabs } from 'src/components/languages-tabs/languages-tabs.';

import { maxFiles } from './constant';

type Props = {
  handleRemoveAllFiles: () => void;
  handleRemoveFile: (inputFile: FileType) => void;
};
export function AboutGeneralForm({ handleRemoveAllFiles, handleRemoveFile }: Props) {
  const {
    getValues,
    formState: { errors },
  } = useFormContext<IAboutGeneralInfo>();

  const { language, setLanguage } = useLanguageTabs(errors);
  const images = getValues('images');

  const renderDetails = (
    <Card>
      <CardHeader
        title="Загальна інформація"
        subheader="Назва закладу, опис, фото та відео, логотип - усе що буде бачити користувач додатку"
        sx={{ mb: 3 }}
      />

      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Box sx={{ alignSelf: 'flex-start' }}>
          <Field.UploadAvatar
            name="logo"
            maxSize={MAX_FILE_SIZE}
            accept={{ 'image/png': [], 'image/jpeg': [], 'image/jpg': [] }}
            helperText={<UploadHelperText formats="*.jpeg, *.jpg, *.png" ratio="квадрат 1:1" />}
          />
        </Box>

        <LanguagesTabs name={language} setName={setLanguage} />

        {TRANSLATION_LANGUAGES.map(
          (tab) =>
            language.code === tab.code && (
              <Box key={tab.id} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <Field.Text
                  name={`translations.${tab.code}.name`}
                  label={`Назва закладу (${tab.language})`}
                />

                {TRANSLATION_LANGUAGES.map(
                  (otherTab) =>
                    otherTab.code !== tab.code &&
                    errors.translations?.[otherTab.code]?.name && (
                      <Typography color="error" variant="body2" key={otherTab.id}>
                        Поле для {otherTab.language} не заповнене.
                      </Typography>
                    )
                )}
                <Field.Text
                  name={`translations.${tab.code}.description`}
                  label={`Опис закладу (${tab.language})`}
                  multiline
                  maxRows={15}
                  minRows={3}
                />
                {TRANSLATION_LANGUAGES.map(
                  (otherTab) =>
                    otherTab.code !== tab.code &&
                    errors.translations?.[otherTab.code]?.description && (
                      <Typography color="error" variant="body2" key={otherTab.id}>
                        Поле для {otherTab.language} не заповнене.
                      </Typography>
                    )
                )}
              </Box>
            )
        )}

        <Stack spacing={1.5}>
          <Typography variant="subtitle2">Зображення в шапці закладу</Typography>
          <Field.Upload
            multiple
            thumbnail
            name="images"
            accept={{ 'image/png': [], 'image/jpeg': [], 'image/jpg': [] }}
            maxSize={MAX_FILE_SIZE}
            onRemove={handleRemoveFile}
            onRemoveAll={handleRemoveAllFiles}
            value={images.map((file) => ('image' in file ? file.image.l : file))}
            disabled={images.length >= maxFiles}
            helperText={
              <UploadHelperText formats="*.jpeg, *.jpg, *.png" ratio="горизонтальні 16:9" />
            }
          />
        </Stack>
      </Stack>
    </Card>
  );

  return (
    <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
      {renderDetails}
    </Stack>
  );
}
