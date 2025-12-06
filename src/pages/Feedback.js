import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { loadFeedbackThunk, addFeedbackThunk, deleteFeedbackThunk } from '../features/feedbackSlice';

export function Feedback() {
  const dispatch = useDispatch();
  const { list, loading } = useSelector((state) => state.feedback);
  const { user } = useSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      message: '',
      rating: 5,
    },
  });

  useEffect(() => {
    dispatch(loadFeedbackThunk());
  }, [dispatch]);

  useEffect(() => {
    // если пользователь залогинен, можно подставлять его имя
    if (user) {
      reset((prev) => ({ ...prev, name: user.name || user.login }));
    }
  }, [user, reset]);

  const onSubmit = (data) => {
    dispatch(
      addFeedbackThunk({
        userId: user?.id ?? null,
        name: data.name,
        message: data.message,
        rating: Number(data.rating),
      })
    )
      .unwrap()
      .then(() => {
        reset({ name: user?.name || user?.login || '', message: '', rating: 5 });
      })
      .catch(() => {});
  };

  const onDelete = (id) => {
    if (!window.confirm('Удалить отзыв?')) return;
    dispatch(deleteFeedbackThunk(id));
  };

  return (
    <div style={{ marginTop: 32 }}>
      <h2>Обратная связь</h2>
      <form onSubmit={handleSubmit(onSubmit)} style={{ marginBottom: 16 }}>
        <div style={{ marginBottom: 8 }}>
          <label>
            Имя:
            <input
              type="text"
              disabled
              {...register('name', {
                required: 'Имя обязательно',
                minLength: { value: 2, message: 'Минимум 2 символа' },
              })}
            />
          </label>
          {errors.name && (
            <div style={{ color: 'red', fontSize: 12 }}>{errors.name.message}</div>
          )}
        </div>

        <div style={{ marginBottom: 8 }}>
          <label>
            Сообщение:
            <textarea
              {...register('message', {
                required: 'Сообщение обязательно',
                minLength: { value: 5, message: 'Минимум 5 символов' },
              })}
            />
          </label>
          {errors.message && (
            <div style={{ color: 'red', fontSize: 12 }}>
              {errors.message.message}
            </div>
          )}
        </div>

        <div style={{ marginBottom: 8 }}>
          <label>
            Оценка:
            <select {...register('rating')}>
              <option value={5}>5</option>
              <option value={4}>4</option>
              <option value={3}>3</option>
              <option value={2}>2</option>
              <option value={1}>1</option>
            </select>
          </label>
        </div>

        <button type="submit">Отправить отзыв</button>
      </form>

      <h3>Список отзывов</h3>
      {loading && <div>Загрузка...</div>}
      {!loading && list.length === 0 && <div>Отзывов пока нет</div>}
      <ul>
        {list.map((item) => (
          <li key={item.id} style={{ marginBottom: 8, borderBottom: '1px solid #ccc', paddingBottom: 4 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div>
                <strong>{item.name}</strong> (оценка: {item.rating})
              </div>
              <button type="button" onClick={() => onDelete(item.id)}>
                Удалить
              </button>
            </div>
            <div>{item.message}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}