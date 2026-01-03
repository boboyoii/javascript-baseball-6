import { Console } from '@woowacourse/mission-utils';
import { PROGRESS_MESSAGE } from '../constants/messages.js';

const InputView = {
  async inputNumber() {
    return await Console.readLineAsync(PROGRESS_MESSAGE.INPUT_NUMBERS);
  },
  async inputRestartOrEnd() {
    const answer = await Console.readLineAsync(PROGRESS_MESSAGE.RESTART_OR_END);
    return answer;
  },
};

export default InputView;
