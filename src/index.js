import express from 'express';

const app = express();

const PORT = process.env.PORT || 3000;

const users = [
  { id: 1, name: 'Neeraj', displayName: 'Neeraj' },
  { id: 2, name: 'karuna', displayName: 'Karuna' },
];

app.get('/', (req, res) => {
  console.log('req', req);
  res.status(400).send({ msg: 'Hello world!' });
});

app.get('/api/users', (req, res) => {
  console.log('req', req);
  res.status(200).send(users);
});

app.get('/api/users/:userId', (req, res) => {
  let userId = req.params.userId;
  if (!userId || isNaN(userId)) {
    return res.status(400).send({ message: 'Bad request' });
  }

  let user = users.find((user) => user.id == userId);
  if (!user) {
    return res.status(404).send({ message: 'Cannot find a user by that User Id' });
  }

  return res.status(200).send(user);
});

app.listen(PORT, () => {
  console.log(`Running on Port: http://localhost:${PORT}`);
});
