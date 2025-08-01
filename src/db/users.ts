import bcrypt from "bcryptjs";

export interface IUser {
  id: number;
  name: string;
  password: string;
  role: string;
}

const users: IUser[] = [];

export const createUser = (username: string, password: string): IUser => {
  const hashedPassword = bcrypt.hashSync(password, 8);

  const newUser: IUser = {
    id: users.length + 1,
    name: username,
    password: hashedPassword,
    role: username === "Stanislav" ? "ADMIN" : "USER",
  };

  users.push(newUser);

  return newUser;
};

export const findUser = (username: string): IUser | undefined => {
  return users.find((user) => user.name === username);
};

export const getUsers = () => {
    return users
}