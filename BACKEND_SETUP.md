# RTRWH Assessment Backend Setup

## Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)

## Installation Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set up Environment Variables**
   - Copy `.env` file and update the following:
     - `MONGODB_URI`: Your MongoDB connection string
     - `JWT_SECRET`: A secure random string for JWT tokens
     - `PORT`: Server port (default: 5000)

3. **Start MongoDB**
   - For local MongoDB: `mongod`
   - For MongoDB Atlas: Use the connection string in `.env`

4. **Run the Application**
   ```bash
   # Development mode with auto-reload
   npm run dev
   
   # Production mode
   npm start
   ```

5. **Access the Application**
   - Frontend: http://localhost:5000
   - API Health Check: http://localhost:5000/api/health

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user profile
- `PUT /api/auth/profile` - Update user profile
- `POST /api/auth/logout` - User logout

### Assessments
- `POST /api/assessments` - Create new assessment
- `GET /api/assessments` - Get user's assessments (with pagination/filtering)
- `GET /api/assessments/:id` - Get specific assessment
- `PUT /api/assessments/:id` - Update assessment
- `DELETE /api/assessments/:id` - Delete assessment
- `POST /api/assessments/compare` - Compare multiple assessments
- `GET /api/assessments/:id/export` - Export assessment data

### Analytics
- `GET /api/analytics/dashboard` - User dashboard analytics
- `GET /api/analytics/regional` - Regional analytics (public)
- `GET /api/analytics/trends` - Trend analytics
- `GET /api/analytics/admin/overview` - Admin analytics (admin only)

## Database Collections

### Users
- User authentication and profile data
- Assessment counts and preferences

### Assessments
- Complete assessment data including:
  - Location information
  - Property details
  - Calculation results
  - Project costs
  - Environmental impact

## Features Enabled

✅ **Data Persistence**: All assessments saved to MongoDB
✅ **User Accounts**: Registration, login, profile management
✅ **Assessment History**: View and manage all past assessments
✅ **Search & Filter**: Find assessments by various criteria
✅ **Comparison Tools**: Compare multiple assessments side-by-side
✅ **Analytics Dashboard**: Personal and regional insights
✅ **Export Functionality**: Download assessment data
✅ **API-First Design**: RESTful API for future mobile apps
✅ **Security**: JWT authentication, input validation, rate limiting

## Next Steps

After setup, you can:
1. Modify the frontend JavaScript to use the new API endpoints
2. Add user registration/login UI
3. Create a reports dashboard for viewing saved assessments
4. Implement comparison features in the UI
5. Add more export formats (PDF, Excel)

## Troubleshooting

- **MongoDB Connection**: Ensure MongoDB is running and connection string is correct
- **Port Conflicts**: Change PORT in `.env` if 5000 is already in use
- **Dependencies**: Run `npm install` if you get module not found errors