import { Random } from '@woowacourse/mission-utils';

class NumbersBaseball {
  #numbers;

  constructor() {
    this.#numbers = [];
    while (this.#numbers.length < 3) {
      const number = MissionUtils.Random.pickNumberInRange(1, 9);
      if (!this.#numbers.includes(number)) {
        this.#numbers.push(number);
      }
    }
  }
}

export default NumbersBaseball;
