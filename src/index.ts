import { UserForm } from './views/UserForm';
import { User } from './models/User';

const root = document.getElementById('root');

if (root) {
  const user = User.build({ id: 1, name: 'John Doe', age: 30 });
  const userForm = new UserForm(root, user);
  userForm.render();
}
