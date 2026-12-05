const modules = [
  {
    id: 'login', icon: '↗', title: 'Log in', number: '01', step: 'Authentication', path: 'Authentication & Access',
    summary: 'Sign in to your Zyvest website account using email and password or Google, with direct routing based on account state.',
    flow: [
      'On the Zyvest website, open the Login page',
      'Choose email/password sign in or Login with Google',
      'For email/password, enter your registered email and password, then click Login',
      'For Google, authenticate with your Google account matching your verified email',
      'If the verified Google email is new, the site routes you to complete signup/onboarding',
      'If onboarding was previously started, the site resumes at your next required step (KYC, Nominee, or Pending KYC approval)',
      'Approved users are able to get the Wallet feature and access the dashboard'
    ],
    rules: [
      'Email and Password are required for password sign-in. Invalid credentials keep the user on the login page and show an error.',
      'A Google email matching an existing account links to that Zyvest account. A new verified Google email starts signup/onboarding.',
      'Forgot your password? sends an email reset link; the user sets a new password through that link.',
      'Users whose submissions are under review can sign in and see their status updates on the dashboard.',
      'When Zyvest approves an account, the user is able to get the Wallet feature and access the remaining User navigation modules. Rejected users receive the review reason and a correction/resubmission path.',
      'The login page also exposes a language selector and a Sign up link.'
    ],
    checks: [
      'Email/password sign-in accepts valid credentials and rejects invalid credentials with a clear message.',
      'Google sign-in matches verified email correctly and does not create a duplicate account.',
      'Incomplete onboarding resumes at its next required step.',
      'Users awaiting review can see status updates on their dashboard.',
      'Approved users are able to get the Wallet feature; Rejected users see a correction path.',
      'Password recovery sends a reset link and permits setting a new password.'
    ]
  },
  {
    id: 'signup', icon: '＋', title: 'Sign up', number: '02', step: 'Steps 1–4 · Onboarding', path: 'Onboarding & Verification',
    hasSubmodules: true,
    summary: 'Complete the 4 onboarding steps: Step 1 (Registration & Email OTP), Step 2 (KYC Verification), Step 3 (Nominee Details), and Step 4 (Pending KYC approval).',
    flow: [
      'Step 1 · Sign up & Email OTP: Fill in Full Name, Email, optional Phone, Referral Code (Apply), Password & Confirm, check Terms, click green Sign up (or Google Sign up), and verify email OTP within 2:28',
      'Step 2 · KYC Verification: Complete Personal Details (DOB calendar, Country, State, Address, Pincode, Profession, declarations), upload valid government ID (Passport, Aadhar, Voter ID, PAN up to 10 MB), and complete face scan (or Skip)',
      'Step 3 · Nominee Details: Enter Nominee Name, Date of Birth, select Relation from searchable dropdown, enter Email ID, and check accurate information & Terms checkbox (or Skip)',
      'Step 4 · Pending KYC approval: Reach the Submission Under Review page, view pending status with "Go to Dashboard" button, and receive notification upon approval/rejection'
    ],
    rules: [
      'Sign up includes all 4 onboarding steps merged inside this module: Step 1 (Sign up & OTP), Step 2 (KYC Verification), Step 3 (Nominee Details), and Step 4 (Pending KYC approval).',
      'Full Name, Email Address, Password, Confirm Password, and Terms agreement are required for standard registration.',
      'Phone Number is optional on the initial form; Referral Code can be applied if available.',
      'Google Sign up routes through Google account selection and displays Zyvest Capital consent for name and profile picture.',
      'Email OTP verification has a 2:28 countdown timer with a Resend OTP option below the OTP field.',
      'Each subsequent onboarding step (KYC, Nominee, Pending KYC approval) can be accessed and reviewed via the step cards below.',
      'Approved users get full access to Wallet and platform features; rejected users receive specific review feedback and a correction path.'
    ],
    checks: [
      'Registration form validates all required fields, passwords match, and terms checkbox is checked.',
      'Email OTP verification validates the 6-digit code before the 2:28 timer expires.',
      'All 4 onboarding steps (Step 1 to Step 4) are accessible sequentially inside this module.',
      'Upon final submission, the Submission Under Review screen presents a working "Go to Dashboard" button.',
      'Approved users receive full access to Wallet and platform modules.'
    ]
  },
  {
    id: 'profile', icon: '♙', title: 'Profile & account', number: '03', step: 'Settings & Account Types', path: 'Dashboard · Settings & Account Types',
    summary: 'Centralized location to view and manage profile identification, user level upgrades, account type plans ("Choose a plan that is right for you" including Copier Group with spread range and leverage), personal details, KYC status & re-setup, nominee authorization, and dual-channel 2FA.',
    flow: [
      'Top Navigation & Settings Access: On the Zyvest Dashboard, locate and click the Settings icon or User Profile dropdown menu in the top navigation bar to open the Profile & Account workspace',
      'Account Identification & Level Upgrades: Review Profile Picture, unique Zyvest ID, and current Account Level (e.g., Level 1), and click the "Upgrade" option to view tier requirements or request an account level advancement',
      'Account Types — "Choose a plan that is right for you": Open the Account Types section or modal to review available trading account plans. Compare plans including Copier Group, Standard, and Raw Spread, evaluating their Range of Spread (e.g. 0.0 – 1.2 pips) and Leverage (e.g. up to 1:500)',
      'Manage Profile Details: Inspect verified personal information: Full Name, Display Name (with inline Edit Icon), Date of Birth, Phone Number, Mail ID (Email), Address, and Country',
      'Edit Display Name: Click the Edit Icon next to Display Name to modify your platform handle directly inline',
      'Locked Compliance Records: Full Name, Date of Birth, Address, Country, Phone Number, and Mail ID display a Lock Icon restricting unverified inline edits to maintain compliance',
      'KYC Verification Status & Re-Setup: Review your KYC verification status (Active / Verified) and click the "Re-Setup" button if you need to submit updated identity cards or re-verify documents',
      'Nominee Details: Read emergency fund management guidelines and select "Add" to assign an authorized nominee (Legal Name, Relation, DOB, Email) to manage funds in case of emergency',
      'Two-Factor Authentication (2FA): Manage account security with dual options: select "Generate new code with mail" to receive OTP verification passcodes via registered email, or "Open authenticator app" to configure TOTP security with Google Authenticator or Authy',
      'Change Password & Login History: Select Change Password (with navigation arrow) to open the credential update screen, and review Login History timestamps, IP addresses, and device logs'
    ],
    rules: [
      'The Profile & Account page is accessible from both the Dashboard top navigation User menu and the Settings sidebar.',
      'Profile Picture visually identifies the account holder; Your ID and Account Level are system-assigned identifiers with an accessible Upgrade path.',
      'Account Types features a dedicated modal module titled "Choose a plan that is right for you", detailing plans like Copier Group with specific Range of Spread and Leverage.',
      'Copier Group is designed specifically for copy trading with floating spreads from 0.0 to 1.2 pips and leverage up to 1:500.',
      'Display Name has an active Edit Icon and can be updated directly inline; registered personal fields (Full Name, Date of Birth, Address, Country, Phone Number, Mail ID) display a Lock Icon restricting direct unverified changes.',
      'Phone Number and Mail ID changes require multi-factor OTP confirmation before taking effect.',
      'KYC Verification Status displays Active standing, with a functional "Re-Setup" action for identity document renewals and re-verification.',
      'Nominee Details allows users to add an authorized emergency contact to manage funds, subject to verified documentation under platform policy.',
      'Two-Factor Authentication (2FA) supports both "Generate new code with mail" (email OTP) and "Open authenticator app" (time-based TOTP code via Google Authenticator / Authy).',
      'Change Password includes an arrow icon directing users to a separate screen for credential updates, and Login History preserves an audit trail of previous authentication sessions.'
    ],
    checks: [
      'Top navigation bar displays all 11 platform elements and Settings sidebar smoothly toggles Profile, KYC, 2FA, and Notifications.',
      'Account Identification displays Profile Picture, unique Your ID, Account Level badge, and functional Upgrade button.',
      'Account Types opens the "Choose a plan that is right for you" module displaying Copier Group, spread ranges, and leverage options.',
      'Manage Profile displays Full Name, Display Name, Date of Birth, Phone Number, Mail ID, Address, and Country.',
      'Display Name edit icon opens direct inline editing, while locked fields (Full Name, DOB, Address, Country, Phone, Mail ID) show the Lock icon.',
      'KYC status reflects Active with accessible "Re-Setup" option.',
      'Nominee Details section includes emergency description and functional "Add" button.',
      'Two-Factor Authentication (2FA) provides accessible options for both "Generate new code with mail" and "Open authenticator app".',
      'Change Password navigates via the arrow icon to the password update screen.',
      'Login history accurately audits previous authentication activities with timestamp, IP, and device data.'
    ],
    sections: [
      {
        eyebrow: 'PLATFORM ACCESS',
        title: 'Top Navigation Bar',
        description: 'The top navigation bar provides access to the major modules of the Zyvest platform.',
        items: [
          ['Zyvest Logo', 'Displays the Zyvest Capital logo and represents the platform\'s branding.', 'Branding'],
          ['Dashboard', 'Provides access to the main dashboard, where users can view an overview of their account.', 'Main View'],
          ['Wallet', 'Allows users to access their wallet and view available balance and transaction-related information.', 'Funds'],
          ['Account Type', 'Provides access to account type-related information and options, opening the plan chooser modal.', 'Account'],
          ['IB', 'Provides access to the Introducing Broker (IB) section.', 'Broker'],
          ['Support', 'Allows users to access customer support services.', 'Help Desk'],
          ['PAMM', 'Provides access to the PAMM (Percentage Allocation Management Module) section.', 'Investment'],
          ['Copy Trading', 'Allows users to access copy trading features and related information.', 'Trading'],
          ['Notification Icon', 'Displays notifications and updates related to the user\'s account and platform activities.', 'Alerts'],
          ['Theme Icon', 'Allows users to switch between available application themes (light and dark mode).', 'Interface'],
          ['User Profile Dropdown', 'Displays the logged-in user\'s name and provides access to account-related options.', 'Menu']
        ]
      },
      {
        eyebrow: 'NAVIGATION & SECTIONS',
        title: 'Settings Sidebar',
        description: 'The Settings sidebar contains different sections through which users can manage their account preferences and security.',
        items: [
          ['Profile', 'Displays the user\'s personal information, account details, nominee information, and security settings.', 'Active Section'],
          ['KYC Verification', 'Provides access to identity verification details and the user\'s KYC verification process.', 'Identity'],
          ['2 Factor Authentication', 'Allows users to configure and manage additional account login security.', 'Security'],
          ['Notifications', 'Provides options to manage notification preferences.', 'Preferences']
        ]
      },
      {
        eyebrow: 'ACCOUNT IDENTIFICATION',
        title: 'Account Identification & User Level Upgrading',
        description: 'Displays the user\'s registered account identification data, profile image, current account level, and upgrading options.',
        items: [
          ['Profile Picture', 'Displays the profile photograph uploaded by the user with image upload/change support. It helps visually identify the account holder.', 'Visual ID'],
          ['Your ID', 'Displays the unique identification number assigned to the user by Zyvest. Used across all platform operations.', 'Unique ID'],
          ['Account Level', 'Displays current user membership tier (e.g., Level 1). Higher levels offer lower fees and higher limits.', 'Level 1'],
          ['Upgrade Option', 'Provides an option for the user to explore tier progression criteria or request an immediate account level upgrade.', 'Action Button']
        ]
      },
      {
        eyebrow: 'TRADING ACCOUNTS & PLANS',
        title: 'Account Types · Choose a Plan That Is Right for You',
        description: 'Inside Account Types, a dedicated module opens allowing users to "Choose a plan that is right for you". Compare plans like Copier Group with their Range of Spread and Leverage.',
        items: [
          ['Account Types Module', 'Clicking Account Types opens the dedicated "Choose a plan that is right for you" module.', 'Modal View'],
          ['Copier Group Plan', 'Designed specifically for copy trading. Features floating Range of Spread (0.0 – 1.2 pips) and Leverage up to 1:500.', 'Range: 0.0–1.2 | Lev: 1:500'],
          ['Standard Plan', 'Zero-commission retail trading plan with Range of Spread (1.0 – 1.8 pips) and Leverage up to 1:500.', 'Range: 1.0–1.8 | Lev: 1:500'],
          ['Raw Spread (ECN) Plan', 'Direct interbank liquidity with raw Range of Spread from 0.0 pips and Leverage up to 1:500.', 'Range: 0.0+ | Lev: 1:500'],
          ['VIP / Investor Plan', 'Tailored account for high-net-worth clients with custom institutional spreads and Leverage up to 1:200.', 'Range: 0.0+ | Lev: 1:200'],
          ['Range of Spread', 'Specifies the spread range (difference between bid and ask) offered across trading instruments for each plan.', 'Spread Metric'],
          ['Leverage', 'Purchasing power multiplier configured per account plan (e.g. 1:100, 1:200, 1:500) determining margin requirements.', 'Leverage Multiplier']
        ]
      },
      {
        eyebrow: 'PERSONAL INFORMATION',
        title: 'Manage Profile (Personal Details)',
        description: 'Displays personal information collected during registration and KYC verification, with indicators for editable vs. locked compliance fields.',
        items: [
          ['Full Name', 'Displays the user\'s complete registered legal name (e.g., Kabir Singh). Restricted from direct inline edits.', '🔒 Locked'],
          ['Display Name', 'Displays the nickname/alias representing the user within the platform. Accompanied by an Edit Icon for direct inline editing.', '✏️ Edit Icon'],
          ['Date of Birth', 'Displays the user\'s registered date of birth matching official KYC documents.', '🔒 Locked'],
          ['Phone Number', 'Displays registered mobile number including country code. Modifications require phone OTP validation.', '🔒 Locked'],
          ['Mail ID', 'Displays registered email address used for platform authentication. Modifications require dual email verification.', '🔒 Locked'],
          ['Address', 'Displays registered residential address verified during identity onboarding.', '🔒 Locked'],
          ['Country', 'Displays registered country and regulatory jurisdiction associated with the account.', '🔒 Locked'],
          ['Edit Icon (UI Element)', 'Indicates that the corresponding field can be edited directly inline (Display Name).', 'Editable UI'],
          ['Lock Icon (UI Element)', 'Indicates compliance-locked fields requiring formal re-verification or OTP to modify.', 'Restricted UI']
        ]
      },
      {
        eyebrow: 'COMPLIANCE STANDING',
        title: 'KYC Verification Status & Re-Setup',
        description: 'Displays current Know Your Customer (KYC) compliance status and provides a re-verification trigger.',
        items: [
          ['KYC Verification Status', 'Displays the current Know Your Customer (KYC) verification status of the user\'s account.', 'Verification'],
          ['KYC Status Indicator', 'Indicates whether the user\'s KYC verification is Active, Verified, or Pending.', 'Status: Active'],
          ['Re-Setup Option', 'Action button allowing the user to initiate the KYC re-verification process and submit updated ID documents.', 'Action Button']
        ]
      },
      {
        eyebrow: 'EMERGENCY AUTHORIZATION',
        title: 'Nominee Details',
        description: 'Allows users to add an authorized nominee who can manage their funds in case of an emergency, subject to platform policies.',
        items: [
          ['Nominee Details Section', 'Displays the section where nominee-related authorization is configured and managed.', 'Overview'],
          ['Emergency Description', 'Explains that users can appoint an authorized person to manage funds in case of an emergency under platform rules.', 'Policy Notice'],
          ['Add Button', 'Allows the user to initiate the process of recording an authorized nominee (Name, Relation, DOB, Email).', 'Action Button']
        ]
      },
      {
        eyebrow: 'SECURITY CONTROLS',
        title: 'Two-Factor Authentication (2FA)',
        description: 'Provides robust multi-factor security controls, including generating one-time passcodes via email and linking authenticator apps.',
        items: [
          ['2 Factor Authentication (2FA)', 'Displays the current two-factor authentication status of the user\'s account (Active / Inactive).', 'Status: Active/Inactive'],
          ['Generate New Code with Mail', 'Security feature that generates and sends a fresh 6-digit one-time verification passcode directly to the user\'s registered Mail ID.', 'Email OTP'],
          ['Open Authenticator App Option', 'Security feature providing direct integration with authenticator apps (Google Authenticator, Authy) via QR code and secret key.', 'TOTP App'],
          ['2FA Setup / Reconfigure', 'Action button allowing the user to configure or adjust two-factor authentication preferences.', 'Action Button']
        ]
      },
      {
        eyebrow: 'CREDENTIALS & AUDIT',
        title: 'Change Password & Login History',
        description: 'Provides access to password credentials update and a detailed historical audit of account login sessions.',
        items: [
          ['Change Password', 'Informs users that they can update their account password to maintain credentials security.', 'Credentials'],
          ['Arrow Icon (Navigation)', 'Indicates that clicking the section will navigate the user to another page or screen for changing the password.', 'Navigation Link'],
          ['Logins Section', 'Displays previous session audit entries with timestamp, IP address, device, and location data.', 'Session Log'],
          ['History Description', 'Provides a transparent audit trail of previous authentication attempts to monitor account integrity.', 'Audit Record']
        ]
      }
    ]
  },
  {
    id: 'wallet', icon: '◇', title: 'Wallet', number: '04', step: 'Fund Management', path: 'Dashboard · Wallet & Funds',
    summary: 'Approved users access the unified User Wallet and Dashboard to manage Withdrawable Balance, Total Balance (MT5 + Wallet), deposit via Fiat/Crypto to Wallet or MT5, withdraw, execute P2P and MT5 transfers, manage MT5 accounts, connect bank accounts, and review transaction history.',
    flow: [
      'Access Wallet: After KYC approval, open Wallet or Dashboard from the top navigation bar',
      'Balance Review: View Withdrawable Balance, Total Balance (MT5 + Wallet), Total Bonus / Unused Bonus, and Approval in Progress holds',
      'Deposit to Wallet / MT5: Open Deposit modal, choose "Deposit To Wallet" or "Deposit To MT5 Account", pick Fiat or Crypto, select From/To bank accounts, enter USD amount & view converted value, attach proof (JPEG, PNG, PDF up to 10MB), and submit for team verification',
      'Deposit to MT5 Specifics: For MT5 deposits, select target MT5 account and choose from 3 transaction methods: Fiat, Crypto, or Move Funds to MT5 (internal wallet transfer), with optional "Send bank details to my email"',
      'Withdraw Funds: Open Withdraw modal, verify Withdrawable Balance, select "Withdraw from Wallet" or "Withdraw from MT5", choose destination bank or USDT address, and submit to place funds into "Approval in Progress"',
      'Transfer Funds: Open Transfer modal, select "Wallet Transfer" (P2P) or "MT5 Transfer" (internal); search recipient with "Find User" to preview From/To user cards, enter amount, and send transfer request',
      'Manage MT5 Accounts: Click "+ Add New" under My MT5 Accounts to create Live or Demo accounts with customizable leverage (100, 200, 300) and initial deposit',
      'Connect Bank Accounts: Click "+ Add New" under My Bank Accounts to connect bank details (Account Holder Name, Account Number, Country, IFSC/IBAN, Swift, Bank, Branch, Address, and Proof up to 10MB)',
      'Manage USDT Addresses: Whitelist TRC20/ERC20 cryptocurrency payout addresses under My USDT Address',
      'Audit Ledger: Inspect Transaction History filtered by Trans Method, Module, Trans Type, and Date'
    ],
    rules: [
      'The Wallet feature is unlocked for approved users who have completed KYC verification.',
      'Deposit to Wallet supports Fiat Currency (wire) and Crypto Currency; Deposit to MT5 adds a 3rd option: Move Funds to MT5.',
      'Bank deposits require selecting a pre-added account from "My Bank Accounts" (From Bank) and the admin receiving account (To Bank).',
      'Payment proof must be attached via drag-and-drop or file browser in JPEG, PNG, or PDF format, up to 10MB per file.',
      'Deposit to MT5 includes an option to "Send bank details to my email" and requires selecting the target MT5 account.',
      'Withdrawable Balance represents liquid capital available after deducting active margin holds, open position risk, and unvested bonuses.',
      'Pending withdrawals move directly to "Approval in Progress" until back-office compliance and bank settlement complete.',
      'Wallet Transfer (P2P) requires recipient search via "Find User", displaying a visual card preview with profile photo, name, and user ID (e.g. ZYVE-500).',
      'My MT5 Accounts supports creating Live and Demo accounts with leverage options (100, 200, 300) and initial deposit settings.',
      'Connecting a bank account requires Account Holder Name, Account Number, Country, Swift Code, Bank, Branch, and document proof up to 10MB.'
    ],
    checks: [
      'Withdrawable Balance and Total Balance (MT5 + Wallet) reflect accurate real-time values.',
      'Deposit modal offers both "Deposit To Wallet" and "Deposit To MT5 Account" tabs with accurate currency and bank dropdowns.',
      'Converted value updates dynamically when entering USD deposit amount based on platform exchange rates.',
      'File upload validator enforces JPEG, PNG, PDF formats and rejects files exceeding 10MB.',
      'Deposit to MT5 exposes the 3 transaction methods: Fiat, Crypto, and Move Funds to MT5.',
      'Withdraw modal validates Withdrawable Balance and moves pending sums to Approval in Progress.',
      'Wallet Transfer validates recipient through Find User before enabling "Send Transfer Request".',
      'Create MT5 Account modal facilitates Live and Demo account creation with leverage selection.',
      'Bank Account Connect form validates mandatory fields and requires proof document upload before submission.',
      'Transaction History filters accurately by Trans Method, Module, Trans Type, and Date.'
    ],
    sections: [
      {
        eyebrow: 'BALANCES & OVERVIEW',
        title: 'Balance Cards & Financial Metrics',
        description: 'Displays liquid withdrawable funds, combined trading equity, promotional bonuses, and pending approval holds.',
        items: [
          ['Withdrawable Balance', 'The net liquid balance immediately available for withdrawal or transfers ($183,750.50 in sample).', 'Liquid Funds'],
          ['Total Balance (MT5 + Wallet)', 'Aggregated platform equity combining the user wallet and all connected MT5 trading accounts ($233,401.74).', 'Combined Total'],
          ['Total Bonus', 'Platform trading credits ($0.00) including tracked Unused Bonus available for margin support.', 'Trading Credits'],
          ['Approval in Progress', 'Funds temporarily set aside and locked for withdrawal processing ($3,831.46 in sample).', 'Pending Holds']
        ]
      },
      {
        eyebrow: 'DEPOSIT WORKFLOW',
        title: 'Deposit To Wallet & Deposit To MT5',
        description: 'Multi-module funding with dual currency selection, bank routing, live conversion, and payment proof verification.',
        items: [
          ['Deposit To Wallet', 'Funds the central user wallet via Fiat Currency or Crypto Currency.', 'Wallet Module'],
          ['Deposit To MT5 Account', 'Directly funds trading accounts via 3 methods: Fiat, Crypto, or Move Funds to MT5.', 'MT5 Module'],
          ['Bank Routing (From & To)', 'Select verified source account from My Bank Accounts and target admin beneficiary bank.', 'Bank Selection'],
          ['USD Amount & Converted Value', 'Input amount in USD with automatic real-time conversion label in the target currency.', 'Live Conversion'],
          ['Payment Proof Attachment', 'Upload receipt via drag-and-drop or manual selection; supports JPEG, PNG, PDF up to 10MB each.', 'Proof Upload'],
          ['Bank Summary Preview', 'Bottom preview displays sender legal name/ID, beneficiary bank details, currency, and account numbers.', 'Preview Box'],
          ['Email Bank Details', 'Option for MT5 deposits to automatically email official wire instructions and SWIFT/IBAN details.', 'Email Wire Info']
        ]
      },
      {
        eyebrow: 'WITHDRAWAL CONTROLS',
        title: 'Withdraw from Wallet & MT5',
        description: 'Secure capital payouts with balance checks, verified destination matching, and approval holds.',
        items: [
          ['Withdrawable Balance Check', 'Guarantees users can only withdraw unencumbered capital, protecting active MT5 margin.', 'Safety Limit'],
          ['Withdraw from Wallet', 'Disburse funds to connected bank accounts or whitelisted USDT crypto addresses.', 'Wallet Payout'],
          ['Withdraw from MT5', 'Transfer trading profits back to wallet or directly to external verified accounts.', 'MT5 Payout'],
          ['Approval in Progress Hold', 'Submitted requests transition to Approval in Progress until audited and finalized by admin.', 'Escrow Phase']
        ]
      },
      {
        eyebrow: 'TRANSFERS & P2P',
        title: 'Wallet Transfer & MT5 Transfer',
        description: 'Peer-to-peer user wallet transfers with recipient validation and internal trading account balancing.',
        items: [
          ['Wallet Transfer (P2P)', 'Send funds to other platform users with Find User validation and visual profile card preview.', 'P2P Transfer'],
          ['Find User Lookup', 'Search recipient by name or User ID (e.g. ZYVE-500) to confirm recipient identity before sending.', 'Identity Check'],
          ['Visual Transfer Flow', 'Displays sender card (photo, name, ID) pointing to recipient card (name, ID, avatar).', 'Visual Preview'],
          ['MT5 Internal Transfer', 'Instantly move funds between multiple MT5 trading accounts with zero fees and atomic execution.', 'Internal MT5']
        ]
      },
      {
        eyebrow: 'CREDENTIAL MANAGEMENT',
        title: 'My MT5 Accounts, Bank Accounts & USDT',
        description: 'Manage trading terminals, connect verified fiat bank accounts, and whitelist crypto addresses.',
        items: [
          ['My MT5 Accounts', 'View connected cards (Account ID, Type, Balance, Bonus) and create new Live or Demo MT5 accounts.', 'Trading Terminals'],
          ['Create MT5 Account Modal', 'Provision new accounts with Account Type selection, Leverage (100, 200, 300), and Initial Deposit.', 'MT5 Provisioning'],
          ['My Bank Accounts', 'Manage verified bank cards with masked account numbers, institution names, and country tags.', 'Fiat Banking'],
          ['Bank Account Connect Modal', 'Connect bank with Account Holder Name, Account Number, Country, IFSC, IBAN, Swift, Branch, and Proof.', 'Bank Connect'],
          ['My USDT Address', 'Manage whitelisted TRC20 and ERC20 cryptocurrency payout wallet addresses.', 'Crypto Wallets']
        ]
      },
      {
        eyebrow: 'AUDIT & LEDGER',
        title: 'Transaction History & Statements',
        description: 'Complete auditable transaction records with multi-criteria filtering and status tracking.',
        items: [
          ['Filter Controls', 'Filter history by Trans Method (Fiat, Crypto), Module (General, MT5, Copier), Trans Type, and Date.', 'Filters'],
          ['Ledger Columns', 'Displays Transaction Description, Date, Status (Approved/Pending), Type (Debit/Credit), Module, and Amount.', 'Data Grid'],
          ['Audit Transparency', 'Tracks subscription fees, wallet deposits, withdrawals, and internal reallocations.', 'Audit Trail']
        ]
      }
    ]
  }
];

