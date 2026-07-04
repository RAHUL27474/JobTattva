export class UsersService {
  async getProfile(userId: string): Promise<any> {
    return { id: userId, email: "user@example.com" };
  }

  async updateProfile(userId: string, data: any): Promise<any> {
    return { ...data, id: userId };
  }
}