import { ERROR_MESSAGE } from '../constants/messages.js';

const Validator = {
  isValidLength(numbers) {
    if (numbers.length !== 3) throw new Error(ERROR_MESSAGE.INVLAID_LENGTH);
  },
};

export default Validator;