const onboardingSubmodules = {
  'step-1': {
    id: 'step-1',
    number: '01',
    step: 'Step 1',
    title: 'Sign up & Email OTP',
    summary: 'Create login credentials with personal details or Google, verify email OTP, and begin your onboarding.',
    flow: [
      'On the Zyvest website, open the Sign up page',
      'Enter your Full Name and Email Address',
      'Optionally enter a Phone Number',
      'Optionally enter a Referral Code and select Apply if available',
      'Enter a Password and Confirm Password',
      'Check the Agree to Privacy Policy & Terms & Conditions checkbox and click the green Sign up button',
      'Or choose Google Sign up: select a Google account or add an account, then confirm sharing your name and profile picture with Zyvest Capital',
      'On the "Please verify your email" page, enter the OTP sent to your email before the 2:28 countdown timer expires',
      'Use the Resend OTP option below the OTP field if needed once available',
      'Select Continue after entering the valid OTP to proceed to Step 2 (KYC Verification)'
    ],
    rules: [
      'Full Name, Email Address, Password, Confirm Password, and Terms checkbox are mandatory.',
      'Phone Number and Referral Code are optional.',
      'Google Sign up routes through Google account selection and displays Zyvest Capital consent.',
      'The email OTP expires after 2:28; Resend OTP is available below the input field.'
    ],
    checks: [
      'Form fields, password matching, and terms acceptance are validated.',
      'Email OTP timer and Resend OTP link behave as expected.',
      'Valid OTP entry unlocks Step 2 (KYC Verification).'
    ]
  },
  'kyc': {
    id: 'kyc',
    number: '02',
    step: 'Step 2',
    title: 'KYC Verification',
    summary: 'Complete personal details, upload a valid government ID, and complete face verification (or skip steps) to verify identity.',
    flow: [
      'After email OTP verification, open the KYC Verification personal details page',
      'Enter your Legal Full Name and select your Date of Birth using the calendar date picker',
      'Select your Country from the dropdown and your State from the dropdown',
      'Fill in your Address, Pincode, and select your Profession',
      'Check the declaration confirming the information provided is accurate and agreeing to the Privacy Policy and Terms & Conditions',
      'Select "Apply for Manual Verification" (or choose "Skip for Now" to defer)',
      'On the KYC Document Verification page ("Upload valid government ID for verification"), search for and select your document type (Passport, Aadhar Card, Voter ID, PAN Card, and more searchable via the top search bar)',
      'Upload your document file (accepted formats: JPEG, PNG, PDF; maximum file size: up to 10 MB)',
      'Click "Continue" to proceed, or select "Skip for Now"',
      'On the Face Verification page, grant camera permissions ("Allow Zyvest Capital to take pictures and record video")',
      'Select "Start Verification" to perform face verification, or choose "Skip for Now"',
      'Continue to Step 3 (Nominee Details) upon completion'
    ],
    rules: [
      'KYC Verification consists of three stages: Personal Details, Document Verification, and Face Verification.',
      'Personal Details requires Legal Full Name, Date of Birth (calendar date picker), Country, State, Address, Pincode, Profession, and the accuracy & Terms checkbox.',
      'Document Verification supports Passport, Aadhar Card, Voter ID, PAN Card, and more via a top search bar; uploaded files must be JPEG, PNG, or PDF up to 10 MB.',
      'Face Verification requires camera access permission ("Allow Zyvest Capital to take pictures and record video") and clicking "Start Verification".',
      'Each stage provides a "Skip for Now" option allowing users to defer verification steps.',
      'Submitting KYC moves the user to Step 3 (Nominee Details).'
    ],
    checks: [
      'All required KYC fields (Legal Full Name, Date of Birth picker, Country, State, Address, Pincode, Profession) and declaration checkboxes are validated.',
      'Document search bar filters accepted government IDs (Passport, Aadhar Card, Voter ID, PAN Card, etc.).',
      'File upload strictly validates accepted formats (JPEG, PNG, PDF) and the 10 MB size limit.',
      'Camera permissions prompt appears correctly during Face Verification, with "Start Verification" activating the camera.',
      '"Skip for Now" is available and functional at each stage.',
      'Successful submission routes the user to Step 3 (Nominee Details).'
    ]
  },
  'nominee': {
    id: 'nominee',
    number: '03',
    step: 'Step 3',
    title: 'Nominee Details',
    summary: 'Add nominee information with relation selection, complete declarations, and continue to Step 4.',
    flow: [
      'Continue from KYC Verification to the Add Nominee page on the Zyvest website',
      'Enter the Nominee\'s Name and Date of Birth',
      'Select the Relation with Nominee using the dropdown (with searchable relation options)',
      'Enter the Nominee\'s Email ID and attach any requested nominee fields',
      'Check the declaration confirming the entered information is accurate and agreeing to the Privacy Policy and Terms & Conditions',
      'Select "Continue" to submit nominee details, or select "Skip for Now"',
      'Proceed to Step 4 (Pending KYC approval) upon completing or skipping nominee details'
    ],
    rules: [
      'Nominee Details captures the Nominee Name, Date of Birth, Relation with Nominee (via searchable dropdown), and Nominee Email ID.',
      'The declaration checkbox confirming information accuracy and agreement to Privacy Policy and Terms & Conditions must be checked to continue.',
      'Users can choose "Continue" to submit nominee details or choose "Skip for Now".',
      'Completed nominee details are preserved during the review process.'
    ],
    checks: [
      'Nominee fields (Name, Date of Birth, Email ID) and searchable Relation dropdown function properly.',
      'Declaration checkbox is required when clicking "Continue".',
      '"Skip for Now" allows the user to proceed without submitting nominee details immediately.',
      'Advancing from nominee details leads to Step 4 (Pending KYC approval).'
    ]
  },
  'admin-approval': {
    id: 'admin-approval',
    number: '04',
    step: 'Step 4',
    title: 'Pending KYC approval',
    summary: 'Review submission status, access the dashboard while under review, and track review outcomes.',
    flow: [
      'After completing KYC verification and nominee details (or choosing to defer), reach the "Submission Under Review" page',
      'Review the status notification indicating your KYC submission is pending approval',
      'Select "Go to Dashboard" to explore your account dashboard while awaiting approval',
      'Receive in-app and email notification once Zyvest reviews your KYC submission',
      'When Approved, unlock the Wallet feature and full user platform navigation',
      'If Rejected, view the specific review reason and access the direct correction/resubmission path'
    ],
    rules: [
      'The "Submission Under Review" screen informs users that their application is with the admin team.',
      'Users can navigate to their Dashboard using the "Go to Dashboard" button while in pending status.',
      'Review sets the account to Approved or Rejected and sends instant in-app and email alerts.',
      'When Zyvest approves an account, the user is able to get the Wallet feature and access all user modules.',
      'Rejected applications display clear feedback and guide the user back to correct specific information or re-upload documents.'
    ],
    checks: [
      'The "Submission Under Review" page displays clear status messaging and a functional "Go to Dashboard" button.',
      'Status banner is visible on the dashboard while the account is under review.',
      'Approval immediately unlocks the Wallet feature and platform navigation.',
      'Rejection displays the exact reason and opens the correction flow.'
    ]
  }
};

// Screenshot assets are added to the project by the Help Center editor, not uploaded by site visitors.
const guideScreenshots = {
  login: [],
  signup: [],
  kyc: [],
  nominee: [],
  'admin-approval': [],
  profile: [],
  wallet: []
};

const ibModules = {
  'ib-management': {
    title: 'IB Management',
    summary: 'Review IB requests and existing partners, inspect a request, and see the fields used when adding an IB.',
    flow: ['Open IB → IB Management on the Zyvest website.', 'Review the summary cards for Total IB, Total IB Requests, Total Clients, and Total Reward.', 'Choose Requesters, Partners, or Termination to view the corresponding list.', 'Search for an IB or narrow the list with Status, IB Type, IB Level, Country, or Date.', 'Select View & Proceed to inspect a request. The reference shows the applicant details with Approve and Reject controls.', 'To add an IB, select Add New IB, search for a user, choose an IB Type, then select Add.', 'Use the row and status shown on the website to confirm the outcome. This Help Center does not submit or approve requests.'],
    references: [
      ['ib-management-overview.png','IB Management overview with summary cards, tabs, filters, and IB rows.'],
      ['ib-management-requesters-tab.png','IB Management Requesters tab and requester list.'],
      ['ib-management-review-request.png','IB request details with applicant information and Approve or Reject controls.'],
      ['ib-management-add-ib.png','Add New IB dialog with user and IB type fields.'],
      ['ib-management-add-ib-form.png','Add New IB form reference.'],
      ['ib-management-status-filter.png','IB Management status filter options.'],
      ['ib-management-type-filter.png','IB Management IB Type filter.'],
      ['ib-management-level-filter.png','IB Management IB Level filter.'],
      ['ib-management-country-filter.png','IB Management Country filter.'],
      ['ib-management-date-filter.png','IB Management Date filter.']
    ],
    sections: [
      {title:'Summary cards and page controls',items:[
        ['Total IB','Count of Introducing Brokers displayed in the summary.'],['Total IB Requests','Request count displayed by the page. The reference does not define how request states affect this count.'],['Total Clients','Client count displayed in the summary.'],['Total Reward','Reward amount shown by the page.'],['Requesters / Partners / Termination','Switch between the named IB lists or the termination area.'],['Search IB','Find an IB record by the text accepted by the website search.'],['Report','Opens the report action shown in the toolbar.'],['View','Opens the table display options shown in the toolbar.'],['Add New IB','Opens a form to select a user and an IB Type.'] ]},
      {title:'Filters and request review',items:[
        ['Status','Filter by the shown statuses: Approved, Pending, or Rejected.'],['IB Type','Narrow the list by the available IB type.'],['IB Level','Filter by the displayed level, including Main IB or Sub IB.'],['Country','Narrow the list by country.'],['Date','Filter records by date.'],['View & Proceed','Open the selected request details for review.'],['Approve / Reject','Decision controls shown in the request detail reference; use the Zyvest website’s confirmation and policy before taking action.'] ]},
      {title:'IB Management table columns',items:[
        ['Take Action','Open the row action, shown as View & Proceed for requests.'],['IB ID','Identifier for the Introducing Broker record.'],['User ID','Zyvest identifier of the associated user.'],['Name','Name displayed for the IB.'],['Email','Email associated with the IB record.'],['IB Type','Type assigned to the IB.'],['IB Level','Level displayed for the IB, such as Main IB or Sub IB.'],['Country','Country recorded for the IB.'],['Termination Status','Termination state shown in the table.'],['IB Status','Current IB status displayed in the row.'],['Reg Date','Registration date shown for the record.'],['Direct Client','Direct client count displayed for the IB.'],['Trading volume Lots','Trading volume measured in lots as displayed.'],['Trading volume USD','Trading volume value in USD as displayed.'],['Reward Amount','Reward amount displayed for the IB.'] ]},
      {title:'Add New IB fields',items:[['Select User','Search for and select the user to associate with the new IB.'],['IB Type','Choose the IB type for the selected user.'],['Cancel','Close the form without adding from this dialog.'],['Add','Submit the selected user and IB type on the Zyvest website.']]}
    ]
  },
  'ib-type': {
    title:'IB Type', summary:'Understand the IB type list, its filters, and the fields shown when an administrator creates or edits a type.',
    flow:['Open IB → IB Type on the Zyvest website.','Review the Total IB Types, Total IB, Total Clients, and Total Reward summary cards.','Search for a type or filter by Status, Registration, or Level.','Use View & Edit on a row to inspect or update a type.','To create a type, choose Add New Type and complete the required name, registration, and approval fields.','Add the description and any optional reward conditions shown in the form.','Review the reward criteria and status. The form notes that levels and symbols must be defined before status can be Enabled.','Select Save & Continue and follow the website’s next step. Update Symbols is also visible in the toolbar; the screenshots do not show its full workflow.'],
    references:[
      ['ib-type-overview.png','IB Type overview with summary cards, filters, actions, and type records.'],['ib-type-status-filter.png','IB Type status filter.'],['ib-type-registration-filter.png','IB Type Registration filter.'],['ib-type-level-filter.png','IB Type Level filter.'],['ib-type-column-visibility.png','IB Type table column visibility menu.'],['ib-type-create-form-top.png','Upper fields of the Add New IB Type form.'],['ib-type-create-form-bottom.png','Reward criteria and status fields near the bottom of the form.']
    ],
    sections:[
      {title:'Summary cards and page controls',items:[['Total IB Types','Number of IB types shown.'],['Total IB','Number of Introducing Brokers shown.'],['Total Clients','Number of clients shown.'],['Total Reward','Reward amount displayed in the summary.'],['Search IB Types','Find a type using the website search.'],['Status / Registration / Level','Filter the type list by the selected property.'],['Report','Open the report action shown on the page.'],['View','Open table display options.'],['Update Symbols','A symbols action is visible; the supplied screenshots do not show its detailed behavior.'],['Add New Type','Open the IB type creation form.']]},
      {title:'IB Type table columns',items:[['Take Action','Open View & Edit for the selected type.'],['Type ID','Identifier assigned to the type.'],['Name','Type name.'],['Description','Description recorded for the type.'],['Registration','Registration setting displayed, such as Public, Private, or Restricted.'],['Status','Type status displayed as Enabled or Disabled.'],['Approval','Approval setting shown for the type.'],['No of IB','Number of IBs associated with the type.'],['No of Clients','Number of clients associated with the type.'],['Level','Level value displayed for the type.'],['No Of Tier','Tier count shown in the table.'],['Created Date','Date the type was created.'],['Reward Amount','Reward amount displayed for the type.']]},
      {title:'Add New IB Type form',items:[['Name · required','Enter the name for this IB type.'],['Description','Enter a description for the type.'],['Registration · required','Choose the registration setting. The filter reference shows Public, Private, and Restricted.'],['Approval · required','Set the approval option presented by the form.'],['Mask Email · required','Set the email masking option presented by the form.'],['Reward Condition · optional','Optional condition text/setting shown by the form.'],['Traders','Reward criterion field shown in the lower form.'],['Trading Volume in Lots','Reward criterion based on lot volume.'],['Trading Volume in USD','Reward criterion based on USD volume.'],['Status · required','The form says status can be Enabled only after levels and symbols are defined.'],['Cancel','Leave the form without saving.'],['Save & Continue','Save the form and continue to the next website step.']]},
      {title:'Filters and table display',items:[['Status filter','Choose Enabled or Disabled.'],['Registration filter','Choose Public, Private, or Restricted.'],['Level filter','Choose the level values shown by the website.'],['Column visibility','Use the column menu to show or hide available table columns.']]}
    ]
  },
  clients:{
    title:'Clients',summary:'See how the Clients page lists IB-linked customers, what each summary and table column means, and how the Link User to IB form is presented.',
    flow:['Open IB → Clients on the Zyvest website.','Review Total Clients, Total IB, Total Main IB, and Total Sub IB.','Search the client list or filter by IB Type, IB Status, Country, or Date.','Select View on a row to inspect that client record.','To associate a user with an IB, choose Link User to IB.','Search and select a User to Link, then search and select the IB Name. Both fields are required in the reference.','Select Add to submit on the Zyvest website, or Cancel to leave without submitting.','Return to the list and use its displayed values to confirm the association. This Help Center does not change client records.'],
    references:[['ib-clients-overview.png','Clients overview with summary cards, search, filters, actions, and client rows.'],['ib-clients-ib-type-filter.png','Clients IB Type filter.'],['ib-clients-ib-status-filter.png','Clients IB Status filter.'],['ib-clients-country-filter.png','Clients Country filter.'],['ib-clients-date-filter.png','Clients Date filter.'],['ib-clients-link-user-to-ib.png','Link User to IB dialog with the two required search fields.']],
    sections:[
      {title:'Summary cards and page controls',items:[['Total Clients','Total number of direct clients under IBs shown in the reference.'],['Total IB','Number of Introducing Brokers shown.'],['Total Main IB','Count of Main IB records displayed.'],['Total Sub IB','Count of Sub IB records displayed.'],['Search Clients','Search the visible client list.'],['IB Type','Filter clients by IB type.'],['IB Status','Filter clients by the displayed IB status.'],['Country','Filter clients by country.'],['Date','Filter client records by date.'],['Report','Open the report action shown in the toolbar.'],['View','Open the table display options.'],['Link User to IB','Open the form for selecting a user and an IB.']]},
      {title:'Clients table columns',items:[['Take Action','Open the row’s View action.'],['User ID','Zyvest identifier for the client.'],['Name','Name displayed for the client.'],['Country','Country recorded for the client.'],['Email','Email associated with the client.'],['IB Type','IB type displayed for the client association.'],['IB','IB association indicator/value displayed in the row.'],['IB Name','Name of the associated Introducing Broker.'],['Trades','Trade count displayed for the client.'],['Trading Volume in Lots','Trading volume in lots shown for the client.'],['Trading Volume in USD','Trading volume in USD shown for the client.'],['Reward','Reward value displayed for the client.'],['Reg Date','Registration date displayed for the client.']]},
      {title:'Link User to IB form',items:[['User to Link · required','Search for the user by name or ID and select the matching user.'],['IB Name · required','Search for and select the destination IB by name or ID.'],['Cancel','Close the form without submitting the association.'],['Add','Submit the selected user and IB association on the Zyvest website.']]}
    ]
  },
  'trading-groups':{title:'Trading Groups',comingSoon:true},report:{title:'Report',comingSoon:true},'reward-transaction':{title:'Reward Transaction',comingSoon:true},'ib-hierarchy':{title:'IB Hierarchy',comingSoon:true}
};

const ibModuleCards = [
  {id:'ib-management',title:'IB Management',summary:'Review IB requests, partner records, filters, and visible approval actions.'},
  {id:'ib-type',title:'IB Type',summary:'Understand type settings, registration options, reward criteria, and table fields.'},
  {id:'clients',title:'Clients',summary:'Explore client relationships, table columns, filters, and linking a user to an IB.'},
  {id:'trading-groups',title:'Trading Groups',summary:'This IB area is under construction.',comingSoon:true},
  {id:'report',title:'Report',summary:'This IB area is under construction.',comingSoon:true},
  {id:'reward-transaction',title:'Reward Transaction',summary:'This IB area is under construction.',comingSoon:true},
  {id:'ib-hierarchy',title:'IB Hierarchy',summary:'This IB area is under construction.',comingSoon:true}
];

