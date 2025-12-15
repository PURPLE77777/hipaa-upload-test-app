export enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER',
  READONLY = 'READONLY',
}

export const ROLE_PERMISSIONS = {
  [UserRole.ADMIN]: {
    canUpload: true,
    canDelete: true,
    canViewAll: true,
    canManageUsers: true,
  },
  [UserRole.USER]: {
    canUpload: true,
    canDelete: false,
    canViewAll: false,
    canManageUsers: false,
  },
  [UserRole.READONLY]: {
    canUpload: false,
    canDelete: false,
    canViewAll: false,
    canManageUsers: false,
  },
} as const

export type RolePermissions = typeof ROLE_PERMISSIONS[UserRole]

