- need to change the theme into pink or pastel for the women
- dark night theme (very important)
- login and setting
- database (sqlite --free or psqlite using supabase again)
- django or node + express (lets try django if possible)
- chart 1 (something like heatmap)
- chart 2 (the one in our react native app)


---

v0.1.0: Initial Release - Core Functionality
Initial Setup: Launched the basic 3-screen application (Setup, Dashboard, Stats).

Data Persistence: Implemented localStorage to save user data between sessions.

Core Tracking: Introduced the main features: a total debt counter, daily prayer checkboxes, and a simple streak counter.

Styling: Used custom CSS for all initial styling and layout.

v0.2.0: Code Refactor & UI Modernization
Tailwind CSS Integration: Replaced the entire custom CSS block with the Tailwind CSS framework. This dramatically reduced the code length and improved maintainability.

Component-Based UI: Created reusable React components like Button and AppContainer to ensure a consistent look and feel.

v0.3.0: Enhanced Stats - Calendar Heatmap
Calendar View: Replaced the basic weekly list on the Stats page with a full, interactive monthly calendar heatmap.

Detailed Insights: Added tooltips to the calendar, allowing users to hover over a date to see exactly which prayers were completed or missed.

Data Structure Update: Modified the data saved in localStorage to store a detailed array of daily prayer completion, enabling the new tooltip feature.

v0.4.0: Advanced Tracking & Bug Fixes
Debt Payment Logging: Enhanced the history to track not only daily prayers but also the number of debt prayers paid each day. This information was added to the calendar tooltips.

Bug Fix (v0.4.1): Corrected a critical SyntaxError in the main app component that was preventing the application from rendering.

v0.5.0: Dynamic & Gamified Calendar
Dual-Indicator System: Redesigned the calendar to show two pieces of information at once:

Crown Icon (👑): A crown is now displayed on any day all 5 daily prayers were completed.

Background Color: The background of each date now reflects debt payment productivity, scaled from light to deep green based on the user's personal best day.

Visual Polish: Added a "Completed! 🎉" message for when a user's debt reaches zero and updated calendar fonts for better readability.

v0.6.0: Smarter Debt Management
Automatic Debt Increase: The app logic was updated to be more realistic. It now automatically increases the total debt based on any prayers missed on the previous day.

v0.7.0: Granular Prayer Tracking
Prayer-Specific Debt: Overhauled the core logic to track debt for each of the five prayers individually, moving away from a single total.

UI Update: The setup and dashboard screens were redesigned to allow users to input and pay off debts for each specific prayer.

Package Payment: Introduced the "Pay 1 Full Day" button as a convenient way to reduce the debt for all five prayers at once.

v0.8.0: Intelligent Package Payments
Flexible Button Logic: The "Pay 1 Full Day" button was made smarter. It now dynamically calculates how many prayers have a remaining debt and updates its text (e.g., "Pay Remaining Day (-3)") and function accordingly.

v0.9.0: Streamlined Onboarding
Age-Based Calculator: Replaced the manual debt entry screen with a much faster, age-based calculator. Users now only need to enter their age of obligation and current age to get started.

---

v1.0.0: Gender-Specific Features
Personalized Experience: Introduced a gender selection option to create a more tailored app.

Menstrual Cycle Tracking: For female users, a comprehensive cycle tracker was added. The setup now includes fields for cycle length and duration to accurately deduct non-obligatory days from the total prayer debt.

UI Refinement: The gender selection and calculator were combined into a single, clean setup screen to reduce clutter.

v1.1.0: Advanced Cycle Management & UI Polish
Dedicated Cycle Screen: Added a new "Cycle Tracker" tab for female users.

Real-Time Logging: Implemented a smart button that toggles between "Period Starts Today!" and "Period Ends Today!" for accurate, real-world logging.

Data-Driven Averages: The app now calculates and displays a user's actual average cycle length and duration based on their logged history.

UI Feedback: Added a subtle "pop" animation to all buttons to provide clear visual feedback on clicks.

Bug Fix (v1.1.1): Fixed a critical TypeError that occurred for users migrating from older versions who were missing the cycleInfo data structure, ensuring a smooth update for everyone.

v1.2.0: Intelligent Calendar Sync
Logic Correction: Refined the calendar logic to ensure that real, user-logged period data always overrides initial estimations. This prevents confusing overlaps on the calendar and makes the tracker much more accurate and reliable.

Accurate Debt Calculation: The daily logic that checks for missed prayers now also uses the accurate, logged cycle history, ensuring debt is never added on a day that was part of a logged period.

v1.3.0: Robust Cycle Prediction & Calendar Rendering
Complete Logic Overhaul: Re-engineered the calendar data generation (StatsScreen) for maximum accuracy and clarity. The new system uses a multi-step process:

It compiles a definitive list of all actual logged periods.

It generates a separate, comprehensive list of all future predicted periods.

It intelligently filters out any predicted cycle that directly overlaps with an actual logged cycle, resolving the core bug where predictions would sometimes remain incorrectly.

It merges the two lists to render a clean, unambiguous calendar view.

Enhanced Prediction Accuracy: Predictions are now always based on the start date of the most recently logged cycle, rather than the initial setup data, making future estimates more relevant and responsive to a user's actual body patterns.

Future-Proofing: This new modular logic makes it easier to introduce more complex features later, such as recalculating averages automatically or handling different types of cycle events.