const adminAreas = {
  dashboard: {
    title: 'Dashboard',
    summary: 'See the dashboard charts and the metrics shown in the reference.',
    charts: [
      { title: 'Activity chart', text: 'Plots activity across the dates shown on the chart.' },
      { title: 'Net Revenue Chart', text: 'Shows total revenue change over the displayed three-month period.' }
    ],
    metrics: [
      { group: 'Financial activity', items: [
        ['Total Deposit', 'Displays the total deposit value reported on the dashboard.'],
        ['Total Withdraw', 'Displays the total withdrawal value reported on the dashboard.'],
        ['Pending Deposit', 'Shows deposits currently marked as pending.'],
        ['Pending Withdraw', 'Shows withdrawals currently marked as pending.'],
        ['Pending IB Withdraw', 'Shows IB withdrawal items currently marked as pending.'],
        ['Total IB Withdraw', 'Displays the total IB withdrawal value reported on the dashboard.']
      ] },
      { group: 'Users and accounts', items: [
        ['KYC Unverified', 'Shows users whose identity verification is not marked verified.'],
        ['Total IB', 'Displays the dashboard total for Introducing Brokers.'],
        ['Demo Accounts', 'Shows the number of demo accounts.'],
        ['Live Accounts', 'Shows the number of live accounts.'],
        ['Active Users', 'Shows the active user total.'],
        ['Pending Bank Details', 'Shows bank detail items waiting for review.'],
        ['Pending IB Request', 'Shows Introducing Broker requests waiting for review.'],
        ['Total Users', 'Shows the total user count.']
      ] },
      { group: 'Support tickets', items: [
        ['Open Tickets', 'Shows support tickets that remain open.'],
        ['Closed Tickets', 'Shows support tickets marked closed.'],
        ['Escalated Tickets', 'Shows support tickets that have been escalated.']
      ] }
    ]
  },
  customers: {
    title: 'Customers',
    summary: 'Review customer records across User Management, KYC Management, Bank Account Management, and MT5 Management.',
    references: [
      { src: './screenshots/admin-customers-user-management.png', alt: 'Zyvest admin User Management screen with customer metrics, filters, and user records', caption: 'User Management · customer overview, KYC status, filters, and user records.' },
      { src: './screenshots/admin-customers-mt5-management.png', alt: 'Zyvest admin MT5 Management screen with account metrics, filters, and MT5 records', caption: 'MT5 Management · account counts, filters, and MT5 account records.' }
    ],
    sections: [
      { title: 'User Management', items: [
        ['Total Users', 'Counts the registered users shown in User Management.'],
        ['Active Users', 'Counts users whose account status is active.'],
        ['KYC Verified', 'Counts users who have completed KYC verification.'],
        ['Disabled Accounts', 'Counts accounts that are disabled.'],
        ['Search & filters', 'Search users, then narrow results by Status, Country, Profession, KYC Status, or Date.'],
        ['Row & page actions', 'View & Edit opens a user record. Report, View, and Add New User are shown in the toolbar.']
      ] },
      { title: 'User Management · table columns', items: [
        ['Take Action', 'Select a row or open its View & Edit action.'],
        ['User ID', 'Unique Zyvest identifier for the user.'],
        ['Name of the User', 'Name displayed for the user.'],
        ['Country', 'Country recorded on the user profile.'],
        ['KYC Status', 'Current identity verification status.'],
        ['Wallet Balance', 'Wallet amount displayed for the user.'],
        ['IB Status', 'Whether the user’s Introducing Broker status is enabled.'],
        ['IB ID', 'Identifier for the associated Introducing Broker, when present.'],
        ['Account Status', 'Current status of the user account.'],
        ['Email ID', 'Email address associated with the user.'],
        ['Phone Number', 'Phone number recorded for the user.'],
        ['Date of Submission', 'Date the user record or application was submitted.'],
        ['2FA', 'Whether two-factor authentication is active.'],
        ['Profession', 'Profession recorded on the user profile.'],
        ['DOB', 'Date of birth recorded on the user profile.']
      ] },
      { title: 'MT5 Management', items: [
        ['Total Users', 'Counts the users represented in MT5 management.'],
        ['Demo Accounts', 'Counts accounts created for practice trading.'],
        ['Live Accounts', 'Counts accounts created for live trading.'],
        ['Accounts / Requested', 'Switch between existing MT5 accounts and account requests.'],
        ['Search & filters', 'Search MT5 accounts and filter by Group Name, Country, Date, or Account Type.'],
        ['Row & page actions', 'View Details opens an account record. Report, View, and Add MT5 Account appear in the toolbar.']
      ] },
      { title: 'MT5 Management · table columns', items: [
        ['Take Action', 'Open View Details for the selected account.'],
        ['MT5 ID', 'Identifier assigned to the MT5 trading account.'],
        ['User ID', 'Zyvest identifier of the account owner.'],
        ['Name of the User', 'Name displayed for the account owner.'],
        ['Email ID', 'Email address associated with the account owner.'],
        ['Account Type', 'Whether the account is Live or Demo.'],
        ['Group Name', 'Trading group assigned to the account.'],
        ['Status', 'Current status of the MT5 account.'],
        ['Registration Date', 'Date the MT5 account was registered.']
      ] },
      { title: 'KYC Management', items: [
        ['KYC review area', 'Use this Customers tab to access KYC-related customer records and review information. The supplied reference shows the tab but not its detailed fields or actions.']
      ] },
      { title: 'Bank Account Management', items: [
        ['Bank details area', 'Use this Customers tab to access customer bank account information. The supplied reference shows the tab but not its detailed fields or actions.']
      ] }
    ]
  },
  transactions: {
    title: 'Transactions',
    summary: 'Review wallet balances and the pending deposit, withdrawal, and internal transfer queues shown in the supplied Zyvest Admin references.',
    references: [
      { src: './screenshots/admin-transactions-all-wallets.png', alt: 'Admin Transactions All Wallets screen with account totals and wallet records', caption: 'All Wallets · customer wallet overview, balance filters, and wallet records.' },
      { src: './screenshots/admin-transactions-deposit-wallet.png', alt: 'Admin pending deposits screen with Wallet selected', caption: 'Deposits · Wallet view with pending totals, filters, and transaction rows.' },
      { src: './screenshots/admin-transactions-deposit-mt5.png', alt: 'Admin pending deposits screen with MT5 selected', caption: 'Deposits · MT5 view with account identifiers and deposit details.' },
      { src: './screenshots/admin-transactions-withdraw-wallet.png', alt: 'Admin pending withdrawals screen with Wallet selected', caption: 'Withdrawals · Wallet view with withdrawal method and destination details.' },
      { src: './screenshots/admin-transactions-withdraw-mt5.png', alt: 'Admin pending withdrawals screen with MT5 selected', caption: 'Withdrawals · MT5 view with trading account identifiers and withdrawal details.' },
      { src: './screenshots/admin-transactions-transfer-wallet.png', alt: 'Admin internal transfer screen with Wallet selected', caption: 'Internal Transfer · Wallet view showing sender and recipient records.' },
      { src: './screenshots/admin-transactions-transfer-mt5.png', alt: 'Admin internal transfer screen with MT5 selected', caption: 'Internal Transfer · MT5 view showing source and destination trading accounts.' }
    ],
    sections: [
      { title: 'Transaction modules', items: [
        ['All Wallets', 'See each user’s wallet summary, including balance, bonus balance, IB status, and number of MT5 accounts.'],
        ['Deposits · Wallet', 'Review wallet deposit requests, their payment method, amount, destination, date, and status.'],
        ['Deposits · MT5', 'Review deposit requests associated with MT5 accounts, including the MT5 ID and account details.'],
        ['Withdrawals · Wallet', 'Review wallet withdrawal requests, including the bank or crypto destination and request status.'],
        ['Withdrawals · MT5', 'Review withdrawal requests linked to MT5 accounts, including the MT5 ID and payment destination.'],
        ['Internal Transfer · Wallet', 'Review who is sending and receiving a wallet transfer, the amount, date, and status.'],
        ['Internal Transfer · MT5', 'Review wallet transfer details alongside the source and destination MT5 account IDs.'],
        ['Filters and actions', 'Search or narrow the visible records with the on-screen filters. Report, View, and transaction actions are shown above the tables.']
      ] }
    ]
  },
  support: {
    title: 'Support',
    summary: 'Review support tickets, narrow the ticket list, and create a ticket for a selected user on the Zyvest website.',
    references: [
      { src: './screenshots/admin-support-ticket-list.png', alt: 'Admin Support ticket list with ticket summary cards, filters, table, and column menu', caption: 'Support ticket list · summary cards, search and filters, row actions, and configurable table columns.' },
      { src: './screenshots/admin-support-status-filter.png', alt: 'Support ticket list with the status filter open', caption: 'Status filter · Open, In Progress, Awaiting Reply, Escalated, Resolved, Reopened, and Closed.' },
      { src: './screenshots/admin-support-date-filter.png', alt: 'Support ticket list with date filter choices', caption: 'Date filter · Today, One Week, One Month, and One Year.' },
      { src: './screenshots/admin-support-type-filter.png', alt: 'Support ticket list with ticket type filter options', caption: 'Type filter · filter by ticket type, such as bug issue or feature request.' },
      { src: './screenshots/admin-support-team-filter.png', alt: 'Support ticket list with team filter choices', caption: 'Team filter · narrow tickets by the listed support team.' },
      { src: './screenshots/admin-support-priority-filter.png', alt: 'Support ticket list with priority filter choices', caption: 'Priority filter · high, low, medium, and critical.' },
      { src: './screenshots/admin-support-create-type.png', alt: 'Create New Ticket form with ticket type choices open', caption: 'Create ticket · select a ticket type, such as feature request or bug issue.' },
      { src: './screenshots/admin-support-create-priority.png', alt: 'Create New Ticket form with priority choices open', caption: 'Create ticket · set priority to high, low, medium, or critical.' },
      { src: './screenshots/admin-support-create-ticket.png', alt: 'Create New Ticket form with user target, ticket type, priority, title, description, and attachment controls', caption: 'Create New Ticket · select a user, enter the required details, optionally add a template or attachments, then create the ticket.' }
    ],
    flow: [
      'On the Zyvest website, open Admin → Support.',
      'Select Create Ticket to open the Create New Ticket form.',
      'Search for and select the Ticket Target user.',
      'Choose a Ticket Type and Ticket Priority.',
      'Enter the Ticket Title and Description; the screenshot marks these fields as required.',
      'Optionally select a ticket template or add attachments. The supplied form shows three attachment slots.',
      'Select Create Ticket to submit the form on the Zyvest website.',
      'Return to the ticket list and use the ticket ID and status to locate and follow the record.'
    ],
    sections: [
      { title: 'Support overview and controls', items: [
        ['Open Tickets', 'Count of tickets currently shown as open.'],
        ['Tickets In Progress', 'Count of tickets shown as being worked on.'],
        ['Closed Tickets', 'Count of tickets marked closed.'],
        ['Escalated Tickets', 'Count of tickets marked escalated.'],
        ['Search and filters', 'Search tickets or filter by Status, Priority, Team, Type, and Date.'],
        ['Report status', 'The supplied screen labels the ticket report summaries “Report Coming Soon.”'],
        ['Report, View, and Create Ticket', 'Report and View are toolbar controls; Create Ticket opens the form described above.']
      ] },
      { title: 'Ticket list columns', items: [
        ['Ticket Id', 'Unique reference used to identify a ticket.'],
        ['Raiser Id', 'Zyvest user ID of the person who raised the ticket.'],
        ['Priority', 'Urgency level assigned to the ticket.'],
        ['Ticket Type', 'Ticket category, such as bug issue or feature request.'],
        ['Title', 'Short subject describing the ticket.'],
        ['Status', 'Current ticket state shown in the list.'],
        ['Raiser Name', 'Name of the user who raised the ticket.'],
        ['Raiser Email', 'Email address associated with the ticket raiser.'],
        ['Created By', 'Indicates who created the ticket, such as User.'],
        ['Team', 'Support team assigned to the ticket.'],
        ['Assigned Emp', 'Employee assigned to handle the ticket, when assigned.'],
        ['Assigned Date', 'Date an employee was assigned.'],
        ['Created Date', 'Date the ticket was created.'],
        ['Updated Date', 'Most recent date the ticket record was updated.'],
        ['Toggle columns', 'Choose which available columns are displayed in the ticket table.']
      ] },
      { title: 'Create ticket form options', items: [
        ['Ticket Target', 'Search for the user the ticket is being created for.'],
        ['Ticket Type', 'Choose the category; the screenshots show feature request and bug issue.'],
        ['Ticket Priority', 'Choose high, low, medium, or critical.'],
        ['Ticket Title', 'Enter a short subject for the support request.'],
        ['Description', 'Describe the issue or request; formatting controls are available.'],
        ['Ticket Template', 'Optionally select a saved template to help prepare the description.'],
        ['Attachments', 'Add supporting files using the attachment slots shown in the form.'],
        ['Create Ticket', 'Submit the completed form on the Zyvest website.']
      ] },
      { title: 'Ticket status labels', items: [
        ['Open', 'Ticket is open in the support queue.'],
        ['In Progress', 'Ticket is marked as being handled.'],
        ['Awaiting Reply', 'The ticket is marked as waiting for a reply.'],
        ['Escalated', 'The ticket is marked as escalated for additional attention.'],
        ['Resolved', 'The ticket is marked as resolved.'],
        ['Reopened', 'A previously resolved or closed ticket has been reopened.'],
        ['Closed', 'The ticket is marked closed.']
      ] }
    ]
  },
  ib: { title: 'IB', directory: true, summary: 'Browse clear guides to IB Management, IB Type, and Clients. The remaining areas are marked under construction until their workflows are documented.' },
  bonus: { title: 'Bonus', comingSoon: true },
  'user-levels': { title: 'User Levels', comingSoon: true },
  settings: { title: 'Settings', comingSoon: true },
  tools: { title: 'Tools', comingSoon: true }
};

const routeDirectoryData = [
  { scope: 'Blueprint', title: 'End-to-End Platform Architecture', desc: 'Interactive 5-layer system blueprint & user account lifecycle matrix for first-time visitors.', hash: '#architecture', action: 'Open Architecture →' },
  { scope: 'Client Track', title: '01 · Authentication & Login Manual', desc: 'Email/password sign-in, Google OAuth routing, and password reset rules.', hash: '#module/login', action: 'Open Login Guide →' },
  { scope: 'Client Track', title: '02 · 4-Step Onboarding & KYC Manual', desc: 'Registration, 2:28 Email OTP, 3-stage KYC (10MB), Nominee, and Pending Review.', hash: '#module/signup', action: 'Open Signup Guide →' },
  { scope: 'Client Track', title: '03 · Profile, Account Types & 2FA', desc: 'Locked compliance fields, Display Name edits, Copier Group plans, Mail & App 2FA.', hash: '#module/profile', action: 'Open Profile Guide →' },
  { scope: 'Client Track', title: '04 · Wallet, Dashboard & Treasury', desc: 'Withdrawable Balance, Deposit/Withdraw, P2P Transfer, MT5, Bank Connect & USDT.', hash: '#module/wallet', action: 'Open Wallet Guide →' },
  { scope: 'B2B Partner', title: 'B2B Tiers & IB Framework', desc: 'Introducing Broker hierarchy, Copier/Standard/ECN/VIP specs, and partner rules.', hash: '#b2b', action: 'Open B2B Blueprint →' },
  { scope: 'Governance', title: 'Admin Back-Office & Audit Manual', desc: '17 Dashboard KPIs, Customer KYC audit, Wallet/MT5 queues, Support & IB controls.', hash: '#admin', action: 'Open Admin Guide →' },
  { scope: 'Knowledge Base', title: 'User & B2B FAQ Hub (21 Questions)', desc: 'Answers written for unknown users on locks, balance math, 2FA gates & IB tiers.', hash: '#faq', action: 'Browse All FAQs →' },
  { scope: 'Zero-API Demo', title: 'Offline Login → 2FA → Dashboard Demo', desc: 'Live client-side interactive simulation with zero backend calls or UAT links.', hash: '#demo', action: 'Launch Offline Demo ▶' }
];

const architectureLayers = [
  {
    id: 'layer-auth',
    layer: 'LAYER 01',
    title: 'Identity & KYC Onboarding',
    subtitle: 'Login, 2:28 OTP, 3-Stage KYC & Nominee',
    route: '#module/signup',
    summary: 'Every unknown visitor starts here. Accounts are created via standard credentials or Google OAuth, verified via a 2:28 Email OTP, and queued for compliance review.',
    components: [
      'Login Screen: Email/password, Google OAuth matching, Forgot Password reset link, language switcher.',
      'Step 1 (Sign up & OTP): Full Name, Email, optional Phone/Referral Code, Password & Terms -> 6-digit OTP (2:28 countdown).',
      'Step 2 (3-Stage KYC): Personal Details + Government ID upload (Passport, Aadhar, Voter ID, PAN <= 10MB JPEG/PNG/PDF) + Face Scan.',
      'Step 3 (Nominee) & Step 4 (Pending Review): Optional emergency authorization followed by Submission Under Review.'
    ],
    rules: [
      'Any KYC/Nominee step can use "Skip for Now", keeping Wallet financial actions locked until Admin approval.',
      'Approved status unlocks Wallet; Rejected status displays exact reason + document correction loop.',
      'Direct links: #module/login · #module/signup · #module/signup/kyc'
    ]
  },
  {
    id: 'layer-2fa',
    layer: 'LAYER 02',
    title: 'Mandatory 2FA Security Gate',
    subtitle: '"2FA Not Enabled" Check & Session Audit',
    route: '#module/profile',
    summary: 'Immediately after login, users without active 2FA encounter the mandatory "2FA not enabled" security gate protecting funds and trading terminals.',
    components: [
      'Channel 1 — Generate new code with mail: Sends a time-bound 6-digit passcode to registered Mail ID.',
      'Channel 2 — Open authenticator app: Displays QR code + manual secret key for Google Authenticator / Authy TOTP.',
      'Manage Profile Locks: Full Name, DOB, Address, Country, Phone, Email show Lock Icon; Display Name has inline Edit Icon.',
      'Login History & Change Password: Full timestamp, IP address, and device session trail.'
    ],
    rules: [
      'Withdrawals and sensitive security edits remain protected behind verified 2FA.',
      'Locked legal KYC fields can only be renewed via the KYC "Re-Setup" workflow.',
      'Direct links: #module/profile · #demo (test the 2FA gate live)'
    ]
  },
  {
    id: 'layer-wallet',
    layer: 'LAYER 03',
    title: 'Dashboard & Treasury Wallet',
    subtitle: 'Balances, Deposit, Withdraw, P2P & Bank Connect',
    route: '#module/wallet',
    summary: 'Unified financial command center separating unencumbered Withdrawable Balance from combined MT5 equity and pending Approval holds.',
    components: [
      'Balance Engine: Withdrawable Balance vs. Total Balance (MT5 + Wallet), Total Bonus / Unused Bonus, Approval in Progress.',
      'Deposit Engine: Deposit To Wallet (Fiat/Crypto) & Deposit To MT5 (Fiat/Crypto/Move Funds to MT5) + 10MB proof upload.',
      'Withdraw Engine: Withdraw from Wallet or MT5 with live balance checks moving payouts into Approval in Progress.',
      'P2P Transfer & Payout Rails: "Find User" recipient card verification, Bank Account Connect (/add_bank), and USDT Address whitelist.'
    ],
    rules: [
      'From Bank uses verified cards in My Bank Accounts; To Bank targets Zyvest Admin receiving accounts.',
      'Proof attachments strictly accept JPEG, PNG, or PDF up to 10MB each.',
      'Direct links: #module/wallet · #demo'
    ]
  },
  {
    id: 'layer-mt5',
    layer: 'LAYER 04',
    title: 'MT5 Execution & Account Plans',
    subtitle: 'Live/Demo Terminals, Copier Group & PAMM',
    route: '#b2b',
    summary: 'Trading execution layer hosting MetaTrader 5 Live and Demo accounts configured through the "Choose a plan that is right for you" tier engine.',
    components: [
      'Account Plans: Copier Group (0.0-1.2 pips, 1:500), Standard (1.0-1.8 pips), Raw Spread ECN (0.0+), and VIP Institutional (1:200).',
      'Create MT5 Modal: Provision Live or Demo accounts with selectable leverage (100, 200, 300, 500) and Initial Deposit.',
      'Internal MT5 Rebalancing: Zero-fee Move Funds to MT5 and MT5-to-MT5 internal transfers.',
      'Overall Profit/Loss Panel: Real-time Floating PnL, Net Realized PnL, and Open Position telemetry.'
    ],
    rules: [
      'Active MT5 equity counts toward Total Balance (MT5 + Wallet) while margin holds stay excluded from Withdrawable Balance.',
      'Copier Group automatically mirrors subscribed master trader strategies on the Copier module.',
      'Direct links: #b2b · #module/profile'
    ]
  },
  {
    id: 'layer-b2b',
    layer: 'LAYER 05',
    title: 'B2B IB Network & Admin Audit',
    subtitle: 'IB Tiers, Compliance Queue & Support Tickets',
    route: '#admin',
    summary: 'Governance and B2B partner layer enabling Introducing Broker onboarding, rebate distribution, KYC/transaction approvals, and multi-team Support.',
    components: [
      'Admin Dashboard: Activity & Net Revenue charts plus 17 live operational counters (Pending Deposit/Withdraw, KYC Unverified, Open Tickets).',
      'Transactions Queue: Separate operational auditing across All Wallets, Wallet/MT5 Deposits, Withdrawals, and Internal Transfers.',
      'B2B IB Management & Types: Main IB / Sub-IB tracking, Public/Private/Restricted registration, reward conditions & symbol assignment.',
      'Support Escalation Desk: Ticket list with Status, Priority (High/Critical), Team assignment, and ticket creation for target users.'
    ],
    rules: [
      'IB Types cannot become Enabled until both tier levels and trading symbols are configured.',
      'Admins audit attached 10MB Deposit & Bank Connect proof documents before approving ledger status transitions.',
      'Direct links: #b2b · #admin · #admin/ib'
    ]
  }
];

