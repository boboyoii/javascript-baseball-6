import { Console } from '@woowacourse/mission-utils';
import { PROGRESS_MESSAGE } from '../constants/messages.js';
import Validator from '../utils/Validator.js';

const InputView = {
  async inputNumber() {
    return await Console.readLineAsync(PROGRESS_MESSAGE.INPUT_NUMBERS);
  },
  async inputRestartOrEnd() {
    const answer = await Console.readLineAsync(PROGRESS_MESSAGE.RESTART_OR_END);
    Validator.isValidRestartOrEnd(answer);
    return answer;
  },
};

export default InputView;
