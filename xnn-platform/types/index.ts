// XNN Platform TypeScript Types
// Enterprise Global Media Platform

// ============================================
// USER & AUTHENTICATION
// ============================================

export interface User {
  id: string;
  organizationId?: string;
  email: string;
  emailVerified: boolean;
  firstName: string;
  lastName: string;
  displayName?: string;
  avatarUrl?: string;
  bio?: string;
  roleId: string;
  role?: Role;
  clearanceLevel: number;
  mfaEnabled: boolean;
  subscriptionTier: 'free' | 'premium' | 'enterprise';
  subscriptionExpiresAt?: Date;
  lastLoginAt?: Date;
  preferences: UserPreferences;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserPreferences {
  theme?: 'light' | 'dark' | 'system';
  language?: string;
  notifications?: NotificationPreferences;
  digestFrequency?: 'daily' | 'weekly' | 'never';
  interests?: string[];
}

export interface NotificationPreferences {
  breakingNews: boolean;
  dailyDigest: boolean;
  comments: boolean;
  replies: boolean;
  newsletter: boolean;
}

export interface Role {
  id: string;
  name: string;
  slug: string;
  description?: string;
  permissions: Permission[];
  level: number;
}

export type Permission = 
  | 'read:public'
  | 'read:premium'
  | 'read:intelligence'
  | 'comment'
  | 'save:articles'
  | 'create:article'
  | 'edit:own'
  | 'edit:any'
  | 'publish:article'
  | 'manage:comments'
  | 'manage:users'
  | 'manage:settings'
  | 'view:analytics'
  | '*';

export interface UserSession {
  id: string;
  userId: string;
  token: string;
  refreshToken?: string;
  ipAddress?: string;
  userAgent?: string;
  expiresAt: Date;
  createdAt: Date;
  lastUsedAt: Date;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
  expiresAt: Date;
}

// ============================================
// ORGANIZATION
// ============================================

export interface Organization {
  id: string;
  name: string;
  slug: string;
  tier: 'free' | 'premium' | 'enterprise' | 'government';
  settings: OrganizationSettings;
  isActive: boolean;
  createdAt: Date;
}

export interface OrganizationSettings {
  branding?: {
    logo?: string;
    primaryColor?: string;
    favicon?: string;
  };
  features?: {
    comments: boolean;
    newsletter: boolean;
    api: boolean;
  };
  limits?: {
    maxUsers: number;
    maxArticles: number;
    storageGB: number;
  };
}

// ============================================
// CONTENT - ARTICLES
// ============================================

export interface Article {
  id: string;
  organizationId?: string;
  title: string;
  slug: string;
  subtitle?: string;
  excerpt?: string;
  content: string;
  contentHtml?: string;
  featuredImage?: string;
  authorId: string;
  author?: User;
  editorId?: string;
  editor?: User;
  categoryId?: string;
  category?: Category;
  regionId?: string;
  region?: Region;
  tags?: Tag[];
  media?: ArticleMedia[];
  status: ArticleStatus;
  visibility: ArticleVisibility;
  priority: number;
  isBreaking: boolean;
  isFeatured: boolean;
  isPremium: boolean;
  wordCount?: number;
  readingTime?: number;
  viewCount: number;
  likeCount: number;
  commentCount: number;
  publishedAt?: Date;
  scheduledAt?: Date;
  expiresAt?: Date;
  seo?: SEOData;
  internalNotes?: string;
  revisionCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export type ArticleStatus = 'draft' | 'review' | 'approved' | 'scheduled' | 'published' | 'archived';
export type ArticleVisibility = 'public' | 'subscribers' | 'premium';

export interface SEOData {
  title?: string;
  description?: string;
  keywords?: string[];
  ogImage?: string;
  schemaType?: string;
}

export interface ArticleVersion {
  id: string;
  articleId: string;
  versionNumber: number;
  title?: string;
  content?: string;
  changedBy?: string;
  changeSummary?: string;
  createdAt: Date;
}

export interface ArticleMedia {
  id: string;
  articleId: string;
  type: 'image' | 'video' | 'audio' | 'document';
  url: string;
  thumbnailUrl?: string;
  caption?: string;
  altText?: string;
  credit?: string;
  fileSize?: number;
  mimeType?: string;
  sortOrder: number;
  isFeatured: boolean;
}

export interface CreateArticleData {
  title: string;
  subtitle?: string;
  content: string;
  categoryId?: string;
  regionId?: string;
  tagIds?: string[];
  featuredImage?: string;
  status?: ArticleStatus;
  visibility?: ArticleVisibility;
  scheduledAt?: Date;
  seo?: SEOData;
}

// ============================================
// CATEGORIES & TAGS
// ============================================

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  parentId?: string;
  color?: string;
  sortOrder: number;
  isActive: boolean;
}

export interface Region {
  id: string;
  name: string;
  slug: string;
  description?: string;
  parentId?: string;
  coordinates?: [number, number];
  isActive: boolean;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
  description?: string;
  usageCount: number;
}

// ============================================
// USER INTERACTIONS
// ============================================

export interface Comment {
  id: string;
  articleId: string;
  userId?: string;
  user?: User;
  parentId?: string;
  replies?: Comment[];
  content: string;
  isApproved: boolean;
  isHighlighted: boolean;
  likeCount: number;
  replyCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateCommentData {
  articleId: string;
  content: string;
  parentId?: string;
}

export interface SavedArticle {
  id: string;
  userId: string;
  articleId: string;
  article?: Article;
  folderName?: string;
  notes?: string;
  createdAt: Date;
}

export interface ArticleView {
  id: string;
  articleId: string;
  userId?: string;
  sessionId?: string;
  ipAddress?: string;
  userAgent?: string;
  referrer?: string;
  timeOnPage?: number;
  scrollDepth?: number;
  createdAt: Date;
}

// ============================================
// BROADCAST SYSTEM
// ============================================

export interface BroadcastProgram {
  id: string;
  title: string;
  description?: string;
  programType: 'live' | 'recorded' | 'special';
  scheduleDays?: number[];
  startTime?: string;
  durationMinutes?: number;
  isActive: boolean;
}

export interface BroadcastSchedule {
  id: string;
  programId: string;
  program?: BroadcastProgram;
  title?: string;
  description?: string;
  scheduledAt: Date;
  durationMinutes?: number;
  streamUrl?: string;
  thumbnailUrl?: string;
  isLive: boolean;
  isBreaking: boolean;
  anchors?: BroadcastAnchor[];
  guestInfo?: GuestInfo;
  status: 'scheduled' | 'live' | 'completed' | 'cancelled';
}

export interface BroadcastAnchor {
  id: string;
  userId?: string;
  name: string;
  bio?: string;
  photoUrl?: string;
  socialLinks?: SocialLinks;
  isActive: boolean;
}

export interface GuestInfo {
  name: string;
  title?: string;
  bio?: string;
  photoUrl?: string;
}

export interface SocialLinks {
  twitter?: string;
  linkedin?: string;
  instagram?: string;
}

export interface BroadcastVideo {
  id: string;
  scheduleId?: string;
  title: string;
  description?: string;
  videoUrl: string;
  thumbnailUrl?: string;
  durationSeconds?: number;
  viewCount: number;
  isArchived: boolean;
  publishedAt?: Date;
}

// ============================================
// INTELLIGENCE SYSTEM
// ============================================

export interface ClearanceLevel {
  id: string;
  name: string;
  level: number;
  description?: string;
  color?: string;
}

export interface ThreatLevel {
  id: string;
  regionId?: string;
  region?: Region;
  level: 1 | 2 | 3 | 4 | 5;
  title?: string;
  description?: string;
  indicators?: string[];
  assessedBy?: string;
  assessedAt: Date;
  expiresAt?: Date;
}

export interface IntelligenceReport {
  id: string;
  title: string;
  referenceNumber?: string;
  clearanceLevel: number;
  classification: string;
  summary?: string;
  content: string;
  authorId: string;
  author?: User;
  reviewerId?: string;
  reviewer?: User;
  regionIds?: string[];
  regions?: Region[];
  topicTags?: string[];
  sourceRefs?: string[];
  relatedReportIds?: string[];
  attachments?: Attachment[];
  isWatermarked: boolean;
  downloadRestricted: boolean;
  viewCount: number;
  downloadCount: number;
  status: 'draft' | 'review' | 'approved' | 'published' | 'archived';
  publishedAt?: Date;
  expiresAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Attachment {
  name: string;
  url: string;
  type: string;
  size: number;
}

export interface IntelligenceAccessLog {
  id: string;
  reportId: string;
  userId: string;
  user?: User;
  action: 'view' | 'download' | 'print';
  ipAddress?: string;
  userAgent?: string;
  createdAt: Date;
}

// ============================================
// GAME SYSTEM
// ============================================

export interface GameWord {
  id: string;
  word: string;
  difficulty: number;
  hint?: string;
  isActive: boolean;
  usedAt?: Date[];
}

export interface GameDailyWord {
  id: string;
  wordId: string;
  word?: GameWord;
  gameDate: Date;
}

export interface GameStats {
  id: string;
  userId?: string;
  sessionId?: string;
  dailyWordId?: string;
  guesses: number[];
  attempts: number;
  solved: boolean;
  solveTimeSeconds?: number;
  shared: boolean;
  playedAt: Date;
}

export interface GameUserStats {
  id: string;
  userId: string;
  gamesPlayed: number;
  gamesWon: number;
  currentStreak: number;
  maxStreak: number;
  guessDistribution: Record<string, number>;
  updatedAt: Date;
}

// ============================================
// NEWSLETTER
// ============================================

export interface NewsletterSubscriber {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  preferences?: NewsletterPreferences;
  isVerified: boolean;
  isActive: boolean;
  subscribedAt: Date;
  unsubscribedAt?: Date;
}

export interface NewsletterPreferences {
  dailyBriefing?: boolean;
  breakingAlerts?: boolean;
  weeklyDigest?: boolean;
  topicPreferences?: string[];
}

// ============================================
// AUDIT & LOGGING
// ============================================

export interface AuditLog {
  id: string;
  userId?: string;
  user?: User;
  organizationId?: string;
  action: string;
  entityType?: string;
  entityId?: string;
  oldValues?: Record<string, unknown>;
  newValues?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
  metadata?: Record<string, unknown>;
  createdAt: Date;
}

export interface SystemLog {
  id: string;
  level: 'debug' | 'info' | 'warn' | 'error' | 'fatal';
  message: string;
  context?: Record<string, unknown>;
  source?: string;
  createdAt: Date;
}

// ============================================
// BREAKING TICKER
// ============================================

export interface BreakingTicker {
  id: string;
  content: string;
  priority: number;
  linkUrl?: string;
  isActive: boolean;
  startsAt: Date;
  expiresAt?: Date;
  createdBy?: string;
  createdAt: Date;
}

// ============================================
// API RESPONSES
// ============================================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
  meta?: ResponseMeta;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, string[]>;
}

export interface ResponseMeta {
  page?: number;
  limit?: number;
  total?: number;
  totalPages?: number;
  hasMore?: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: ResponseMeta;
}

// ============================================
// DASHBOARD & ANALYTICS
// ============================================

export interface DashboardStats {
  totalArticles: number;
  totalUsers: number;
  totalViews: number;
  totalSubscribers: number;
  articlesThisWeek: number;
  usersThisWeek: number;
  viewsToday: number;
  subscribersThisWeek: number;
}

export interface ArticleAnalytics {
  id: string;
  title: string;
  slug: string;
  status: ArticleStatus;
  publishedAt?: Date;
  viewCount: number;
  commentCount: number;
  likeCount: number;
  uniqueViews: number;
  uniqueViewers: number;
  avgTimeOnPage?: number;
  authorName?: string;
}

// ============================================
-- FORM DATA TYPES
// ============================================

export interface ArticleFormData {
  title: string;
  subtitle?: string;
  content: string;
  categoryId?: string;
  regionId?: string;
  tags?: string[];
  featuredImage?: string;
  status: ArticleStatus;
  visibility: ArticleVisibility;
  scheduledAt?: string;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  internalNotes?: string;
}

export interface UserFormData {
  email: string;
  firstName: string;
  lastName: string;
  displayName?: string;
  roleId: string;
  clearanceLevel?: number;
  isActive: boolean;
}

export interface ProfileFormData {
  firstName: string;
  lastName: string;
  displayName?: string;
  bio?: string;
  avatarUrl?: string;
  preferences?: UserPreferences;
}
