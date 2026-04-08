'use client'

import dynamic from 'next/dynamic'
import { useMemo } from 'react'
import 'swagger-ui-react/swagger-ui.css'

const SwaggerUI = dynamic(() => import('swagger-ui-react'), { ssr: false })

export default function SwaggerClient() {
  const spec = useMemo(
    () => ({
      openapi: '3.0.3',
      info: {
        title: 'Helene Vibe API',
        version: '1.0.0',
        description: 'Telegram, Calendar, PDF, NPS — серверные route handlers Next.js',
      },
      servers: [{ url: typeof window !== 'undefined' ? window.location.origin : '' }],
      paths: {
        '/api/telegram/send-message': {
          post: {
            summary: 'Отправка в Telegram',
            requestBody: {
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      type: { type: 'string' },
                      name: { type: 'string' },
                      contact: { type: 'string' },
                      message: { type: 'string' },
                    },
                  },
                },
              },
            },
          },
        },
        '/api/telegram/nps-survey': {
          post: { summary: 'NPS + Supabase', requestBody: { content: { 'application/json': { schema: { type: 'object' } } } } },
        },
        '/api/calendar/book': {
          post: { summary: 'Бронь (Google Calendar demo)', requestBody: { content: { 'application/json': { schema: { type: 'object' } } } } },
        },
        '/api/pdf/generate-quote': {
          post: { summary: 'PDF КП', requestBody: { content: { 'application/json': { schema: { type: 'object' } } } } },
        },
      },
    }),
    []
  )

  return <SwaggerUI spec={spec} docExpansion="list" />
}
