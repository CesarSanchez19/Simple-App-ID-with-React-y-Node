const userAdapter = (rawUser) => ({
  id: rawUser.id ?? '',
  name: rawUser.name ?? '',
  firstName: rawUser.firstName ?? '',
  lastName: rawUser.lastName ?? '',
  email: rawUser.email ?? '',
  picture: rawUser.picture ?? null,
  locale: rawUser.locale ?? 'es',
  provider: rawUser.provider ?? '',
  emailVerified: rawUser.emailVerified ?? false,
  createdAt: rawUser.createdAt ?? null
})

export default userAdapter