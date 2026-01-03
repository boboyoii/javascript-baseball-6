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
    const result = this.#calculate(numbers);

    if (result.strike === 3) result.finish = true;
    else result.finish = false;

    return result;
  }

  #validate(numbers) {
    Validator.isValidLength(numbers);
    Validator.isValidRange(numbers);
  }

  #calculate(numbers) {
    const result = { ball: 0, strike: 0 };
    [...numbers].map(Number).forEach((number, idx) => {
      if (!this.#numbers.includes(number)) return;
      if (number === this.#numbers[idx]) return (result.strike += 1);
      result.ball += 1;
    });
    return result;
  }
}

export default BaseBall;
