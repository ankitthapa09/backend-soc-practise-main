import { UserRepository } from '../repositories/user.repository';
import { CreateUserDto, UpdateUserDto } from '../dtos/user.dto';

export const UserService = {
  getAllUsers: () => UserRepository.findAll(),

  getUserById: (id: string) => UserRepository.findById(id),

  createUser: (data: CreateUserDto) => {
    if (!data.id || !data.username || !data.email || !data.name) {
      throw new Error("Required fields missing");
    }

    if (UserRepository.findById(data.id)) {
      throw new Error("User ID already exists");
    }

    if (UserRepository.findByEmail(data.email)) {
      throw new Error("Email already exists");
    }

    if (UserRepository.findByUsername(data.username)) {
      throw new Error("Username already exists");
    }

    return UserRepository.create({
      id: data.id,
      username: data.username,
      email: data.email,
      name: data.name,
      age: data.age ?? null
    });
  },

  updateUser: (id: string, data: UpdateUserDto) => {
    const existing = UserRepository.findById(id);
    if (!existing) throw new Error("User not found");

    if (!data.username || !data.email || !data.name) {
      throw new Error("Required fields missing");
    }

    const emailExists = UserRepository.findByEmail(data.email);
    if (emailExists && emailExists.id !== id) {
      throw new Error("Email already exists");
    }

    const usernameExists = UserRepository.findByUsername(data.username);
    if (usernameExists && usernameExists.id !== id) {
      throw new Error("Username already exists");
    }

    return UserRepository.update(id, data);
  },

  deleteUser: (id: string) => {
    const existing = UserRepository.findById(id);
    if (!existing) throw new Error("User not found");

    UserRepository.delete(id);
  }
};
