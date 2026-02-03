// Mock User Store
const users = [];

const User = {
  findOne: async ({ username }) => users.find(u => u.username === username),
  save: async (user) => {
    const newUser = { ...user, _id: Date.now().toString() };
    users.push(newUser);
    return newUser;
  }
};

module.exports = User;
// In a real app, this would be:
// const mongoose = require('mongoose');
// const UserSchema = new mongoose.Schema({ ... });
// module.exports = mongoose.model('User', UserSchema);
