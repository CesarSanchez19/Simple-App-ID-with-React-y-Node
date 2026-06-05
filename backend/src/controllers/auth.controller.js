import passport from 'passport'
import { WebAppStrategy } from 'ibmcloud-appid'

export const loginController = passport.authenticate(WebAppStrategy.STRATEGY_NAME, {
  forceLogin: false
})

export const callbackController = passport.authenticate(WebAppStrategy.STRATEGY_NAME, {
  failureRedirect: process.env.FRONTEND_URL + '/login?error=auth_failed'
})

export const callbackSuccess = (req, res) => {
  console.log('Auth exitosa, usuario:', req.user?.email || req.user?.sub)
  console.log('Session ID:', req.sessionID)
  console.log('isAuthenticated:', req.isAuthenticated())
  res.redirect(process.env.FRONTEND_URL + '/dashboard')
}

export const getMeController = (req, res) => {
  console.log('/me - isAuthenticated:', req.isAuthenticated())
  console.log('/me - sessionID:', req.sessionID)
  console.log('/me - user:', req.user?.email || 'ninguno')

  if (!req.isAuthenticated()) {
    return res.status(401).json({ authenticated: false, user: null })
  }

  const user = req.user
  res.json({
    authenticated: true,
    user: {
      id: user.sub,
      name: user.name || (user.given_name + ' ' + user.family_name).trim(),
      firstName: user.given_name || '',
      lastName: user.family_name || '',
      email: user.email || '',
      picture: user.picture || null,
      locale: user.locale || 'es',
      provider: user.identities?.[0]?.provider || 'cloud_directory',
      emailVerified: user.email_verified || false,
      createdAt: user.attributes?.createdAt || null,
      raw: user
    }
  })
}

export const logoutController = (req, res, next) => {
  const redirectUrl = process.env.FRONTEND_URL + '/login'
  WebAppStrategy.logout(req)
  req.logout((err) => {
    if (err) return next(err)
    req.session.destroy(() => {
      res.clearCookie('connect.sid')
      res.redirect(redirectUrl)
    })
  })
}