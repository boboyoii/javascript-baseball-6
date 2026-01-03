import { ERROR_MESSAGE } from '../constants/messages.js';

const Validator = {
  isValidLength(numbers) {
    if (numbers.length !== 3) throw new Error(ERROR_MESSAGE.INVLAID_LENGTH);
  },
  isValidRange(numbers) {
    if ([...numbers].some((number) => !/^[1-9]$/.test(number)))
      throw new Error(ERROR_MESSAGE.INVALID_RANGE);
  },
  isValidRestartOrEnd(answer) {
    if (!/[12]/.test(answer))
      throw new Error(ERROR_MESSAGE.INVALID_RESTART_OR_END);
  },
};

export default Validator;
