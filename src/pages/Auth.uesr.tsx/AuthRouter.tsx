import { useRoutes } from 'react-router-dom'
import { Welcome } from './Welcome'
import { LoginSelection } from './LoginSelection'
import { LoginFormEmail } from './LoginFormEmail'
import { LoginFromPhone } from './LoginFromPhone'
import { PhoneVerify } from './PhoneVerify'
import { RegisterForm } from './RegisterForm'
import { RegisterSucces } from './RegisterSucces'
import ForgotPasswordEmail from './ForgotPasswordEmail'
import { CheckMail } from './CheckMail'


export const AuthRouter = () => {
    const router = useRoutes([
        {path:'/', Component: Welcome, children: [
          {path:'', Component: LoginSelection},
          {path:'welcome', Component: LoginSelection},
          {path:'login/email', Component: LoginFormEmail},
          {path:'login/phone', Component: LoginFromPhone},
          {path:'login/verify', Component: PhoneVerify},
          {path:'Register', Component: RegisterForm},
          {path:'Register/success', Component: RegisterSucces},
          {path:'forgot-password', Component: ForgotPasswordEmail},
          {path:'forgot-password/check-mail', Component: CheckMail},
        ]}
        
    ])
  return router
}
