import { ERROR_MESSAGE } from '../constants/messages.js';

const Validator = {
  isValidLength(numbers) {
    if (numbers.length !== 3) throw new Error(ERROR_MESSAGE.INVLAID_LENGTH);
  },
  isValidRange(numbers) {
    if ([...numbers].some((number) => !/^[1-9]$/.test(number)))
      throw new Error(ERROR_MESSAGE.INVALID_RANGE);
  },
};

export default Validator;
