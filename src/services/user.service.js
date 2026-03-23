import * as userRepo from "../repositories/user.repository.js";

export const getUsers = async () => {
  return userRepo.findAll();
};