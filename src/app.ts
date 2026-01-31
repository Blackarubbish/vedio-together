import express from 'express'
import http from 'http'
import { initSocket } from './socket'

export function createApp() {
  const app = express()
  const server = http.createServer(app)

  initSocket(server)

  return { app, server }
}
