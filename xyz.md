generator client {
  provider = "prisma-client"
  output   = "../generated/prisma"
}

datasource db {
  provider = "postgresql"
}

// ============================================================================
// USER MODEL - Main user profile
// ============================================================================
model User {
  id            String    @id @default(cuid())

  username     String    @unique @db.VarChar(50)

  ghusername    String    @unique @db.VarChar(39) // GitHub max username length

  password      String    

  description   String?   @db.VarChar(500)

  avatarurl     String?   @db.Text

  stageavatar   String?   @db.Text
  
  // JSON field for social links
  // Shape: { twitter?: string, linkedin?: string, github?: string, ... }
  socialLinks   Json?

  // Relations
  repos         Repo[]
  qrcodes       QrCode[]

  sessions      Session[]

  // Timestamps
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  @@index([username])
  @@index([ghusername])
}

// ============================================================================
// REPO MODEL - GitHub repositories synced from user account
// ============================================================================
model Repo {
  id            String    @id @default(cuid())
  
  // GitHub repo metadata
  name          String    @db.VarChar(255)

  description   String?   @db.Text

  htmlurl           String?   @db.Text // GitHub repository URL (html_url)

  language      String?   @db.VarChar(50) // Primary language (e.g., "TypeScript", "Python")

  stars         Int       @default(0) // stargazers_count from GitHub
  
  forks         Int       @default(0) // forks_count from GitHub
  
  // Foreign key to User
  userId        String
  user          User      @relation(fields: [userId], references: [id], onDelete: Cascade)

  // Timestamps
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  syncedAt      DateTime  @default(now()) // When this repo was last synced from GitHub

  @@index([userId])
  @@unique([userId, name]) // Prevent duplicate repos per user
}

// ============================================================================
// QRCODE MODEL - QR code images stored in cloud (Cloudinary/S3)
// ============================================================================
model QrCode {
  id            String    @id @default(cuid())
  imageUrl      String    @db.Text // URL to QR code image in cloud storage
  
  // Foreign key to User
  userId        String
  user          User      @relation(fields: [userId], references: [id], onDelete: Cascade)

  // Timestamps
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  @@index([userId])
}
model Session {
  id        String   @id
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  expiresAt DateTime
  createdAt DateTime @default(now())

  @@index([userId])
}