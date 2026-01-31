import { useState } from 'react';

export function useDecimalInput(initial = '0,00') {
  const [value, setValue] = useState(initial);

  function onChange(e) {
    const v = e.target.value;
    if (/^\d*(,\d{0,2})?$/.test(v)) {
      setValue(v);
    }
  }

  function onBlur() {
    if (value === '' || value === ',') {
      setValue('0,00');
      return;
    }

    if (!value.includes(',')) {
      setValue(value + ',00');
      return;
    }

    const [i, d] = value.split(',');
    setValue(`${i},${(d || '00').padEnd(2, '0')}`);
  }

  function reset() {
    setValue(initial);
  }

  return {inputProps: {
      value,
      onChange,
      onBlur,
    },
    reset };
}
