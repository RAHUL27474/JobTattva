export class DashboardService {
  async getStats(): Promise<any> {
    return { totalApplications: 0, interviews: 0, offers: 0 };
  }

  async getOverview(): Promise<any> {
    return { recentApplications: [], upcomingInterviews: [] };
  }
}