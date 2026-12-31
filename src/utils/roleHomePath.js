const roleHomePaths = {
  passenger: '/',
  driver: '/driver',
  admin: '/admin',
}

export function getRoleHomePath(role) {
  return roleHomePaths[role] ?? '/sign-in'
}