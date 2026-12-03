import { User } from './models/User';
import { Collection } from './models/Collection';

async function main() {
  const collection = User.buildUserCollection();
  collection.on('change', () => {
    console.log(collection.models);
  });

  await collection.fetch();
}

main();
