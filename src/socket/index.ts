import http from 'http'
import { Server } from 'socket.io'
import { RoomManager } from '../room/RoomManager'
import { registerSocketHandlers } from './handlers'

export function initSocket(server: http.Server) {
  const io = new Server(server, {
    cors: { origin: '*' },
  })

  const roomManager = new RoomManager()

  io.on('connection', (socket) => {
    registerSocketHandlers(io, socket, roomManager)
  })
}
