# PRD: Verified Pet Hotel Discovery Web App (MVP)

## 1. Overview
This PRD proposes a **fully responsive web application** designed to help South Korean dog owners find trustworthy boarding facilities. 

The application must be equally functional on **Desktop/Laptop browsers** (for deep research and trip planning) and **Mobile browsers** (for on-the-go verification). The vision is to provide a high-integrity discovery tool where critical safety features—like 24-hour staffing and CCTV access—are verified and searchable across all devices.

---

## 2. Goals
- Provide a curated map interface accessible via **any modern web browser (Mobile, Tablet, Desktop)**.
- Standardize and display "Anxious Protector" metrics (CCTV, Staffing, Pricing, Breed Restrictions).
- Eliminate "Telephone Phobia" by providing pre-verified answers to common safety questions.
- **Cross-Platform Accessibility:** Ensure the UI adapts seamlessly from a large-screen "Research Mode" to a small-screen "Action Mode."
- Ensure 100% compliance with Naver Maps API terms of service.

---

## 3. Non-Goals
- Building native iOS/Android apps (MVP focus is strictly Web).
- Supporting other pet categories (Grooming, Cafes, etc.).
- Building a full end-to-end reservation/payment system (reserved for v2.0).
- Supporting pets other than dogs.

---

## 4. Audience
The primary audience consists of **"Anxious Protectors"**: South Korean dog owners aged 25–45. 
* **Desktop Use Context:** Planning a vacation from home/office, comparing multiple hotels side-by-side, and reading detailed safety scorecards.
* **Mobile Use Context:** Quick checks while commuting, verifying details while at the hotel, or searching for nearby options in an emergency.

---

## 5. Existing Solutions and Issues
Standard maps (Naver/Kakao) fail the cross-device user:
- **Mobile Clutter:** Information-heavy reviews are hard to scan on mobile maps.
- **Desktop Inefficiency:** Generic maps don't utilize desktop screen real estate to show detailed comparisons or safety checklists.
- **Search Friction:** Users often "save" a place on desktop but find it hard to re-verify specific safety details when they switch to mobile.

---

## 6. Assumptions
- **Context Switching:** Users will start their search on a computer and finish it on a phone.
- **No-Download Preference:** Users prefer a URL-based web app over downloading a dedicated app for a service they use 2-3 times a year.
- **Feature Parity:** All safety data must be visible on both Desktop and Mobile; no "Mobile-only" or "Desktop-only" information.

---

## 7. Constraints
- **Responsive Architecture:** Built using Next.js and Tailwind CSS to ensure a single codebase serves all screen sizes.
- **Naver API Usage:** Implement specific UI handling for Naver Maps across different aspect ratios (Landscape for Desktop, Portrait for Mobile).
- **Hybrid Data Engine:** Real-time Map API calls paired with a proprietary database for "Safety Metrics."

---

## 8. Key Use Cases

### Case 1: Desktop "Deep Research"
**Goal:** The user is at home planning a summer vacation.
- **Execution:** A **Split-Screen View** (List on the left, Map on the right) allows the user to browse multiple hotels and compare "24h Staffing" and "CCTV" features without clicking back and forth.

### Case 2: Mobile "On-the-Spot" Check
**Goal:** The user is standing outside a hotel and wants to double-check the breed restrictions.
- **Execution:** A **Mobile-Optimized Overlay** provides large tap targets and a "Safety Scorecard" that fits the vertical screen, highlighting "Breed Restrictions" prominently.

### Case 3: Seamless Sharing
**Goal:** The user finds a hotel on their PC and wants to send it to a spouse to view on their phone.
- **Execution:** URL-based routing ensures that clicking a shared link opens the exact hotel's "Safety Scorecard" regardless of the device being used.

---

## 9. Research
* **Technical Research:** Confirmed that Naver Maps Web Dynamic Map API supports responsive container resizing, allowing us to maintain a single Map ID across all breakpoints.