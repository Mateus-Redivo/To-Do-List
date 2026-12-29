import cors from 'cors'

export const corsConfig = cors({
  origin: [
    'http://localhost:3000', // web no Docker
    'http://localhost:5173', // web em desenvolvimento (Vite)
    'http://localhost:8081', // Expo no navegador
  ],
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
})
