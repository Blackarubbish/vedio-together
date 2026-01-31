export type RoomStatus = 'playing' | 'paused'

export interface RoomState {
  roomId: string
  videoUrl: string

  status: RoomStatus

  baseTime: number          // 秒
  baseTimestamp: number    // ms

  ownerId: string
  members: Set<string>
}
