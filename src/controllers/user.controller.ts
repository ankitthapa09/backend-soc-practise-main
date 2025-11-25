import { Request, Response } from 'express';
import { UserService } from '../services/user.service';

export const UserController = {
  
  getAll: (req: Request, res: Response) => {
    return res.json(UserService.getAllUsers());
  },

  getOne: (req: Request, res: Response) => {
    try {
      const user = UserService.getUserById(req.params.id);
      if (!user) return res.status(404).json({ error: 'User not found' });
      return res.json(user);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  },

  create: (req: Request, res: Response) => {
    try {
      const newUser = UserService.createUser(req.body);
      return res.status(201).json(newUser);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  },

  update: (req: Request, res: Response) => {
    try {
      const updated = UserService.updateUser(req.params.id, req.body);
      return res.json(updated);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  },

  delete: (req: Request, res: Response) => {
    try {
      UserService.deleteUser(req.params.id);
      return res.status(204).send();
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  }

};
