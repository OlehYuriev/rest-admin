import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import { Avatar, InputAdornment } from '@mui/material';

import { GoogleIcon, TikTokIcon, FacebookIcon, InstagramIcon } from 'src/assets/icons';

import { Field } from 'src/components/hook-form';

// ----------------------------------------------------------------------

export function AboutSocialForm({ logo }: any) {
  const renderDetails = (
    <Card>
      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text
          name="social.facebook"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <FacebookIcon />
              </InputAdornment>
            ),
          }}
        />
        <Field.Text
          name="social.instagram"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <InstagramIcon />
              </InputAdornment>
            ),
          }}
        />
        <Field.Text
          name="social.google"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <GoogleIcon />
              </InputAdornment>
            ),
          }}
        />
        <Field.Text
          name="social.tiktok"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <TikTokIcon />
              </InputAdornment>
            ),
          }}
        />
        <Field.Text
          name="social.ourSite"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Avatar src={logo} sx={{ width: 20, height: 20 }} />
              </InputAdornment>
            ),
          }}
        />
      </Stack>
    </Card>
  );

  return (
    <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
      {renderDetails}
    </Stack>
  );
}
