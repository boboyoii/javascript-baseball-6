import { Console } from '@woowacourse/mission-utils';
import { PROGRESS_MESSAGE } from '../constants/messages.js';

const InputView = {
  async inputNumber() {
    return await Console.readLineAsync(PROGRESS_MESSAGE.INPUT_NUMBERS);
  },
};

export default InputView;
