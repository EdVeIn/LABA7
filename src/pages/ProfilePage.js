import { useEffect, useState } from 'react';
import axios from 'axios';

function UserProfile() {
  const [user, setUser] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/api')
      .then(res => setUser(res.data))
      .catch(err => setError('Не удалось загрузить профиль'));
  }, []);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSaving(true);
    setError(null);
    axios.put('/api/me', user)
      .then(() => setIsSaving(false))
      .catch(() => {
        setIsSaving(false);
        setError('Не удалось сохранить изменения');
      });
  };

  if (error) return <div>{error}</div>;
  if (!user) return <div>Загрузка...</div>;

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Имя:</label>
        <input
          name="name"
          value={user.name || ''}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>E-mail:</label>
        <input
          name="email"
          type="email"
          value={user.email || ''}
          onChange={handleChange}
        />
      </div>
      <button type="submit" disabled={isSaving}>
        {isSaving ? 'Сохранение...' : 'Сохранить'}
      </button>
    </form>
  );
}

export default UserProfile;