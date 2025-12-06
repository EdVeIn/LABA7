import React, { useCallback, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { loginThunk, registerThunk } from './features/authSlice';

export function AuthForms() {
  const [mode, setMode] = useState('login');
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm({
    defaultValues: {
      login: '',
      password: '',
      confirmPassword: '',
      name: '',
      email: '',
      remember: false,
    },
  });

  const onSubmitLogin = useCallback(
    (data) => {
      dispatch(loginThunk({ login: data.login, password: data.password }))
        .unwrap()
        .then(() => {
          if (data.remember) {
            localStorage.setItem('auth.loginName', data.login);
          } else {
            localStorage.removeItem('auth.loginName');
          }
        })
        .catch((err) => {
          alert(err);
        });
    },
    [dispatch]
  );

  const onSubmitRegister = useCallback(
    (data) => {
      dispatch(
        registerThunk({
          login: data.login,
          password: data.password,
          name: data.name,
          email: data.email,
        })
      )
        .unwrap()
        .then(() => {
          reset();
          setMode('login');
        })
        .catch((err) => alert(err));
    },
    [dispatch, reset]
  );

  const onSubmit = mode === 'login' ? onSubmitLogin : onSubmitRegister;

  const password = watch('password');

  return (
    <div style={{ maxWidth: 400, margin: '40px auto', border: '1px solid #ccc', padding: 20, borderRadius: 8 }}>
      <div style={{ display: 'flex', marginBottom: 16, gap: 8 }}>
        <button
          type="button"
          onClick={() => setMode('login')}
          style={{ flex: 1, background: mode === 'login' ? '#1976d2' : '#eee', color: mode === 'login' ? '#fff' : '#000' }}
        >
          Вход
        </button>
        <button
          type="button"
          onClick={() => setMode('register')}
          style={{ flex: 1, background: mode === 'register' ? '#1976d2' : '#eee', color: mode === 'register' ? '#fff' : '#000' }}
        >
          Регистрация
        </button>
      </div>

      {auth.error && (
        <div style={{ color: 'red', marginBottom: 8 }}>{auth.error}</div>
      )}

      <form onSubmit={handleSubmit(onSubmit)}>
        <div style={{ marginBottom: 12 }}>
          <label>
            Логин:
            <input
              type="text"
              {...register('login', {
                required: 'Логин обязателен',
                minLength: { value: 3, message: 'Минимум 3 символа' },
              })}
            />
          </label>
          {errors.login && (
            <div style={{ color: 'red', fontSize: 12 }}>{errors.login.message}</div>
          )}
        </div>

        <div style={{ marginBottom: 12 }}>
          <label>
            Пароль:
            <input
              type="password"
              {...register('password', {
                required: 'Пароль обязателен',
                minLength: { value: 4, message: 'Минимум 4 символа' },
              })}
            />
          </label>
          {errors.password && (
            <div style={{ color: 'red', fontSize: 12 }}>{errors.password.message}</div>
          )}
        </div>

        {mode === 'register' && (
          <>
            <div style={{ marginBottom: 12 }}>
              <label>
                Подтверждение пароля:
                <input
                  type="password"
                  {...register('confirmPassword', {
                    required: 'Подтверждение пароля обязательно',
                    validate: (value) =>
                      value === password || 'Пароли не совпадают',
                  })}
                />
              </label>
              {errors.confirmPassword && (
                <div style={{ color: 'red', fontSize: 12 }}>
                  {errors.confirmPassword.message}
                </div>
              )}
            </div>

            <div style={{ marginBottom: 12 }}>
              <label>
                Имя:
                <input type="text" {...register('name')} />
              </label>
            </div>

            <div style={{ marginBottom: 12 }}>
              <label>
                Email:
                <input type="email" {...register('email')} />
              </label>
            </div>
          </>
        )}

        {mode === 'login' && (
          <div style={{ marginBottom: 12 }}>
            <label>
              <input type="checkbox" {...register('remember')} />
              Запомнить меня
            </label>
          </div>
        )}

        <button type="submit" disabled={auth.loading} style={{ marginTop: 8 }}>
          {auth.loading ? 'Загрузка...' : mode === 'login' ? 'Войти' : 'Зарегистрироваться'}
        </button>
      </form>
    </div>
  );
}