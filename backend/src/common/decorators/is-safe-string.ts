import {
  registerDecorator,
  ValidationOptions,
  ValidationArguments,
} from 'class-validator';

export function IsSafeString(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isSafeString',
      target: object.constructor,
      propertyName,
      options: validationOptions,
      validator: {
        validate(value: any) {
          if (typeof value !== 'string') return false;
          return !/['"\\=`|/*]/.test(value) && !/--/.test(value);
        },
        defaultMessage(args: ValidationArguments) {
          return `${args.property} contém caracteres inválidos.`;
        },
      },
    });
  };
}
