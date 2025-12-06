import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { loadUserThunk, updateUserThunk, logout } from '../features/authSlice';
import Button from '@mui/material/Button';
import Container from "@mui/material/Container";

export function Profile() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      name: '',
      email: '',
      about: '',
    },
  });

  useEffect(() => {
    if (user?.id) {
      // подгружаем актуальный профиль
      dispatch(loadUserThunk(user.id))
        .unwrap()
        .then((u) => {
          reset({ name: u.name, email: u.email, about: u.about});
        })
        .catch(() => {});
    }
  }, [dispatch, user?.id, reset]);

  useEffect(() => {
    if (user) {
      reset({ name: user.name, email: user.email, about: user.about});
    }
  }, [user, reset]);

  const onSubmit = (data) => {
    if (!user) return;
    dispatch(updateUserThunk({ id: user.id, data }))
      .unwrap()
      .then(() => {
        alert('Профиль обновлён');
      })
      .catch((err) => alert(err));
  };

  if (!user) return null;

  return (
        <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'contents', textAlign: 'left', padding: 8, borderRadius: 4 }}>
          <Container style={{background: '#dbdbdbff', padding: 8, borderRadius: 4 }}>
            <div style={{ marginBottom: 4}} >
              <label>
                Имя:
                <input type="text" {...register('name')} />
              </label>
            </div>
            <div style={{ marginBottom: 4}}>
              <label>
                Email:
                <input type="email" {...register('email')} />
              </label>
            </div>
            <div style={{ marginBottom: 4 }} >
              <label>
                О себе:
                <textarea
                  {...register('about')}
                  rows={3}
                  style={{ display: 'block', width: '100%', resize: 'vertical' }}
                />
              </label>
            </div>
            <div style={{ display: 'flex', gap: 4, justifyContent: 'flex-end' }}>
              <Button type="submit">Сохранить</Button>
              <Button type="button" onClick={() => dispatch(logout())}>
                Выйти
              </Button>
            </div>
          </Container>
        </form>
  );
}