const zyvestFaqs = [
  {
    id: 'faq-new-user-journey',
    category: 'onboarding',
    categoryLabel: 'Onboarding & KYC',
    modules: ['login', 'signup'],
    featured: true,
    q: 'I am completely new to Zyvest — what is the exact step-by-step path from signup to trading?',
    a: '1) Register on Sign Up (or via Google) and verify your 6-digit Email OTP within 2:28. 2) Complete KYC (Personal Details, Government ID upload in JPEG/PNG/PDF up to 10MB, and Face Verification) plus optional Nominee Details. 3) Wait on "Submission Under Review" until Compliance approves your account. 4) Log in and pass the "2FA not enabled" gate (Email OTP or Authenticator app). 5) Enter your Dashboard/Wallet to connect a bank account, deposit funds, create an MT5 Live/Demo account, and start trading.',
    linkHash: '#architecture',
    linkLabel: 'Study Full Architecture Blueprint'
  },
  {
    id: 'faq-wallet-locked-pending',
    category: 'onboarding',
    categoryLabel: 'Onboarding & KYC',
    modules: ['signup', 'wallet'],
    featured: true,
    q: 'Why can I log into my Dashboard while my Wallet and Deposit/Withdraw buttons remain locked?',
    a: 'If your account status is "Pending" (Submission Under Review) or you clicked "Skip for Now" during KYC Document/Face Verification, Zyvest allows read-only access to the Dashboard status tracker while restricting capital movement. Once back-office compliance approves your KYC, the full Wallet (/user_wallet), Deposit, Withdraw, P2P Transfer, and Live MT5 provisioning unlock automatically.',
    linkHash: '#module/signup/admin-approval',
    linkLabel: 'View Step 4 · Pending KYC Rules'
  },
  {
    id: 'faq-2fa-gate',
    category: 'security',
    categoryLabel: '2FA & Profile',
    modules: ['login', 'profile'],
    featured: true,
    q: 'Right after signing in I see a "2FA not enabled" screen — can I skip it, and which option should I pick?',
    a: 'No, Two-Factor Authentication acts as a mandatory security gate before sensitive dashboard and capital controls are unlocked. You have two options: "Generate new code with mail" (quickest if you want a 6-digit OTP emailed directly to your registered Mail ID) or "Open authenticator app" (recommended for permanent security—scan the QR code or copy the setup key into Google Authenticator, Microsoft Authenticator, or Authy).',
    linkHash: '#demo',
    linkLabel: 'Test 2FA Gate in Offline Simulator'
  },
  {
    id: 'faq-withdrawable-vs-total',
    category: 'wallet',
    categoryLabel: 'Wallet & Treasury',
    modules: ['wallet'],
    featured: true,
    q: 'Why is my "Withdrawable Balance" lower than my "Total Balance (MT5 + Wallet)"?',
    a: '"Total Balance (MT5 + Wallet)" is your combined equity across your central Zyvest wallet and every MetaTrader 5 trading terminal (including active margin and trading credits). "Withdrawable Balance" shows only unencumbered, liquid wallet cash available for immediate payout or transfer—after subtracting active MT5 margin holds, open trade risk, pending withdrawal holds ("Approval in Progress"), and unvested bonuses.',
    linkHash: '#module/wallet',
    linkLabel: 'Inspect Balance Calculation Rules'
  },
  {
    id: 'faq-approval-in-progress',
    category: 'wallet',
    categoryLabel: 'Wallet & Treasury',
    modules: ['wallet'],
    featured: true,
    q: 'What happens to my money when I click Submit on Withdraw and see it under "Approval in Progress"?',
    a: 'Submitting a withdrawal immediately reserves the requested amount out of your Withdrawable Balance and places it into the "Approval in Progress" escrow counter. This prevents accidental double-spending or over-leveraging while the Zyvest finance & compliance team audits your destination Bank Account or USDT address and executes the payout.',
    linkHash: '#module/wallet',
    linkLabel: 'View Withdrawal Escrow Flow'
  },
  {
    id: 'faq-b2b-ib-model',
    category: 'b2b',
    categoryLabel: 'MT5 & B2B / IB',
    modules: ['profile', 'wallet'],
    featured: true,
    q: 'How does Zyvest\'s B2B Introducing Broker (IB) program and Copier Group work?',
    a: 'Zyvest supports a multi-tier B2B hierarchy (Main IB -> Sub-IB -> Linked Clients) with Public, Private, or Restricted registration modes. IB partners earn rebates tracked across direct client counts, trading volume in Lots, and trading volume in USD. On the trading side, the "Copier Group" Account Type offers floating spreads of 0.0-1.2 pips and leverage up to 1:500 specifically for copy trading syndicates.',
    linkHash: '#b2b',
    linkLabel: 'Open B2B & IB Framework'
  },
  {
    id: 'faq-otp-expired',
    category: 'onboarding',
    categoryLabel: 'Onboarding & KYC',
    modules: ['signup'],
    featured: false,
    q: 'My Email OTP 2:28 countdown timer ran out before I entered the code — what should I do?',
    a: 'Your account is not blocked. Directly underneath the 6-digit OTP field on the "Please verify your email" page, click "Resend OTP" to invalidate the expired code and receive a fresh 6-digit verification passcode.',
    linkHash: '#module/signup/step-1',
    linkLabel: 'View Step 1 · Sign up & OTP'
  },
  {
    id: 'faq-kyc-docs-limits',
    category: 'onboarding',
    categoryLabel: 'Onboarding & KYC',
    modules: ['signup'],
    featured: false,
    q: 'Which identity documents are accepted for KYC and why did my file upload fail?',
    a: 'Zyvest supports Passport, Aadhar Card, Voter ID, PAN Card, and additional searchable government IDs via the document dropdown search bar. Uploads fail only when a file violates format or size limits: strictly use JPEG, PNG, or PDF under 10 MB.',
    linkHash: '#module/signup/kyc',
    linkLabel: 'View Step 2 · KYC Requirements'
  },
  {
    id: 'faq-kyc-rejected',
    category: 'onboarding',
    categoryLabel: 'Onboarding & KYC',
    modules: ['signup', 'login'],
    featured: false,
    q: 'What if Compliance rejects my KYC submission? Do I need to create a brand-new account?',
    a: 'No, never create a duplicate account. Sign back in with your original email/Google account—Zyvest routes Rejected accounts to a banner explaining the exact rejection reason and opens a direct correction & document resubmission workflow.',
    linkHash: '#module/signup/admin-approval',
    linkLabel: 'View Rejection & Resubmission Flow'
  },
  {
    id: 'faq-google-oauth-routing',
    category: 'onboarding',
    categoryLabel: 'Onboarding & KYC',
    modules: ['login', 'signup'],
    featured: false,
    q: 'Why did clicking "Google Sign In" route me into Sign up instead of my Dashboard?',
    a: 'If the verified Google email matches an existing Zyvest user, login routes directly to your account state (Dashboard or Pending review). If your Google email is brand new on Zyvest, the consent screen authorizes sharing your name & profile picture and automatically starts Step 1/Step 2 onboarding.',
    linkHash: '#module/login',
    linkLabel: 'View Login Routing Rules'
  },
  {
    id: 'faq-profile-locks',
    category: 'security',
    categoryLabel: '2FA & Profile',
    modules: ['profile'],
    featured: false,
    q: 'Why can I edit my Display Name inline, while Full Name, DOB, Country, Phone, and Mail ID show a Lock icon?',
    a: 'Display Name is a platform handle that you can edit anytime using its Edit Icon. Legal identity fields (Full Name, Date of Birth, Address, Country) are locked to match your verified KYC documents for regulatory compliance—use KYC "Re-Setup" to renew legal documents. Phone Number and Mail ID updates require dedicated OTP confirmation.',
    linkHash: '#module/profile',
    linkLabel: 'View Manage Profile Field Rules'
  },
  {
    id: 'faq-nominee-purpose',
    category: 'security',
    categoryLabel: '2FA & Profile',
    modules: ['profile', 'signup'],
    featured: false,
    q: 'Who should I add under Nominee Details and what happens in an emergency?',
    a: 'A Nominee is an authorized emergency contact (Legal Name, Relation, Date of Birth, Email ID) designated to manage or claim your account funds in case of an emergency, strictly subject to Zyvest compliance verification under platform policy. You can add or update nominee info during onboarding Step 3 or later in Profile & Account.',
    linkHash: '#module/signup/nominee',
    linkLabel: 'View Nominee Rules'
  },
  {
    id: 'faq-deposit-wallet-vs-mt5',
    category: 'wallet',
    categoryLabel: 'Wallet & Treasury',
    modules: ['wallet'],
    featured: false,
    q: 'What is the difference between "Deposit To Wallet" and "Deposit To MT5 Account", and what does "Move Funds to MT5" do?',
    a: '"Deposit To Wallet" funds your central Zyvest balance via Fiat Currency (bank wire) or Crypto Currency. "Deposit To MT5 Account" lets you target a specific MT5 account ID directly using 3 transaction methods: Fiat Currency, Crypto Currency, OR "Move Funds to MT5"—an instant internal transfer from your existing Wallet balance with no proof screenshot required.',
    linkHash: '#module/wallet',
    linkLabel: 'Open Deposit Guide & Demo'
  },
  {
    id: 'faq-deposit-proof-rules',
    category: 'wallet',
    categoryLabel: 'Wallet & Treasury',
    modules: ['wallet'],
    featured: false,
    q: 'What proof rules apply when depositing Fiat or Crypto, and why must I enter the exact USD amount?',
    a: 'After selecting your "From Bank Account" (from My Bank Accounts) and "To Bank Account" (Zyvest Admin treasury bank), enter the exact transferred amount matching your payment receipt (the UI displays the real-time Converted Value below). Attach a clear payment screenshot/receipt via drag-and-drop or manual browse in JPEG, PNG, or PDF format (max 10 MB) so finance personnel can verify and credit your order.',
    linkHash: '#module/wallet',
    linkLabel: 'Test Deposit Proof Uploader'
  },
  {
    id: 'faq-p2p-find-user',
    category: 'wallet',
    categoryLabel: 'Wallet & Treasury',
    modules: ['wallet'],
    featured: false,
    q: 'How does P2P Wallet Transfer make sure I do not send money to the wrong account?',
    a: 'In the Transfer modal under "Wallet Transfer", type the recipient name or User ID (e.g. ZYVE-742) and click "Find User". The visual P2P flow card updates live to show your profile card (avatar, name, ID) pointing directly to the validated recipient card before you type the amount and click "Send Transfer Request".',
    linkHash: '#module/wallet',
    linkLabel: 'Test P2P Transfer Modal'
  },
  {
    id: 'faq-bank-connect-fields',
    category: 'wallet',
    categoryLabel: 'Wallet & Treasury',
    modules: ['wallet'],
    featured: false,
    q: 'What details are required to connect a Bank Account (/add_bank) for deposits and withdrawals?',
    a: 'Bank Account Connect requires Account Holder Name (matching your KYC legal name), Account Number, Country, Swift Code, Bank selection, Branch, and a Proof of Bank Account document up to 10 MB. IFSC Code, IBAN Number, and Bank Address are also provided (with IFSC/IBAN optional depending on your country\'s banking corridor).',
    linkHash: '#module/wallet',
    linkLabel: 'Open Bank Connect Modal Demo'
  },
  {
    id: 'faq-usdt-whitelist',
    category: 'wallet',
    categoryLabel: 'Wallet & Treasury',
    modules: ['wallet'],
    featured: false,
    q: 'How do I save a USDT address for crypto withdrawals?',
    a: 'Under "My USDT Address" on the Wallet page, click "+ Add New" to open the "Save Crypto Address" modal. Choose the cryptocurrency/network (e.g. USDT TRC-20 or ERC-20), paste your wallet address, and click "Save Address" to add it to your payout whitelist.',
    linkHash: '#module/wallet',
    linkLabel: 'Test Save Crypto Address Modal'
  },
  {
    id: 'faq-mt5-live-vs-demo',
    category: 'b2b',
    categoryLabel: 'MT5 & B2B / IB',
    modules: ['wallet', 'profile'],
    featured: false,
    q: 'How do I create a new MT5 Live or Demo account, and what leverage choices exist?',
    a: 'In the Wallet under "My MT5 Accounts", click "+ Add New" and toggle between "Live Account" and "Demo Account". Select your Account Type (such as Copier Grp), choose your Leverage (100, 200, 300, or 500), enter an Initial Deposit in USD, and click Submit.',
    linkHash: '#module/wallet',
    linkLabel: 'Test Create MT5 Modal'
  },
  {
    id: 'faq-account-types-comparison',
    category: 'b2b',
    categoryLabel: 'MT5 & B2B / IB',
    modules: ['profile'],
    featured: false,
    q: 'Which Account Type should I choose inside "Choose a plan that is right for you"?',
    a: 'Choose Copier Group (0.0-1.2 pips, up to 1:500) to follow master traders; Standard Account (1.0-1.8 pips, zero commission) for everyday discretionary trading; Raw Spread ECN (from 0.0 pips + $3.50/lot/side) for scalpers and EAs; or VIP / Institutional (from $10,000, custom volume rebates, 1:200 leverage) for B2B desks.',
    linkHash: '#b2b',
    linkLabel: 'Compare Full B2B Plan Matrix'
  },
  {
    id: 'faq-ib-enable-guardrail',
    category: 'b2b',
    categoryLabel: 'MT5 & B2B / IB',
    modules: ['profile'],
    featured: false,
    q: 'Why can\'t an Admin switch a newly created IB Type to "Enabled" right away?',
    a: 'Zyvest enforces a B2B configuration guardrail: an IB Type stays Disabled until its commission Levels/Tiers and eligible trading Symbols are explicitly configured and saved via the Add/Edit IB Type workflow.',
    linkHash: '#admin/ib',
    linkLabel: 'Inspect IB Type Documentation'
  },
  {
    id: 'faq-zero-api-offline',
    category: 'b2b',
    categoryLabel: 'MT5 & B2B / IB',
    modules: ['login', 'signup', 'profile', 'wallet'],
    featured: false,
    q: 'Does this Help Center send any API requests or expose internal UAT/production servers?',
    a: 'No. This B2B Help Center is 100% static and self-contained. Zero network/API calls (fetch, XHR, or external endpoints) exist anywhere on the user side, and all interactive modals (Login, 2FA Gate, Deposit, Withdraw, P2P Transfer, MT5, Bank Connect, Save Crypto Address) simulate state purely inside your browser memory.',
    linkHash: '#demo',
    linkLabel: 'Launch 100% Offline Simulator'
  }
];

const viewElements = {
  home: document.querySelector('#overviewView'),
  architecture: document.querySelector('#architectureView'),
  user: document.querySelector('#userView'),
  b2b: document.querySelector('#b2bView'),
  admin: document.querySelector('#adminView'),
  faq: document.querySelector('#faqView')
};
const grid = document.querySelector('#moduleGrid');
const search = document.querySelector('#searchInput');
const empty = document.querySelector('#emptyState');
let currentView = 'home';

const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

function attachImageFallbacks(root = document) {
  root.querySelectorAll('img[src*="./screenshots/"]').forEach(img => {
    if (img.dataset.fallbackBound) return;
    img.dataset.fallbackBound = '1';
    const applyFallback = () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = '1';
      const box = document.createElement('div');
      box.className = 'wireframe-fallback';
      const title = img.dataset.fallbackTitle || img.alt || 'Zyvest Reference Screen';
      const sub = img.dataset.fallbackSub || 'Platform UI architectural specification card';
      box.innerHTML = `<span class="wireframe-fallback-badge">ARCHITECTURAL VIEW</span><strong>${escapeHtml(title)}</strong><small>${escapeHtml(sub)}</small>`;
      img.replaceWith(box);
    };
    if (img.complete && img.naturalWidth === 0) {
      applyFallback();
    } else {
      img.addEventListener('error', applyFallback);
    }
  });
}

function updateUrlHash(hash) {
  if (!hash) return;
  const normalized = hash.startsWith('#') ? hash : `#${hash}`;
  if (window.location.hash !== normalized) {
    history.replaceState(null, '', normalized);
  }
}

function copyShareableRoute(hashText, btn) {
  const fullUrl = `${window.location.origin}${window.location.pathname}${hashText}`;
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(fullUrl).catch(() => {});
  }
  if (btn) {
    const old = btn.textContent;
    btn.textContent = 'Copied!';
    setTimeout(() => { btn.textContent = old; }, 1400);
  }
  showZyvestToast(`Direct link copied: ${hashText}`);
}

function setView(view, skipHash = false) {
  if (!viewElements[view]) return;
  currentView = view;
  Object.entries(viewElements).forEach(([name, element]) => {
    if (element) element.hidden = name !== view;
  });
  document.querySelectorAll('.nav-button').forEach(button => {
    button.classList.toggle('active', button.dataset.view === view);
  });
  document.querySelectorAll('.switch-button').forEach(button => {
    const isHomeUserDefault = view === 'home' && button.closest('#overviewView') && button.dataset.view === 'user';
    button.classList.toggle('selected', button.dataset.view === view || Boolean(isHomeUserDefault));
  });
  document.querySelector('.top-links')?.classList.remove('open');
  document.querySelector('#menuToggle')?.setAttribute('aria-expanded', 'false');
  if (!skipHash) {
    updateUrlHash(view === 'home' ? '#overview' : `#${view}`);
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderRouteDirectory() {
  const target = document.querySelector('#routeDirectoryGrid');
  if (!target) return;
  target.innerHTML = routeDirectoryData.map(item => `
    <article class="route-card">
      <div class="route-card-top">
        <span class="route-scope">${escapeHtml(item.scope)}</span>
        <button type="button" class="route-copy-btn" data-copy-hash="${escapeHtml(item.hash)}" title="Copy direct link ${escapeHtml(item.hash)}">Copy link</button>
      </div>
      <strong>${escapeHtml(item.title)}</strong>
      <p>${escapeHtml(item.desc)}</p>
      <div class="route-card-foot">
        <a href="${escapeHtml(item.hash)}" class="route-hash" data-direct-hash="${escapeHtml(item.hash)}">${escapeHtml(item.hash)}</a>
        <a href="${escapeHtml(item.hash)}" class="route-open-link" data-direct-hash="${escapeHtml(item.hash)}">${escapeHtml(item.action)}</a>
      </div>
    </article>
  `).join('');

  target.querySelectorAll('[data-copy-hash]').forEach(btn => {
    btn.addEventListener('click', () => copyShareableRoute(btn.dataset.copyHash, btn));
  });
  target.querySelectorAll('[data-direct-hash]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      navigateByHash(link.dataset.directHash);
    });
  });
}

function renderArchitectureInspector(layerId = architectureLayers[0].id) {
  const row = document.querySelector('#archNodesRow');
  const inspector = document.querySelector('#archInspector');
  if (!row || !inspector) return;

  row.innerHTML = architectureLayers.map(layer => `
    <button type="button" class="arch-node-btn ${layer.id === layerId ? 'active' : ''}" data-arch-layer="${layer.id}">
      <span class="arch-layer-num">${escapeHtml(layer.layer)}</span>
      <strong>${escapeHtml(layer.title)}</strong>
      <small>${escapeHtml(layer.subtitle)}</small>
    </button>
  `).join('');

  const active = architectureLayers.find(l => l.id === layerId) || architectureLayers[0];
  inspector.innerHTML = `
    <div class="section-head-split" style="margin-bottom:8px">
      <div>
        <span class="eyebrow">${escapeHtml(active.layer)} · SYSTEM SPECIFICATION</span>
        <h3 style="margin:4px 0;font-family:var(--display);font-size:1.25rem;color:var(--ink)">${escapeHtml(active.title)}</h3>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" class="pill-action" id="archCopyHashBtn">Copy ${escapeHtml(active.route)}</button>
        <a href="${escapeHtml(active.route)}" class="primary-button" style="padding:8px 14px;font-size:0.8rem;text-decoration:none" id="archOpenRouteBtn">Open Layer Guide →</a>
      </div>
    </div>
    <p style="margin:0;color:var(--muted);font-size:0.9rem;line-height:1.55">${escapeHtml(active.summary)}</p>
    <div class="arch-inspector-grid">
      <div class="arch-spec-box">
        <h4>Key Screens &amp; Capabilities</h4>
        <ul>${active.components.map(c => `<li>${escapeHtml(c)}</li>`).join('')}</ul>
      </div>
      <div class="arch-spec-box">
        <h4>Governance &amp; Security Constraints</h4>
        <ul>${active.rules.map(r => `<li>${escapeHtml(r)}</li>`).join('')}</ul>
      </div>
    </div>
  `;

  row.querySelectorAll('[data-arch-layer]').forEach(btn => {
    btn.addEventListener('click', () => renderArchitectureInspector(btn.dataset.archLayer));
  });
  inspector.querySelector('#archCopyHashBtn')?.addEventListener('click', e => copyShareableRoute(active.route, e.currentTarget));
  inspector.querySelector('#archOpenRouteBtn')?.addEventListener('click', e => {
    e.preventDefault();
    navigateByHash(active.route);
  });
}

