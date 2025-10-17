import { authClient } from '~/auth-client'

export const User = () => {
  const session = authClient.useSession()

  return session.data ? (
    <div>
      <span className='mr-4'>Welcome, {session.data.user.email}</span>
      <button
        className='rounded bg-red-500 px-4 py-2 text-white'
        onClick={async () => {
          await authClient.signOut()
        }}
      >
        Logout
      </button>
    </div>
  ) : (
    <div>
      <a href='/login' className='rounded bg-blue-500 px-4 py-2 text-white'>
        Login
      </a>
      <a href='/sign-up' className='rounded bg-blue-500 px-4 py-2 text-white'>
        Sign up
      </a>
    </div>
  )
}
