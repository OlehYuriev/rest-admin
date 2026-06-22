import type { IMenuCategoryItem } from 'src/types/menu-category';

import { useFormContext } from 'react-hook-form';

import { Box } from '@mui/material';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { useLanguageTabs } from 'src/hooks/use-language-tabs';

import { limitToNumericInput } from 'src/utils/format-number';

import { TRANSLATION_LANGUAGES } from 'src/constants/translations-languages';

import { Field } from 'src/components/hook-form';
import { LanguagesTabs } from 'src/components/languages-tabs/languages-tabs.';

// ----------------------------------------------------------------------

type Props = {
  currentData: IMenuCategoryItem | null | undefined;
  notCategory: boolean;
};
export function MenuCategoryNewEditForm({ currentData, notCategory }: Props) {
  const {
    formState: { errors },
  } = useFormContext<IMenuCategoryItem>();

  const { language, setLanguage } = useLanguageTabs(errors);

  const renderDetails = (
    <Stack spacing={3}>
      <LanguagesTabs name={language} setName={setLanguage} />

      {TRANSLATION_LANGUAGES.map(
        (tab) =>
          language.code === tab.code && (
            <Box key={tab.id} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <Field.Text
                name={`translations.${tab.code}.name`}
                label={`Назва категорії  (${tab.language})`}
                disabled={notCategory}
              />

              {TRANSLATION_LANGUAGES.map(
                (otherTab) =>
                  otherTab.code !== tab.code &&
                  errors.translations?.[otherTab.code]?.name && (
                    <Typography color="error" variant="body2" key={otherTab.id}>
                      Помилка в пол {otherTab.language}
                    </Typography>
                  )
              )}
            </Box>
          )
      )}
      {currentData?.id && (
        <Field.Text
          name="priority"
          label="Порядок сортування"
          onInput={(e) => limitToNumericInput(e, 3)}
          inputProps={{ max: 99, min: 0, step: 1 }}
          disabled={notCategory}
        />
      )}
    </Stack>
  );

  return <Stack spacing={{ xs: 3, md: 5 }}>{renderDetails}</Stack>;
}