function buildFaqAccordionHtml(items, openFirst = false) {
  return items.map((item, idx) => {
    const isOpen = openFirst && idx === 0;
    return `
      <article class="faq-item ${isOpen ? 'open' : ''}" id="${escapeHtml(item.id)}">
        <button type="button" class="faq-trigger" aria-expanded="${isOpen ? 'true' : 'false'}" data-faq-toggle="${escapeHtml(item.id)}">
          <div class="faq-trigger-meta">
            <div class="faq-tag-row">
              <span class="faq-cat-tag">${escapeHtml(item.categoryLabel)}</span>
              <code>#${escapeHtml(item.id)}</code>
            </div>
            <span class="faq-q-text">${escapeHtml(item.q)}</span>
          </div>
          <span class="faq-chevron" aria-hidden="true">+</span>
        </button>
        <div class="faq-body" ${isOpen ? '' : 'hidden'}>
          <div>${escapeHtml(item.a)}</div>
          <div class="faq-body-foot">
            <a href="${escapeHtml(item.linkHash)}" class="faq-related-link" data-direct-hash="${escapeHtml(item.linkHash)}">${escapeHtml(item.linkLabel)} →</a>
            <button type="button" class="route-copy-btn" data-copy-hash="#${escapeHtml(item.id)}">Copy FAQ Link</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function wireFaqContainer(container) {
  if (!container) return;
  container.querySelectorAll('[data-faq-toggle]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const article = trigger.closest('.faq-item');
      const body = article?.querySelector('.faq-body');
      const nowOpen = !article.classList.contains('open');
      article.classList.toggle('open', nowOpen);
      trigger.setAttribute('aria-expanded', String(nowOpen));
      if (body) body.hidden = !nowOpen;
    });
  });
  container.querySelectorAll('[data-direct-hash]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      navigateByHash(link.dataset.directHash);
    });
  });
  container.querySelectorAll('[data-copy-hash]').forEach(btn => {
    btn.addEventListener('click', () => copyShareableRoute(btn.dataset.copyHash, btn));
  });
}

let activeFaqCategory = 'all';
function renderAllFaqSections() {
  const overviewList = document.querySelector('#overviewFaqList');
  if (overviewList) {
    overviewList.innerHTML = buildFaqAccordionHtml(zyvestFaqs.filter(f => f.featured), true);
    wireFaqContainer(overviewList);
  }
  const userInline = document.querySelector('#userInlineFaqList');
  if (userInline) {
    userInline.innerHTML = buildFaqAccordionHtml(zyvestFaqs.filter(f => f.category === 'onboarding' || f.category === 'wallet').slice(0, 6), false);
    wireFaqContainer(userInline);
  }
  const b2bInline = document.querySelector('#b2bInlineFaqList');
  if (b2bInline) {
    b2bInline.innerHTML = buildFaqAccordionHtml(zyvestFaqs.filter(f => f.category === 'b2b'), true);
    wireFaqContainer(b2bInline);
  }
  renderFaqHub();
}

function renderFaqHub() {
  const hubList = document.querySelector('#faqHubList');
  const faqSearch = document.querySelector('#faqSearchInput');
  const faqEmpty = document.querySelector('#faqEmptyState');
  if (!hubList) return;
  const q = (faqSearch?.value || '').trim().toLowerCase();
  const filtered = zyvestFaqs.filter(item => {
    const catMatch = activeFaqCategory === 'all' || item.category === activeFaqCategory;
    const textMatch = !q || `${item.q} ${item.a} ${item.categoryLabel}`.toLowerCase().includes(q);
    return catMatch && textMatch;
  });
  hubList.innerHTML = buildFaqAccordionHtml(filtered, filtered.length > 0 && q.length === 0 && activeFaqCategory === 'all');
  wireFaqContainer(hubList);
  hubList.hidden = filtered.length === 0;
  if (faqEmpty) faqEmpty.hidden = filtered.length > 0;
}

function renderModuleGridInto(gridEl, emptyEl, queryText) {
  if (!gridEl) return;
  const query = (queryText || '').trim().toLowerCase();
  const visible = modules.filter(module => {
    let text = `${module.title} ${module.number || ''} ${module.step || ''} ${module.path} ${module.summary} ${module.flow.join(' ')} ${module.rules.join(' ')} ${module.checks.join(' ')}`;
    if (module.hasSubmodules) {
      Object.values(onboardingSubmodules).forEach(sub => {
        text += ` ${sub.title} ${sub.summary} ${sub.flow.join(' ')} ${sub.rules.join(' ')} ${sub.checks.join(' ')}`;
      });
    }
    return text.toLowerCase().includes(query);
  });
  gridEl.innerHTML = visible.map(module => `
    <button class="module-card" data-module="${module.id}" aria-label="Open ${escapeHtml(module.title)} guide">
      <div class="module-card-header">
        <span class="module-card-number">${escapeHtml(module.number || '')}</span>
        <span class="module-step-badge">${escapeHtml(module.step || '')}</span>
        <span class="module-icon">${module.icon}</span>
      </div>
      <span class="module-path">${escapeHtml(module.path)}</span>
      <strong>${escapeHtml(module.title)}</strong><span class="module-summary">${escapeHtml(module.summary)}</span>
      ${module.hasSubmodules ? '<div class="submodule-pill-list"><span class="submodule-pill">Step 1: Sign up</span><span class="submodule-pill">Step 2: KYC</span><span class="submodule-pill">Step 3: Nominee</span><span class="submodule-pill">Step 4: Pending KYC Approval</span></div>' : ''}
      ${module.id === 'profile' ? '<div class="submodule-pill-list"><span class="submodule-pill">User Level Upgrade</span><span class="submodule-pill">Account Types: Copier Group</span><span class="submodule-pill">Spread & Leverage</span><span class="submodule-pill">Manage Profile</span><span class="submodule-pill">KYC Re-Setup</span><span class="submodule-pill">2FA: Mail & App</span></div>' : ''}
      ${module.id === 'wallet' ? '<div class="submodule-pill-list"><span class="submodule-pill">Withdrawable Balance</span><span class="submodule-pill">Deposit to Wallet/MT5</span><span class="submodule-pill">Withdrawal Payouts</span><span class="submodule-pill">P2P & MT5 Transfer</span><span class="submodule-pill">MT5 Accounts</span><span class="submodule-pill">Bank Connect</span><span class="submodule-pill">USDT Address</span><span class="submodule-pill">Ledger History</span></div>' : ''}
      <span class="module-action"><span>Open manual &amp; demos <b>→</b></span><span class="module-route-tag">#module/${escapeHtml(module.id)}</span></span>
    </button>`).join('');
  if (emptyEl) emptyEl.hidden = visible.length > 0;
  gridEl.hidden = visible.length === 0;
  gridEl.querySelectorAll('[data-module]').forEach(button => button.addEventListener('click', () => openModule(button.dataset.module)));
}

function renderModules() {
  renderModuleGridInto(grid, empty, search?.value);
  const homeGrid = document.querySelector('#homeModuleGrid');
  const homeEmpty = document.querySelector('#homeEmptyState');
  const overviewSearch = document.querySelector('#overviewSearchInput');
  renderModuleGridInto(homeGrid, homeEmpty, overviewSearch?.value);
}

function openOnboardingSubmodule(id, opener) {
  const sub = onboardingSubmodules[id];
  if (!sub) return;
  updateUrlHash(`#module/signup/${id}`);
  const detail = document.createElement('section');
  detail.className = 'detail-page onboarding-subpage';
  detail.setAttribute('role', 'dialog');
  detail.setAttribute('aria-modal', 'true');
  detail.setAttribute('aria-labelledby', 'subDetailTitle');
  detail.innerHTML = `
    <div class="detail-topbar">
      <button class="back-link close-sub-detail">← Sign up guide</button>
      <span class="detail-counter">ZYVEST ONBOARDING · ${escapeHtml(sub.step.toUpperCase())} OF 04</span>
      <button class="close-button close-sub-detail" aria-label="Return to Sign up guide">×</button>
    </div>
    <div class="detail-content">
      <p class="eyebrow">HELP CENTER · ONBOARDING ${escapeHtml(sub.step.toUpperCase())}</p>
      <h1 id="subDetailTitle">${escapeHtml(sub.title)}</h1>
      <p class="detail-intro">${escapeHtml(sub.summary)}</p>
      <div class="flow-layout">
        <section class="detail-panel">
          <h2>Steps on the Zyvest website</h2>
          <ol class="flow-list">${sub.flow.map(step => `<li>${escapeHtml(step)}</li>`).join('')}</ol>
        </section>
        <section class="detail-panel check-panel">
          <h2>What to verify</h2>
          <ul>${sub.checks.map(check => `<li>${escapeHtml(check)}</li>`).join('')}</ul>
        </section>
      </div>
      <section class="detail-panel business-rules">
        <p class="eyebrow">IMPLEMENTATION RULES</p>
        <h2>Business rules & account states</h2>
        <ul>${sub.rules.map(rule => `<li>${escapeHtml(rule)}</li>`).join('')}</ul>
      </section>
    </div>`;
  document.body.append(detail);
  const close = () => {
    detail.remove();
    opener?.focus();
  };
  detail.querySelectorAll('.close-sub-detail').forEach(btn => btn.addEventListener('click', close));
  detail.addEventListener('click', event => { if (event.target === detail) close(); });
  detail.addEventListener('keydown', event => {
    event.stopPropagation();
    if (event.key === 'Escape') close();
    if (event.key === 'Tab') keepFocusInside(event, detail);
  });
  detail.querySelector('.close-button').focus();
}

const accountPlansData = [
  {
    id: 'copier-group',
    name: 'Copier Group',
    tag: 'Recommended for Copy Trading',
    icon: '👥',
    spreadRange: '0.0 – 1.2 pips',
    spreadType: 'Floating Spread',
    leverage: 'Up to 1:500',
    minDeposit: '$100',
    commission: '$3.00 / lot',
    execution: 'Instant Market Copy',
    featured: true,
    description: 'Designed specifically for copy trading participants. Automatically mirrors top-performing master traders with real-time execution and risk controls.',
    features: [
      'Automatic sync with master trader strategies',
      'Flexible leverage configuration (1:100 to 1:500)',
      'Tight floating spread range from 0.0 – 1.2 pips',
      'Automated equity stop-loss risk protection',
      'Full MT5 terminal & mobile app compatibility'
    ]
  },
  {
    id: 'standard',
    name: 'Standard Account',
    tag: 'Zero Commission',
    icon: '⚡',
    spreadRange: '1.0 – 1.8 pips',
    spreadType: 'Floating Spread',
    leverage: 'Up to 1:500',
    minDeposit: '$50',
    commission: '$0 (Built into spread)',
    execution: 'Market Execution',
    featured: false,
    description: 'The versatile all-round trading account for beginners and discretionary retail traders seeking zero-commission trading.',
    features: [
      'No added commissions per lot traded',
      'Competitive spread range starting from 1.0 pip',
      'High leverage up to 1:500 for flexible margin',
      'Access to 100+ FX pairs, indices, and metals',
      'Instant deposit and fast automated withdrawal'
    ]
  },
  {
    id: 'raw-spread',
    name: 'Raw Spread (ECN)',
    tag: 'Ultra-Low Spreads',
    icon: '💎',
    spreadRange: 'From 0.0 pips',
    spreadType: 'Raw Interbank',
    leverage: 'Up to 1:500',
    minDeposit: '$200',
    commission: '$3.50 / lot per side',
    execution: 'Direct Interbank Liquidity',
    featured: false,
    description: 'Tailored for day traders, scalpers, and algorithmic Expert Advisors demanding institutional spreads with no markup.',
    features: [
      'Raw interbank spread range starting from 0.0 pips',
      'Fixed low commission fee of $3.50 per lot',
      'High-speed execution via Equinix NY4 server farm',
      'No dealing desk (NDD) with zero requotes',
      'Unrestricted scalping, hedging, and EA trading'
    ]
  },
  {
    id: 'vip-investor',
    name: 'VIP / Institutional',
    tag: 'High Volume Tier',
    icon: '👑',
    spreadRange: 'From 0.0 pips',
    spreadType: 'Institutional Custom',
    leverage: 'Up to 1:200',
    minDeposit: '$10,000',
    commission: 'Volume Rebates Available',
    execution: 'Priority Prime Liquidity',
    featured: false,
    description: 'Premium institutional tier providing personalized liquidity streams, dedicated account management, and tailored margin rules.',
    features: [
      'Lowest institutional spread range on the platform',
      'Tailored leverage up to 1:200 with bespoke margin',
      'Dedicated private VIP account manager',
      'Complimentary ultra-low latency VPS hosting',
      'Priority queue for high-value wallet payouts'
    ]
  }
];

function openAccountTypesPlanModal(opener) {
  const detail = document.createElement('section');
  detail.className = 'detail-page plan-modal-dialog';
  detail.setAttribute('role', 'dialog');
  detail.setAttribute('aria-modal', 'true');
  detail.setAttribute('aria-labelledby', 'planModalTitle');
  detail.innerHTML = `
    <div class="detail-topbar">
      <button class="back-link close-plan-modal">← Profile guide</button>
      <span class="detail-counter">ZYVEST TRADING ACCOUNTS · PLAN CHOOSER</span>
      <button class="close-button close-plan-modal" aria-label="Close plan chooser">×</button>
    </div>
    <div class="detail-content">
      <div class="plan-modal-header">
        <p class="eyebrow"><span class="pulse"></span> ACCOUNT TYPES & TRADING PLANS</p>
        <h1 id="planModalTitle">Choose a plan that is right for you</h1>
        <p>Compare spreads, leverage, commissions, and execution models across Zyvest trading account types. Select any plan to view its complete specifications.</p>
      </div>

      <div class="plan-cards-grid">
        ${accountPlansData.map(plan => `
          <div class="plan-card ${plan.featured ? 'plan-featured' : ''}" data-plan-id="${plan.id}">
            <span class="plan-selected-badge">✓ ACTIVE SELECTION</span>
            <span class="plan-card-tag">${escapeHtml(plan.tag)}</span>
            <div class="plan-card-header">
              <span class="plan-card-icon">${plan.icon}</span>
              <h3 class="plan-card-title">${escapeHtml(plan.name)}</h3>
            </div>
            <p style="margin:0 0 10px;font-size:0.825rem;color:var(--muted);line-height:1.45">${escapeHtml(plan.description)}</p>
            
            <div class="plan-metric-boxes">
              <div class="plan-metric-box">
                <span class="plan-metric-label">Range of Spread</span>
                <span class="plan-metric-value">${escapeHtml(plan.spreadRange)}</span>
              </div>
              <div class="plan-metric-box">
                <span class="plan-metric-label">Max Leverage</span>
                <span class="plan-metric-value">${escapeHtml(plan.leverage)}</span>
              </div>
            </div>

            <ul class="plan-details-list">
              <li><strong>Min Deposit:</strong>&nbsp;${escapeHtml(plan.minDeposit)}</li>
              <li><strong>Commission:</strong>&nbsp;${escapeHtml(plan.commission)}</li>
              <li><strong>Execution:</strong>&nbsp;${escapeHtml(plan.execution)}</li>
              ${plan.features.slice(0, 3).map(f => `<li>${escapeHtml(f)}</li>`).join('')}
            </ul>

            <button type="button" class="plan-select-btn" data-select-plan="${plan.id}">
              ${plan.id === 'copier-group' ? 'Select Copier Plan' : 'Select Plan'}
            </button>
          </div>
        `).join('')}
      </div>

      <div id="planSelectionToast" class="twofa-live-feedback feedback-success" style="margin-top:20px" hidden></div>

      <aside class="admin-reference-note" style="margin-top:22px">
        <strong>About Account Types & Plans</strong>
        <p>This module illustrates the plan chooser workflow on the Zyvest website. Account spreads fluctuate dynamically based on market liquidity and tier conditions. Leverage settings determine required margin and can be adjusted within allowed account limits.</p>
      </aside>
    </div>`;

  document.body.append(detail);
  const close = () => {
    detail.remove();
    opener?.focus();
  };
  detail.querySelectorAll('.close-plan-modal').forEach(btn => btn.addEventListener('click', close));
  detail.addEventListener('click', event => { if (event.target === detail) close(); });
  detail.addEventListener('keydown', event => {
    event.stopPropagation();
    if (event.key === 'Escape') close();
    if (event.key === 'Tab') keepFocusInside(event, detail);
  });

  const toast = detail.querySelector('#planSelectionToast');
  detail.querySelectorAll('[data-select-plan]').forEach(btn => {
    btn.addEventListener('click', () => {
      const planId = btn.dataset.selectPlan;
      const plan = accountPlansData.find(p => p.id === planId);
      detail.querySelectorAll('.plan-card').forEach(c => c.classList.remove('plan-selected'));
      const activeCard = detail.querySelector(`[data-plan-id="${planId}"]`);
      if (activeCard) activeCard.classList.add('plan-selected');
      if (toast && plan) {
        toast.hidden = false;
        toast.innerHTML = `<strong>✓ Plan Selected: ${escapeHtml(plan.name)}</strong> (Range of Spread: <code>${escapeHtml(plan.spreadRange)}</code>, Leverage: <code>${escapeHtml(plan.leverage)}</code>). In your live Zyvest portal, new MT5 accounts will be provisioned under this tier.`;
        toast.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });

  detail.querySelector('.close-button').focus();
}

function openAuthenticatorModal(opener) {
  const detail = document.createElement('section');
  detail.className = 'detail-page authenticator-modal-dialog';
  detail.setAttribute('role', 'dialog');
  detail.setAttribute('aria-modal', 'true');
  detail.setAttribute('aria-labelledby', 'authModalTitle');
  detail.innerHTML = `
    <div class="detail-topbar">
      <button class="back-link close-auth-modal">← Profile guide</button>
      <span class="detail-counter">ZYVEST SECURITY · 2FA SETUP</span>
      <button class="close-button close-auth-modal" aria-label="Close authenticator setup">×</button>
    </div>
    <div class="detail-content" style="text-align:center">
      <p class="eyebrow"><span class="pulse"></span> TWO-FACTOR AUTHENTICATION</p>
      <h1 id="authModalTitle" style="font-size:1.45rem;margin:6px 0 10px">Open Authenticator App</h1>
      <p style="margin:0 auto 16px;color:var(--muted);font-size:0.875rem">Scan the QR code with Google Authenticator, Microsoft Authenticator, or Authy, or copy the setup key manually.</p>

      <div class="auth-step-box">
        <div class="auth-qr-frame">
          <svg width="140" height="140" viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Simulated Authenticator QR Code">
            <rect width="140" height="140" fill="#ffffff"/>
            <rect x="10" y="10" width="35" height="35" fill="#087950"/>
            <rect x="17" y="17" width="21" height="21" fill="#ffffff"/>
            <rect x="22" y="22" width="11" height="11" fill="#087950"/>
            <rect x="95" y="10" width="35" height="35" fill="#087950"/>
            <rect x="102" y="17" width="21" height="21" fill="#ffffff"/>
            <rect x="107" y="22" width="11" height="11" fill="#087950"/>
            <rect x="10" y="95" width="35" height="35" fill="#087950"/>
            <rect x="17" y="102" width="21" height="21" fill="#ffffff"/>
            <rect x="22" y="107" width="11" height="11" fill="#087950"/>
            <rect x="52" y="15" width="10" height="10" fill="#087950"/>
            <rect x="70" y="20" width="14" height="8" fill="#087950"/>
            <rect x="55" y="35" width="8" height="16" fill="#087950"/>
            <rect x="70" y="45" width="18" height="10" fill="#087950"/>
            <rect x="55" y="65" width="30" height="10" fill="#087950"/>
            <rect x="15" y="55" width="10" height="25" fill="#087950"/>
            <rect x="35" y="65" width="10" height="15" fill="#087950"/>
            <rect x="95" y="55" width="15" height="10" fill="#087950"/>
            <rect x="115" y="65" width="15" height="18" fill="#087950"/>
            <rect x="55" y="85" width="12" height="20" fill="#087950"/>
            <rect x="75" y="85" width="16" height="14" fill="#087950"/>
            <rect x="95" y="95" width="15" height="20" fill="#087950"/>
            <rect x="115" y="105" width="15" height="15" fill="#087950"/>
            <rect x="55" y="115" width="30" height="12" fill="#087950"/>
          </svg>
        </div>
        <p style="margin:4px 0;font-size:0.78rem;color:var(--muted)">Account: <strong>Zyvest Capital (Kabir Singh)</strong></p>
        <div class="auth-key-display">
          <code>ZYV-7892-AUTH-KBR9</code>
          <button type="button" class="btn-copy-code" id="btnCopyAuthCode">Copy Key</button>
        </div>
      </div>

      <div style="margin-top:16px">
        <label style="display:block;font-size:0.8125rem;font-weight:700;color:var(--ink);margin-bottom:6px">Enter 6-digit Authenticator Code:</label>
        <div class="totp-input-row">
          <input type="text" maxlength="1" class="totp-digit" value="4" aria-label="Digit 1">
          <input type="text" maxlength="1" class="totp-digit" value="8" aria-label="Digit 2">
          <input type="text" maxlength="1" class="totp-digit" value="2" aria-label="Digit 3">
          <input type="text" maxlength="1" class="totp-digit" value="9" aria-label="Digit 4">
          <input type="text" maxlength="1" class="totp-digit" value="1" aria-label="Digit 5">
          <input type="text" maxlength="1" class="totp-digit" value="6" aria-label="Digit 6">
        </div>
        <button type="button" class="btn-action-primary" id="btnVerifyTotp" style="width:100%;justify-content:center;padding:11px">
          Verify & Enable Authenticator 2FA
        </button>
      </div>

      <div id="authSuccessNotice" class="twofa-live-feedback feedback-success" style="margin-top:14px" hidden></div>
    </div>`;

  document.body.append(detail);
  const close = () => {
    detail.remove();
    opener?.focus();
  };
  detail.querySelectorAll('.close-auth-modal').forEach(btn => btn.addEventListener('click', close));
  detail.addEventListener('click', event => { if (event.target === detail) close(); });
  detail.addEventListener('keydown', event => {
    event.stopPropagation();
    if (event.key === 'Escape') close();
    if (event.key === 'Tab') keepFocusInside(event, detail);
  });

  const copyBtn = detail.querySelector('#btnCopyAuthCode');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      copyBtn.textContent = 'Copied!';
      setTimeout(() => { copyBtn.textContent = 'Copy Key'; }, 1800);
    });
  }

  const verifyBtn = detail.querySelector('#btnVerifyTotp');
  const notice = detail.querySelector('#authSuccessNotice');
  if (verifyBtn && notice) {
    verifyBtn.addEventListener('click', () => {
      notice.hidden = false;
      notice.innerHTML = `<strong>✓ 2FA Verified & Active!</strong> Authenticator app paired successfully. Subsequent logins and withdrawals will require this 6-digit code.`;
    });
  }

  detail.querySelector('.close-button').focus();
}

function showZyvestToast(message) {
  const existing = document.querySelector('.zyvest-toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'zyvest-toast';
  toast.innerHTML = `<span>✓</span><span>${escapeHtml(message)}</span>`;
  document.body.append(toast);
  setTimeout(() => toast.remove(), 4000);
}

const zyvestDemoState = {
  user: { name: 'Baasha', id: 'ZYVE-500', email: 'kabir.singh@example.com' },
  withdrawableBalance: 183750.50,
  totalBalance: 233401.74,
  totalBonus: 0.00,
  approvalInProgress: 3831.46,
  monthlyTransactions: 180780.00,
  mt5Accounts: [
    { id: '3033599', label: 'Live - Zyvest Gold', balance: 64.00, bonus: 0.00, leverage: 200, type: 'Live' },
    { id: '3033598', label: 'Live - Bug Test', balance: 112.00, bonus: 0.00, leverage: 200, type: 'Live' },
    { id: '3033597', label: 'Live - Copier Grp', balance: 162.00, bonus: 0.00, leverage: 200, type: 'Live' }
  ],
  bankAccounts: [
    { bank: 'State Bank of India', masked: '5058 **** **** 5888', country: 'India', holder: 'Baasha' }
  ],
  cryptoAddresses: [
    { network: 'USDT (TRC-20)', address: 'TXYZ98234ab89cdef761234' },
    { network: 'USDT (ERC-20)', address: '0x71C...8976F' }
  ],
  transactions: [
    { name: 'Copy Master Subscription Fee Debit', date: '26/11/2026', status: 'Approved', type: 'Debit', module: 'Copier', amount: '10.0000' },
    { name: 'Copy Master Subscription Fee Credit', date: '26/11/2026', status: 'Approved', type: 'Credit', module: 'Copier', amount: '10.0000' },
    { name: 'Wallet Withdrawal', date: '24/11/2026', status: 'Pending', type: 'Debit', module: 'General', amount: '100.0000' },
    { name: 'Wallet Withdrawal', date: '24/11/2026', status: 'Pending', type: 'Debit', module: 'General', amount: '251.0000' },
    { name: 'Wallet Deposit', date: '24/11/2026', status: 'Pending', type: 'Credit', module: 'General', amount: '103.0000' },
    { name: 'Wallet Deposit', date: '24/11/2026', status: 'Pending', type: 'Credit', module: 'General', amount: '100.0000' }
  ]
};

function formatUsd(num) {
  return '$' + Number(num || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function addLocalTx(name, type, moduleName, amount, status = 'Pending') {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  zyvestDemoState.transactions.unshift({
    name,
    date: `${dd}/${mm}/${yyyy}`,
    status,
    type,
    module: moduleName,
    amount: Number(amount || 0).toFixed(4)
  });
}

function openDepositModalDemo(opener, onUpdate) {
  const overlay = document.createElement('div');
  overlay.className = 'zyvest-modal-overlay';
  overlay.innerHTML = `
    <div class="zyvest-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="depTitle">
      <button type="button" class="zyvest-exact-close close-modal" aria-label="Close modal">×</button>
      <div class="zyvest-green-banner-card">
        <span class="white-dot"></span>
        <h2 id="depTitle">Deposit to your wallet</h2>
        <p>Transfer funds easily to your wallet</p>
        <div class="instructions-title">Deposit Instructions</div>
        <ol class="instructions-list">
          <li>Copy the bank details and initiate a wire transfer</li>
          <li>Upload the transaction proof when submitting the payment order.</li>
          <li>Enter the transferred amount as per the proof.</li>
          <li>Your deposit will be processed once funds reach admin bank account.</li>
        </ol>
      </div>
      <div class="zyvest-form-side">
        <div class="zyvest-exact-tabs">
          <button type="button" class="zyvest-exact-tab active" data-dep-tab="wallet">Deposit To Wallet</button>
          <button type="button" class="zyvest-exact-tab" data-dep-tab="mt5">Deposit To MT5 Account</button>
        </div>

        <div class="zyvest-exact-group" id="mt5AccountSelectRow" style="display:none">
          <label class="zyvest-exact-label">Select MT5 Account <span class="req">*</span></label>
          <select class="zyvest-exact-select" id="depMt5Select">
            ${zyvestDemoState.mt5Accounts.map(acc => `<option value="${escapeHtml(acc.id)}">${escapeHtml(acc.label)} (${escapeHtml(acc.id)}) — ${formatUsd(acc.balance)}</option>`).join('')}
          </select>
        </div>

        <div class="zyvest-exact-group">
          <label class="zyvest-exact-label">Transaction Method <span class="req">*</span></label>
          <div class="zyvest-exact-tabs" style="margin-bottom:0">
            <button type="button" class="zyvest-exact-tab active" data-method="fiat">Fiat Currency</button>
            <button type="button" class="zyvest-exact-tab" data-method="crypto">Crypto Currency</button>
            <button type="button" class="zyvest-exact-tab" data-method="move" id="moveFundsTab" style="display:none">Move Funds to MT5</button>
          </div>
        </div>

        <div class="zyvest-exact-group" id="bankRoutingRow">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            <div>
              <label class="zyvest-exact-label">From Bank Account <span class="req">*</span></label>
              <select class="zyvest-exact-select" id="fromBankSelect">
                ${zyvestDemoState.bankAccounts.map(b => `<option>${escapeHtml(b.bank)} (${escapeHtml(b.masked)})</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="zyvest-exact-label">To Bank Account <span class="req">*</span></label>
              <select class="zyvest-exact-select" id="toBankSelect">
                <option>Zyvest Treasury Admin Bank</option>
              </select>
            </div>
          </div>
        </div>

        <div class="zyvest-exact-group" id="emailWireToggleRow" style="display:none">
          <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:#333;cursor:pointer">
            <input type="checkbox" checked> Send bank details to my email
          </label>
        </div>

        <div class="zyvest-exact-group">
          <label class="zyvest-exact-label">Amount in USD <span class="req">*</span></label>
          <input type="number" class="zyvest-exact-input" id="depAmountInput" value="500" min="1" placeholder="Enter amount">
          <span style="font-size:11.5px;color:#00a663;font-weight:600;margin-top:3px" id="depConvertedTag">Converted value: ~500.00 USD / USDT</span>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
          <div class="zyvest-exact-group">
            <label class="zyvest-exact-label">Write Note</label>
            <input type="text" class="zyvest-exact-input" placeholder="Write note here">
          </div>
          <div class="zyvest-exact-group">
            <label class="zyvest-exact-label">Enter campaign code</label>
            <div style="display:flex;gap:6px">
              <input type="text" class="zyvest-exact-input" id="campCodeInput" placeholder="Enter campaign code">
              <button type="button" class="zyvest-exact-btn-black" id="btnApplyCode">Apply</button>
            </div>
          </div>
        </div>

        <div class="zyvest-exact-group" id="depUploadGroup">
          <label class="zyvest-exact-label" style="font-size:11.5px;color:#555">
            Capture screenshot of payment / Transaction and upload it below, so that your transaction can be verified by our personnel
          </label>
          <div class="zyvest-exact-dropzone" id="depDropzone">
            <div class="dropzone-icon">📋</div>
            <div class="dropzone-main-text" id="dropzoneText">Choose files or drag & drop them here</div>
            <div class="dropzone-sub-text">JPEG, PNG, PDF formats, up to 10MB each</div>
            <input type="file" id="depFileInput" accept=".jpg,.jpeg,.png,.pdf" style="display:none">
          </div>
        </div>

        <div class="zyvest-exact-actions">
          <button type="button" class="zyvest-exact-btn-cancel close-modal">Cancel</button>
          <button type="button" class="zyvest-exact-btn-submit" id="btnSubmitDeposit">Submit</button>
        </div>
      </div>
    </div>`;

  document.body.append(overlay);
  const close = () => { overlay.remove(); opener?.focus(); };
  overlay.querySelectorAll('.close-modal').forEach(b => b.addEventListener('click', close));
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  overlay.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  const tabs = overlay.querySelectorAll('[data-dep-tab]');
  const mt5Row = overlay.querySelector('#mt5AccountSelectRow');
  const moveTab = overlay.querySelector('#moveFundsTab');
  const emailRow = overlay.querySelector('#emailWireToggleRow');
  const modalTitle = overlay.querySelector('#depTitle');
  let activeDepTarget = 'wallet';
  let activeMethod = 'fiat';

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeDepTarget = tab.dataset.depTab;
      const isMt5 = activeDepTarget === 'mt5';
      mt5Row.style.display = isMt5 ? 'flex' : 'none';
      moveTab.style.display = isMt5 ? 'inline-block' : 'none';
      emailRow.style.display = isMt5 ? 'flex' : 'none';
      modalTitle.textContent = isMt5 ? 'Deposit to MT5 Account' : 'Deposit to your wallet';
    });
  });

  const methodTabs = overlay.querySelectorAll('[data-method]');
  const bankRoutingRow = overlay.querySelector('#bankRoutingRow');
  const uploadGroup = overlay.querySelector('#depUploadGroup');

  methodTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      methodTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeMethod = tab.dataset.method;
      const isMove = activeMethod === 'move';
      bankRoutingRow.style.display = isMove ? 'none' : 'block';
      uploadGroup.style.display = isMove ? 'none' : 'flex';
    });
  });

  const amtInput = overlay.querySelector('#depAmountInput');
  const convTag = overlay.querySelector('#depConvertedTag');
  amtInput?.addEventListener('input', () => {
    const val = parseFloat(amtInput.value) || 0;
    convTag.textContent = `Converted value: ~${val.toFixed(2)} USD / USDT`;
  });

  const campInput = overlay.querySelector('#campCodeInput');
  const applyBtn = overlay.querySelector('#btnApplyCode');
  applyBtn?.addEventListener('click', () => {
    const code = campInput.value.trim().toUpperCase();
    if (code) {
      showZyvestToast(`Promo code "${code}" applied locally! Bonus eligibility activated.`);
    } else {
      campInput.focus();
    }
  });

  const dropzone = overlay.querySelector('#depDropzone');
  const fileInput = overlay.querySelector('#depFileInput');
  const dropText = overlay.querySelector('#dropzoneText');
  dropzone?.addEventListener('click', () => fileInput.click());
  fileInput?.addEventListener('change', () => {
    if (fileInput.files.length > 0) {
      dropText.textContent = `✓ Attached: ${fileInput.files[0].name} (${(fileInput.files[0].size / 1024 / 1024).toFixed(2)} MB)`;
    }
  });

  overlay.querySelector('#btnSubmitDeposit')?.addEventListener('click', () => {
    const amt = Math.max(0, parseFloat(amtInput.value) || 0);
    if (amt <= 0) { amtInput.focus(); return; }
    if (activeDepTarget === 'mt5' && activeMethod === 'move') {
      const mt5Id = overlay.querySelector('#depMt5Select')?.value;
      const acc = zyvestDemoState.mt5Accounts.find(a => a.id === mt5Id);
      if (amt <= zyvestDemoState.withdrawableBalance && acc) {
        zyvestDemoState.withdrawableBalance -= amt;
        acc.balance += amt;
        addLocalTx(`Move Funds to MT5 (${acc.id})`, 'Credit', 'General', amt, 'Approved');
      }
    } else {
      zyvestDemoState.monthlyTransactions += amt;
      addLocalTx(activeDepTarget === 'mt5' ? 'MT5 Deposit' : 'Wallet Deposit', 'Credit', 'General', amt, 'Pending');
    }
    close();
    onUpdate?.();
    showZyvestToast(`Deposit request of ${formatUsd(amt)} recorded locally (no API call).`);
  });
}

function openWithdrawModalDemo(opener, onUpdate) {
  const overlay = document.createElement('div');
  overlay.className = 'zyvest-modal-overlay';
  overlay.innerHTML = `
    <div class="zyvest-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="wdTitle">
      <button type="button" class="zyvest-exact-close close-modal" aria-label="Close modal">×</button>
      <div class="zyvest-green-banner-card">
        <span class="white-dot"></span>
        <h2 id="wdTitle">Withdraw from your wallet</h2>
        <p>Request payouts directly to your verified bank account or USDT wallet</p>
        <div class="zyvest-withdrawable-pill">
          <div style="font-size:10.5px;opacity:0.88;text-transform:uppercase;letter-spacing:.6px">Withdrawable Balance</div>
          <div style="font-size:20px;font-weight:800;margin-top:2px" id="wdBannerAvail">${formatUsd(zyvestDemoState.withdrawableBalance)}</div>
        </div>
        <div class="instructions-title">Withdrawal Rules</div>
        <ol class="instructions-list">
          <li>Select Wallet or MT5 Account as the withdrawal source.</li>
          <li>Choose Fiat (Bank) or Crypto (USDT) payout destination.</li>
          <li>Amount cannot exceed current Withdrawable Balance.</li>
          <li>Payout funds move to Approval in Progress during compliance review.</li>
        </ol>
      </div>
      <div class="zyvest-form-side">
        <div class="zyvest-exact-tabs">
          <button type="button" class="zyvest-exact-tab active" data-wd-tab="wallet">Withdraw From Wallet</button>
          <button type="button" class="zyvest-exact-tab" data-wd-tab="mt5">Withdraw From MT5</button>
        </div>

        <div class="zyvest-exact-group" id="wdMt5Row" style="display:none">
          <label class="zyvest-exact-label">Select MT5 Account <span class="req">*</span></label>
          <select class="zyvest-exact-select" id="wdMt5Select">
            ${zyvestDemoState.mt5Accounts.map(acc => `<option value="${escapeHtml(acc.id)}">${escapeHtml(acc.label)} (${escapeHtml(acc.id)}) — ${formatUsd(acc.balance)}</option>`).join('')}
          </select>
        </div>

        <div class="zyvest-exact-group">
          <label class="zyvest-exact-label">Payout Method <span class="req">*</span></label>
          <div class="zyvest-exact-tabs" style="margin-bottom:0">
            <button type="button" class="zyvest-exact-tab active" data-wd-method="fiat">Fiat Currency</button>
            <button type="button" class="zyvest-exact-tab" data-wd-method="crypto">Crypto Currency</button>
          </div>
        </div>

        <div class="zyvest-exact-group" id="wdBankRow">
          <label class="zyvest-exact-label">To Bank Account <span class="req">*</span></label>
          <select class="zyvest-exact-select">
            ${zyvestDemoState.bankAccounts.map(b => `<option>${escapeHtml(b.bank)} (${escapeHtml(b.masked)})</option>`).join('')}
          </select>
        </div>

        <div class="zyvest-exact-group" id="wdCryptoRow" style="display:none">
          <label class="zyvest-exact-label">To USDT Address <span class="req">*</span></label>
          <select class="zyvest-exact-select">
            ${zyvestDemoState.cryptoAddresses.map(c => `<option>${escapeHtml(c.network)} — ${escapeHtml(c.address)}</option>`).join('')}
          </select>
        </div>

        <div class="zyvest-exact-group">
          <label class="zyvest-exact-label">Amount in USD <span class="req">*</span></label>
          <input type="number" class="zyvest-exact-input" id="wdAmountInput" value="250" min="1" placeholder="Enter withdrawal amount">
          <span style="font-size:11.5px;color:#00a663;font-weight:600;margin-top:3px" id="wdConvertedTag">Converted payout: ~250.00 USD / USDT</span>
        </div>

        <div class="zyvest-exact-group">
          <label class="zyvest-exact-label">Write Note (Optional)</label>
          <input type="text" class="zyvest-exact-input" placeholder="Write withdrawal note">
        </div>

        <div class="zyvest-exact-actions">
          <button type="button" class="zyvest-exact-btn-cancel close-modal">Cancel</button>
          <button type="button" class="zyvest-exact-btn-submit" id="btnSubmitWithdraw">Submit</button>
        </div>
      </div>
    </div>`;

  document.body.append(overlay);
  const close = () => { overlay.remove(); opener?.focus(); };
  overlay.querySelectorAll('.close-modal').forEach(b => b.addEventListener('click', close));
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  overlay.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  let wdSource = 'wallet';
  const wdTabs = overlay.querySelectorAll('[data-wd-tab]');
  const wdMt5Row = overlay.querySelector('#wdMt5Row');
  const wdTitle = overlay.querySelector('#wdTitle');
  wdTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      wdTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      wdSource = tab.dataset.wdTab;
      const isMt5 = wdSource === 'mt5';
      wdMt5Row.style.display = isMt5 ? 'flex' : 'none';
      wdTitle.textContent = isMt5 ? 'Withdraw from MT5 Account' : 'Withdraw from your wallet';
    });
  });

  const wdMethods = overlay.querySelectorAll('[data-wd-method]');
  const wdBankRow = overlay.querySelector('#wdBankRow');
  const wdCryptoRow = overlay.querySelector('#wdCryptoRow');
  wdMethods.forEach(tab => {
    tab.addEventListener('click', () => {
      wdMethods.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const isCrypto = tab.dataset.wdMethod === 'crypto';
      wdBankRow.style.display = isCrypto ? 'none' : 'flex';
      wdCryptoRow.style.display = isCrypto ? 'flex' : 'none';
    });
  });

  const wdAmtInput = overlay.querySelector('#wdAmountInput');
  const wdConvTag = overlay.querySelector('#wdConvertedTag');
  wdAmtInput?.addEventListener('input', () => {
    const val = parseFloat(wdAmtInput.value) || 0;
    wdConvTag.textContent = `Converted payout: ~${val.toFixed(2)} USD / USDT`;
  });

  overlay.querySelector('#btnSubmitWithdraw')?.addEventListener('click', () => {
    const amt = Math.max(0, parseFloat(wdAmtInput.value) || 0);
    if (amt <= 0) { wdAmtInput.focus(); return; }
    if (wdSource === 'wallet') {
      if (amt > zyvestDemoState.withdrawableBalance) {
        showZyvestToast('Insufficient withdrawable balance for this request.');
        return;
      }
      zyvestDemoState.withdrawableBalance -= amt;
      zyvestDemoState.approvalInProgress += amt;
      addLocalTx('Wallet Withdrawal', 'Debit', 'General', amt, 'Pending');
    } else {
      const mt5Id = overlay.querySelector('#wdMt5Select')?.value;
      const acc = zyvestDemoState.mt5Accounts.find(a => a.id === mt5Id);
      if (!acc || amt > acc.balance) {
        showZyvestToast('Insufficient MT5 account balance for this withdrawal.');
        return;
      }
      acc.balance -= amt;
      zyvestDemoState.approvalInProgress += amt;
      addLocalTx(`MT5 Withdrawal (${acc.id})`, 'Debit', 'General', amt, 'Pending');
    }
    close();
    onUpdate?.();
    showZyvestToast(`Withdrawal of ${formatUsd(amt)} moved to Approval in Progress (local demo).`);
  });
}

function openTransferModalDemo(opener, onUpdate) {
  const overlay = document.createElement('div');
  overlay.className = 'zyvest-modal-overlay';
  overlay.innerHTML = `
    <div class="zyvest-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="transTitle">
      <button type="button" class="zyvest-exact-close close-modal" aria-label="Close modal">×</button>
      <div class="zyvest-green-banner-card">
        <span class="white-dot"></span>
        <h2 id="transTitle">Transfer to other Wallets</h2>
        <p>Transfer funds easily to other wallets from your wallet.</p>
      </div>
      <div class="zyvest-form-side">
        <div class="zyvest-exact-tabs">
          <button type="button" class="zyvest-exact-tab active" data-trans-tab="wallet">Wallet Transfer</button>
          <button type="button" class="zyvest-exact-tab" data-trans-tab="mt5">MT5 Transfer</button>
        </div>

        <div id="p2pBlock">
          <div class="zyvest-exact-group">
            <label class="zyvest-exact-label">Enter Recipient Name <span class="req">*</span></label>
            <div style="display:flex;gap:6px">
              <input type="text" class="zyvest-exact-input" id="recipientSearchInput" placeholder="Enter recipient name" value="ZYVE-742">
              <button type="button" class="zyvest-exact-btn-black" id="btnFindUser">Find User</button>
            </div>
          </div>

          <div class="zyvest-exact-p2p-box">
            <div class="zyvest-exact-user-card">
              <div class="zyvest-exact-user-avatar">👤</div>
              <div class="zyvest-exact-user-name">${escapeHtml(zyvestDemoState.user.name)}</div>
              <div class="zyvest-exact-user-id">${escapeHtml(zyvestDemoState.user.id)}</div>
            </div>
            <div class="zyvest-exact-p2p-arrow">➔</div>
            <div class="zyvest-exact-user-card" id="recipientUserCard">
              <div class="zyvest-exact-user-avatar" style="background:#f2f2f2;color:#999">?</div>
              <div class="zyvest-exact-user-name" id="recUserName">User not selected</div>
              <div class="zyvest-exact-user-id" id="recUserId">Click Find User</div>
            </div>
          </div>
        </div>

        <div id="mt5Block" style="display:none">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            <div class="zyvest-exact-group">
              <label class="zyvest-exact-label">From Account <span class="req">*</span></label>
              <select class="zyvest-exact-select">
                <option>Main Wallet (${formatUsd(zyvestDemoState.withdrawableBalance)})</option>
                ${zyvestDemoState.mt5Accounts.map(acc => `<option>${escapeHtml(acc.label)} (${escapeHtml(acc.id)})</option>`).join('')}
              </select>
            </div>
            <div class="zyvest-exact-group">
              <label class="zyvest-exact-label">To Account <span class="req">*</span></label>
              <select class="zyvest-exact-select">
                ${zyvestDemoState.mt5Accounts.map(acc => `<option>${escapeHtml(acc.label)} (${escapeHtml(acc.id)})</option>`).join('')}
                <option>Main Wallet</option>
              </select>
            </div>
          </div>
        </div>

        <div class="zyvest-exact-group">
          <label class="zyvest-exact-label">Type Amount <span class="req">*</span></label>
          <input type="text" class="zyvest-exact-input" id="transAmtInput" value="$2000" placeholder="$0.00">
        </div>

        <div class="zyvest-exact-group">
          <label class="zyvest-exact-label">Write Note (Optional)</label>
          <input type="text" class="zyvest-exact-input" placeholder="Write your note here">
        </div>

        <div class="zyvest-exact-actions">
          <button type="button" class="zyvest-exact-btn-cancel close-modal">Cancel</button>
          <button type="button" class="zyvest-exact-btn-submit" id="btnSendTransfer">Send Transfer Request</button>
        </div>
      </div>
    </div>`;

  document.body.append(overlay);
  const close = () => { overlay.remove(); opener?.focus(); };
  overlay.querySelectorAll('.close-modal').forEach(b => b.addEventListener('click', close));
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  overlay.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  let transMode = 'wallet';
  const tabs = overlay.querySelectorAll('[data-trans-tab]');
  const p2pBlock = overlay.querySelector('#p2pBlock');
  const mt5Block = overlay.querySelector('#mt5Block');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      transMode = tab.dataset.transTab;
      const isMt5 = transMode === 'mt5';
      p2pBlock.style.display = isMt5 ? 'none' : 'block';
      mt5Block.style.display = isMt5 ? 'block' : 'none';
    });
  });

  const findBtn = overlay.querySelector('#btnFindUser');
  const recInput = overlay.querySelector('#recipientSearchInput');
  const recName = overlay.querySelector('#recUserName');
  const recId = overlay.querySelector('#recUserId');
  const recAvatar = overlay.querySelector('#recipientUserCard .zyvest-exact-user-avatar');

  const doFind = () => {
    const query = recInput.value.trim();
    if (query) {
      recAvatar.style.background = '#eef8f2';
      recAvatar.style.color = '#00a663';
      recAvatar.textContent = '👤';
      recName.textContent = 'John Doe';
      recId.textContent = `${query.toUpperCase()} · Verified`;
      showZyvestToast(`Recipient validated locally: John Doe (${query.toUpperCase()})`);
    }
  };
  findBtn?.addEventListener('click', doFind);
  recInput?.addEventListener('keydown', e => { if (e.key === 'Enter') doFind(); });

  overlay.querySelector('#btnSendTransfer')?.addEventListener('click', () => {
    const rawAmt = overlay.querySelector('#transAmtInput').value || '0';
    const numericAmt = parseFloat(String(rawAmt).replace(/[^0-9.]/g, '')) || 0;
    if (numericAmt > 0 && numericAmt <= zyvestDemoState.withdrawableBalance) {
      zyvestDemoState.withdrawableBalance -= numericAmt;
      zyvestDemoState.monthlyTransactions += numericAmt;
      addLocalTx(transMode === 'mt5' ? 'MT5 Internal Transfer' : 'Wallet Transfer (P2P)', 'Debit', 'General', numericAmt, 'Approved');
    }
    close();
    onUpdate?.();
    showZyvestToast(`Transfer of ${formatUsd(numericAmt)} completed locally (no API call).`);
  });
}

function openCreateMT5ModalDemo(opener, onUpdate) {
  const overlay = document.createElement('div');
  overlay.className = 'zyvest-modal-overlay';
  overlay.innerHTML = `
    <div class="zyvest-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="liveAccTitle">
      <button type="button" class="zyvest-exact-close close-modal" aria-label="Close modal">×</button>
      <div class="zyvest-green-banner-card">
        <span class="white-dot"></span>
        <h2 id="liveAccTitle">Create Live Account</h2>
        <p>Trade in real markets with actual funds—experience full access and real profits.</p>
      </div>
      <div class="zyvest-form-side">
        <div class="zyvest-exact-tabs">
          <button type="button" class="zyvest-exact-tab active" data-acc-type="live">Live Account</button>
          <button type="button" class="zyvest-exact-tab" data-acc-type="demo">Demo Account</button>
        </div>

        <div class="zyvest-exact-group">
          <label class="zyvest-exact-label">Account Type <span class="req">*</span></label>
          <input type="text" class="zyvest-exact-input" id="mt5PlanInput" value="Copier Grp">
        </div>

        <div class="zyvest-exact-group">
          <label class="zyvest-exact-label">Leverage <span class="req">*</span></label>
          <select class="zyvest-exact-select" id="mt5LeverageSelect">
            <option value="">Select Leverage Amount</option>
            <option value="100">100</option>
            <option value="200" selected>200</option>
            <option value="300">300</option>
            <option value="500">500</option>
          </select>
        </div>

        <div class="zyvest-exact-group">
          <label class="zyvest-exact-label">Initial Deposit (USD)</label>
          <input type="number" class="zyvest-exact-input" id="mt5InitDeposit" value="100" min="0">
        </div>

        <div class="zyvest-exact-actions">
          <button type="button" class="zyvest-exact-btn-cancel close-modal">Cancel</button>
          <button type="button" class="zyvest-exact-btn-submit" id="btnSubmitMT5">Submit</button>
        </div>
      </div>
    </div>`;

  document.body.append(overlay);
  const close = () => { overlay.remove(); opener?.focus(); };
  overlay.querySelectorAll('.close-modal').forEach(b => b.addEventListener('click', close));
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  overlay.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  let accMode = 'Live';
  const tabs = overlay.querySelectorAll('[data-acc-type]');
  const title = overlay.querySelector('#liveAccTitle');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      accMode = tab.dataset.accType === 'demo' ? 'Demo' : 'Live';
      title.textContent = accMode === 'Demo' ? 'Create Demo Account' : 'Create Live Account';
    });
  });

  overlay.querySelector('#btnSubmitMT5')?.addEventListener('click', () => {
    const plan = overlay.querySelector('#mt5PlanInput').value.trim() || 'Standard';
    const lev = parseInt(overlay.querySelector('#mt5LeverageSelect').value, 10) || 200;
    const initBal = Math.max(0, parseFloat(overlay.querySelector('#mt5InitDeposit').value) || 0);
    const newId = String(3033600 + zyvestDemoState.mt5Accounts.length);
    zyvestDemoState.mt5Accounts.push({
      id: newId,
      label: `${accMode} - ${plan}`,
      balance: initBal,
      bonus: 0,
      leverage: lev,
      type: accMode
    });
    if (accMode === 'Live' && initBal > 0 && initBal <= zyvestDemoState.withdrawableBalance) {
      zyvestDemoState.withdrawableBalance -= initBal;
    }
    close();
    onUpdate?.();
    showZyvestToast(`MT5 ${accMode} Account (${newId}) added locally (no API call).`);
  });
}

function openSaveCryptoModalDemo(opener, onUpdate) {
  const overlay = document.createElement('div');
  overlay.className = 'zyvest-modal-overlay';
  overlay.innerHTML = `
    <div class="zyvest-modal-dialog crypto-address-dialog" role="dialog" aria-modal="true" aria-labelledby="cryptoModalTitle">
      <button type="button" class="zyvest-exact-close close-modal" aria-label="Close modal">×</button>
      <div class="zyvest-green-banner-card crypto-banner">
        <span class="white-dot"></span>
        <h2 id="cryptoModalTitle">Save Crypto Address</h2>
        <p>Add your Crypto address to start deposits and withdrawals</p>
      </div>
      <div class="zyvest-form-side">
        <div class="zyvest-exact-group">
          <label class="zyvest-exact-label">Select Crypto Currency <span class="req">*</span></label>
          <select class="zyvest-exact-select" id="cryptoNetSelect">
            <option>USDT (TRC-20)</option>
            <option>USDT (ERC-20)</option>
            <option>Bitcoin (BTC)</option>
          </select>
        </div>

        <div class="zyvest-exact-group">
          <label class="zyvest-exact-label">Type Address <span class="req">*</span></label>
          <input type="text" class="zyvest-exact-input" id="cryptoAddrInput" placeholder="Type your USDT address" value="TXYZ98234ab89cdef761234">
        </div>

        <div class="zyvest-exact-actions">
          <button type="button" class="zyvest-exact-btn-cancel close-modal">Cancel</button>
          <button type="button" class="zyvest-exact-btn-submit" id="btnSaveCrypto">Save Address</button>
        </div>
      </div>
    </div>`;

  document.body.append(overlay);
  const close = () => { overlay.remove(); opener?.focus(); };
  overlay.querySelectorAll('.close-modal').forEach(b => b.addEventListener('click', close));
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  overlay.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  overlay.querySelector('#btnSaveCrypto')?.addEventListener('click', () => {
    const network = overlay.querySelector('#cryptoNetSelect').value;
    const address = overlay.querySelector('#cryptoAddrInput').value.trim();
    if (!address) { overlay.querySelector('#cryptoAddrInput').focus(); return; }
    zyvestDemoState.cryptoAddresses.push({ network, address });
    close();
    onUpdate?.();
    showZyvestToast('USDT Address saved locally to demo whitelist!');
  });
}

function openBankConnectModalDemo(opener, onUpdate) {
  const overlay = document.createElement('div');
  overlay.className = 'zyvest-modal-overlay';
  overlay.innerHTML = `
    <div class="zyvest-modal-dialog bank-connect-dialog" role="dialog" aria-modal="true" aria-labelledby="bankPageTitle">
      <button type="button" class="zyvest-exact-close close-modal" aria-label="Close modal">×</button>
      <div>
        <h2 id="bankPageTitle" style="font-size:22px;font-weight:700;color:var(--ink);margin:0 0 4px">Bank Account Connect</h2>
        <p style="font-size:13px;color:var(--muted);margin:0 0 16px">Enter the necessary details to connect your bank account</p>

        <div style="display:flex;flex-direction:column;gap:11px">
          <div class="zyvest-exact-group">
            <label class="zyvest-exact-label">Account Holder Name <span class="req">*</span></label>
            <input type="text" class="zyvest-exact-input" id="bankHolderInput" placeholder="Enter your bank account name" value="Baasha">
          </div>
          <div class="zyvest-exact-group">
            <label class="zyvest-exact-label">Account Number <span class="req">*</span></label>
            <input type="text" class="zyvest-exact-input" id="bankNumberInput" placeholder="Enter your bank account number" value="5058 9201 3341 5888">
          </div>
          <div class="zyvest-exact-group">
            <label class="zyvest-exact-label">Country <span class="req">*</span></label>
            <select class="zyvest-exact-select" id="bankCountrySelect">
              <option selected>India</option>
              <option>United Kingdom</option>
              <option>United Arab Emirates</option>
            </select>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            <div class="zyvest-exact-group">
              <label class="zyvest-exact-label">IFSC Code(Optional)</label>
              <input type="text" class="zyvest-exact-input" placeholder="Enter your banks IFSC code" value="SBIN0001234">
            </div>
            <div class="zyvest-exact-group">
              <label class="zyvest-exact-label">IBAN Number(Optional)</label>
              <input type="text" class="zyvest-exact-input" placeholder="Enter your bank IBAN Number">
            </div>
          </div>
          <div class="zyvest-exact-group">
            <label class="zyvest-exact-label">Swift Code <span class="req">*</span></label>
            <input type="text" class="zyvest-exact-input" placeholder="Enter your banks swift code" value="SBININBB120">
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            <div class="zyvest-exact-group">
              <label class="zyvest-exact-label">Select Bank <span class="req">*</span></label>
              <select class="zyvest-exact-select" id="bankNameSelect">
                <option selected>State Bank of India</option>
                <option>HDFC Bank</option>
                <option>Barclays Bank</option>
              </select>
            </div>
            <div class="zyvest-exact-group">
              <label class="zyvest-exact-label">Branch <span class="req">*</span></label>
              <input type="text" class="zyvest-exact-input" placeholder="Enter your bank Branch" value="Main Commercial Branch">
            </div>
          </div>
          <div class="zyvest-exact-group">
            <label class="zyvest-exact-label">Address</label>
            <input type="text" class="zyvest-exact-input" placeholder="Enter your bank address" value="12 Financial District">
          </div>
          <div class="zyvest-exact-group">
            <label class="zyvest-exact-label">Proof of Bank Account (Up to 10MB) <span class="req">*</span></label>
            <button type="button" class="zyvest-exact-btn-black" style="width:100%" id="btnBankUploadFile">Upload File</button>
          </div>
          <button type="button" class="zyvest-exact-btn-submit" style="width:100%" id="btnBankSubmit">Submit</button>
          <button type="button" class="zyvest-exact-btn-cancel close-modal" style="width:100%">Cancel</button>
        </div>
      </div>

      <div class="zyvest-bank-illustration-box">
        <div class="shield-icon-glow">🔒</div>
        <h3>Bank Account Connect</h3>
        <p>Secure direct bank integration protected by 256-bit institutional encryption and compliance verification.</p>
      </div>
    </div>`;

  document.body.append(overlay);
  const close = () => { overlay.remove(); opener?.focus(); };
  overlay.querySelectorAll('.close-modal').forEach(b => b.addEventListener('click', close));
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  overlay.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  overlay.querySelector('#btnBankUploadFile')?.addEventListener('click', () => {
    showZyvestToast('Bank document attached locally!');
  });
  overlay.querySelector('#btnBankSubmit')?.addEventListener('click', () => {
    const holder = overlay.querySelector('#bankHolderInput').value.trim() || 'Baasha';
    const rawNum = overlay.querySelector('#bankNumberInput').value.replace(/\s+/g, '');
    const masked = rawNum.length >= 8 ? `${rawNum.slice(0, 4)} **** **** ${rawNum.slice(-4)}` : '5058 **** **** 5888';
    const bank = overlay.querySelector('#bankNameSelect').value;
    const country = overlay.querySelector('#bankCountrySelect').value;
    zyvestDemoState.bankAccounts.push({ bank, masked, country, holder });
    close();
    onUpdate?.();
    showZyvestToast('Bank account added locally (no API call)!');
  });
}

function openZyvestUserFlowSimulator(opener) {
  const overlay = document.createElement('div');
  overlay.className = 'zyvest-modal-overlay';
  overlay.innerHTML = `
    <div class="zyvest-modal-dialog zyvest-sim-shell" role="dialog" aria-modal="true">
      <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #ebebeb;padding-bottom:12px">
        <div>
          <span class="module-step-badge">100% Client-Side Preview · Zero External API Calls</span>
          <h2 style="margin:4px 0 0;font-size:18px;color:var(--ink)">Zyvest User Side · Login → 2FA Gate → Dashboard & Wallet</h2>
        </div>
        <button type="button" class="zyvest-exact-close close-modal" aria-label="Close">×</button>
      </div>

      <div id="simScreenContent">
        <!-- Step 1: Sign in -->
        <div id="simStepLogin">
          <div style="max-width:380px;margin:20px auto;text-align:center">
            <div style="font-size:28px;font-weight:800;color:#00a663;margin-bottom:8px">zyvest</div>
            <h3 style="margin:0 0 6px;color:var(--ink)">Sign in to your account</h3>
            <p style="margin:0 0 18px;font-size:12.5px;color:var(--muted)">Simulated client-side login. No external server or API request is sent.</p>
            <div style="display:flex;flex-direction:column;gap:10px;text-align:left">
              <div>
                <label class="zyvest-exact-label">Email Address</label>
                <input type="email" class="zyvest-exact-input" value="kabir.singh@example.com">
              </div>
              <div>
                <label class="zyvest-exact-label">Password</label>
                <input type="password" class="zyvest-exact-input" value="••••••••••••">
              </div>
              <button type="button" class="zyvest-exact-btn-submit" id="btnSimSignIn" style="margin-top:10px;width:100%">Sign in →</button>
              <button type="button" class="zyvest-exact-btn-cancel" id="btnSimSkipToApp" style="width:100%;font-size:12px">Quick Preview: Jump Straight to Dashboard ➔</button>
            </div>
          </div>
        </div>

        <!-- Step 2: 2FA Setup Gate -->
        <div id="simStep2FA" style="display:none">
          <div style="max-width:540px;margin:10px auto;text-align:center">
            <div style="display:inline-block;padding:4px 12px;background:#fff1f0;border:1px solid #ffa39e;color:#cf1322;border-radius:20px;font-size:12px;font-weight:700;margin-bottom:12px">
              ⚠️ 2FA not enabled
            </div>
            <h3 style="margin:0 0 6px;color:var(--ink);font-size:20px">Two-Factor Authentication Setup</h3>
            <p style="margin:0 0 20px;font-size:13px;color:var(--muted);line-height:1.5">
              To protect your capital and trading terminals, verify your identity locally. Choose an authentication channel below:
            </p>

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:20px">
              <button type="button" class="zyvest-exact-btn-black" id="btnSimMail2fa" style="height:auto;padding:16px;display:flex;flex-direction:column;align-items:center;gap:6px">
                <span style="font-size:24px">✉️</span>
                <span>Generate new code with mail</span>
                <small style="opacity:0.8;font-size:11px">Simulated 6-digit email OTP</small>
              </button>
              <button type="button" class="zyvest-exact-btn-black" id="btnSimApp2fa" style="height:auto;padding:16px;display:flex;flex-direction:column;align-items:center;gap:6px">
                <span style="font-size:24px">📱</span>
                <span>Open authenticator app</span>
                <small style="opacity:0.8;font-size:11px">Simulated TOTP pairing</small>
              </button>
            </div>

            <div id="simOtpInputArea" style="display:none;background:#f9fbf9;border:1px solid #cce8d8;border-radius:10px;padding:18px">
              <p id="simOtpPromptText" style="margin:0 0 12px;font-size:12.5px;color:#044b2f;font-weight:600"></p>
              <div style="display:flex;justify-content:center;gap:8px;margin-bottom:14px">
                <input type="text" maxlength="1" class="totp-digit" value="7">
                <input type="text" maxlength="1" class="totp-digit" value="4">
                <input type="text" maxlength="1" class="totp-digit" value="2">
                <input type="text" maxlength="1" class="totp-digit" value="9">
                <input type="text" maxlength="1" class="totp-digit" value="0">
                <input type="text" maxlength="1" class="totp-digit" value="1">
              </div>
              <button type="button" class="zyvest-exact-btn-submit" id="btnSimVerify2fa" style="width:100%">Verify Code & Continue to Dashboard ➔</button>
            </div>
          </div>
        </div>

        <!-- Step 3: Authenticated User Workspace (Dashboard + Wallet) -->
        <div id="simStepApp" style="display:none">
          <div class="zyvest-sim-app">
            <div class="zyvest-sim-nav">
              <div class="zyvest-sim-nav-links">
                <span style="font-size:18px;font-weight:800;color:#00a663">zyvest</span>
                <button type="button" class="zyvest-sim-nav-tab active" data-sim-tab="dashboard">Dashboard</button>
                <button type="button" class="zyvest-sim-nav-tab" data-sim-tab="wallet">Wallet</button>
                <button type="button" class="zyvest-sim-nav-tab" id="btnSimOpenPlans">Account Type</button>
              </div>
              <div style="display:flex;align-items:center;gap:10px;font-size:12px">
                <span class="zyvest-sim-badge-offline">Offline Mode · Zero API</span>
                <span style="font-weight:700;color:var(--ink)">${escapeHtml(zyvestDemoState.user.name)} (${escapeHtml(zyvestDemoState.user.id)})</span>
              </div>
            </div>
            <div id="simAppBody"></div>
          </div>
        </div>
      </div>
    </div>`;

  document.body.append(overlay);
  const close = () => { overlay.remove(); opener?.focus(); };
  overlay.querySelectorAll('.close-modal').forEach(b => b.addEventListener('click', close));
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  overlay.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  const stepLogin = overlay.querySelector('#simStepLogin');
  const step2FA = overlay.querySelector('#simStep2FA');
  const stepApp = overlay.querySelector('#simStepApp');
  const otpArea = overlay.querySelector('#simOtpInputArea');
  const otpPrompt = overlay.querySelector('#simOtpPromptText');
  const simAppBody = overlay.querySelector('#simAppBody');
  let activeSimTab = 'dashboard';
  let activeTxFilter = 'All';

  const renderSimWorkspace = () => {
    const mt5Sum = zyvestDemoState.mt5Accounts.reduce((acc, item) => acc + item.balance, 0);
    const totalCombined = zyvestDemoState.withdrawableBalance + mt5Sum + 49313.24;

    if (activeSimTab === 'dashboard') {
      simAppBody.innerHTML = `
        <div class="zyvest-sim-grid-2" style="margin-bottom:14px">
          <div class="zyvest-sim-card">
            <div style="font-size:12px;color:var(--muted)">Withdrawable Balance</div>
            <div style="font-size:28px;font-weight:800;color:#00a663;margin:3px 0">${formatUsd(zyvestDemoState.withdrawableBalance)}</div>
            <div style="font-size:12px;color:var(--muted);margin-bottom:14px">Total Balance (MT5 + Wallet): ${formatUsd(totalCombined)}</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">
              <button type="button" class="zyvest-exact-btn-black" id="simDashDeposit">Deposit</button>
              <button type="button" class="zyvest-exact-btn-cancel" id="simDashWithdraw">Withdraw</button>
              <button type="button" class="zyvest-exact-btn-cancel" id="simDashTransfer">Transfer</button>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
              <div style="background:var(--soft);border:1px solid var(--line);border-radius:8px;padding:10px">
                <div style="font-size:11px;color:var(--muted)">Total Bonus</div>
                <div style="font-size:15px;font-weight:800;color:#00a663">${formatUsd(zyvestDemoState.totalBonus)}</div>
                <div style="font-size:10.5px;color:var(--muted)">Unused Bonus: $0.00</div>
              </div>
              <div style="background:var(--soft);border:1px solid var(--line);border-radius:8px;padding:10px">
                <div style="font-size:11px;color:var(--muted)">Approval in Progress</div>
                <div style="font-size:15px;font-weight:800;color:#e67e22">${formatUsd(zyvestDemoState.approvalInProgress)}</div>
                <div style="font-size:10.5px;color:var(--muted)">Funds set aside for withdrawal</div>
              </div>
            </div>
          </div>

          <div class="zyvest-sim-card" style="display:flex;flex-direction:column;justify-content:space-between">
            <div>
              <div style="font-size:13px;font-weight:700;color:var(--ink)">Total Transactions Overview</div>
              <div style="font-size:26px;font-weight:800;color:#00a663;margin:4px 0">${formatUsd(zyvestDemoState.monthlyTransactions)}</div>
              <div style="font-size:11.5px;color:var(--muted)">Overall transaction amount recorded locally.</div>
            </div>
            <div style="margin-top:16px;height:110px;display:flex;align-items:flex-end;gap:14px;padding:10px 0;border-bottom:1px solid var(--line)">
              <div style="flex:1;height:18%;background:#dce9e1;border-radius:4px 4px 0 0"></div>
              <div style="flex:1;height:42%;background:#99d7b8;border-radius:4px 4px 0 0"></div>
              <div style="flex:1;height:28%;background:#cce8d8;border-radius:4px 4px 0 0"></div>
              <div style="flex:1.4;height:96%;background:#00a663;border-radius:4px 4px 0 0"></div>
            </div>
          </div>
        </div>

        <div class="zyvest-sim-grid-2">
          <div class="zyvest-sim-card">
            <div style="font-size:13.5px;font-weight:700;color:var(--ink);margin-bottom:10px">Overall Profit/Loss</div>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;background:var(--soft);padding:12px;border-radius:8px;text-align:center">
              <div><div style="font-size:13px;font-weight:800;color:var(--ink)">${escapeHtml(zyvestDemoState.mt5Accounts[0]?.id || '3033599')}</div><div style="font-size:10.5px;color:var(--muted)">MT5 ID</div></div>
              <div><div style="font-size:13px;font-weight:800;color:var(--ink)">0</div><div style="font-size:10.5px;color:var(--muted)">Floating pnl</div></div>
              <div><div style="font-size:13px;font-weight:800;color:var(--ink)">0</div><div style="font-size:10.5px;color:var(--muted)">Net realized pnl</div></div>
              <div><div style="font-size:13px;font-weight:800;color:var(--ink)">0</div><div style="font-size:10.5px;color:var(--muted)">Open position</div></div>
            </div>
            <button type="button" class="zyvest-exact-btn-black" id="simGoWalletFromDash" style="width:100%;margin-top:12px">Open Full Wallet View ➔</button>
          </div>
          <div class="zyvest-sim-promo-card">
            <div>
              <div style="font-size:15px;font-weight:800">Learn Trading Easily With Finquo Versity</div>
              <p style="margin:6px 0 0;font-size:12px;opacity:.88">Explore guided lessons, risk management playbooks, and market analysis inside the trading hub.</p>
            </div>
            <div style="font-size:12px;font-weight:800;letter-spacing:1px;margin-top:14px">FINQUO VERSITY</div>
          </div>
        </div>`;

      simAppBody.querySelector('#simDashDeposit')?.addEventListener('click', e => openDepositModalDemo(e.currentTarget, renderSimWorkspace));
      simAppBody.querySelector('#simDashWithdraw')?.addEventListener('click', e => openWithdrawModalDemo(e.currentTarget, renderSimWorkspace));
      simAppBody.querySelector('#simDashTransfer')?.addEventListener('click', e => openTransferModalDemo(e.currentTarget, renderSimWorkspace));
      simAppBody.querySelector('#simGoWalletFromDash')?.addEventListener('click', () => {
        activeSimTab = 'wallet';
        overlay.querySelectorAll('.zyvest-sim-nav-tab').forEach(b => b.classList.toggle('active', b.dataset.simTab === 'wallet'));
        renderSimWorkspace();
      });
      return;
    }

    const filteredTx = zyvestDemoState.transactions.filter(tx => {
      if (activeTxFilter === 'All') return true;
      return tx.type === activeTxFilter || tx.module === activeTxFilter;
    });

    simAppBody.innerHTML = `
      <div class="zyvest-sim-grid-2">
        <div style="display:flex;flex-direction:column;gap:12px">
          <div class="zyvest-sim-card">
            <div style="font-size:12px;color:var(--muted)">Withdrawable Balance</div>
            <div style="font-size:26px;font-weight:800;color:#00a663;margin:2px 0">${formatUsd(zyvestDemoState.withdrawableBalance)}</div>
            <div style="font-size:11.5px;color:var(--muted);margin-bottom:12px">Total Balance (MT5 + Wallet): ${formatUsd(totalCombined)}</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="button" class="zyvest-exact-btn-black" id="simWalDeposit">Deposit</button>
              <button type="button" class="zyvest-exact-btn-cancel" id="simWalWithdraw">Withdraw</button>
              <button type="button" class="zyvest-exact-btn-cancel" id="simWalTransfer">Transfer</button>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            <div class="zyvest-sim-card">
              <div style="font-size:11.5px;color:var(--muted)">Total Bonus</div>
              <div style="font-size:15px;font-weight:800;color:#00a663">${formatUsd(zyvestDemoState.totalBonus)}</div>
              <div style="font-size:10.5px;color:var(--muted)">Unused Bonus: $0.00</div>
            </div>
            <div class="zyvest-sim-card">
              <div style="font-size:11.5px;color:var(--muted)">Approval in Progress</div>
              <div style="font-size:15px;font-weight:800;color:#e67e22">${formatUsd(zyvestDemoState.approvalInProgress)}</div>
              <div style="font-size:10.5px;color:var(--muted)">Withdrawal hold</div>
            </div>
          </div>

          <div class="zyvest-sim-card">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <div><strong style="font-size:13px">My MT5 Accounts</strong><div style="font-size:11px;color:var(--muted)">${zyvestDemoState.mt5Accounts.length} accounts listed</div></div>
              <button type="button" class="zyvest-exact-btn-black" style="height:30px;padding:0 12px;font-size:11.5px" id="simWalAddMt5">+ Add New</button>
            </div>
            <div class="zyvest-sim-mt5-grid">
              ${zyvestDemoState.mt5Accounts.map(acc => `
                <div class="zyvest-sim-mt5-card">
                  <div style="font-size:11px;font-weight:700">${escapeHtml(acc.label)}</div>
                  <div style="font-size:10.5px;opacity:.75">${escapeHtml(acc.id)}</div>
                  <div style="font-size:14px;font-weight:800;margin-top:4px">${formatUsd(acc.balance)}</div>
                  <div style="font-size:10px;opacity:.75">Bonus: $0.00</div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="zyvest-sim-card">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <div><strong style="font-size:13px">My Bank Accounts</strong><div style="font-size:11px;color:var(--muted)">${zyvestDemoState.bankAccounts.length} accounts listed</div></div>
              <button type="button" class="zyvest-exact-btn-black" style="height:30px;padding:0 12px;font-size:11.5px" id="simWalAddBank">+ Add New</button>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap">
              ${zyvestDemoState.bankAccounts.map(b => `
                <div class="zyvest-sim-bank-card">
                  <div style="font-size:12px;font-weight:700">${escapeHtml(b.bank)}</div>
                  <div style="font-size:12px;margin:4px 0;letter-spacing:.5px">${escapeHtml(b.masked)}</div>
                  <div style="font-size:11px;opacity:.9">${escapeHtml(b.country)}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="zyvest-sim-card">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <div><strong style="font-size:13px">My USDT Address</strong><div style="font-size:11px;color:var(--muted)">${zyvestDemoState.cryptoAddresses.length} addresses saved</div></div>
              <button type="button" class="zyvest-exact-btn-black" style="height:30px;padding:0 12px;font-size:11.5px" id="simWalAddCrypto">+ Add New</button>
            </div>
            <div style="display:flex;flex-direction:column;gap:6px;margin-top:8px">
              ${zyvestDemoState.cryptoAddresses.map(c => `<div style="font-size:11.5px;background:var(--soft);padding:7px 10px;border-radius:6px;border:1px solid var(--line)"><strong>${escapeHtml(c.network)}:</strong> <code>${escapeHtml(c.address)}</code></div>`).join('')}
            </div>
          </div>
        </div>

        <div class="zyvest-sim-card" style="overflow-x:auto">
          <div style="font-size:14px;font-weight:700;color:var(--ink)">Transaction History</div>
          <div class="zyvest-sim-filter-row">
            ${['All', 'Credit', 'Debit', 'General', 'Copier'].map(f => `<button type="button" class="zyvest-sim-filter-btn ${activeTxFilter === f ? 'active' : ''}" data-tx-filter="${f}">${f}</button>`).join('')}
          </div>
          <table class="zyvest-sim-tx-table">
            <thead><tr><th>Transaction</th><th>Date</th><th>Status</th><th>Type</th><th>Module</th><th>Amount</th></tr></thead>
            <tbody>
              ${filteredTx.map(tx => `
                <tr>
                  <td>${escapeHtml(tx.name)}</td>
                  <td>${escapeHtml(tx.date)}</td>
                  <td><span class="zyvest-sim-tx-pill ${tx.status === 'Approved' ? 'approved' : 'pending'}">${escapeHtml(tx.status)}</span></td>
                  <td>${escapeHtml(tx.type)}</td>
                  <td>${escapeHtml(tx.module)}</td>
                  <td style="font-weight:700;color:${tx.type === 'Credit' ? '#00a663' : 'inherit'}">${escapeHtml(tx.amount)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>`;

    simAppBody.querySelector('#simWalDeposit')?.addEventListener('click', e => openDepositModalDemo(e.currentTarget, renderSimWorkspace));
    simAppBody.querySelector('#simWalWithdraw')?.addEventListener('click', e => openWithdrawModalDemo(e.currentTarget, renderSimWorkspace));
    simAppBody.querySelector('#simWalTransfer')?.addEventListener('click', e => openTransferModalDemo(e.currentTarget, renderSimWorkspace));
    simAppBody.querySelector('#simWalAddMt5')?.addEventListener('click', e => openCreateMT5ModalDemo(e.currentTarget, renderSimWorkspace));
    simAppBody.querySelector('#simWalAddBank')?.addEventListener('click', e => openBankConnectModalDemo(e.currentTarget, renderSimWorkspace));
    simAppBody.querySelector('#simWalAddCrypto')?.addEventListener('click', e => openSaveCryptoModalDemo(e.currentTarget, renderSimWorkspace));
    simAppBody.querySelectorAll('[data-tx-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTxFilter = btn.dataset.txFilter;
        renderSimWorkspace();
      });
    });
  };

  overlay.querySelectorAll('[data-sim-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeSimTab = btn.dataset.simTab;
      overlay.querySelectorAll('[data-sim-tab]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderSimWorkspace();
    });
  });

  overlay.querySelector('#btnSimOpenPlans')?.addEventListener('click', e => openAccountTypesPlanModal(e.currentTarget));

  overlay.querySelector('#btnSimSignIn')?.addEventListener('click', () => {
    stepLogin.style.display = 'none';
    step2FA.style.display = 'block';
    showZyvestToast('Credentials verified locally. 2FA gate active.');
  });

  overlay.querySelector('#btnSimSkipToApp')?.addEventListener('click', () => {
    stepLogin.style.display = 'none';
    step2FA.style.display = 'none';
    stepApp.style.display = 'block';
    renderSimWorkspace();
  });

  overlay.querySelector('#btnSimMail2fa')?.addEventListener('click', () => {
    otpArea.style.display = 'block';
    otpPrompt.innerHTML = '✉️ <strong>Simulated OTP Ready!</strong> Enter the 6-digit demo code for <code>kabir.singh@example.com</code>:';
  });

  overlay.querySelector('#btnSimApp2fa')?.addEventListener('click', () => {
    otpArea.style.display = 'block';
    otpPrompt.innerHTML = '📱 <strong>Authenticator TOTP Required:</strong> Enter the 6-digit demo authenticator code:';
  });

  overlay.querySelector('#btnSimVerify2fa')?.addEventListener('click', () => {
    step2FA.style.display = 'none';
    stepApp.style.display = 'block';
    renderSimWorkspace();
    showZyvestToast('2FA Approved! Running offline User Dashboard (zero API calls).');
  });
}

function openModule(id) {
  const module = modules.find(item => item.id === id);
  if (!module) return;
  updateUrlHash(`#module/${id}`);
  const screenshots = guideScreenshots[module.id] || [];
  const relatedFaqs = zyvestFaqs.filter(f => (f.modules || []).includes(id));
  const detail = document.createElement('section');
  detail.className = 'detail-page';
  detail.setAttribute('role', 'dialog');
  detail.setAttribute('aria-modal', 'true');
  detail.setAttribute('aria-labelledby', 'detailTitle');
  detail.innerHTML = `
    <div class="detail-topbar">
      <button class="back-link close-detail">← Back to Manual</button>
      <span class="detail-counter">ZYVEST MANUAL · ${escapeHtml(module.number ? module.number + ' · ' : '')}${escapeHtml(module.path)}</span>
      <div class="detail-topbar-right">
        <button type="button" class="route-copy-btn copy-module-route" data-copy-hash="#module/${escapeHtml(id)}">Copy #module/${escapeHtml(id)}</button>
        <button class="close-button close-detail" aria-label="Close guide">×</button>
      </div>
    </div>
    <div class="detail-content">
      <p class="eyebrow">USER MANUAL · ${escapeHtml(module.step ? module.step.toUpperCase() : 'SPECIFICATION')}</p><h1 id="detailTitle">${escapeHtml(module.title)}</h1><p class="detail-intro">${escapeHtml(module.summary)}</p>
      <div class="flow-layout">
        <section class="detail-panel"><h2>Steps on the Zyvest website</h2><ol class="flow-list">${module.flow.map(step => `<li>${escapeHtml(step)}</li>`).join('')}</ol></section>
        <section class="detail-panel check-panel"><h2>What to verify</h2><ul>${module.checks.map(check => `<li>${escapeHtml(check)}</li>`).join('')}</ul></section>
      </div>
      <section class="detail-panel business-rules"><p class="eyebrow">IMPLEMENTATION RULES</p><h2>Business rules & account states</h2><ul>${module.rules.map(rule => `<li>${escapeHtml(rule)}</li>`).join('')}</ul></section>
      ${module.hasSubmodules ? `
        <section class="detail-panel onboarding-submodule-section">
          <div class="ib-section-heading">
            <div>
              <p class="eyebrow">ONBOARDING STEPS 1 TO 4</p>
              <h2>4 Onboarding steps inside Sign up</h2>
              <p>Select any step below to review its exact fields, document formats, and verification rules.</p>
            </div>
            <span>Steps 1–4</span>
          </div>
          <div class="onboarding-cards-grid">
            ${Object.values(onboardingSubmodules).map(sub => `
              <button type="button" class="onboarding-subcard" data-submodule="${sub.id}">
                <div class="onboarding-subcard-header">
                  <span class="onboarding-subcard-number">${sub.number}</span>
                  <span class="module-step-badge">${sub.step}</span>
                </div>
                <strong>${escapeHtml(sub.title)}</strong>
                <p>${escapeHtml(sub.summary)}</p>
                <span class="onboarding-subcard-action">View ${sub.step} guide <b>→</b></span>
              </button>
            `).join('')}
          </div>
        </section>
      ` : ''}
      ${module.id === 'profile' ? `
        <section class="detail-panel interactive-feature-panel">
          <div class="interactive-feature-header">
            <div>
              <p class="eyebrow"><span class="pulse"></span> LIVE INTERACTIVE WORKFLOWS</p>
              <h2>Account Types & 2FA Interactive Controls</h2>
              <p>Test the exact Account Types plan selection ("Choose a plan that is right for you") and dual-channel 2FA workflows directly in this Help Center guide.</p>
            </div>
            <span class="module-step-badge">Interactive Demo</span>
          </div>
          <div class="interactive-action-grid">
            <div class="interactive-action-card">
              <span class="interactive-card-icon">🎯</span>
              <div class="interactive-card-body">
                <h3>Account Types · Plan Selection</h3>
                <p>Click below to open the interactive module: <strong>"Choose a plan that is right for you"</strong>. Compare plans including <strong>Copier Group</strong>, evaluating <strong>Range of Spread</strong> and <strong>Leverage</strong>.</p>
                <button type="button" class="btn-action-primary open-plans-modal-btn">
                  Choose a plan that is right for you <b>→</b>
                </button>
              </div>
            </div>
            <div class="interactive-action-card">
              <span class="interactive-card-icon">🛡️</span>
              <div class="interactive-card-body">
                <h3>Two-Factor Authentication (2FA)</h3>
                <p>Test both verification channels configured for account login protection and withdrawal authentication:</p>
                <div class="twofa-button-group">
                  <button type="button" class="btn-action-secondary twofa-mail-trigger-btn">
                    ✉️ Generate new code with mail
                  </button>
                  <button type="button" class="btn-action-secondary twofa-app-trigger-btn">
                    📱 Open authenticator app
                  </button>
                </div>
                <div class="twofa-live-feedback" id="twofaLiveFeedback" hidden></div>
              </div>
            </div>
          </div>
        </section>
      ` : ''}
      ${module.id === 'wallet' ? `
        <section class="detail-panel interactive-feature-panel">
          <div class="interactive-feature-header">
            <div>
              <p class="eyebrow"><span class="pulse"></span> LIVE INTERACTIVE WORKFLOWS</p>
              <h2>Wallet Actions & Account Setup Modals</h2>
              <p>Test the exact Deposit, Withdraw, Transfer, Create MT5 Account, Bank Connect, and Crypto Address modals locally with zero external API calls.</p>
            </div>
            <span class="module-step-badge">Interactive Demo</span>
          </div>
          <div class="interactive-action-grid">
            <div class="interactive-action-card">
              <span class="interactive-card-icon">💳</span>
              <div class="interactive-card-body">
                <h3>Deposit to Wallet & MT5</h3>
                <p>Test multi-channel funding with Fiat/Crypto, bank routing, live USD conversion, and 10MB payment proof upload.</p>
                <button type="button" class="btn-action-primary open-deposit-modal-btn">
                  Open Deposit Modal Demo <b>→</b>
                </button>
              </div>
            </div>
            <div class="interactive-action-card">
              <span class="interactive-card-icon">💸</span>
              <div class="interactive-card-body">
                <h3>Withdraw from Wallet & MT5</h3>
                <p>Test payouts from Wallet or MT5 to Bank or USDT with live Withdrawable Balance validation and Approval hold tracking.</p>
                <button type="button" class="btn-action-primary open-withdraw-modal-btn">
                  Open Withdraw Modal Demo <b>→</b>
                </button>
              </div>
            </div>
            <div class="interactive-action-card">
              <span class="interactive-card-icon">🔄</span>
              <div class="interactive-card-body">
                <h3>P2P & MT5 Transfers</h3>
                <p>Test peer-to-peer transfers with live "Find User" recipient validation, sender-to-recipient visual flow card, and internal MT5 reallocations.</p>
                <button type="button" class="btn-action-primary open-transfer-modal-btn">
                  Open Transfer Modal Demo <b>→</b>
                </button>
              </div>
            </div>
            <div class="interactive-action-card">
              <span class="interactive-card-icon">📈</span>
              <div class="interactive-card-body">
                <h3>Create MT5 Account</h3>
                <p>Test provisioning Live and Demo MT5 trading accounts with leverage options (100, 200, 300) and initial deposit configuration.</p>
                <button type="button" class="btn-action-secondary open-mt5-modal-btn">
                  Open Create MT5 Modal <b>→</b>
                </button>
              </div>
            </div>
            <div class="interactive-action-card">
              <span class="interactive-card-icon">🏦</span>
              <div class="interactive-card-body">
                <h3>Bank Account Connect</h3>
                <p>Test connecting verified beneficiary bank accounts with IFSC, IBAN, Swift Code, and 10MB document proof attachment.</p>
                <button type="button" class="btn-action-secondary open-bank-modal-btn">
                  Open Bank Connect Modal <b>→</b>
                </button>
              </div>
            </div>
            <div class="interactive-action-card">
              <span class="interactive-card-icon">🪙</span>
              <div class="interactive-card-body">
                <h3>Save Crypto Address</h3>
                <p>Connect and whitelist your personal USDT TRC-20 / ERC-20 crypto payout address.</p>
                <button type="button" class="btn-action-secondary open-crypto-modal-btn">
                  Open Save Crypto Address <b>→</b>
                </button>
              </div>
            </div>
            <div class="interactive-action-card" style="grid-column:1 / -1;background:linear-gradient(135deg,#f0fdf6 0%,#e3f8ec 100%);border-color:#79d4a0">
              <span class="interactive-card-icon">🚀</span>
              <div class="interactive-card-body">
                <h3>End-to-End User Flow Simulator (Login → 2FA Gate → Dashboard)</h3>
                <p>Launch the interactive website clone simulation: experience signing in, passing the "2FA not enabled" security screen (Email OTP or Authenticator app), and landing on the live user dashboard with interactive Deposit and Wallet actions!</p>
                <button type="button" class="btn-action-primary open-user-flow-sim-btn">
                  Launch Full User Flow Simulator <b>➔</b>
                </button>
              </div>
            </div>
          </div>
        </section>
      ` : ''}
      ${module.sections?.length ? `
        <section class="detail-panel profile-sections-container">
          <div class="ib-section-heading">
            <div>
              <p class="eyebrow">DETAILED PAGE MODULES & CONTROLS</p>
              <h2>${module.id === 'wallet' ? 'Wallet & Dashboard Structure & Components' : (module.id === 'profile' ? 'Profile Page Structure & Components' : escapeHtml(module.title) + ' Structure & Components')}</h2>
              <p>Reference guide for all navigation menus, identification items, personal fields, and security options.</p>
            </div>
            <span>${module.sections.length} Sections</span>
          </div>
          ${module.sections.map(group => `
            <div class="dashboard-explanation" style="margin-top:22px">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px">
                <h3 style="margin:0;font-size:1.1rem;color:var(--ink)">${escapeHtml(group.title)}</h3>
                <span class="module-step-badge" style="font-size:0.75rem">${escapeHtml(group.eyebrow || 'SECTION')}</span>
              </div>
              ${group.description ? `<p style="margin:0 0 12px;color:var(--muted);font-size:0.875rem">${escapeHtml(group.description)}</p>` : ''}
              <div class="dashboard-metric-grid customer-guide-grid">
                ${group.items.map(([title, text, badge]) => `
                  <article class="dashboard-info-card">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px">
                      <h4 style="margin:0;font-size:0.95rem;color:var(--ink)">${escapeHtml(title)}</h4>
                      ${badge ? `<span class="module-step-badge" style="font-size:0.72rem;padding:2px 8px">${escapeHtml(badge)}</span>` : ''}
                    </div>
                    <p style="margin:0;color:var(--muted);font-size:0.85rem;line-height:1.5">${escapeHtml(text)}</p>
                  </article>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </section>
      ` : ''}
      ${relatedFaqs.length ? `
        <section class="detail-panel business-rules" style="margin-top:18px">
          <div class="ib-section-heading">
            <div>
              <p class="eyebrow">USER-PERSPECTIVE FAQ</p>
              <h2>Common Questions About ${escapeHtml(module.title)}</h2>
            </div>
            <span>${relatedFaqs.length} Q&amp;As</span>
          </div>
          <div class="faq-accordion-list" id="moduleContextualFaqList">
            ${buildFaqAccordionHtml(relatedFaqs, false)}
          </div>
        </section>
      ` : ''}
      <section class="screenshots-panel"><div class="screenshot-heading"><div><p class="eyebrow">VISUAL WALKTHROUGH</p><h2>Website step screenshots</h2><p>Reference architectural views and screens for the steps in this guide.</p></div></div>
        <div class="screenshot-grid">${screenshots.length ? screenshots.map(screenshot => `<figure class="screenshot-card"><img src="${escapeHtml(screenshot.src)}" alt="${escapeHtml(screenshot.alt || screenshot.caption || module.title)}"><figcaption>${escapeHtml(screenshot.caption || '')}</figcaption></figure>`).join('') : '<div class="screenshot-empty">Use the Interactive Demo buttons above to inspect live UI replicas with zero backend calls.</div>'}</div>
      </section>
    </div>`;
  document.body.append(detail);
  document.body.style.overflow = 'hidden';
  const close = () => {
    detail.remove();
    document.body.style.overflow = '';
    updateUrlHash(currentView === 'home' ? '#overview' : `#${currentView}`);
  };
  detail.querySelectorAll('.close-detail').forEach(button => button.addEventListener('click', close));
  detail.querySelector('.copy-module-route')?.addEventListener('click', e => copyShareableRoute(`#module/${id}`, e.currentTarget));
  wireFaqContainer(detail.querySelector('#moduleContextualFaqList'));
  attachImageFallbacks(detail);
  detail.querySelectorAll('[data-submodule]').forEach(subButton => {
    subButton.addEventListener('click', () => {
      openOnboardingSubmodule(subButton.dataset.submodule, subButton);
    });
  });

  const plansBtn = detail.querySelector('.open-plans-modal-btn');
  if (plansBtn) {
    plansBtn.addEventListener('click', () => openAccountTypesPlanModal(plansBtn));
  }
  const mail2faBtn = detail.querySelector('.twofa-mail-trigger-btn');
  const app2faBtn = detail.querySelector('.twofa-app-trigger-btn');
  const feedbackBox = detail.querySelector('#twofaLiveFeedback');
  if (mail2faBtn && feedbackBox) {
    mail2faBtn.addEventListener('click', () => {
      feedbackBox.hidden = false;
      feedbackBox.className = 'twofa-live-feedback feedback-success';
      feedbackBox.innerHTML = `<strong>✓ Security Code Dispatched!</strong> A 6-digit one-time verification passcode has been sent to your registered Mail ID (<code>kabir.singh@example.com</code>). Code is valid for 10 minutes.`;
      feedbackBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }
  if (app2faBtn) {
    app2faBtn.addEventListener('click', () => openAuthenticatorModal(app2faBtn));
  }

  // Wallet Interactive Modals
  const depBtn = detail.querySelector('.open-deposit-modal-btn');
  if (depBtn) {
    depBtn.addEventListener('click', () => openDepositModalDemo(depBtn));
  }
  const wdBtn = detail.querySelector('.open-withdraw-modal-btn');
  if (wdBtn) {
    wdBtn.addEventListener('click', () => openWithdrawModalDemo(wdBtn));
  }
  const transBtn = detail.querySelector('.open-transfer-modal-btn');
  if (transBtn) {
    transBtn.addEventListener('click', () => openTransferModalDemo(transBtn));
  }
  const mt5Btn = detail.querySelector('.open-mt5-modal-btn');
  if (mt5Btn) {
    mt5Btn.addEventListener('click', () => openCreateMT5ModalDemo(mt5Btn));
  }
  const bankBtn = detail.querySelector('.open-bank-modal-btn');
  if (bankBtn) {
    bankBtn.addEventListener('click', () => openBankConnectModalDemo(bankBtn));
  }
  const cryptoBtn = detail.querySelector('.open-crypto-modal-btn');
  if (cryptoBtn) {
    cryptoBtn.addEventListener('click', () => openSaveCryptoModalDemo(cryptoBtn));
  }
  const flowSimBtn = detail.querySelector('.open-user-flow-sim-btn');
  if (flowSimBtn) {
    flowSimBtn.addEventListener('click', () => openZyvestUserFlowSimulator(flowSimBtn));
  }

  detail.addEventListener('click', event => { if (event.target === detail) close(); });
  detail.addEventListener('keydown', event => {
    if (event.key === 'Escape') close();
    if (event.key === 'Tab') keepFocusInside(event, detail);
  });
  detail.querySelector('.close-button').focus();
}

function openIbModule(id, opener) {
  const module = ibModules[id];
  if (!module) return;
  const detail = document.createElement('section');
  detail.className = 'detail-page ib-subpage';
  detail.setAttribute('role', 'dialog');
  detail.setAttribute('aria-modal', 'true');
  detail.setAttribute('aria-labelledby', 'ibDetailTitle');
  const references = module.references || [];
  detail.innerHTML = `
    <div class="detail-topbar"><button class="back-link close-ib-detail">← IB modules</button><span class="detail-counter">ZYVEST WEBSITE · IB GUIDE</span><button class="close-button close-ib-detail" aria-label="Return to IB modules">×</button></div>
    <div class="detail-content admin-detail-content ib-detail-content">
      <p class="eyebrow">HELP CENTER · IB GUIDE</p><h1 id="ibDetailTitle">${escapeHtml(module.title)}</h1>
      ${module.summary ? `<p class="detail-intro">${escapeHtml(module.summary)}</p>` : ''}
      ${module.comingSoon ? `<section class="admin-coming-soon"><span class="admin-coming-soon-label">GUIDE STATUS</span><h2>Under construction</h2><p>The detailed ${escapeHtml(module.title)} guide will be added when its workflow and reference screens are available.</p></section>` : `
        <section class="detail-panel ib-flow-panel"><h2>How to use this page</h2><ol class="flow-list">${module.flow.map(step => `<li>${escapeHtml(step)}</li>`).join('')}</ol></section>
        <section class="dashboard-explanation ib-reference-section"><div class="ib-section-heading"><div><p class="eyebrow">SCREEN BY SCREEN</p><h2>Reference screenshots</h2></div><span>${references.length} screenshots</span></div>
          <div class="customer-reference-grid ib-reference-grid ib-reference-grid-${references.length}" aria-label="${escapeHtml(module.title)} screenshots">${references.map(([file,caption]) => `<figure class="customer-reference"><img src="./screenshots/${escapeHtml(file)}" alt="${escapeHtml(caption)}" loading="lazy" data-fallback-title="${escapeHtml(module.title)}" data-fallback-sub="${escapeHtml(caption)}"><figcaption>${escapeHtml(caption)}</figcaption></figure>`).join('')}</div>
        </section>
        ${module.sections.map(group => `<section class="dashboard-explanation ib-explanation-section"><h2>${escapeHtml(group.title)}</h2><div class="dashboard-metric-grid customer-guide-grid">${group.items.map(([title,text]) => `<article class="dashboard-info-card"><h3>${escapeHtml(title)}</h3><p>${escapeHtml(text)}</p></article>`).join('')}</div></section>`).join('')}
      `}
      <aside class="admin-reference-note"><strong>About this guide</strong><p>This Help Center explains how to read the separate Zyvest website. It does not perform IB administration or change user or account data.</p></aside>
    </div>`;
  document.body.append(detail);
  attachImageFallbacks(detail);
  detail.querySelectorAll('.close-ib-detail').forEach(button => button.addEventListener('click', () => {
    detail.remove();
    opener?.focus();
  }));
  detail.addEventListener('click', event => {
    if (event.target === detail) { detail.remove(); opener?.focus(); }
  });
  detail.addEventListener('keydown', event => {
    event.stopPropagation();
    if (event.key === 'Escape') { detail.remove(); opener?.focus(); }
    if (event.key === 'Tab') keepFocusInside(event, detail);
  });
  detail.querySelector('.close-button').focus();
}

function openAdminArea(id) {
  const area = adminAreas[id];
  if (!area) return;
  updateUrlHash(`#admin/${id}`);
  const detail = document.createElement('section');
  detail.className = 'detail-page';
  detail.setAttribute('role', 'dialog');
  detail.setAttribute('aria-modal', 'true');
  detail.setAttribute('aria-labelledby', 'adminDetailTitle');
  detail.innerHTML = `
    <div class="detail-topbar">
      <button class="back-link close-admin-detail">← Admin overview</button>
      <span class="detail-counter">ZYVEST ADMIN · ${escapeHtml(area.title.toUpperCase())}</span>
      <div class="detail-topbar-right">
        <button type="button" class="route-copy-btn copy-admin-route">Copy #admin/${escapeHtml(id)}</button>
        <button class="close-button close-admin-detail" aria-label="Close guide">×</button>
      </div>
    </div>
    <div class="detail-content admin-detail-content">
      <p class="eyebrow">HELP CENTER · ADMIN GUIDE</p>
      <h1 id="adminDetailTitle">${escapeHtml(area.title)}</h1>
      ${area.summary ? `<p class="detail-intro">${escapeHtml(area.summary)}</p>` : ''}
      ${area.directory ? `<div class="ib-module-grid" aria-label="IB guide modules">${ibModuleCards.map((module, index) => `<button type="button" class="ib-module-card" data-ib-module="${module.id}"><span class="ib-module-number">${String(index + 1).padStart(2,'0')}</span><strong>${escapeHtml(module.title)}</strong><span>${escapeHtml(module.summary)}</span><b>${module.comingSoon ? 'Under construction' : 'Open guide'} <i>→</i></b></button>`).join('')}</div>` : area.comingSoon ? `<section class="admin-coming-soon"><span class="admin-coming-soon-label">GUIDE STATUS</span><h2>Update coming soon</h2><p>The detailed ${escapeHtml(area.title)} guide will be added when its workflow is provided.</p></section>` : `
        ${area.references?.length ? `<section class="customer-reference-grid${area.title === 'Support' ? ' support-reference-grid' : ''}" aria-label="${escapeHtml(area.title)} screenshots">${area.references.map(ref => `<figure class="customer-reference"><img src="${escapeHtml(ref.src)}" alt="${escapeHtml(ref.alt)}" data-fallback-title="${escapeHtml(area.title)}" data-fallback-sub="${escapeHtml(ref.caption)}"><figcaption>${escapeHtml(ref.caption)}</figcaption></figure>`).join('')}</section>` : ''}
        ${area.flow?.length ? `<section class="detail-panel support-flow-panel"><h2>Create a ticket for a user</h2><ol class="flow-list">${area.flow.map(step => `<li>${escapeHtml(step)}</li>`).join('')}</ol></section>` : ''}
        ${area.sections?.map(group => `<section class="dashboard-explanation"><h2>${escapeHtml(group.title)}</h2><div class="dashboard-metric-grid customer-guide-grid">${group.items.map(([title, text]) => `<article class="dashboard-info-card"><h3>${escapeHtml(title)}</h3><p>${escapeHtml(text)}</p></article>`).join('')}</div></section>`).join('') || ''}
        ${area.charts?.length ? `<section class="dashboard-explanation"><h2>Charts</h2><div class="dashboard-chart-grid">${area.charts.map(chart => `<article class="dashboard-info-card"><h3>${escapeHtml(chart.title)}</h3><p>${escapeHtml(chart.text)}</p></article>`).join('')}</div></section>` : ''}
        ${area.metrics?.map(group => `<section class="dashboard-explanation"><h2>${escapeHtml(group.group)}</h2><div class="dashboard-metric-grid">${group.items.map(([title, text]) => `<article class="dashboard-info-card"><h3>${escapeHtml(title)}</h3><p>${escapeHtml(text)}</p></article>`).join('')}</div></section>`).join('') || ''}
      `}
      <aside class="admin-reference-note"><strong>About this guide</strong><p>This page explains an area of the separate Zyvest website. It does not perform administrator actions or change account data.</p></aside>
    </div>`;
  document.body.append(detail);
  document.body.style.overflow = 'hidden';
  attachImageFallbacks(detail);
  const close = () => {
    detail.remove();
    document.body.style.overflow = '';
    updateUrlHash('#admin');
  };
  detail.querySelectorAll('.close-admin-detail').forEach(button => button.addEventListener('click', close));
  detail.querySelector('.copy-admin-route')?.addEventListener('click', e => copyShareableRoute(`#admin/${id}`, e.currentTarget));
  detail.querySelector('.ib-module-grid')?.addEventListener('click', event => {
    const card = event.target.closest('[data-ib-module]');
    if (card) openIbModule(card.dataset.ibModule, card);
  });
  detail.addEventListener('click', event => { if (event.target === detail) close(); });
  detail.addEventListener('keydown', event => {
    if (event.key === 'Escape') close();
    if (event.key === 'Tab') keepFocusInside(event, detail);
  });
  detail.querySelector('.close-button').focus();
}

function keepFocusInside(event, container) {
  const focusable = [...container.querySelectorAll('button, input, [tabindex="0"]')].filter(item => !item.disabled);
  const first = focusable[0], last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
}

function navigateByHash(rawHash) {
  const clean = String(rawHash || window.location.hash || '#overview').replace(/^#/, '').trim();
  document.querySelectorAll('.detail-page').forEach(el => el.remove());
  document.body.style.overflow = '';

  if (!clean || clean === 'overview' || clean === 'home') {
    setView('home', true);
    updateUrlHash('#overview');
    return;
  }
  if (clean === 'demo') {
    if (!viewElements[currentView]) setView('home', true);
    openZyvestUserFlowSimulator();
    return;
  }
  if (viewElements[clean]) {
    setView(clean, true);
    updateUrlHash(`#${clean}`);
    return;
  }
  if (clean.startsWith('module/')) {
    const parts = clean.split('/');
    const modId = parts[1];
    const subId = parts[2];
    setView('user', true);
    openModule(modId);
    if (subId && onboardingSubmodules[subId]) {
      openOnboardingSubmodule(subId);
    }
    return;
  }
  if (clean.startsWith('admin/')) {
    const areaId = clean.split('/')[1];
    setView('admin', true);
    openAdminArea(areaId);
    return;
  }
  if (clean.startsWith('faq')) {
    const sub = clean.includes('/') ? clean.split('/')[1] : '';
    setView('faq', true);
    if (sub) {
      activeFaqCategory = sub;
      document.querySelectorAll('[data-faq-filter]').forEach(p => p.classList.toggle('active', p.dataset.faqFilter === sub));
      renderFaqHub();
    }
    updateUrlHash(sub ? `#faq/${sub}` : '#faq');
    return;
  }
  // Specific FAQ anchor (#faq-...)
  const matchingFaq = zyvestFaqs.find(f => f.id === clean);
  if (matchingFaq) {
    setView('faq', true);
    activeFaqCategory = 'all';
    document.querySelectorAll('[data-faq-filter]').forEach(p => p.classList.toggle('active', p.dataset.faqFilter === 'all'));
    renderFaqHub();
    const targetEl = document.getElementById(clean);
    if (targetEl) {
      targetEl.classList.add('open');
      const trig = targetEl.querySelector('.faq-trigger');
      const body = targetEl.querySelector('.faq-body');
      trig?.setAttribute('aria-expanded', 'true');
      if (body) body.hidden = false;
      setTimeout(() => targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
    }
  }
}

document.querySelectorAll('[data-view]').forEach(button => {
  button.addEventListener('click', e => {
    if (button.tagName === 'A') e.preventDefault();
    setView(button.dataset.view);
  });
});
document.querySelectorAll('.nav-button').forEach(button => button.addEventListener('click', () => setView(button.dataset.view)));
document.querySelectorAll('.roadmap-step[data-module]').forEach(button => {
  button.addEventListener('click', e => {
    if (button.tagName === 'A') e.preventDefault();
    openModule(button.dataset.module);
  });
});
document.querySelectorAll('[data-submodule-link]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    navigateByHash(`#module/signup/${link.dataset.submoduleLink}`);
  });
});
document.querySelectorAll('[data-admin-shortcut]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    navigateByHash(`#admin/${link.dataset.adminShortcut}`);
  });
});
document.querySelectorAll('[data-faq-cat]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    navigateByHash(`#faq/${link.dataset.faqCat}`);
  });
});
document.querySelectorAll('.footer-links a[data-route], .brand[data-route]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    navigateByHash(`#${link.dataset.route}`);
  });
});
document.querySelector('#archOpenSimLink')?.addEventListener('click', e => {
  e.preventDefault();
  openZyvestUserFlowSimulator(e.currentTarget);
});
document.querySelector('#b2bOpenPlanModalBtn')?.addEventListener('click', e => {
  openAccountTypesPlanModal(e.currentTarget);
});
document.querySelector('#heroLaunchDemoBtn')?.addEventListener('click', e => {
  openZyvestUserFlowSimulator(e.currentTarget);
});
document.querySelector('.admin-function-grid')?.addEventListener('click', event => {
  const card = event.target.closest('[data-admin-area]');
  if (card) openAdminArea(card.dataset.adminArea);
});
search?.addEventListener('input', renderModules);
document.querySelector('#overviewSearchInput')?.addEventListener('input', renderModules);
document.querySelector('#faqSearchInput')?.addEventListener('input', renderFaqHub);
document.querySelectorAll('[data-faq-filter]').forEach(pill => {
  pill.addEventListener('click', () => {
    activeFaqCategory = pill.dataset.faqFilter;
    document.querySelectorAll('[data-faq-filter]').forEach(p => p.classList.toggle('active', p === pill));
    renderFaqHub();
  });
});

