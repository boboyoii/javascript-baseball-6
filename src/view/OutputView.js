import { Console } from '@woowacourse/mission-utils';
import { PROGRESS_MESSAGE } from '../constants/messages.js';

const OutputView = {
  openingPrint() {
    Console.print(PROGRESS_MESSAGE.OPENING);
  },
  resultPrint(result) {
    if (result.finish) {
      Console.print(PROGRESS_MESSAGE.ENDING);
      return;
    }

    if (result.ball === 0 && result.strike === 0) Console.print('낫싱');
    else if (result.ball === 0) Console.print(`${result.strike}스트라이크`);
    else if (result.strike === 0) Console.print(`${result.ball}볼`);
    else Console.print(`${result.ball}볼 ${result.strike}스트라이크`);
  },
};

export default OutputView;
