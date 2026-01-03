import BaseBall from './model/BaseBall.js';
import InputView from './view/InputView.js';
import OutputView from './view/OutputView.js';

class App {
  baseBall;

  async play() {
    let restart = true;
    OutputView.openingPrint();

    while (restart) {
      this.baseBall = new BaseBall();

      while (true) {
        const numbers = await InputView.inputNumber();
        const result = this.baseBall.getResult(numbers.trim());
        OutputView.resultPrint(result);

        if (result.finish) {
          const answer = await InputView.inputRestartOrEnd();
          if (answer === '2') restart = false;
          break;
        }
      }
    }
  }
}

export default App;
