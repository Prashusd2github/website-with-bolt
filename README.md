# Apex AI Solutions - Professional AI Agency Website

A modern, dark-themed website for Apex AI Solutions, an AI agency serving UK SMEs with intelligent automation, AI agents, voice agents, and website development services.

## Features

- **Dark, Cyberpunk-Inspired Design**: Modern aesthetic with cyan and purple accent colors
- **Fully Responsive**: Mobile-first design that works seamlessly across all devices
- **Smooth Scroll Navigation**: Seamless navigation between sections
- **Contact Form with Database Integration**: Full Supabase integration for storing contact submissions
- **4 Core Services**: Automations, AI Agents, Voice Agents, and Website Development
- **4 Industry Focus Areas**: E-Commerce, Healthcare, Financial Services, and Commercial
- **Real-time Form Validation**: Client-side validation with error handling
- **Success States**: Visual feedback for form submissions
- **Glassmorphism Effects**: Modern UI with backdrop blur and border glows

## Tech Stack

- **React 18**: Modern UI framework
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **Supabase**: Backend database for contact form submissions
- **Lucide React**: Beautiful icon library

## Database Setup

The project is configured to use Supabase for storing contact form submissions. The database table has already been created with the following schema:

### Contact Submissions Table

```sql
contact_submissions (
  id uuid PRIMARY KEY,
  created_at timestamptz DEFAULT now(),
  name text NOT NULL,
  email text NOT NULL,
  company text NOT NULL,
  industry text NOT NULL,
  service text NOT NULL,
  message text NOT NULL,
  status text DEFAULT 'new'
)
```

### Row Level Security (RLS)

- **Public INSERT**: Anyone can submit the contact form (anonymous users)
- **Authenticated SELECT**: Only authenticated users can view submissions (admin access)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd apex-ai-solutions
```

2. Install dependencies:
```bash
npm install
```

3. The environment variables are already configured in `.env`:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Run the development server:
```bash
npm run dev
```

5. Build for production:
```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Navigation.jsx      # Sticky navigation bar with smooth scroll
│   ├── Hero.jsx            # Hero section with gradient effects
│   ├── Services.jsx        # 4 service cards with unique colors
│   ├── Industries.jsx      # 4 industry focus cards
│   ├── ContactForm.jsx     # Contact form with Supabase integration
│   └── Footer.jsx          # Footer with company info
├── lib/
│   └── supabase.js         # Supabase client configuration
├── App.jsx                 # Main app component
├── main.jsx                # Entry point
└── index.css               # Global styles and Tailwind imports
```

## Form Submission Flow

1. User fills out the contact form with all required fields
2. Client-side validation checks for:
   - All required fields filled
   - Valid email format
3. Form data is submitted to Supabase `contact_submissions` table
4. Success message displayed with checkmark icon
5. Form is cleared for next submission
6. Error handling for failed submissions

## Viewing Submissions

To view contact form submissions, you need to be authenticated in Supabase. You can:

1. Log into your Supabase dashboard
2. Navigate to the Table Editor
3. View the `contact_submissions` table
4. Track submissions with the `status` field (new, contacted, completed, etc.)

## Customization

### Brand Colors

The website uses a dark theme with the following accent colors:
- **Cyan**: #06b6d4 (Primary CTA and links)
- **Purple**: #a855f7 (Secondary accent)
- **Green**: #10b981 (Voice Agents service)
- **Orange**: #f97316 (Website Development service)

Colors can be customized in `tailwind.config.js`.

### Services

To modify services, edit the `services` array in `src/components/Services.jsx`.

### Industries

To modify industries, edit the `industries` array in `src/components/Industries.jsx`.

## Deployment

The website can be deployed to any static hosting service:

- **Vercel**: `vercel deploy`
- **Netlify**: Connect your repository and deploy
- **GitHub Pages**: Build and deploy the `dist` folder

Make sure to set the environment variables in your hosting provider's dashboard.

## Performance

- Optimized bundle size: ~349KB (99KB gzipped)
- CSS: ~18KB (4KB gzipped)
- Fast page load with Vite optimization
- Smooth animations and transitions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

All rights reserved - Apex AI Solutions 2024