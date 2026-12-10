export const NAV = [
  { label: "Home", href: "/" },
  { label: "Personal", href: "/personal/" },
  { label: "Business", href: "/business/" },
  { label: "Loans", href: "/loans/" },
  { label: "Wealth Management", href: "/wealth-management/" },
  { label: "About Us", href: "/about/" },
];

export const SERVICES = [
  { icon: "user", title: "Personal Banking", text: "Everyday banking made simple and secure.", href: "/personal/" },
  { icon: "building", title: "Business Banking", text: "Solutions that help your business grow.", href: "/business/" },
  { icon: "home", title: "Home Loans", text: "Get closer to your dream home with competitive rates.", href: "/loans/" },
  { icon: "chart", title: "Investment & Wealth", text: "Build a stronger financial future.", href: "/wealth-management/" },
  { icon: "shield", title: "Digital Banking", text: "Bank anytime, anywhere with our secure platform.", href: "/personal/#digital" },
];

export const STATS = [
  { value: "50+", label: "Years of Trust" },
  { value: "2M+", label: "Happy Customers" },
  { value: "120+", label: "Branches Worldwide" },
];

export const PERSONAL_ACCOUNTS = [
  { name: "Everyday Current", rate: "0.50%", rateLabel: "interest on credit balances", fee: "$0 monthly", text: "A day-to-day account with a contactless debit card, instant transfers and no monthly fee." },
  { name: "Savings Plus", rate: "4.25%", rateLabel: "variable annual rate (sample)", fee: "$0 monthly", text: "Earn interest on every balance, with instant access and automatic savings rules." },
  { name: "Fixed Term Deposit", rate: "5.10%", rateLabel: "annual rate, 12 months (sample)", fee: "From $1,000", text: "Lock a lump sum for a set term and know exactly what it returns at maturity." },
];

export const LOAN_PRODUCTS = [
  { name: "Personal Loan", rate: "7.9%", term: "1-7 years", amount: "$1,000 - $75,000", text: "Consolidate, renovate or cover a big purchase with a fixed monthly payment." },
  { name: "Home Loan", rate: "6.4%", term: "5-30 years", amount: "$50,000 - $1.5M", text: "Fixed or variable rates, with pre-approval in a few working days." },
  { name: "Auto Loan", rate: "8.2%", term: "1-5 years", amount: "$5,000 - $80,000", text: "Finance a new or used vehicle with the car as security." },
  { name: "Business Loan", rate: "9.1%", term: "1-10 years", amount: "$10,000 - $500,000", text: "Working capital or expansion funding with a repayment plan that matches your cash flow." },
];

export const BUSINESS_PRODUCTS = [
  { name: "Business Current Account", text: "Multi-user access, supplier payments, payroll runs and accounting exports." },
  { name: "Merchant Payments", text: "Card terminals and online checkout with next-day settlement (demo integration)." },
  { name: "Trade Finance", text: "Letters of credit and import/export facilities for cross-border suppliers." },
  { name: "Business Credit Line", text: "Revolving credit you draw on when you need it, repaid as cash comes in." },
];

export const WEALTH_TIERS = [
  { name: "Core", min: "$25,000", fee: "0.85%", text: "A diversified model portfolio reviewed twice a year with a named advisor." },
  { name: "Advanced", min: "$150,000", fee: "0.65%", text: "Tax-aware portfolios, quarterly reviews and priority access to new issues." },
  { name: "Private", min: "$1,000,000", fee: "0.45%", text: "Discretionary management, lending against your portfolio and estate planning support." },
];

export const BRANCHES = [
  { city: "Cairo", area: "Garden City", hours: "Sun-Thu, 8:30am - 4:00pm" },
  { city: "Alexandria", area: "Smouha", hours: "Sun-Thu, 8:30am - 4:00pm" },
  { city: "Dubai", area: "Business Bay", hours: "Mon-Fri, 9:00am - 5:00pm" },
  { city: "London", area: "Canary Wharf", hours: "Mon-Fri, 9:00am - 5:30pm" },
];

export const FAQS = [
  { q: "How long does an account application take?", a: "The online form takes about five minutes. In this demo the reference number is issued instantly; a real application would be reviewed in one to two working days." },
  { q: "What do I need to open an account?", a: "A photo ID, proof of address and, for business accounts, your registration documents. This demo does not upload or store any documents." },
  { q: "Are the rates on this site real?", a: "No. Every rate, fee and product figure on this site is sample data for a fictional bank, shown so the design can be reviewed." },
];

export const FOOTER_LINKS = [
  { title: "Banking", links: [
    { label: "Personal Banking", href: "/personal/" },
    { label: "Business Banking", href: "/business/" },
    { label: "Digital Banking", href: "/personal/#digital" },
    { label: "Cards", href: "/personal/#cards" },
  ]},
  { title: "Products", links: [
    { label: "Home Loans", href: "/loans/" },
    { label: "Personal Loans", href: "/loans/" },
    { label: "Investments", href: "/wealth-management/" },
    { label: "Savings", href: "/personal/" },
  ]},
  { title: "Company", links: [
    { label: "About Us", href: "/about/" },
    { label: "Branches", href: "/about/#branches" },
    { label: "Careers", href: "/about/#careers" },
    { label: "Contact", href: "/about/#contact" },
  ]},
];

export const SEARCH_INDEX = [
  { title: "Personal Banking", href: "/personal/", kind: "Page", text: "Current accounts, savings, cards and everyday banking." },
  { title: "Business Banking", href: "/business/", kind: "Page", text: "Accounts, merchant payments, trade finance and credit lines." },
  { title: "Loans", href: "/loans/", kind: "Page", text: "Personal, home, auto and business loans with a repayment calculator." },
  { title: "Wealth Management", href: "/wealth-management/", kind: "Page", text: "Managed portfolios and advisor-led planning." },
  { title: "About Us", href: "/about/", kind: "Page", text: "Our story, branches and how to reach us." },
  { title: "Open an Account", href: "/open-account/", kind: "Action", text: "Start an application in three steps." },
  { title: "Sign in", href: "/login/", kind: "Action", text: "Access online banking." },
  { title: "Savings Plus", href: "/personal/#accounts", kind: "Account", text: "Variable-rate savings account with instant access." },
  { title: "Fixed Term Deposit", href: "/personal/#accounts", kind: "Account", text: "Fixed-rate deposit from 1,000 for 12 months." },
  { title: "Home Loan", href: "/loans/#products", kind: "Loan", text: "Fixed or variable home loans, 5 to 30 years." },
  { title: "Personal Loan", href: "/loans/#products", kind: "Loan", text: "Borrow 1,000 to 75,000 over 1 to 7 years." },
  { title: "Auto Loan", href: "/loans/#products", kind: "Loan", text: "Finance a new or used vehicle." },
  { title: "Business Credit Line", href: "/business/#products", kind: "Business", text: "Revolving credit for working capital." },
  { title: "Branches", href: "/about/#branches", kind: "Support", text: "Cairo, Alexandria, Dubai and London branch details." },
  { title: "Contact us", href: "/about/#contact", kind: "Support", text: "Phone, email and appointment requests." },
];
