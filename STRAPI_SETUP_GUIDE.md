# Strapi Setup Guide - Quran Academy

## 1. Enable Arabic Locale

After starting Strapi (`npm run develop`), follow these steps:

1. Go to **Settings** (⚙️ icon in left sidebar)
2. Click **Internationalization** under "GLOBAL SETTINGS"
3. Click **Add new locale**
4. Select **Arabic (ar)**
5. Click **Save**

Now you'll see a language dropdown in every content section!

## 2. How to Add Content

### For FAQ Section (Example):
1. Click **FAQ Section** in the left sidebar
2. Select language: **English (en)** or **Arabic (ar)** from the dropdown
3. Fill in:
   - **Title**: e.g., "Frequently Asked Questions" (EN) or "الأسئلة الشائعة" (AR)
   - **Subtitle**: e.g., "Answers to common questions"
4. **Items** section - Click "Add an entry":
   - **Question**: Type the question
   - **Answer**: Type the answer
   - Click "Add another entry" for more Q&A pairs
5. Click **Save** then **Publish**
6. Switch language to **Arabic (ar)** and repeat!

### Benefits of Components (No More JSON!):
- ✅ **Question** and **Answer** are separate fields
- ✅ Click "+ Add an entry" button to add more
- ✅ Drag & drop to reorder
- ✅ No need to understand JSON structure
- ✅ No more "id" fields - Strapi handles it automatically

## 3. Content Structure

### Hero Section
- Text fields (welcomeText, academyName, etc.)
- **Highlights**: Click "+ Add an entry" for each badge
  - Icon: e.g., "graduation", "schedule"
  - Text: e.g., "معلمون معتمدون"

### Why Choose Us
- **Items**: Click "+ Add an entry" for each feature
  - Icon, Icon Color, Title, Description

### Programmes
- **Items**: Click "+ Add an entry" for each programme
  - Name, Level, Duration, etc.
  - **Highlights**: Nested "+ Add an entry" for bullet points

### Pricing
- **Plans**: Click "+ Add an entry" for each pricing plan
  - Name, Price, Description, etc.
  - **Features**: Nested "+ Add an entry" for feature list

### Testimonials
- **Stats**: Click "+ Add an entry" for each statistic
- **Testimonials**: Click "+ Add an entry" for each review
  - Name, Role, Rating (1-5), Text, Avatar image

### Footer
- **Social Links**: Click "+ Add an entry" (Name, URL, Icon)
- **Useful Links**: Click "+ Add an entry" (Label, Href)
- **Stats**: Click "+ Add an entry" (Number, Label)

## 4. API Endpoints

After publishing content, access via:
- `GET /api/hero?locale=ar` or `?locale=en`
- `GET /api/faq?locale=ar`
- `GET /api/pricing?locale=en`
- etc.

Add `&populate=*` to include components:
- `GET /api/faq?locale=ar&populate=*`

