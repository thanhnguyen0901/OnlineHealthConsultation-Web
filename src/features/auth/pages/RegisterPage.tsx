import React from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FormikInputText } from '@/components/form-controls/FormikInputText';
import { Button } from '@/components/common/Button';
import { InlineAlert } from '@/components/common/InlineAlert';
import { useAppDispatch, useAppSelector } from '@/state/hooks';
import { registerRequested, clearRegisterCompleted } from '@/features/auth/redux/auth.slice';
import {
  selectAuthLoading,
  selectAuthError,
  selectRegisterCompleted,
} from '@/features/auth/redux/auth.selectors';
import { useToast } from '@/hooks/useToast';
import { ROUTE_PATHS } from '@/constants/routePaths';

const registerSchema = Yup.object({
  firstName: Yup.string().required(),
  lastName: Yup.string().required(),
  email: Yup.string().email().required(),
  password: Yup.string().min(6).required(),
});

export const RegisterPage: React.FC = () => {
  const { t } = useTranslation(['auth', 'common']);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const loading = useAppSelector(selectAuthLoading);
  const authError = useAppSelector(selectAuthError);
  const registerCompleted = useAppSelector(selectRegisterCompleted);
  const { showError } = useToast();

  React.useEffect(() => {
    if (registerCompleted) {
      const timer = setTimeout(() => {
        dispatch(clearRegisterCompleted());
        navigate(ROUTE_PATHS.LOGIN);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [registerCompleted, dispatch, navigate]);

  React.useEffect(() => {
    if (authError) showError(authError);
  }, [authError, showError]);

  return (
    <div data-testid="register-page">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-900 dark:text-white">
        {t('common:register')}
      </h2>
      {registerCompleted && (
        <InlineAlert
          variant="success"
          title={t('common:success')}
          message={t('auth:registerSuccess')}
          className="mb-4"
        />
      )}
      {authError && (
        <div data-testid="auth-error-alert">
          <InlineAlert
            variant="error"
            title={t('common:error')}
            message={authError}
            className="mb-4"
          />
        </div>
      )}

      <Formik
        initialValues={{
          firstName: '',
          lastName: '',
          email: '',
          password: '',
        }}
        validationSchema={registerSchema}
        onSubmit={(values) => {
          dispatch(
            registerRequested({
              firstName: values.firstName,
              lastName: values.lastName,
              email: values.email,
              password: values.password,
              role: 'PATIENT',
            })
          );
          // Do NOT navigate here — wait for registerCompleted flag (see useEffect above).
        }}
      >
        {() => (
          <Form className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <FormikInputText
                name="firstName"
                label={t('common:firstName')}
                placeholder={t('auth:firstNamePlaceholder')}
                data-testid="register-first-name"
              />
              <FormikInputText
                name="lastName"
                label={t('common:lastName')}
                placeholder={t('auth:lastNamePlaceholder')}
                data-testid="register-last-name"
              />
            </div>
            <FormikInputText
              name="email"
              label={t('common:email')}
              type="email"
              placeholder={t('common:emailPlaceholder')}
              data-testid="email-input"
            />
            <FormikInputText
              name="password"
              label={t('common:password')}
              type="password"
              placeholder={t('common:passwordPlaceholder')}
              data-testid="password-input"
            />
            <div className="pt-2">
              <Button
                type="submit"
                className="w-full"
                loading={loading}
                disabled={loading}
                data-testid="register-submit-button"
              >
                {t('common:register')}
              </Button>
            </div>
          </Form>
        )}
      </Formik>

      <div className="mt-6 text-center">
        <span className="text-gray-600 dark:text-gray-400 text-sm">{t('auth:haveAccount')} </span>
        <Link
          to={ROUTE_PATHS.LOGIN}
          className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium text-sm hover:underline"
        >
          {t('common:login')}
        </Link>
      </div>
    </div>
  );
};
