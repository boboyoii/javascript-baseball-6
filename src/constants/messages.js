export const PROGRESS_MESSAGE = Object.freeze({
  OPENING: '숫자 야구 게임을 시작합니다.',
  INPUT_NUMBERS: '숫자를 입력해주세요 : ',
  ENDING: '3개의 숫자를 모두 맞히셨습니다! 게임 종료',
  RESTART_OR_END: '게임을 새로 시작하려면 1, 종료하려면 2를 입력하세요.\n',
});

export const ERROR_MESSAGE = Object.freeze({
  INVLAID_LENGTH: '[ERROR] 숫자는 3개 입력해야 합니다.',
  INVALID_RANGE: '[ERROR] 1-9 범위 내 숫자여야 합니다.',
  INVALID_RESTART_OR_END: '[ERROR] 재시작은 1, 종료는 2 입니다.',
});
