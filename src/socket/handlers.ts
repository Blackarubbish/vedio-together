import { Server, Socket } from 'socket.io'
import { RoomManager } from '../room/RoomManager'

export function registerSocketHandlers(
  io: Server,
  socket: Socket,
  roomManager: RoomManager
) {
  const userId = socket.id

  socket.on('createRoom', () => {
    const room = roomManager.createRoom('', userId)
    socket.join(room.roomId)
    socket.emit('roomCreated', { roomId: room.roomId })
  })

  socket.on('joinRoom', ({ roomId }) => {
    const room = roomManager.joinRoom(roomId, userId)
    socket.join(roomId)

    socket.emit('syncState', {
      roomId,
      status: room.status,
      baseTime: room.baseTime,
      baseTimestamp: room.baseTimestamp,
    })
  })

  socket.on('play', ({ roomId }) => {
    const room = roomManager.play(roomId)

    io.to(roomId).emit('play', {
      baseTime: room.baseTime,
      baseTimestamp: room.baseTimestamp,
    })
  })

  socket.on('pause', ({ roomId }) => {
    const room = roomManager.pause(roomId)

    io.to(roomId).emit('pause', {
      baseTime: room.baseTime,
    })
  })

  socket.on('seek', ({ roomId, time }) => {
    const room = roomManager.seek(roomId, time)

    io.to(roomId).emit('seek', {
      baseTime: room.baseTime,
      baseTimestamp: room.baseTimestamp,
    })
  })

  socket.on('disconnect', () => {
    // 简化处理：遍历房间移除成员（MVP可接受）
  })
}
