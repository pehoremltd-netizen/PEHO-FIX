'use client';

import { useState, useCallback } from 'react';

type ValidationRules<T> = Partial<Record<keyof T, (value: string) => string | null>>;

interface FormState<T> {
  values: T;
  errors: Partial<Record<keyof T, string>>;
  touched: Partial<Record<keyof T, boolean>>;
  submitting: boolean;
}

export function useForm<T extends Record<string, string>>(
  initialValues: T,
  validation?: ValidationRules<T>,
) {
  const [state, setState] = useState<FormState<T>>({
    values: initialValues,
    errors: {},
    touched: {},
    submitting: false,
  });

  const setValue = useCallback((field: keyof T, value: string) => {
    setState((prev) => {
      const values = { ...prev.values, [field]: value };
      const errors = { ...prev.errors };
      if (validation?.[field]) {
        const error = validation[field]!(value);
        if (error) errors[field] = error;
        else delete errors[field];
      }
      return { ...prev, values, errors, touched: { ...prev.touched, [field]: true } };
    });
  }, [validation]);

  const validate = useCallback(() => {
    const errors: Partial<Record<keyof T, string>> = {};
    let valid = true;
    if (validation) {
      for (const field of Object.keys(validation) as Array<keyof T>) {
        const rule = validation[field];
        if (rule) {
          const error = rule(state.values[field]);
          if (error) {
            errors[field] = error;
            valid = false;
          }
        }
      }
    }
    setState((prev) => ({ ...prev, errors }));
    return valid;
  }, [validation, state.values]);

  const setSubmitting = useCallback((submitting: boolean) => {
    setState((prev) => ({ ...prev, submitting }));
  }, []);

  const reset = useCallback(() => {
    setState({
      values: initialValues,
      errors: {},
      touched: {},
      submitting: false,
    });
  }, [initialValues]);

  return { ...state, setValue, validate, setSubmitting, reset };
}
