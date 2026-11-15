# Sakthi Prakash - Professional Portfolio
## Business Analyst | Requirements Engineer | Data Science Enthusiast

A comprehensive portfolio website showcasing expertise in business analysis, requirements documentation (BRD/FRD), MoSCoW prioritization, and process optimization in Enterprise HRMS solutions. Currently advancing data science skills at Intellipaat to integrate analytics-driven insights into business analysis.

## Professional Highlights

### 🎯 Business Analysis Excellence
- **Requirements Documentation**: Creating comprehensive BRDs/FRDs and implementing MoSCoW prioritization framework
- **Process Optimization**: Achieved 50-60% reduction in manual HR processes through strategic gap analysis and automation
- **Stakeholder Management**: Facilitating requirements gathering sessions with C-level executives and cross-functional teams

### 📊 Domain Expertise & Data Science
- **HRMS Domain Leadership**: Deep expertise in HR technology solutions, compliance requirements, and workflow optimization
- **Data Science Learning**: Currently pursuing certification at Intellipaat to integrate analytics into business analysis
- **Knowledge Transfer**: Creating comprehensive documentation and training materials for business continuity

### 🔧 Process & Project Excellence
- **Requirements Engineering**: Comprehensive BRD/FRD creation with gap analysis and solution design
- **Project Coordination**: End-to-end delivery management with proven Manila deployment success within 6 months
- **Process Automation**: Leading optimization initiatives achieving 50-60% efficiency improvements

## Portfolio Features

- **Professional Contact System**: Advanced contact form with SendGrid email notifications and validation
- **Interactive Design**: Modern animations and smooth transitions showcasing technical skills
- **Comprehensive Showcase**: Detailed presentation of BA/SME achievements and technical expertise  
- **Responsive Architecture**: Fully responsive design optimized for professional presentation
- **Security Best Practices**: Rate limiting, input validation, and CORS protection

## Tech Stack

- **Frontend**: React, TypeScript, Tailwind CSS, Framer Motion
- **Backend**: Node.js, Express
- **Database**: In-memory storage with Google Sheets integration
- **Deployment**: Replit and Render

## Local Development Setup

### Prerequisites
- Node.js 18+ installed
- Git

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd portfolio-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5000`

## Configuration

### Environment Variables

The project includes a `.env` file with default settings for local development. No configuration is needed to run locally.

For Google Sheets integration (optional), see the detailed setup guide in `GOOGLE_SHEETS_SETUP.md`.

### Email Notifications

The portfolio includes a professional contact form with instant email notifications. For complete setup instructions, see [EMAIL_CONFIGURATION.md](./EMAIL_CONFIGURATION.md).

**Required Environment Variables:**
```
SENDGRID_API_KEY=your_sendgrid_api_key_here
FROM_EMAIL=asakthiprakash555@gmail.com
TO_EMAIL=asakthiprakash555@gmail.com
```

**Features:**
- Instant email notifications for contact form submissions
- Smart email validation with fallback system  
- Professional HTML email templates with Indian timezone
- Direct reply functionality for easy response to contacts
- Security validation and rate limiting

### Profile Picture

To update your profile picture:

1. Replace the file `client/src/assets/profile.svg` with your image
2. Supported formats: SVG, PNG, JPG
3. Recommended size: 300x300 pixels

## Project Structure

```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── lib/           # Utilities and data
│   │   └── assets/        # Static assets (images, etc.)
├── server/                # Backend Express server
├── shared/                # Shared types and schemas
├── .env                   # Environment configuration
└── README.md
```

## Google Sheets Integration

The contact form can automatically save submissions to Google Sheets. This is optional and the form works without it.

For setup instructions, see `GOOGLE_SHEETS_SETUP.md`.

Zoho Sheet storage is also supported. To configure the workbook linked in your Zoho account, see `ZOHO_SHEET_SETUP.md`.

## Customization

### Personal Information

Update your details in `client/src/lib/portfolio-data.ts`:

- Personal info (name, title, summary)
- Contact information
- Skills and expertise
- Projects and achievements
- Work experience
- Education and certifications

### Styling

The project uses Tailwind CSS with a custom dark theme. Colors and styling can be modified in:

- `client/src/index.css` - CSS variables and custom styles
- `tailwind.config.ts` - Tailwind configuration
- Individual component files for specific styling

## Deployment

### Replit Deployment
The project is configured for easy deployment on Replit:

1. Import the project to Replit
2. The application will automatically start
3. For Google Sheets integration, add the required secrets in Replit's Secrets tab

### Free Render Deployment
The root `render.yaml` configures a free Render web service with an `onrender.com` subdomain:

1. Push the project to GitHub.
2. In Render, choose **New → Blueprint**, connect the repository, and deploy the `render.yaml` Blueprint.
3. Enter the Zoho OAuth secrets and exact worksheet tab name when prompted. See `ZOHO_SHEET_SETUP.md`.
4. Optionally enter `SENDGRID_API_KEY` to enable email notifications.

Render's free service sleeps after inactivity and can take about a minute to wake.
Its local filesystem and in-memory contacts are not persistent; configure Zoho Sheet
to keep contact submissions in durable storage.

### Other Platforms
The project can be deployed to any Node.js hosting platform:

1. Build the project: `npm run build`
2. Start the production server: `npm start`
3. Set environment variables as needed

## Support

For issues or questions:
- Check the `GOOGLE_SHEETS_SETUP.md` for Google Sheets integration
- Review the code comments for implementation details
- Contact information is available in the portfolio

## License

This project is created for Sakthi Prakash's professional portfolio.