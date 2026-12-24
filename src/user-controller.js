const Users = require("./user-model");

const getUsers = async (req, res) => {
  let users;
  if (req.params.id) {
    return await Users.findById(req.params.id);
  } else {
    users = await Users.find();
  }
  res.send(users);
};

const createUser = async (req, res) => {
  const user = await Users.create(req.body);
  res.send(user);
};

module.exports = {
  getUsers,
  createUser,
};
