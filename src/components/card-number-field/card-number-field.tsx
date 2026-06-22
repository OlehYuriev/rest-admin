import { useState, useEffect } from 'react';
import { useFormContext } from 'react-hook-form';

import { Field } from '../hook-form';

type Props = {
  name: string;
  label: string;
  shrink?: boolean;
};

export function CardNumberField({ name, label, shrink = undefined }: Props) {
  const { setValue, getValues, setError, clearErrors } = useFormContext();
  const [formattedValue, setFormattedValue] = useState('');

  // Функція для форматування номеру картки
  const formatCardNumber = (value: string) => {
    // Видаляємо всі символи, крім цифр і зірочок
    const cleaned = value.replace(/[^0-9*]/g, '');
    // Вставляємо пробіли кожні 4 символи
    return cleaned.replace(/(.{4})/g, '$1 ').trim();
  };

  // Отримуємо значення з форми під час монтування компонента
  useEffect(() => {
    const value = getValues(name); // Отримуємо поточне значення з форми
    setFormattedValue(formatCardNumber(value || '')); // Форматуємо його та зберігаємо в стані
  }, [getValues, name]);

  // Обробник змін у полі вводу
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = event.target.value.replace(/\s/g, ''); // Видаляємо пробіли для внутрішнього стану
    const formatted = formatCardNumber(rawValue); // Форматуємо значення
    setFormattedValue(formatted); // Оновлюємо відформатоване значення в стані

    if (rawValue.length !== 16) {
      setError(name, { type: 'manual', message: 'Картка повинна бути 16 цифр' });
    } else {
      clearErrors(name);
    }
    setValue(name, rawValue); // Оновлюємо значення у формі без пробілів
  };

  return (
    <Field.Text
      name={name}
      label={label}
      placeholder="XXXX XXXX XXXX XXXX"
      value={formattedValue}
      onChange={handleChange}
      InputLabelProps={{ shrink }}
      InputProps={{
        inputProps: {
          maxLength: 19,
        },
      }}
    />
  );
}
