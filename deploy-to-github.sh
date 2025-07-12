#!/bin/bash

# GitHub Deployment Script for Sakthi Prakash Portfolio
# Professional Portfolio - Senior Test Lead | Business Analyst | Subject Matter Expert

echo "🚀 Deploying Professional Portfolio to GitHub..."
echo "================================================"

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📝 Initializing Git repository..."
    git init
    echo "✅ Git repository initialized"
fi

# Add all files
echo "📁 Adding all project files..."
git add .

# Create descriptive commit message
echo "💾 Creating commit with professional description..."
git commit -m "feat: Professional portfolio with enhanced BA/SME positioning

🎯 Business Analysis Excellence:
- Enhanced experience section highlighting stakeholder management
- Requirements gathering and business process analysis expertise
- Cross-functional collaboration with business users and technical teams

📊 Subject Matter Expert Leadership:  
- Deep domain knowledge in HR technology solutions
- Strategic guidance for CDR and EIB modules
- Comprehensive documentation and knowledge transfer

🔧 Technical Features:
- SendGrid email integration with professional templates
- Advanced security (rate limiting, CORS, input validation)
- Local image storage for optimal performance
- Resume download functionality with proper file handling

📈 Achievements Highlighted:
- 50-60% reduction in manual HR processes
- Successful Manila deployment within 6 months
- End-to-end delivery management with proven results

🛠️ Tech Stack:
React, TypeScript, Express.js, SendGrid, Tailwind CSS, Framer Motion"

# Display repository options
echo ""
echo "🔗 GitHub Repository Options:"
echo "=============================="
echo "Option 1: Create new repository (Recommended)"
echo "   - Name: professional-portfolio"
echo "   - Description: Professional portfolio showcasing BA and SME expertise"
echo ""
echo "Option 2: Update existing repository"
echo "   - Choose from: Mavenproproject, Maven, selenium_all_concepts"
echo ""

# Prompt for repository choice
read -p "Enter repository name (e.g., professional-portfolio): " REPO_NAME

if [ -z "$REPO_NAME" ]; then
    REPO_NAME="professional-portfolio"
    echo "📝 Using default name: $REPO_NAME"
fi

# Add remote origin
echo "🌐 Adding GitHub remote..."
git remote remove origin 2>/dev/null || true
git remote add origin https://github.com/sakthi0204/$REPO_NAME.git

echo ""
echo "📋 Next Steps:"
echo "=============="
echo "1. Create repository on GitHub:"
echo "   https://github.com/new"
echo "   Repository name: $REPO_NAME"
echo "   Description: Professional portfolio showcasing BA and SME expertise in Enterprise HRMS solutions"
echo "   Public repository (for better visibility)"
echo ""
echo "2. Push to GitHub:"
echo "   git push -u origin main"
echo ""
echo "3. Configure GitHub Pages (if desired):"
echo "   Settings → Pages → Deploy from branch → main"
echo ""
echo "4. Add repository topics:"
echo "   portfolio, business-analyst, subject-matter-expert, test-lead"
echo "   react, typescript, enterprise-hrms, professional"
echo ""
echo "✨ Your professional portfolio is ready for GitHub!"
echo "🎯 Showcasing: Business Analysis | SME Leadership | Technical Excellence"

# Display file summary
echo ""
echo "📁 Portfolio Contents:"
echo "====================="
echo "✅ Enhanced experience highlighting BA/SME expertise"
echo "✅ Professional email notification system"
echo "✅ Comprehensive documentation (README, EMAIL_CONFIGURATION)"
echo "✅ Security best practices and rate limiting"
echo "✅ Local image optimization for performance"
echo "✅ Resume download functionality"
echo "✅ Modern React/TypeScript architecture"

echo ""
echo "🔐 Remember to set up SendGrid for email notifications:"
echo "See EMAIL_CONFIGURATION.md for detailed setup instructions"