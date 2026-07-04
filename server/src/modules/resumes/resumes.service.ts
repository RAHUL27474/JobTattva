export class ResumesService {
  async uploadResume(userId: string, file: any): Promise<any> {
    return { id: "resume-1", userId };
  }

  async getAllResumes(userId: string): Promise<any[]> {
    return [];
  }

  async getResumeById(id: string): Promise<any> {
    return null;
  }

  async deleteResume(id: string): Promise<boolean> {
    return true;
  }
}