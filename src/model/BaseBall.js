import { Random } from '@woowacourse/mission-utils';
import Validator from '../utils/Validator.js';

class BaseBall {
  #numbers;

  constructor() {
    this.#numbers = [];
    while (this.#numbers.length < 3) {
      const number = Random.pickNumberInRange(1, 9);
      if (!this.#numbers.includes(number)) {
        this.#numbers.push(number);
      }
    }
  }

  getResult(numbers) {
    this.#validate(numbers);
  }

  #validate(numbers) {
    Validator.isValidLength(numbers);
    Validator.isValidRange(numbers);
  }
}

export default BaseBall;
