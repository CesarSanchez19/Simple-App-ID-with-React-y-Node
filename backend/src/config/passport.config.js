import passport from 'passport'
import { WebAppStrategy } from 'ibmcloud-appid'

export const CALLBACK_URL = '/api/auth/callback'

export function initPassport() {
  passport.use(new WebAppStrategy({
    tenantId: process.env.APPID_TENANT_ID,
    clientId: process.env.APPID_CLIENT_ID,
    secret: process.env.APPID_SECRET,
    oauthServerUrl: process.env.APPID_OAUTH_SERVER_URL,
    redirectUri: process.env.APPID_REDIRECT_URI
  }))

  passport.serializeUser((user, cb) => cb(null, user))
  passport.deserializeUser((user, cb) => cb(null, user))
}
