import { createFormHook } from "@tanstack/react-form";

import { fieldContext, formContext } from "./context";
import {
  FieldAutocomplete,
  FieldCard,
  FieldCheckbox,
  FieldCheckboxGroup,
  FieldCombobox,
  FieldInput,
  FieldRadioGroup,
  FieldRoot,
  FieldSelect,
  FieldSlider,
  FieldSwitch,
} from "./fields";
import { FormRoot, FormSubmit } from "./form";

export const { useAppForm, withForm, withFieldGroup } = createFormHook({
  formComponents: { Root: FormRoot, Submit: FormSubmit },

  fieldComponents: {
    Root: FieldRoot,
    Card: FieldCard,
    Input: FieldInput,
    Combobox: FieldCombobox,
    Autocomplete: FieldAutocomplete,
    Select: FieldSelect,
    Slider: FieldSlider,
    RadioGroup: FieldRadioGroup,
    Switch: FieldSwitch,
    CheckboxGroup: FieldCheckboxGroup,
    Checkbox: FieldCheckbox,
  },

  fieldContext,
  formContext,
});
