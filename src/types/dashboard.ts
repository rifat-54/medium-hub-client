export interface AdminDashboardStats {
  users: {
    total: number;
    active: number;
    suspended: number;
  };
  blogs: {
    total: number;
    published: number;
    draft: number;
    archived: number;
    rejected: number;
    banned: number;
  };
  engagement: {
    totalComments: number;
    totalLikes: number;
    totalBookmarks: number;
  };
  categories: {
    total: number;
  };
}

export interface UserDashboardStats {
  blogs: {
    total: number;
    published: number;
    draft: number;
    archived: number;
  };
  engagement: {
    totalLikes: number;
    totalCommentsReceived: number;
  };
  activity: {
    totalCommentsMade: number;
    totalBookmarks: number;
  };
}

export type DashboardStats =
  | AdminDashboardStats
  | UserDashboardStats;