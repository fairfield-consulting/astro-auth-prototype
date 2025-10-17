import { auth } from '~/auth'
import { defineMiddleware } from 'astro:middleware'

export const onRequest = defineMiddleware(async (context, next) => {
  const authData = await auth.api.getSession({
    headers: context.request.headers,
  })

  if (authData) {
    context.locals.session = authData.session
    context.locals.user = authData.user
  }

  return next()
})