const themeToggle = document.querySelector('#themeToggle');
const themeIcon = themeToggle.querySelector('.theme-icon');
const themeLabel = themeToggle.querySelector('.theme-label');
const themeColor = document.querySelector('meta[name="theme-color"]');

function setTheme(isDark, save = true) {
  document.body.classList.toggle('dark', isDark);
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
  themeToggle.title = isDark ? 'Switch to light theme' : 'Switch to dark theme';
  themeIcon.textContent = isDark ? '☀' : '☾';
  themeLabel.textContent = isDark ? 'Light' : 'Dark';
  themeColor.setAttribute('content', isDark ? '#0b1410' : '#f4f7f5');
  if (save) {
    try { localStorage.setItem('zyvest-help-theme', isDark ? 'dark' : 'light'); } catch {}
  }
}

let savedTheme = null;
try { savedTheme = localStorage.getItem('zyvest-help-theme'); } catch {}
setTheme(savedTheme === 'dark', false);
themeToggle.addEventListener('click', () => setTheme(!document.body.classList.contains('dark')));
document.querySelector('#menuToggle')?.addEventListener('click', event => {
  const nav = document.querySelector('.top-links');
  const isOpen = nav.classList.toggle('open');
  event.currentTarget.setAttribute('aria-expanded', String(isOpen));
});
document.querySelector('#openUserFlowHeaderBtn')?.addEventListener('click', event => {
  openZyvestUserFlowSimulator(event.currentTarget);
});
window.addEventListener('hashchange', () => navigateByHash(window.location.hash));
document.querySelector('#year').textContent = new Date().getFullYear();

attachImageFallbacks(document);
renderRouteDirectory();
renderArchitectureInspector();
renderModules();
renderAllFaqSections();
if (window.location.hash) {
  navigateByHash(window.location.hash);
}
