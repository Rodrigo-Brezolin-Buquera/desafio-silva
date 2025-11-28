import {
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint({ name: 'IsOrder', async: false })
export class OrderValidator implements ValidatorConstraintInterface {
  validate(order?: string) {
    const validOrders = ['ASC', 'DESC'];
    const orderIsValid = order?.split(',') || [];
    return orderIsValid.every((item) => {
      const [column, direction] = item.split(':');
      return validOrders.includes(direction.toUpperCase());
    });
  }

  defaultMessage(validationArguments?: ValidationArguments): string {
    return `Order is invalid`;
  }
}

import { registerDecorator, ValidationOptions } from 'class-validator';

export function IsOrder(validationOptions?: ValidationOptions) {
  return function (object: any, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [],
      validator: OrderValidator,
    });
  };
}
