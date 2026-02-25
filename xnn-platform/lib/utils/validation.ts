// Validation schemas using Zod
import { z } from 'zod';

// ============================================
// USER VALIDATION
// ============================================

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
  rememberMe: z.boolean().optional(),
});

export const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[!@#$%^&*]/, 'Password must contain at least one special character'),
  confirmPassword: z.string(),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  agreeToTerms: z.boolean().refine(val => val === true, {
    message: 'You must agree to the terms and conditions',
  }),
}).refine(data => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

export const forgotPasswordSchema = z.object({
  email: z.string().email('Invalid email address'),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(1, 'Token is required'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[!@#$%^&*]/, 'Password must contain at least one special character'),
  confirmPassword: z.string(),
}).refine(data => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

export const updateProfileSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  displayName: z.string().optional(),
  bio: z.string().max(500, 'Bio must be less than 500 characters').optional(),
  avatarUrl: z.string().url().optional().or(z.literal('')),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[!@#$%^&*]/, 'Password must contain at least one special character'),
  confirmPassword: z.string(),
}).refine(data => data.newPassword === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

// ============================================
// ARTICLE VALIDATION
// ============================================

export const createArticleSchema = z.object({
  title: z.string().min(1, 'Title is required').max(500, 'Title must be less than 500 characters'),
  subtitle: z.string().max(500, 'Subtitle must be less than 500 characters').optional(),
  content: z.string().min(1, 'Content is required'),
  categoryId: z.string().uuid('Invalid category').optional(),
  regionId: z.string().uuid('Invalid region').optional(),
  tags: z.array(z.string()).optional(),
  featuredImage: z.string().url().optional().or(z.literal('')),
  status: z.enum(['draft', 'review', 'approved', 'scheduled', 'published']),
  visibility: z.enum(['public', 'subscribers', 'premium']),
  scheduledAt: z.string().datetime().optional(),
  seoTitle: z.string().max(70, 'SEO title must be less than 70 characters').optional(),
  seoDescription: z.string().max(160, 'SEO description must be less than 160 characters').optional(),
  seoKeywords: z.string().optional(),
  internalNotes: z.string().optional(),
});

export const updateArticleSchema = createArticleSchema.partial();

export const articleQuerySchema = z.object({
  page: z.string().transform(Number).default('1'),
  limit: z.string().transform(Number).default('20'),
  status: z.enum(['draft', 'review', 'approved', 'scheduled', 'published', 'archived']).optional(),
  category: z.string().optional(),
  region: z.string().optional(),
  author: z.string().optional(),
  search: z.string().optional(),
  sortBy: z.enum(['createdAt', 'publishedAt', 'viewCount', 'title']).default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
  featured: z.string().transform(val => val === 'true').optional(),
  breaking: z.string().transform(val => val === 'true').optional(),
});

// ============================================
// COMMENT VALIDATION
// ============================================

export const createCommentSchema = z.object({
  articleId: z.string().uuid('Invalid article ID'),
  content: z.string().min(1, 'Comment is required').max(2000, 'Comment must be less than 2000 characters'),
  parentId: z.string().uuid('Invalid parent ID').optional(),
});

export const updateCommentSchema = z.object({
  content: z.string().min(1, 'Comment is required').max(2000, 'Comment must be less than 2000 characters'),
});

export const moderateCommentSchema = z.object({
  isApproved: z.boolean(),
  reason: z.string().optional(),
});

// ============================================
// USER MANAGEMENT VALIDATION
// ============================================

export const createUserSchema = z.object({
  email: z.string().email('Invalid email address'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  roleId: z.string().uuid('Invalid role'),
  clearanceLevel: z.number().min(0).max(4).default(0),
  isActive: z.boolean().default(true),
});

export const updateUserSchema = createUserSchema.partial().omit({ email: true });

// ============================================
// BROADCAST VALIDATION
// ============================================

export const createBroadcastSchema = z.object({
  programId: z.string().uuid('Invalid program'),
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  scheduledAt: z.string().datetime(),
  durationMinutes: z.number().min(1).optional(),
  streamUrl: z.string().url().optional(),
  thumbnailUrl: z.string().url().optional(),
  isBreaking: z.boolean().default(false),
  anchorIds: z.array(z.string().uuid()).optional(),
});

// ============================================
// INTELLIGENCE VALIDATION
// ============================================

export const createIntelReportSchema = z.object({
  title: z.string().min(1, 'Title is required').max(500),
  clearanceLevel: z.number().min(0).max(4),
  classification: z.string().min(1, 'Classification is required'),
  summary: z.string().optional(),
  content: z.string().min(1, 'Content is required'),
  regionIds: z.array(z.string().uuid()).optional(),
  topicTags: z.array(z.string()).optional(),
  sourceRefs: z.array(z.string()).optional(),
  isWatermarked: z.boolean().default(true),
  downloadRestricted: z.boolean().default(false),
  expiresAt: z.string().datetime().optional(),
});

// ============================================
// GAME VALIDATION
// ============================================

export const gameGuessSchema = z.object({
  guess: z.string().length(5, 'Guess must be 5 letters').regex(/^[A-Z]+$/, 'Only uppercase letters allowed'),
});

export const createGameWordSchema = z.object({
  word: z.string().length(5, 'Word must be 5 letters').regex(/^[A-Z]+$/, 'Only uppercase letters allowed'),
  difficulty: z.number().min(1).max(3).default(1),
  hint: z.string().optional(),
});

// ============================================
// NEWSLETTER VALIDATION
// ============================================

export const newsletterSubscribeSchema = z.object({
  email: z.string().email('Invalid email address'),
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  preferences: z.object({
    dailyBriefing: z.boolean().optional(),
    breakingAlerts: z.boolean().optional(),
    weeklyDigest: z.boolean().optional(),
  }).optional(),
});

// ============================================
// BREAKING TICKER VALIDATION
// ============================================

export const createBreakingTickerSchema = z.object({
  content: z.string().min(1, 'Content is required').max(500),
  priority: z.number().min(0).max(10).default(0),
  linkUrl: z.string().url().optional().or(z.literal('')),
  expiresAt: z.string().datetime().optional(),
});

// ============================================
// API RESPONSE HELPERS
// ============================================

export function createSuccessResponse<T>(data: T, meta?: any) {
  return {
    success: true,
    data,
    meta,
  };
}

export function createErrorResponse(code: string, message: string, details?: any) {
  return {
    success: false,
    error: {
      code,
      message,
      details,
    },
  };
}

// Type exports
export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type CreateArticleInput = z.infer<typeof createArticleSchema>;
export type UpdateArticleInput = z.infer<typeof updateArticleSchema>;
export type CreateCommentInput = z.infer<typeof createCommentSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
