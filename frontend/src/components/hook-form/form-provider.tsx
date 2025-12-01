import type { FieldValues, UseFormReturn, SubmitHandler } from 'react-hook-form';

import { FormProvider as RHFForm } from 'react-hook-form';

interface FormProps<T extends FieldValues> {
  children: React.ReactNode;
  onSubmit: SubmitHandler<T>;
  methods: UseFormReturn<T>;
}

export function Form<T extends FieldValues>({ children, onSubmit, methods }: FormProps<T>) {
  return (
    <RHFForm {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} autoComplete="off">
        {children}
      </form>
    </RHFForm>
  );
}
