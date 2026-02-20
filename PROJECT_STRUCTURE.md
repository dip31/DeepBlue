# Saarthi AI - Complete Project Structure

```
saarthi-ai/
│
├── .env.example                                    # Root environment template
├── .git/                                           # Git repository
├── .github/                                        # GitHub workflows and configs
├── .gitignore                                      # Git ignore rules
├── .vscode/                                        # VS Code settings
│
├── README.md                                       # Main project documentation
├── vercel.json                                     # Vercel deployment config
├── VERCEL_DEPLOYMENT_GUIDE.md                      # Deployment instructions
│
├── PROJECT_ANALYSIS.md                             # Project analysis document
├── QUICK_TEST_TRAIN_GUIDE.md                       # ML training guide
├── QUICK_VERIFICATION.md                           # Verification checklist
├── ANSWER.md                                       # Q&A document
├── TRUSTED_CONTACT_SPEC.md                         # Trusted contact feature spec
├── UI_FLOW_CHANGES.md                              # UI flow documentation
├── SAATHI_TO_SAARTHI_RENAME.md                     # Rebranding notes
│
├── ML_MODEL_COMPLETE_GUIDE.md                      # ML model documentation
├── HYBRID_MODEL_EXPLANATION.md                     # Hybrid approach explanation
├── HYBRID_APPROACHES_COMPARISON.md                 # Model comparison
├── AUTOENCODER_REPLACEMENT_COMPLETE.md             # Autoencoder migration
├── AUTOENCODER_VERIFICATION_COMPLETE.md            # Autoencoder verification
├── AUTO_RETRAINING_GUIDE.md                        # Auto-retraining setup
│
├── CRITICAL_FIXES_APPLIED.md                       # Critical fixes log
├── DEPLOYMENT_CHECKLIST.md                         # Deployment checklist
├── FINAL_FIX_SUMMARY.md                            # Final fixes summary
├── FIXES_APPLIED.md                                # Applied fixes log
├── RISK_SCORING_FIXES_COMPLETE.md                  # Risk scoring fixes
├── RISK_SCORING_FIX_FINAL.md                       # Final risk scoring fixes
├── NEW_RECIPIENT_FIX.md                            # New recipient handling
├── ISSUE_6_FIXES.md                                # Issue #6 fixes
├── TEST_ISSUE_6_FIXES.md                           # Issue #6 test results
│
├── docs/                                           # Documentation folder
│   ├── AUTH_FIX_COMPLETE.md                        # Auth fixes
│   ├── backend.log                                 # Backend logs
│   ├── BACKEND_SIGNAL_VALIDATION.md                # Signal validation
│   ├── BEHAVIORAL_SIGNALS_COMPLETE.md              # Behavioral signals
│   ├── BEHAVIORAL_SIGNAL_CAPTURE_DESIGN.md         # Signal capture design
│   ├── BEHAVIORAL_SIGNAL_DELIVERY.md               # Signal delivery
│   ├── BEHAVIORAL_SIGNAL_DOCUMENTATION_INDEX.md    # Signal docs index
│   ├── BEHAVIORAL_SIGNAL_SYSTEM_SUMMARY.md         # Signal system summary
│   ├── BEHAVIORAL_SIGNAL_VISUAL_GUIDE.md           # Signal visual guide
│   ├── CASHFREE_INTEGRATION.md                     # Cashfree integration
│   ├── CONSOLE_ERRORS_FIXED.md                     # Console error fixes
│   ├── CRITICAL_FIXES_APPLIED.md                   # Critical fixes
│   ├── DEBUG_AUTH_STATE.md                         # Auth debugging
│   ├── FEATURE_EXTRACTION_IMPLEMENTED.md           # Feature extraction
│   ├── FINAL_IMPLEMENTATION_SUMMARY.md             # Implementation summary
│   ├── FRONTEND_IMPLEMENTATION_GUIDE.md            # Frontend guide
│   ├── FRONTEND_PIN_FIX.md                         # PIN fix
│   ├── HISTORY_FEATURE_COMPLETE.md                 # History feature
│   ├── IMPLEMENTATION_CHANGES.md                   # Implementation changes
│   ├── IMPLEMENTATION_SUMMARY.md                   # Summary
│   ├── IMPLEMENTED.md                              # Implemented features
│   ├── LOGOUT_SOLUTIONS.md                         # Logout solutions
│   ├── PAYEE_IMPLEMENTATION_SUMMARY.md             # Payee implementation
│   ├── PHASE2_IMPLEMENTATION_PLAN.md               # Phase 2 plan
│   ├── PIN_AND_PROFILE_IMPLEMENTATION.md           # PIN & profile
│   ├── PROFILE_HISTORY_FIX.md                      # Profile history fix
│   ├── QUICK_START.md                              # Quick start guide
│   ├── SETUP_USER_GUIDE.md                         # User setup guide
│   ├── STARTUP_GUIDE.md                            # Startup guide
│   ├── SVG_PATH_ERROR_FIX.md                       # SVG error fix
│   ├── SYSTEM_READY.md                             # System ready status
│   ├── TASKS_COMPLETED.md                          # Completed tasks
│   ├── TESTING_GUIDE.md                            # Testing guide
│   ├── TEST_COMPLETE_SYSTEM.md                     # System test
│   ├── TEST_TRANSACTION_HISTORY.md                 # Transaction history test
│   ├── TRANSACTION_HISTORY_IMPLEMENTATION.md       # History implementation
│   ├── USER_ISOLATION_FIX.md                       # User isolation fix
│   ├── WORK_COMPLETE.md                            # Work completion
│   ├── fix-profile-loading.ps1                     # Profile loading script
│   ├── start-all.ps1                               # Startup script (PowerShell)
│   ├── start-all.sh                                # Startup script (Bash)
│   ├── test-behavioral-signals.ps1                 # Behavioral signals test
│   ├── test-send-money.ps1                         # Send money test
│   ├── test-signals-direct.ps1                     # Direct signals test
│   ├── test-signals-simple.ps1                     # Simple signals test
│   ├── test-user-isolation.ps1                     # User isolation test
│   └── verify-system.ps1                           # System verification
│
├── backend/                                        # Backend application
│   ├── .env                                        # Backend environment variables
│   ├── .env.example                                # Backend env template
│   ├── .gitignore                                  # Backend git ignore
│   ├── package.json                                # Backend dependencies
│   ├── package-lock.json                           # Locked dependencies
│   ├── jest.config.js                              # Jest test config
│   ├── vercel.json                                 # Backend Vercel config
│   ├── vite.config.ts                              # Vite config
│   ├── index.html                                  # HTML entry point
│   │
│   ├── README.md                                   # Backend documentation
│   ├── 00_START_HERE.md                            # Getting started
│   ├── API_EXAMPLES.md                             # API usage examples
│   ├── BASELINE_INTEGRATION_GUIDE.js               # Baseline integration
│   ├── TESTING.md                                  # Testing documentation
│   ├── TEST_PHASE2.md                              # Phase 2 testing
│   ├── PHASE2_QUICKSTART.md                        # Phase 2 quick start
│   ├── PHASE2_SUMMARY.md                           # Phase 2 summary
│   ├── RISK_SCORING_ENGINE.md                      # Risk scoring docs
│   ├── ML_ARCHITECTURE_INDEX.md                    # ML architecture
│   ├── ML_FEATURE_VECTOR.md                        # Feature vector docs
│   ├── ML_FEATURE_VECTOR_INTEGRATION.md            # Feature integration
│   ├── ML_FEATURE_VECTOR_SUMMARY.md                # Feature summary
│   ├── ML_STRATEGY_ROADMAP.md                      # ML strategy
│   ├── GAP1_COMPLETE.md                            # Gap 1 completion
│   ├── GAP1_DELIVERABLES_MANIFEST.md               # Gap 1 deliverables
│   ├── GAP1_IMPLEMENTATION_SUMMARY.md              # Gap 1 summary
│   ├── GAP1_INDEX.md                               # Gap 1 index
│   ├── GAP1_QUICK_REFERENCE.md                     # Gap 1 reference
│   ├── GAP1_VISUAL_GUIDE.md                        # Gap 1 visual guide
│   ├── DeepBlue Phase 0.txt                        # Phase 0 notes
│   ├── FIRST PRINCIPLE.docx                        # First principles doc
│   │
│   ├── fraud-risk-engine.js                        # Standalone risk engine
│   ├── test-examples.js                            # Engine test examples
│   ├── test-redis.js                               # Redis test script
│   ├── test-phase2.ps1                             # Phase 2 test script
│   ├── fix-email-index.js                          # Email index fix
│   │
│   ├── api/                                        # API entry point
│   │   └── index.js                                # Serverless API handler
│   │
│   ├── docs/                                       # Backend documentation
│   │   ├── CALIBRATION_DIAGNOSIS.md                # Calibration diagnosis
│   │   ├── CALIBRATION_FIX_SUMMARY.md              # Calibration fixes
│   │   ├── CALIBRATION_METHOD.md                   # Calibration method
│   │   ├── DATABASE_SCHEMA_DESIGN.md               # Database schema
│   │   ├── FEATURE_EXTRACTION_ENGINE.md            # Feature extraction
│   │   ├── GAP1_USER_BEHAVIORAL_BASELINES.md       # Behavioral baselines
│   │   ├── ML_CONTRACT_v1.md                       # ML contract
│   │   ├── ML_SCORING_DIAGNOSIS.md                 # ML scoring diagnosis
│   │   ├── ML_SCORING_FIX_SUMMARY.md               # ML scoring fixes
│   │   ├── PAYEE_RELATIONSHIP_DESIGN.md            # Payee relationship design
│   │   ├── PAYEE_RELATIONSHIP_IMPLEMENTED.md       # Payee implementation
│   │   ├── PHASE2_IMPLEMENTATION.md                # Phase 2 implementation
│   │   ├── PHASE2_TEST_SCENARIOS.md                # Phase 2 test scenarios
│   │   └── PHASE3_INTEGRATION_COMPLETE.md          # Phase 3 integration
│   │
│   ├── scripts/                                    # Utility scripts
│   │   ├── fix-payee-relationships.js              # Fix payee relationships
│   │   ├── fix-user-stats.js                       # Fix user stats
│   │   ├── setup-user-pin.js                       # Setup user PIN
│   │   ├── test-autoencoder.js                     # Test autoencoder
│   │   ├── test-risk-scoring.js                    # Test risk scoring
│   │   ├── train-autoencoder.js                    # Train autoencoder
│   │   ├── train-model.js                          # Train ML model
│   │   └── validate-scoring.js                     # Validate scoring
│   │
│   ├── src/                                        # Source code
│   │   ├── server.js                               # Express server entry
│   │   ├── README.md                               # Source documentation
│   │   │
│   │   ├── animations/                             # Animation configs
│   │   │   ├── logo.motion.ts                      # Logo animations
│   │   │   ├── page.motion.ts                      # Page transitions
│   │   │   └── transaction.motion.ts               # Transaction animations
│   │   │
│   │   ├── api/                                    # API client
│   │   │   └── transactionApi.ts                   # Transaction API
│   │   │
│   │   ├── App.tsx                                 # React app component
│   │   ├── Attributions.md                         # Attributions
│   │   ├── index.css                               # Global styles
│   │   ├── main.tsx                                # React entry point
│   │   │
│   │   ├── components/                             # React components
│   │   │   ├── AmbientBackground.tsx               # Ambient background
│   │   │   ├── AnalysisState.tsx                   # Analysis state
│   │   │   ├── AuthPage.tsx                        # Authentication page
│   │   │   ├── BootSequence.tsx                    # Boot sequence
│   │   │   ├── DecisionPanel.tsx                   # Decision panel
│   │   │   ├── Header.tsx                          # Header component
│   │   │   ├── IntelligentBackground.tsx           # Intelligent background
│   │   │   ├── PinModal.tsx                        # PIN modal
│   │   │   ├── RiskCards.tsx                       # Risk cards
│   │   │   ├── RiskDial.tsx                        # Risk dial
│   │   │   ├── SecurityBoundary.tsx                # Security boundary
│   │   │   ├── SettingsPage.tsx                    # Settings page
│   │   │   ├── TransactionForm.tsx                 # Transaction form
│   │   │   │
│   │   │   ├── figma/                              # Figma components
│   │   │   │   └── ImageWithFallback.tsx           # Image fallback
│   │   │   │
│   │   │   ├── logo/                               # Logo components
│   │   │   │   └── DeepBlueLogo.tsx                # DeepBlue logo
│   │   │   │
│   │   │   └── ui/                                 # UI components (shadcn/ui)
│   │   │       ├── accordion.tsx                   # Accordion
│   │   │       ├── alert-dialog.tsx                # Alert dialog
│   │   │       ├── alert.tsx                       # Alert
│   │   │       ├── aspect-ratio.tsx                # Aspect ratio
│   │   │       ├── avatar.tsx                      # Avatar
│   │   │       ├── badge.tsx                       # Badge
│   │   │       ├── breadcrumb.tsx                  # Breadcrumb
│   │   │       ├── button.tsx                      # Button
│   │   │       ├── calendar.tsx                    # Calendar
│   │   │       ├── card.tsx                        # Card
│   │   │       ├── carousel.tsx                    # Carousel
│   │   │       ├── chart.tsx                       # Chart
│   │   │       ├── checkbox.tsx                    # Checkbox
│   │   │       ├── collapsible.tsx                 # Collapsible
│   │   │       ├── command.tsx                     # Command
│   │   │       ├── context-menu.tsx                # Context menu
│   │   │       ├── dialog.tsx                      # Dialog
│   │   │       ├── drawer.tsx                      # Drawer
│   │   │       ├── dropdown-menu.tsx               # Dropdown menu
│   │   │       ├── form.tsx                        # Form
│   │   │       ├── hover-card.tsx                  # Hover card
│   │   │       ├── input-otp.tsx                   # Input OTP
│   │   │       ├── input.tsx                       # Input
│   │   │       ├── label.tsx                       # Label
│   │   │       ├── menubar.tsx                     # Menubar
│   │   │       ├── navigation-menu.tsx             # Navigation menu
│   │   │       ├── pagination.tsx                  # Pagination
│   │   │       ├── popover.tsx                     # Popover
│   │   │       ├── progress.tsx                    # Progress
│   │   │       ├── radio-group.tsx                 # Radio group
│   │   │       ├── resizable.tsx                   # Resizable
│   │   │       ├── scroll-area.tsx                 # Scroll area
│   │   │       ├── select.tsx                      # Select
│   │   │       ├── separator.tsx                   # Separator
│   │   │       ├── sheet.tsx                       # Sheet
│   │   │       ├── sidebar.tsx                     # Sidebar
│   │   │       ├── skeleton.tsx                    # Skeleton
│   │   │       ├── slider.tsx                      # Slider
│   │   │       ├── sonner.tsx                      # Sonner toast
│   │   │       ├── switch.tsx                      # Switch
│   │   │       ├── table.tsx                       # Table
│   │   │       ├── tabs.tsx                        # Tabs
│   │   │       ├── textarea.tsx                    # Textarea
│   │   │       ├── toggle-group.tsx                # Toggle group
│   │   │       ├── toggle.tsx                      # Toggle
│   │   │       ├── tooltip.tsx                     # Tooltip
│   │   │       ├── use-mobile.ts                   # Mobile hook
│   │   │       └── utils.ts                        # UI utils
│   │   │
│   │   ├── guidelines/                             # Development guidelines
│   │   │   └── Guidelines.md                       # Guidelines document
│   │   │
│   │   ├── ml/                                     # Machine Learning
│   │   │   ├── autoencoder.js                      # Autoencoder model
│   │   │   ├── featureExtractor.js                 # Feature extraction
│   │   │   ├── inferenceService.js                 # ML inference
│   │   │   ├── model.js                            # ML model
│   │   │   └── training.js                         # Training logic
│   │   │
│   │   ├── models/                                 # Database models
│   │   │   ├── ml_model.json                       # Trained ML model
│   │   │   ├── PayeeRelationship.js                # Payee relationship model
│   │   │   ├── Transaction.js                      # Transaction model
│   │   │   └── User.js                             # User model
│   │   │
│   │   ├── routes/                                 # API routes
│   │   │   └── (route files)                       # Route handlers
│   │   │
│   │   ├── services/                               # Business logic services
│   │   │   ├── autoRetraining.js                   # Auto-retraining service
│   │   │   ├── baselineIntegration.js              # Baseline integration
│   │   │   ├── behavioralProfile.js                # Behavioral profiling
│   │   │   ├── cashfreeService.js                  # Cashfree integration
│   │   │   ├── featureExtractor.js                 # Feature extraction
│   │   │   ├── mlAnomalyVector.js                  # ML anomaly detection
│   │   │   ├── mlService.js                        # ML service
│   │   │   ├── payeeRelationshipService.js         # Payee relationship
│   │   │   ├── pinVerification.js                  # PIN verification
│   │   │   ├── riskEngine.js                       # Risk engine
│   │   │   ├── riskHistoryService.js               # Risk history
│   │   │   └── smsService.js                       # SMS service
│   │   │
│   │   ├── state/                                  # State management
│   │   │   ├── appStore.ts                         # App state
│   │   │   ├── authStore.ts                        # Auth state
│   │   │   └── transactionStore.ts                 # Transaction state
│   │   │
│   │   ├── styles/                                 # Styles
│   │   │   └── globals.css                         # Global CSS
│   │   │
│   │   └── utils/                                  # Utilities
│   │       ├── nomineeAlert.js                     # Nominee alerts
│   │       └── redis.js                            # Redis client
│   │
│   ├── tests/                                      # Test files
│   │   ├── README.md                               # Test documentation
│   │   ├── setup.js                                # Test setup
│   │   ├── manual-test.js                          # Manual test script
│   │   ├── baseline-evolution.test.js              # Baseline tests
│   │   ├── ml-anomaly-vector.test.js               # ML anomaly tests
│   │   │
│   │   └── integration/                            # Integration tests
│   │       ├── health.test.js                      # Health check tests
│   │       ├── risk-engine.test.js                 # Risk engine tests
│   │       ├── transaction.decision.test.js        # Decision tests
│   │       ├── transaction.feedback.test.js        # Feedback tests
│   │       └── transaction.intent.test.js          # Intent tests
│   │
│   └── node_modules/                               # Backend dependencies
│
└── frontend/                                       # Frontend application
    ├── .env.example                                # Frontend env template
    ├── package.json                                # Frontend dependencies
    ├── package-lock.json                           # Locked dependencies
    ├── vite.config.ts                              # Vite configuration
    ├── index.html                                  # HTML entry point
    ├── README.md                                   # Frontend documentation
    │
    ├── src/                                        # Source code
    │   ├── main.tsx                                # React entry point
    │   ├── App.tsx                                 # Main app component
    │   ├── index.css                               # Global styles
    │   ├── README.md                               # Source documentation
    │   ├── Attributions.md                         # Attributions
    │   │
    │   ├── animations/                             # Animation configs
    │   │   ├── logo.motion.ts                      # Logo animations
    │   │   ├── page.motion.ts                      # Page transitions
    │   │   └── transaction.motion.ts               # Transaction animations
    │   │
    │   ├── api/                                    # API client
    │   │   ├── cashfreeApi.ts                      # Cashfree API
    │   │   ├── nomineeApi.ts                       # Nominee API
    │   │   └── transactionApi.ts                   # Transaction API
    │   │
    │   ├── components/                             # React components
    │   │   ├── AmbientBackground.tsx               # Ambient background
    │   │   ├── AnalysisState.tsx                   # Analysis state
    │   │   ├── AuthPage.tsx                        # Authentication page
    │   │   ├── BootSequence.tsx                    # Boot sequence
    │   │   ├── BottomNavigation.tsx                # Bottom navigation
    │   │   ├── DecisionPanel.tsx                   # Decision panel
    │   │   ├── Header.tsx                          # Header component
    │   │   ├── HomePage.tsx                        # Home page
    │   │   ├── IntelligentBackground.tsx           # Intelligent background
    │   │   ├── PaymentFlow.tsx                     # Payment flow
    │   │   ├── PayPage.tsx                         # Pay page
    │   │   ├── PinInputModal.tsx                   # PIN input modal
    │   │   ├── PinModal.tsx                        # PIN modal
    │   │   ├── ProfilePage.tsx                     # Profile page
    │   │   ├── RiskCards.tsx                       # Risk cards
    │   │   ├── RiskDial.tsx                        # Risk dial
    │   │   ├── SecurityBoundary.tsx                # Security boundary
    │   │   ├── SettingsPage.tsx                    # Settings page
    │   │   ├── TransactionForm.tsx                 # Transaction form
    │   │   ├── TransactionFormWithSignals.example.jsx  # Example with signals
    │   │   ├── TransactionHistory.tsx              # Transaction history
    │   │   │
    │   │   ├── figma/                              # Figma components
    │   │   │   └── ImageWithFallback.tsx           # Image fallback
    │   │   │
    │   │   ├── logo/                               # Logo components
    │   │   │   └── SaarthiLogo.tsx                 # Saarthi logo
    │   │   │
    │   │   └── ui/                                 # UI components (shadcn/ui)
    │   │       ├── accordion.tsx                   # Accordion
    │   │       ├── alert-dialog.tsx                # Alert dialog
    │   │       ├── alert.tsx                       # Alert
    │   │       ├── aspect-ratio.tsx                # Aspect ratio
    │   │       ├── avatar.tsx                      # Avatar
    │   │       ├── badge.tsx                       # Badge
    │   │       ├── breadcrumb.tsx                  # Breadcrumb
    │   │       ├── button.tsx                      # Button
    │   │       ├── calendar.tsx                    # Calendar
    │   │       ├── card.tsx                        # Card
    │   │       ├── carousel.tsx                    # Carousel
    │   │       ├── chart.tsx                       # Chart
    │   │       ├── checkbox.tsx                    # Checkbox
    │   │       ├── collapsible.tsx                 # Collapsible
    │   │       ├── command.tsx                     # Command
    │   │       ├── context-menu.tsx                # Context menu
    │   │       ├── dialog.tsx                      # Dialog
    │   │       ├── drawer.tsx                      # Drawer
    │   │       ├── dropdown-menu.tsx               # Dropdown menu
    │   │       ├── form.tsx                        # Form
    │   │       ├── hover-card.tsx                  # Hover card
    │   │       ├── input-otp.tsx                   # Input OTP
    │   │       ├── input.tsx                       # Input
    │   │       ├── label.tsx                       # Label
    │   │       ├── menubar.tsx                     # Menubar
    │   │       ├── navigation-menu.tsx             # Navigation menu
    │   │       ├── pagination.tsx                  # Pagination
    │   │       ├── popover.tsx                     # Popover
    │   │       ├── progress.tsx                    # Progress
    │   │       ├── radio-group.tsx                 # Radio group
    │   │       ├── resizable.tsx                   # Resizable
    │   │       ├── scroll-area.tsx                 # Scroll area
    │   │       ├── select.tsx                      # Select
    │   │       ├── separator.tsx                   # Separator
    │   │       ├── sheet.tsx                       # Sheet
    │   │       ├── sidebar.tsx                     # Sidebar
    │   │       ├── skeleton.tsx                    # Skeleton
    │   │       ├── slider.tsx                      # Slider
    │   │       ├── sonner.tsx                      # Sonner toast
    │   │       ├── switch.tsx                      # Switch
    │   │       ├── table.tsx                       # Table
    │   │       ├── tabs.tsx                        # Tabs
    │   │       ├── textarea.tsx                    # Textarea
    │   │       ├── toggle-group.tsx                # Toggle group
    │   │       ├── toggle.tsx                      # Toggle
    │   │       ├── tooltip.tsx                     # Tooltip
    │   │       ├── use-mobile.ts                   # Mobile hook
    │   │       └── utils.ts                        # UI utils
    │   │
    │   ├── guidelines/                             # Development guidelines
    │   │   └── Guidelines.md                       # Guidelines document
    │   │
    │   ├── services/                               # Frontend services
    │   │   └── behavioralSignalCapture.js          # Behavioral signal capture
    │   │
    │   ├── state/                                  # State management
    │   │   ├── appStore.ts                         # App state
    │   │   ├── authStore.ts                        # Auth state
    │   │   └── transactionStore.ts                 # Transaction state
    │   │
    │   └── styles/                                 # Styles
    │       └── globals.css                         # Global CSS
    │
    └── node_modules/                               # Frontend dependencies
```

## Key Directories

### Backend (`/backend`)
- **src/server.js** - Express server entry point
- **src/models/** - MongoDB schemas (User, Transaction, PayeeRelationship)
- **src/services/** - Business logic (risk engine, ML service, behavioral profiling)
- **src/ml/** - Machine learning models and inference
- **src/routes/** - API route handlers
- **scripts/** - Utility scripts (training, testing, fixes)
- **tests/** - Jest test suites

### Frontend (`/frontend`)
- **src/main.tsx** - React application entry point
- **src/components/** - React UI components
- **src/api/** - API client for backend communication
- **src/state/** - Zustand state management
- **src/animations/** - Framer Motion animations

### Documentation (`/docs`)
- Implementation guides
- Testing documentation
- Feature specifications
- Fix summaries
- Startup scripts

## Tech Stack

**Backend:**
- Node.js + Express
- MongoDB (Mongoose)
- Redis (optional)
- Machine Learning (Isolation Forest)
- Jest (testing)

**Frontend:**
- React 18
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui components
- Framer Motion
- Zustand (state management)

## Running the Project

**Backend:**
```bash
cd backend
npm install
npm run train-model  # First time only
npm run dev
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

**URLs:**
- Frontend: http://localhost:5173
- Backend: http://localhost:3000
