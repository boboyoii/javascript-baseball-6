import NumbersBaseball from './model/NumbersBaseball.js';
import InputView from './view/InputView.js';
import OutputView from './view/OutputView.js';

class App {
  numbers;

  async play() {
    OutputView.openingPrint();
    this.numbers = new NumbersBaseball();
    const numbers = await InputView.inputNumber();
  }
}

export default App;
