import type { User } from '../api/schemas/user'

export interface ConditionInfo {
  text: string
  current: number
  target: number
}

export function describeCondition(
  conditionType: string,
  conditionValue: number,
  me: User,
  collectedCount: number,
): ConditionInfo {
  switch (conditionType) {
    case 'total_diary_count':
      return { text: `일기 ${conditionValue}편 작성`, current: me.total_diary_count, target: conditionValue }
    case 'current_streak':
      return { text: `${conditionValue}일 연속 작성`, current: me.current_streak, target: conditionValue }
    case 'longest_streak':
      return { text: `최장 연속 ${conditionValue}일`, current: me.longest_streak, target: conditionValue }
    case 'creatures_collected':
      return { text: `생명체 ${conditionValue}종 수집`, current: collectedCount, target: conditionValue }
    default:
      return { text: '특수 조건', current: 0, target: conditionValue }
  }
}
