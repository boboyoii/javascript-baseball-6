import { Console } from '@woowacourse/mission-utils';
import { PROGRESS_MESSAGE } from '../constants/messages.js';

const OutputView = {
  openingPrint() {
    Console.print(PROGRESS_MESSAGE.OPENING);
  },
};

export default OutputView;
