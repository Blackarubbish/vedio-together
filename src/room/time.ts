import type { RoomState } from './RoomState'

export function getCurrentTime(
  room: RoomState,
  now: number = Date.now()
): number {
  if (room.status === 'paused') {
    return room.baseTime
  }
  return room.baseTime + (now - room.baseTimestamp) / 1000
}
