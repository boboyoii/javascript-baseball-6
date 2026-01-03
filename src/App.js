import BaseBall from './model/BaseBall.js';
import InputView from './view/InputView.js';
import OutputView from './view/OutputView.js';

class App {
  baseBall;

  async play() {
    OutputView.openingPrint();
    this.baseBall = new BaseBall();
    const numbers = await InputView.inputNumber();

    const result = this.baseBall.getResult(numbers.trim());
    OutputView.resultPrint(result);
  }
}

export default App;
