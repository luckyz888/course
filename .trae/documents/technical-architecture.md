## 1. Architecture Design

```mermaid
flowchart TD
    Frontend["Frontend (React)"] --> Backend["Backend (Supabase)"]
    Backend --> Database["Database (PostgreSQL)"]
    Backend --> Auth["Authentication"]
    Backend --> Storage["Storage"]
    Frontend --> External["External Services"]
    External --> CodeExecution["Code Execution Service"]
```

## 2. Technology Description
- Frontend: React@18 + TypeScript + Tailwind CSS@3 + Vite
- Initialization Tool: vite-init
- Backend: Supabase (Authentication, Database, Storage)
- Database: Supabase (PostgreSQL)
- External Services: 
  - Code execution service for Python code (e.g., PythonAnywhere or custom serverless function)

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Home page |
| /courses | Courses listing page |
| /courses/:id | Course details page |
| /practice | Practice exercises page |
| /practice/:id | Specific practice exercise |
| /assessment | Assessment page |
| /assessment/:id | Specific assessment |
| /profile | User profile page |
| /login | Login page |
| /register | Registration page |

## 4. API Definitions

### 4.1 Authentication API
- **Login**: POST /auth/login - Email and password authentication
- **Register**: POST /auth/register - Create new user account
- **Logout**: POST /auth/logout - End user session
- **Reset Password**: POST /auth/reset-password - Send password reset email

### 4.2 Course API
- **Get Courses**: GET /api/courses - Retrieve list of courses
- **Get Course Details**: GET /api/courses/:id - Retrieve course details
- **Enroll Course**: POST /api/courses/:id/enroll - Enroll user in course
- **Get User Courses**: GET /api/user/courses - Retrieve user's enrolled courses

### 4.3 Practice API
- **Get Exercises**: GET /api/exercises - Retrieve list of practice exercises
- **Get Exercise Details**: GET /api/exercises/:id - Retrieve exercise details
- **Submit Exercise**: POST /api/exercises/:id/submit - Submit exercise solution
- **Get Exercise Feedback**: GET /api/exercises/:id/feedback - Get feedback on submitted solution

### 4.4 Assessment API
- **Get Assessments**: GET /api/assessments - Retrieve list of assessments
- **Get Assessment Details**: GET /api/assessments/:id - Retrieve assessment details
- **Submit Assessment**: POST /api/assessments/:id/submit - Submit assessment answers
- **Get Assessment Results**: GET /api/assessments/:id/results - Get assessment results

### 4.5 User API
- **Get User Profile**: GET /api/user/profile - Retrieve user profile information
- **Update User Profile**: PUT /api/user/profile - Update user profile information
- **Get User Achievements**: GET /api/user/achievements - Retrieve user achievements

## 5. Server Architecture Diagram

```mermaid
flowchart TD
    Client["Frontend Client"] --> Auth["Authentication"]
    Client --> CourseAPI["Course API"]
    Client --> PracticeAPI["Practice API"]
    Client --> AssessmentAPI["Assessment API"]
    Client --> UserAPI["User API"]
    
    Auth --> AuthService["Authentication Service"]
    CourseAPI --> CourseService["Course Service"]
    PracticeAPI --> PracticeService["Practice Service"]
    AssessmentAPI --> AssessmentService["Assessment Service"]
    UserAPI --> UserService["User Service"]
    
    AuthService --> Database[(Database)]
    CourseService --> Database
    PracticeService --> Database
    PracticeService --> CodeExecutor["Code Execution Service"]
    AssessmentService --> Database
    UserService --> Database
    UserService --> Storage[(Storage)]
```

## 6. Data Model

### 6.1 Data Model Definition

```mermaid
erDiagram
    USERS ||--o{ COURSE_ENROLLMENTS : has
    USERS ||--o{ EXERCISE_SUBMISSIONS : submits
    USERS ||--o{ ASSESSMENT_SUBMISSIONS : takes
    USERS ||--o{ ACHIEVEMENTS : earns
    
    COURSES ||--o{ COURSE_ENROLLMENTS : enrolls
    COURSES ||--o{ LESSONS : contains
    
    LESSONS ||--o{ EXERCISES : includes
    LESSONS ||--o{ ASSESSMENTS : includes
    
    EXERCISES ||--o{ EXERCISE_SUBMISSIONS : has
    
    ASSESSMENTS ||--o{ ASSESSMENT_SUBMISSIONS : has
    
    ACHIEVEMENT_TYPES ||--o{ ACHIEVEMENTS : awarded
```

