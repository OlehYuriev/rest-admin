import { RHFTextField } from './rhf-text-field';
import { RHFPhoneInput } from './rhf-phone-input';
import { RHFRadioGroup } from './rhf-radio-group';
import { RHFAutocomplete } from './rhf-autocomplete';
import { RHFCountrySelect } from './rhf-country-select';
import { RHFSwitch, RHFMultiSwitch } from './rhf-switch';
import { RHFSelect, RHFMultiSelect } from './rhf-select';
import { RHFCheckbox, RHFMultiCheckbox } from './rhf-checkbox';
import { RHFUpload, RHFUploadBox, RHFUploadAvatar } from './rhf-upload';
import { RHFDatePicker, RHFMobileDateTimePicker } from './rhf-date-picker';
// ----------------------------------------------------------------------

export const Field = {
  Text: RHFTextField,
  Select: RHFSelect,
  MultiSelect: RHFMultiSelect,
  Autocomplete: RHFAutocomplete,
  UploadAvatar: RHFUploadAvatar,
  UploadBox: RHFUploadBox,
  Upload: RHFUpload,
  Switch: RHFSwitch,
  MultiSwitch: RHFMultiSwitch,
  RadioGroup: RHFRadioGroup,
  Phone: RHFPhoneInput,
  CountrySelect: RHFCountrySelect,
  Checkbox: RHFCheckbox,
  MultiCheckbox: RHFMultiCheckbox,
  DatePicker: RHFDatePicker,
  MobileDateTimePicker: RHFMobileDateTimePicker,
};
