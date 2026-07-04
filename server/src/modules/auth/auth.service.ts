export class AuthService {
  async validateCredentials(email: string, password: string): Promise<boolean> {
    return false;
  }

  async createUser(data: any): Promise<any> {
    return data;
  }
}