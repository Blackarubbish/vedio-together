import type { RoomState } from './RoomState'
import { getCurrentTime } from './time'

export class RoomManager {
  private rooms = new Map<string, RoomState>()

  createRoom(videoUrl: string, ownerId: string): RoomState {
    const roomId = crypto.randomUUID()
    const now = Date.now()

    const room: RoomState = {
      roomId,
      videoUrl,
      status: 'paused',
      baseTime: 0,
      baseTimestamp: now,
      ownerId,
      members: new Set([ownerId]),
    }

    this.rooms.set(roomId, room)
    return room
  }

  getRoom(roomId: string): RoomState | undefined {
    return this.rooms.get(roomId)
  }

  joinRoom(roomId: string, userId: string): RoomState {
    const room = this.getRoomOrThrow(roomId)
    room.members.add(userId)
    return room
  }

  leaveRoom(roomId: string, userId: string) {
    const room = this.getRoom(roomId)
    if (!room) return

    room.members.delete(userId)

    if (room.members.size === 0) {
      this.rooms.delete(roomId)
    }
  }

  play(roomId: string) {
    const room = this.getRoomOrThrow(roomId)
    const now = Date.now()

    const currentTime = getCurrentTime(room, now)

    room.status = 'playing'
    room.baseTime = currentTime
    room.baseTimestamp = now

    return room
  }

  pause(roomId: string) {
    const room = this.getRoomOrThrow(roomId)
    const now = Date.now()

    room.baseTime = getCurrentTime(room, now)
    room.status = 'paused'

    return room
  }

  seek(roomId: string, time: number) {
    const room = this.getRoomOrThrow(roomId)

    room.baseTime = time
    room.baseTimestamp = Date.now()

    return room
  }

  private getRoomOrThrow(roomId: string): RoomState {
    const room = this.rooms.get(roomId)
    if (!room) {
      throw new Error(`Room ${roomId} not found`)
    }
    return room
  }
}
