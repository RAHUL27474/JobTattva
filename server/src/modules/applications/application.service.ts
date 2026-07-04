export class ApplicationService {
  async createApplication(data: any): Promise<any> {
    return data;
  }

  async getAllApplications(): Promise<any[]> {
    return [];
  }

  async getApplicationById(id: string): Promise<any> {
    return null;
  }

  async updateApplication(id: string, data: any): Promise<any> {
    return data;
  }

  async deleteApplication(id: string): Promise<boolean> {
    return true;
  }
}