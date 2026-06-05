import { Router } from 'express'
import {
  loginController,
  callbackController,
  callbackSuccess,
  getMeController,
  logoutController
} from '../controllers/auth.controller.js'
import { isAuthenticated } from '../middlewares/auth.middleware.js'

const router = Router()

router.get('/login', loginController)
router.get('/callback', callbackController, callbackSuccess)
router.get('/me', getMeController)
router.get('/logout', isAuthenticated, logoutController)

export default router