### 6.2 Data Definition Language

```sql
-- Users table
CREATE TABLE users (
    id UUID PRIMARY KEY REFERENCES auth.users(id),
    email TEXT UNIQUE NOT NULL,
    name TEXT,
    role TEXT DEFAULT 'student',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Courses table
CREATE TABLE courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT,
    category TEXT,
    level TEXT,
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Course enrollments table
CREATE TABLE course_enrollments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    course_id UUID REFERENCES courses(id),
    progress FLOAT DEFAULT 0,
    enrolled_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, course_id)
);

-- Lessons table
CREATE TABLE lessons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID REFERENCES courses(id),
    title TEXT NOT NULL,
    content TEXT,
    order_index INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Exercises table
CREATE TABLE exercises (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lesson_id UUID REFERENCES lessons(id),
    title TEXT NOT NULL,
    description TEXT,
    difficulty TEXT,
    test_cases JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Exercise submissions table
CREATE TABLE exercise_submissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    exercise_id UUID REFERENCES exercises(id),
    code TEXT,
    is_correct BOOLEAN,
    feedback TEXT,
    submitted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Assessments table
CREATE TABLE assessments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lesson_id UUID REFERENCES lessons(id),
    title TEXT NOT NULL,
    description TEXT,
    time_limit INTEGER, -- in minutes
    questions JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Assessment submissions table
CREATE TABLE assessment_submissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    assessment_id UUID REFERENCES assessments(id),
    answers JSONB,
    score FLOAT,
    submitted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Achievement types table
CREATE TABLE achievement_types (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT,
    icon TEXT,
    condition JSONB
);

-- Achievements table
CREATE TABLE achievements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    achievement_type_id UUID REFERENCES achievement_types(id),
    earned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Grants
GRANT SELECT ON users, courses, course_enrollments, lessons, exercises, assessments, achievement_types TO anon;
GRANT ALL PRIVILEGES ON users, course_enrollments, exercise_submissions, assessment_submissions, achievements TO authenticated;

-- RLS Policies
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own profile" ON users FOR SELECT USING (id = auth.uid());
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (id = auth.uid());

ALTER TABLE course_enrollments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own enrollments" ON course_enrollments FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "Users can create own enrollments" ON course_enrollments FOR INSERT WITH CHECK (user_id = auth.uid());
CREATE POLICY "Users can update own enrollments" ON course_enrollments FOR UPDATE USING (user_id = auth.uid());

ALTER TABLE exercise_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own submissions" ON exercise_submissions FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "Users can create own submissions" ON exercise_submissions FOR INSERT WITH CHECK (user_id = auth.uid());

ALTER TABLE assessment_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own submissions" ON assessment_submissions FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "Users can create own submissions" ON assessment_submissions FOR INSERT WITH CHECK (user_id = auth.uid());

ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own achievements" ON achievements FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "Users can create own achievements" ON achievements FOR INSERT WITH CHECK (user_id = auth.uid());
```

## 7. Deployment Strategy
- **Hosting**: Cloudflare Pages
- **Build Command**: `npm run build`
- **Publish Directory**: `dist`
- **Environment Variables**: 
  - `VITE_SUPABASE_URL`: Supabase project URL
  - `VITE_SUPABASE_ANON_KEY`: Supabase anonymous key
  - `VITE_CODE_EXECUTION_API`: Code execution service API endpoint

## 8. Performance Considerations
- **Caching**: Implement client-side caching for frequently accessed data
- **Code Splitting**: Use React.lazy() for code splitting to reduce initial load time
- **Optimized Images**: Use responsive image loading and compression
- **Database Indexing**: Add indexes to frequently queried columns
- **Serverless Functions**: Use Cloudflare Workers for server-side operations if needed