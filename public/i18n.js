/**
 * AgriScheme i18n — embedded translations for 6 Indian languages.
 * Usage: add <script src="i18n.js"></script> to every page (before closing </body>).
 * Elements: <span data-i18n="key">Fallback</span>
 * Inputs:   <input data-i18n-placeholder="key" placeholder="Fallback"/>
 * The engine also injects a language switcher into any element with id="langSwitcherMount".
 */

(function () {
  'use strict';

  // ─── TRANSLATIONS ──────────────────────────────────────────────────────────
  const TRANSLATIONS = {

    en: {
      // Common
      appName: 'AgriScheme', home: 'Home', schemes: 'Schemes', dashboard: 'Dashboard',
      profile: 'Profile', login: 'Login', signup: 'Sign Up', logout: 'Logout',
      search: 'Search', save: 'Save', cancel: 'Cancel', loading: 'Loading…',
      edit: 'Edit', delete: 'Delete', back: 'Back', yes: 'Yes', no: 'No',
      allStates: 'All States', allCategories: 'All Categories',
      viewDetails: 'View Details', applyNow: 'Apply Now', visitSite: 'Visit Official Site',
      eligible: 'Eligible', notEligible: 'Not Eligible',
      noSchemesFound: 'No schemes found', tryChangingFilters: 'Try changing filters or search terms.',
      refresh: 'Refresh', browseAll: 'Browse All', browseSchemes: 'Browse Schemes',
      updateProfile: 'Update Profile', mandiPrices: 'Mandi Prices',
      eligibleSchemes: 'Eligible Schemes', yourState: 'Your State', profileComplete: 'Profile Complete',
      quickActions: 'Quick Actions', yourEligibleSchemes: 'Your Eligible Schemes',
      personalizedProfile: 'Personalized based on your farm profile',

      // Landing
      heroTitle: 'Your Smart Gateway to Government Farming Schemes',
      heroSubtitle: 'Discover, check eligibility, and apply for 340+ government schemes — personalized for your farm.',
      getStarted: 'Get Started Free', exploreSchemesBtn: 'Explore Schemes',
      howItWorks: 'How It Works',
      step1Title: 'Create Profile', step1Desc: 'Enter your farm details, location, and crop information.',
      step2Title: 'Match Schemes', step2Desc: 'Our system finds schemes you qualify for instantly.',
      step3Title: 'Apply & Benefit', step3Desc: 'Get step-by-step guidance to apply and receive benefits.',
      features: 'Everything a Farmer Needs',
      feat1: 'Smart Eligibility Check', feat2: 'Live Market Prices', feat3: 'Video Guides',
      feat4: 'State-Wise Schemes', feat5: 'Real-Time Updates', feat6: 'Secure & Private',
      categoriesTitle: 'Browse by Category',
      testimonialsTitle: 'Farmers Trust AgriScheme',
      ctaTitle: 'Join 10,000+ Farmers Already Benefiting',
      ctaBtn: 'Create Free Account',

      // Auth
      welcomeBack: 'Welcome back', loginSubtitle: 'Enter your credentials to continue.',
      emailAddress: 'Email Address', password: 'Password', continueBtn: 'Continue',
      checkEmail: 'Check your email', otpSent: 'We\'ve sent a 4-digit verification code to',
      enterCode: 'Enter verification code', verifyBtn: 'Verify Code',
      noAccount: 'Don\'t have an account?', alreadyAccount: 'Already have an account?',
      createAccount: 'Create your account', signupSubtitle: 'Start discovering schemes personalized for your farm.',
      fullName: 'Full Name', mobileOptional: 'Mobile Number (optional)',
      createAccountBtn: 'Create Account',

      // Profile
      farmerProfile: 'Farmer Profile', profileSubtitle: 'Complete your profile to discover schemes you\'re eligible for.',
      personalInfo: 'Personal Information', farmDetails: 'Farm Details',
      availableDocs: 'Available Documents',
      age: 'Age (years)', gender: 'Gender', state: 'State', district: 'District',
      landSize: 'Land Size (acres)', cropType: 'Crop Type',
      annualIncome: 'Annual Income (₹)', farmerCategory: 'Farmer Category',
      irrigationAvail: 'Irrigation Available?', irrigationYes: 'Yes — Irrigation available',
      irrigationNo: 'No — Rain-fed / no irrigation',
      bankAccount: 'Bank Account', aadhaarCard: 'Aadhaar Card', landRecord: 'Land Record',
      saveProfile: 'Save Profile & Find Schemes',
      male: 'Male', female: 'Female', other: 'Other',
      selectGender: 'Select gender', selectState: 'Select state', selectCategory: 'Select category',
      smallFarmer: 'Small Farmer', marginalFarmer: 'Marginal Farmer', largeFarmer: 'Large Farmer',

      // Schemes page
      exploreSchemes: 'Explore Schemes', schemeSubtitle: 'Discover agricultural subsidies, financial aid, irrigation support, and more.',
      stateFilter: 'State', cropFilter: 'Crop Type', categoryFilter: 'Category',
      searchBtn: 'Search', allSchemes: 'All Schemes', financialAid: 'Financial Aid',
      irrigation: 'Irrigation', equipment: 'Equipment', livestock: 'Livestock',
      horticulture: 'Horticulture', socialWelfare: 'Social Welfare', ruralDev: 'Rural Dev.',
      agriculture: 'Agriculture',

      // Scheme details
      benefits: 'Benefits', eligibilityCriteria: 'Eligibility Criteria',
      requiredDocuments: 'Required Documents', howToApply: 'How to Apply',
      videoGuide: 'Video Guide', watchOnYT: 'Watch on YouTube',
      subsidy: 'Subsidy / Benefit Amount', share: 'Share', copyLink: 'Copy Link',
      linkCopied: 'Link copied!', relatedSchemes: 'Related Schemes',
      ministry: 'Ministry', maxLand: 'Max Land', maxIncome: 'Max Income',
      schemeNotFound: 'Scheme not found', goBack: 'Go Back',

      // Dashboard
      goodMorning: 'Good morning', eligibleSchemesCount: 'Eligible Schemes',
      mspPrices: 'MSP Prices 2024-25', liveLabel: 'Live',
      editProfile: 'Edit Profile', profileCompletion: 'Profile Completion',
      findFinancialAid: 'View Financial Aid Schemes →',

      // Scheme categories
      catAgriculture: 'Agriculture', catFinancial: 'Financial Aid',
      catIrrigation: 'Irrigation', catEquipment: 'Equipment',
      catFisheries: 'Fisheries', catLivestock: 'Livestock',
      catHorticulture: 'Horticulture', catRural: 'Rural Development',
      catSocial: 'Social Welfare',
      cropType: 'Crop Type', district: 'District',
      adminSignIn: 'Admin Sign In', adminSignInSubtitle: 'Enter your admin credentials to access the control panel.',
      readyToApply: 'Ready to Apply?', readyToApplyDesc: 'Access the official government portal to submit your application.',
      schemeInfo: 'Scheme Info', applicableIn: 'Applicable In',
      overview: 'Overview', addScheme: 'Add Scheme', manageSchemes: 'Manage Schemes', farmers: 'Farmers',
      adminDashboard: 'Admin Dashboard', adminPanel: 'Admin Panel', superAdmin: 'Super Admin',
      totalRegisteredFarmers: 'Total Registered Farmers', govSchemesAvailable: 'Government Schemes Available',
      eligibleMatches: 'Eligible Farmer Matches', farmersBadge: 'Farmers', schemesBadge: 'Schemes', eligibilityBadge: 'Eligibility',
      manageSchemesSub: 'Edit or delete government schemes',
      farmerDatabase: 'Farmer Database', farmerDatabaseSub: 'All registered farmers on the platform',
      nameCol: 'Name', emailCol: 'Email', landCol: 'Land (acres)', incomeCol: 'Income (₹)', profileCol: 'Profile',
      deleteSchemeQ: 'Delete Scheme?', deleteSchemeDesc: 'This action cannot be undone. The scheme will be permanently removed.',
      basicInfo: 'Basic Information', basicInfoSub: 'Core scheme details',
      schemeName: 'Scheme Name', stateCoverage: 'State / Coverage', officialApplyLink: 'Official Apply Link',
      eligibilitySub: 'Used to match farmers automatically', maxAnnualIncome: 'Max Annual Income',
      descAndBenefits: 'Description & Benefits', descAndBenefitsSub: 'Shown to farmers on the scheme details page',
      description: 'Description', benefitsLabel: 'Benefits', documentsLabel: 'Required Documents',
      videoGuideSub: 'Helps farmers understand the scheme', youtubeUrl: 'YouTube Video URL (for manual mode)',
      saveScheme: 'Save Scheme',
    },

    hi: {
      appName: 'एग्रीस्कीम', home: 'होम', schemes: 'योजनाएं', dashboard: 'डैशबोर्ड',
      profile: 'प्रोफ़ाइल', login: 'लॉगिन', signup: 'साइन अप', logout: 'लॉगआउट',
      search: 'खोजें', save: 'सहेजें', cancel: 'रद्द करें', loading: 'लोड हो रहा है…',
      edit: 'संपादित करें', delete: 'हटाएं', back: 'वापस', yes: 'हाँ', no: 'नहीं',
      allStates: 'सभी राज्य', allCategories: 'सभी श्रेणियां',
      viewDetails: 'विवरण देखें', applyNow: 'अभी आवेदन करें', visitSite: 'आधिकारिक साइट',
      eligible: 'पात्र', notEligible: 'अपात्र',
      noSchemesFound: 'कोई योजना नहीं मिली', tryChangingFilters: 'फ़िल्टर या खोज शब्द बदलें।',
      refresh: 'रिफ्रेश', browseAll: 'सभी देखें', browseSchemes: 'योजनाएं खोजें',
      updateProfile: 'प्रोफ़ाइल अपडेट करें', mandiPrices: 'मंडी भाव',
      eligibleSchemes: 'पात्र योजनाएं', yourState: 'आपका राज्य', profileComplete: 'प्रोफ़ाइल पूर्ण',
      quickActions: 'त्वरित क्रियाएं', yourEligibleSchemes: 'आपकी पात्र योजनाएं',
      personalizedProfile: 'आपके खेत प्रोफ़ाइल के आधार पर',

      heroTitle: 'सरकारी कृषि योजनाओं का आपका स्मार्ट द्वार',
      heroSubtitle: '340+ सरकारी योजनाएं खोजें, पात्रता जांचें और आवेदन करें — आपके खेत के लिए।',
      getStarted: 'मुफ्त शुरू करें', exploreSchemesBtn: 'योजनाएं देखें',
      howItWorks: 'यह कैसे काम करता है',
      step1Title: 'प्रोफ़ाइल बनाएं', step1Desc: 'अपनी खेत, स्थान और फसल की जानकारी दर्ज करें।',
      step2Title: 'योजनाएं मिलाएं', step2Desc: 'हमारा सिस्टम तुरंत आपकी पात्र योजनाएं खोजता है।',
      step3Title: 'आवेदन करें', step3Desc: 'आवेदन और लाभ पाने के लिए चरण-दर-चरण मार्गदर्शन।',
      features: 'किसान की हर जरूरत के लिए',
      feat1: 'स्मार्ट पात्रता जांच', feat2: 'लाइव बाजार भाव', feat3: 'वीडियो गाइड',
      feat4: 'राज्यवार योजनाएं', feat5: 'रियल-टाइम अपडेट', feat6: 'सुरक्षित और निजी',
      categoriesTitle: 'श्रेणी के अनुसार देखें',
      testimonialsTitle: 'किसान एग्रीस्कीम पर भरोसा करते हैं',
      ctaTitle: '10,000+ किसान पहले से लाभ उठा रहे हैं',
      ctaBtn: 'मुफ्त खाता बनाएं',

      welcomeBack: 'आपका स्वागत है', loginSubtitle: 'जारी रखने के लिए अपना विवरण दर्ज करें।',
      emailAddress: 'ईमेल पता', password: 'पासवर्ड', continueBtn: 'जारी रखें',
      checkEmail: 'अपना ईमेल देखें', otpSent: 'हमने 4-अंकीय कोड भेजा है',
      enterCode: 'सत्यापन कोड दर्ज करें', verifyBtn: 'कोड सत्यापित करें',
      noAccount: 'खाता नहीं है?', alreadyAccount: 'पहले से खाता है?',
      createAccount: 'अपना खाता बनाएं', signupSubtitle: 'आज ही स्मार्ट खेती शुरू करें।',
      fullName: 'पूरा नाम', mobileOptional: 'मोबाइल नंबर (वैकल्पिक)',
      createAccountBtn: 'खाता बनाएं',

      farmerProfile: 'किसान प्रोफ़ाइल', profileSubtitle: 'पात्र योजनाएं खोजने के लिए प्रोफ़ाइल पूरी करें।',
      personalInfo: 'व्यक्तिगत जानकारी', farmDetails: 'खेत का विवरण',
      availableDocs: 'उपलब्ध दस्तावेज़',
      age: 'आयु (वर्ष)', gender: 'लिंग', state: 'राज्य', district: 'जिला',
      landSize: 'भूमि का आकार (एकड़)', cropType: 'फसल का प्रकार',
      annualIncome: 'वार्षिक आय (₹)', farmerCategory: 'किसान श्रेणी',
      irrigationAvail: 'सिंचाई उपलब्ध है?', irrigationYes: 'हाँ — सिंचाई उपलब्ध',
      irrigationNo: 'नहीं — वर्षा आधारित',
      bankAccount: 'बैंक खाता', aadhaarCard: 'आधार कार्ड', landRecord: 'भूमि रिकॉर्ड',
      saveProfile: 'प्रोफ़ाइल सहेजें और योजनाएं खोजें',
      male: 'पुरुष', female: 'महिला', other: 'अन्य',
      selectGender: 'लिंग चुनें', selectState: 'राज्य चुनें', selectCategory: 'श्रेणी चुनें',
      smallFarmer: 'लघु किसान', marginalFarmer: 'सीमांत किसान', largeFarmer: 'बड़े किसान',

      exploreSchemes: 'योजनाएं खोजें', schemeSubtitle: 'कृषि सब्सिडी, वित्तीय सहायता, सिंचाई सहायता आदि खोजें।',
      stateFilter: 'राज्य', cropFilter: 'फसल प्रकार', categoryFilter: 'श्रेणी',
      searchBtn: 'खोजें', allSchemes: 'सभी योजनाएं', financialAid: 'वित्तीय सहायता',
      irrigation: 'सिंचाई', equipment: 'उपकरण', livestock: 'पशुपालन',
      horticulture: 'बागवानी', socialWelfare: 'सामाजिक कल्याण', ruralDev: 'ग्रामीण विकास',
      agriculture: 'कृषि',

      benefits: 'लाभ', eligibilityCriteria: 'पात्रता मानदंड',
      requiredDocuments: 'आवश्यक दस्तावेज़', howToApply: 'आवेदन कैसे करें',
      videoGuide: 'वीडियो गाइड', watchOnYT: 'YouTube पर देखें',
      subsidy: 'सब्सिडी / लाभ राशि', share: 'साझा करें', copyLink: 'लिंक कॉपी करें',
      linkCopied: 'लिंक कॉपी हुआ!', relatedSchemes: 'संबंधित योजनाएं',
      ministry: 'मंत्रालय', maxLand: 'अधिकतम भूमि', maxIncome: 'अधिकतम आय',
      schemeNotFound: 'योजना नहीं मिली', goBack: 'वापस जाएं',

      goodMorning: 'सुप्रभात', eligibleSchemesCount: 'पात्र योजनाएं',
      mspPrices: 'MSP मूल्य 2024-25', liveLabel: 'लाइव',
      editProfile: 'प्रोफ़ाइल संपादित करें', profileCompletion: 'प्रोफ़ाइल पूर्णता',
      findFinancialAid: 'वित्तीय सहायता योजनाएं देखें →',

      catAgriculture: 'कृषि', catFinancial: 'वित्तीय सहायता',
      catIrrigation: 'सिंचाई', catEquipment: 'उपकरण',
      catFisheries: 'मत्स्य पालन', catLivestock: 'पशुपालन',
      catHorticulture: 'बागवानी', catRural: 'ग्रामीण विकास',
      catSocial: 'सामाजिक कल्याण',
      cropType: 'फसल प्रकार', district: 'जिला',
      adminSignIn: 'एडमिन साइन इन', adminSignInSubtitle: 'कंट्रोल पैनल तक पहुंचने के लिए एडमिन क्रेडेंशियल दर्ज करें।',
      readyToApply: 'आवेदन के लिए तैयार हैं?', readyToApplyDesc: 'आवेदन जमा करने के लिए आधिकारिक सरकारी पोर्टल पर जाएं।',
      schemeInfo: 'योजना की जानकारी', applicableIn: 'लागू होता है',
      overview: 'अवलोकन', addScheme: 'योजना जोड़ें', manageSchemes: 'योजनाएं प्रबंधित करें', farmers: 'किसान',
      adminDashboard: 'एडमिन डैशबोर्ड', adminPanel: 'एडमिन पैनल', superAdmin: 'सुपर एडमिन',
      totalRegisteredFarmers: 'कुल पंजीकृत किसान', govSchemesAvailable: 'उपलब्ध सरकारी योजनाएं',
      eligibleMatches: 'पात्र किसान मिलान', farmersBadge: 'किसान', schemesBadge: 'योजनाएं', eligibilityBadge: 'पात्रता',
      manageSchemesSub: 'सरकारी योजनाएं संपादित या हटाएं',
      farmerDatabase: 'किसान डेटाबेस', farmerDatabaseSub: 'प्लेटफ़ॉर्म पर सभी पंजीकृत किसान',
      nameCol: 'नाम', emailCol: 'ईमेल', landCol: 'भूमि (एकड़)', incomeCol: 'आय (₹)', profileCol: 'प्रोफ़ाइल',
      deleteSchemeQ: 'योजना हटाएं?', deleteSchemeDesc: 'यह क्रिया वापस नहीं की जा सकती। योजना स्थायी रूप से हटा दी जाएगी।',
      basicInfo: 'बुनियादी जानकारी', basicInfoSub: 'योजना का मुख्य विवरण',
      schemeName: 'योजना का नाम', stateCoverage: 'राज्य / कवरेज', officialApplyLink: 'आधिकारिक आवेदन लिंक',
      eligibilitySub: 'किसानों को स्वचालित रूप से मिलाने के लिए', maxAnnualIncome: 'अधिकतम वार्षिक आय',
      descAndBenefits: 'विवरण और लाभ', descAndBenefitsSub: 'योजना विवरण पृष्ठ पर किसानों को दिखाया गया',
      description: 'विवरण', benefitsLabel: 'लाभ', documentsLabel: 'आवश्यक दस्तावेज़',
      videoGuideSub: 'किसानों को योजना समझने में मदद करता है', youtubeUrl: 'YouTube वीडियो URL (मैन्युअल मोड के लिए)',
      saveScheme: 'योजना सहेजें',
    },

    mr: {
      appName: 'अॅग्रीस्कीम', home: 'मुख्यपृष्ठ', schemes: 'योजना', dashboard: 'डॅशबोर्ड',
      profile: 'प्रोफाइल', login: 'लॉगिन', signup: 'साइन अप', logout: 'लॉगआउट',
      search: 'शोधा', save: 'जतन करा', cancel: 'रद्द करा', loading: 'लोड होत आहे…',
      edit: 'संपादित करा', delete: 'हटवा', back: 'मागे', yes: 'होय', no: 'नाही',
      allStates: 'सर्व राज्ये', allCategories: 'सर्व श्रेण्या',
      viewDetails: 'तपशील पहा', applyNow: 'आता अर्ज करा', visitSite: 'अधिकृत साइट',
      eligible: 'पात्र', notEligible: 'अपात्र',
      noSchemesFound: 'कोणतीही योजना सापडली नाही', tryChangingFilters: 'फिल्टर किंवा शोध बदला.',
      refresh: 'रिफ्रेश', browseAll: 'सर्व पहा', browseSchemes: 'योजना शोधा',
      updateProfile: 'प्रोफाइल अपडेट करा', mandiPrices: 'मंडी भाव',
      eligibleSchemes: 'पात्र योजना', yourState: 'तुमचे राज्य', profileComplete: 'प्रोफाइल पूर्ण',
      quickActions: 'जलद क्रिया', yourEligibleSchemes: 'तुमच्या पात्र योजना',
      personalizedProfile: 'तुमच्या शेत प्रोफाइलनुसार',
      heroTitle: 'शेतकरी योजनांचे स्मार्ट व्यासपीठ',
      heroSubtitle: '340+ सरकारी योजना शोधा, पात्रता तपासा आणि अर्ज करा।',
      getStarted: 'मोफत सुरू करा', exploreSchemesBtn: 'योजना पहा',
      howItWorks: 'हे कसे काम करते', step1Title: 'प्रोफाइल तयार करा',
      step1Desc: 'तुमची शेत, स्थान आणि पीक माहिती प्रविष्ट करा।',
      step2Title: 'योजना जुळवा', step2Desc: 'आमची प्रणाली त्वरित पात्र योजना शोधते।',
      step3Title: 'अर्ज करा', step3Desc: 'अर्ज करण्यासाठी चरण-दर-चरण मार्गदर्शन।',
      features: 'शेतकऱ्यांसाठी सर्व काही',
      feat1: 'स्मार्ट पात्रता तपासणी', feat2: 'थेट बाजार भाव', feat3: 'व्हिडिओ मार्गदर्शिका',
      feat4: 'राज्यनिहाय योजना', feat5: 'रिअल-टाइम अपडेट', feat6: 'सुरक्षित आणि खाजगी',
      categoriesTitle: 'श्रेणीनुसार ब्राउझ करा',
      testimonialsTitle: 'शेतकरी अॅग्रीस्कीमवर विश्वास ठेवतात',
      ctaTitle: '10,000+ शेतकरी आधीच लाभ घेत आहेत',
      ctaBtn: 'मोफत खाते तयार करा',
      welcomeBack: 'परत स्वागत आहे', loginSubtitle: 'सुरू ठेवण्यासाठी लॉगिन करा।',
      emailAddress: 'ईमेल पत्ता', password: 'पासवर्ड', continueBtn: 'पुढे जा',
      checkEmail: 'तुमचा ईमेल तपासा', otpSent: 'आम्ही 4-अंकी कोड पाठवला आहे',
      enterCode: 'सत्यापन कोड प्रविष्ट करा', verifyBtn: 'कोड सत्यापित करा',
      noAccount: 'खाते नाही?', alreadyAccount: 'आधीच खाते आहे?',
      createAccount: 'तुमचे खाते तयार करा', signupSubtitle: 'आजच स्मार्ट शेती सुरू करा।',
      fullName: 'पूर्ण नाव', mobileOptional: 'मोबाइल नंबर (पर्यायी)',
      createAccountBtn: 'खाते तयार करा',
      farmerProfile: 'शेतकरी प्रोफाइल', profileSubtitle: 'पात्र योजना शोधण्यासाठी प्रोफाइल पूर्ण करा।',
      personalInfo: 'वैयक्तिक माहिती', farmDetails: 'शेत तपशील',
      availableDocs: 'उपलब्ध कागदपत्रे',
      age: 'वय (वर्षे)', gender: 'लिंग', state: 'राज्य', district: 'जिल्हा',
      landSize: 'जमिनीचा आकार (एकर)', cropType: 'पिकाचा प्रकार',
      annualIncome: 'वार्षिक उत्पन्न (₹)', farmerCategory: 'शेतकरी श्रेणी',
      irrigationAvail: 'सिंचन उपलब्ध?', irrigationYes: 'होय — सिंचन उपलब्ध',
      irrigationNo: 'नाही — पावसावर अवलंबून',
      bankAccount: 'बँक खाते', aadhaarCard: 'आधार कार्ड', landRecord: 'जमीन नोंदणी',
      saveProfile: 'प्रोफाइल जतन करा आणि योजना शोधा',
      male: 'पुरुष', female: 'महिला', other: 'इतर',
      selectGender: 'लिंग निवडा', selectState: 'राज्य निवडा', selectCategory: 'श्रेणी निवडा',
      smallFarmer: 'लहान शेतकरी', marginalFarmer: 'सीमांत शेतकरी', largeFarmer: 'मोठे शेतकरी',
      exploreSchemes: 'योजना शोधा', schemeSubtitle: 'कृषी सबसिडी, आर्थिक मदत, सिंचन सहाय्य आणि बरेच काही.',
      stateFilter: 'राज्य', cropFilter: 'पीक प्रकार', categoryFilter: 'श्रेणी',
      searchBtn: 'शोधा', allSchemes: 'सर्व योजना', financialAid: 'आर्थिक सहाय्य',
      irrigation: 'सिंचन', equipment: 'उपकरणे', livestock: 'पशुपालन',
      horticulture: 'फलोत्पादन', socialWelfare: 'सामाजिक कल्याण', ruralDev: 'ग्रामीण विकास',
      agriculture: 'कृषी',
      benefits: 'फायदे', eligibilityCriteria: 'पात्रता निकष',
      requiredDocuments: 'आवश्यक कागदपत्रे', howToApply: 'अर्ज कसा करावा',
      videoGuide: 'व्हिडिओ मार्गदर्शिका', watchOnYT: 'YouTube वर पहा',
      subsidy: 'सबसिडी / लाभ रक्कम', share: 'शेअर करा', copyLink: 'लिंक कॉपी करा',
      linkCopied: 'लिंक कॉपी झाला!', relatedSchemes: 'संबंधित योजना',
      ministry: 'मंत्रालय', maxLand: 'कमाल जमीन', maxIncome: 'कमाल उत्पन्न',
      schemeNotFound: 'योजना सापडली नाही', goBack: 'मागे जा',
      goodMorning: 'सुप्रभात', eligibleSchemesCount: 'पात्र योजना',
      mspPrices: 'MSP किंमती 2024-25', liveLabel: 'थेट',
      editProfile: 'प्रोफाइल संपादित करा', profileCompletion: 'प्रोफाइल पूर्णता',
      findFinancialAid: 'आर्थिक सहाय्य योजना पहा →',
      catAgriculture: 'कृषी', catFinancial: 'आर्थिक सहाय्य',
      catIrrigation: 'सिंचन', catEquipment: 'उपकरणे',
      catFisheries: 'मत्स्यपालन', catLivestock: 'पशुपालन',
      catHorticulture: 'फलोत्पादन', catRural: 'ग्रामीण विकास', catSocial: 'सामाजिक कल्याण',
      cropType: 'पीक प्रकार', district: 'जिल्हा',
      adminSignIn: 'अॅडमिन साइन इन', adminSignInSubtitle: 'कंट्रोल पॅनेलमध्ये प्रवेश करण्यासाठी अॅडमिन क्रेडेन्शियल प्रविष्ट करा।',
      readyToApply: 'अर्ज करण्यास तयार आहात?', readyToApplyDesc: 'अर्ज सादर करण्यासाठी अधिकृत सरकारी पोर्टलला भेट द्या।',
      schemeInfo: 'योजनेची माहिती', applicableIn: 'लागू आहे',
      overview: 'आढावा', addScheme: 'योजना जोडा', manageSchemes: 'योजना व्यवस्थापित करा', farmers: 'शेतकरी',
      adminDashboard: 'अॅडमिन डॅशबोर्ड', adminPanel: 'अॅडमिन पॅनेल', superAdmin: 'सुपर अॅडमिन',
      totalRegisteredFarmers: 'एकूण नोंदणीकृत शेतकरी', govSchemesAvailable: 'उपलब्ध सरकारी योजना',
      eligibleMatches: 'पात्र शेतकरी जुळणी', farmersBadge: 'शेतकरी', schemesBadge: 'योजना', eligibilityBadge: 'पात्रता',
      manageSchemesSub: 'सरकारी योजना संपादित करा किंवा हटवा',
      farmerDatabase: 'शेतकरी डेटाबेस', farmerDatabaseSub: 'प्लॅटफॉर्मवरील सर्व नोंदणीकृत शेतकरी',
      nameCol: 'नाव', emailCol: 'ईमेल', landCol: 'जमीन (एकर)', incomeCol: 'उत्पन्न (₹)', profileCol: 'प्रोफाइल',
      deleteSchemeQ: 'योजना हटवायची?', deleteSchemeDesc: 'ही क्रिया पूर्ववत केली जाऊ शकत नाही. योजना कायमची हटवली जाईल.',
      basicInfo: 'मूलभूत माहिती', basicInfoSub: 'योजनेचे मुख्य तपशील',
      schemeName: 'योजनेचे नाव', stateCoverage: 'राज्य / व्याप्ती', officialApplyLink: 'अधिकृत अर्ज लिंक',
      eligibilitySub: 'शेतकऱ्यांशी स्वयंचलितपणे जुळवण्यासाठी', maxAnnualIncome: 'कमाल वार्षिक उत्पन्न',
      descAndBenefits: 'वर्णन आणि फायदे', descAndBenefitsSub: 'योजना तपशील पृष्ठावर शेतकऱ्यांना दाखवले',
      description: 'वर्णन', benefitsLabel: 'फायदे', documentsLabel: 'आवश्यक कागदपत्रे',
      videoGuideSub: 'शेतकऱ्यांना योजना समजण्यास मदत करते', youtubeUrl: 'YouTube व्हिडिओ URL (मॅन्युअल मोडसाठी)',
      saveScheme: 'योजना जतन करा',
    },

    pa: {
      appName: 'ਐਗਰੀਸਕੀਮ', home: 'ਮੁੱਖ ਪੰਨਾ', schemes: 'ਯੋਜਨਾਵਾਂ', dashboard: 'ਡੈਸ਼ਬੋਰਡ',
      profile: 'ਪ੍ਰੋਫਾਈਲ', login: 'ਲੌਗਿਨ', signup: 'ਸਾਈਨ ਅੱਪ', logout: 'ਲੌਗਆਉਟ',
      search: 'ਖੋਜੋ', save: 'ਸੁਰੱਖਿਅਤ ਕਰੋ', cancel: 'ਰੱਦ ਕਰੋ', loading: 'ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ…',
      edit: 'ਸੰਪਾਦਿਤ ਕਰੋ', delete: 'ਮਿਟਾਓ', back: 'ਵਾਪਸ', yes: 'ਹਾਂ', no: 'ਨਹੀਂ',
      allStates: 'ਸਾਰੇ ਰਾਜ', allCategories: 'ਸਾਰੀਆਂ ਸ਼੍ਰੇਣੀਆਂ',
      viewDetails: 'ਵੇਰਵੇ ਦੇਖੋ', applyNow: 'ਹੁਣੇ ਅਰਜ਼ੀ ਦਿਓ', visitSite: 'ਅਧਿਕਾਰੀ ਸਾਈਟ',
      eligible: 'ਯੋਗ', notEligible: 'ਅਯੋਗ',
      noSchemesFound: 'ਕੋਈ ਯੋਜਨਾ ਨਹੀਂ ਮਿਲੀ', tryChangingFilters: 'ਫਿਲਟਰ ਜਾਂ ਖੋਜ ਬਦਲੋ।',
      refresh: 'ਰਿਫ੍ਰੈਸ਼', browseAll: 'ਸਭ ਦੇਖੋ', browseSchemes: 'ਯੋਜਨਾਵਾਂ ਖੋਜੋ',
      updateProfile: 'ਪ੍ਰੋਫਾਈਲ ਅਪਡੇਟ ਕਰੋ', mandiPrices: 'ਮੰਡੀ ਭਾਅ',
      eligibleSchemes: 'ਯੋਗ ਯੋਜਨਾਵਾਂ', yourState: 'ਤੁਹਾਡਾ ਰਾਜ', profileComplete: 'ਪ੍ਰੋਫਾਈਲ ਪੂਰਾ',
      quickActions: 'ਤੇਜ਼ ਕਾਰਵਾਈਆਂ', yourEligibleSchemes: 'ਤੁਹਾਡੀਆਂ ਯੋਗ ਯੋਜਨਾਵਾਂ',
      personalizedProfile: 'ਤੁਹਾਡੇ ਖੇਤ ਪ੍ਰੋਫਾਈਲ ਅਨੁਸਾਰ',
      heroTitle: 'ਸਰਕਾਰੀ ਖੇਤੀ ਯੋਜਨਾਵਾਂ ਦਾ ਸਮਾਰਟ ਦਰਵਾਜ਼ਾ',
      heroSubtitle: '340+ ਸਰਕਾਰੀ ਯੋਜਨਾਵਾਂ ਖੋਜੋ, ਯੋਗਤਾ ਜਾਂਚੋ ਅਤੇ ਅਰਜ਼ੀ ਦਿਓ।',
      getStarted: 'ਮੁਫ਼ਤ ਸ਼ੁਰੂ ਕਰੋ', exploreSchemesBtn: 'ਯੋਜਨਾਵਾਂ ਦੇਖੋ',
      howItWorks: 'ਇਹ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ', step1Title: 'ਪ੍ਰੋਫਾਈਲ ਬਣਾਓ',
      step1Desc: 'ਆਪਣੇ ਖੇਤ, ਟਿਕਾਣੇ ਅਤੇ ਫਸਲ ਦੀ ਜਾਣਕਾਰੀ ਦਰਜ ਕਰੋ।',
      step2Title: 'ਯੋਜਨਾਵਾਂ ਮੇਲ ਕਰੋ', step2Desc: 'ਸਾਡਾ ਸਿਸਟਮ ਤੁਰੰਤ ਯੋਗ ਯੋਜਨਾਵਾਂ ਲੱਭਦਾ ਹੈ।',
      step3Title: 'ਅਰਜ਼ੀ ਦਿਓ', step3Desc: 'ਅਰਜ਼ੀ ਅਤੇ ਲਾਭ ਲਈ ਕਦਮ-ਦਰ-ਕਦਮ ਮਾਰਗਦਰਸ਼ਨ।',
      features: 'ਕਿਸਾਨ ਦੀਆਂ ਸਾਰੀਆਂ ਲੋੜਾਂ ਲਈ',
      feat1: 'ਸਮਾਰਟ ਯੋਗਤਾ ਜਾਂਚ', feat2: 'ਲਾਈਵ ਬਾਜ਼ਾਰ ਭਾਅ', feat3: 'ਵੀਡੀਓ ਗਾਈਡ',
      feat4: 'ਰਾਜ ਅਨੁਸਾਰ ਯੋਜਨਾਵਾਂ', feat5: 'ਰੀਅਲ-ਟਾਈਮ ਅਪਡੇਟ', feat6: 'ਸੁਰੱਖਿਅਤ ਅਤੇ ਨਿੱਜੀ',
      categoriesTitle: 'ਸ਼੍ਰੇਣੀ ਅਨੁਸਾਰ ਦੇਖੋ',
      testimonialsTitle: 'ਕਿਸਾਨ ਐਗਰੀਸਕੀਮ ਤੇ ਭਰੋਸਾ ਕਰਦੇ ਹਨ',
      ctaTitle: '10,000+ ਕਿਸਾਨ ਪਹਿਲਾਂ ਤੋਂ ਲਾਭ ਲੈ ਰਹੇ ਹਨ',
      ctaBtn: 'ਮੁਫ਼ਤ ਖਾਤਾ ਬਣਾਓ',
      welcomeBack: 'ਵਾਪਸ ਸੁਆਗਤ ਹੈ', loginSubtitle: 'ਜਾਰੀ ਰੱਖਣ ਲਈ ਲੌਗਿਨ ਕਰੋ।',
      emailAddress: 'ਈਮੇਲ ਪਤਾ', password: 'ਪਾਸਵਰਡ', continueBtn: 'ਜਾਰੀ ਰੱਖੋ',
      checkEmail: 'ਆਪਣਾ ਈਮੇਲ ਦੇਖੋ', otpSent: 'ਅਸੀਂ 4-ਅੰਕੀ ਕੋਡ ਭੇਜਿਆ ਹੈ',
      enterCode: 'ਤਸਦੀਕ ਕੋਡ ਦਾਖਲ ਕਰੋ', verifyBtn: 'ਕੋਡ ਤਸਦੀਕ ਕਰੋ',
      noAccount: 'ਖਾਤਾ ਨਹੀਂ?', alreadyAccount: 'ਪਹਿਲਾਂ ਤੋਂ ਖਾਤਾ ਹੈ?',
      createAccount: 'ਆਪਣਾ ਖਾਤਾ ਬਣਾਓ', signupSubtitle: 'ਅੱਜ ਸਮਾਰਟ ਖੇਤੀ ਸ਼ੁਰੂ ਕਰੋ।',
      fullName: 'ਪੂਰਾ ਨਾਮ', mobileOptional: 'ਮੋਬਾਈਲ ਨੰਬਰ (ਵਿਕਲਪਿਕ)',
      createAccountBtn: 'ਖਾਤਾ ਬਣਾਓ',
      farmerProfile: 'ਕਿਸਾਨ ਪ੍ਰੋਫਾਈਲ', profileSubtitle: 'ਯੋਗ ਯੋਜਨਾਵਾਂ ਲੱਭਣ ਲਈ ਪ੍ਰੋਫਾਈਲ ਪੂਰਾ ਕਰੋ।',
      personalInfo: 'ਨਿੱਜੀ ਜਾਣਕਾਰੀ', farmDetails: 'ਖੇਤ ਦਾ ਵੇਰਵਾ', availableDocs: 'ਉਪਲਬਧ ਦਸਤਾਵੇਜ਼',
      age: 'ਉਮਰ (ਸਾਲ)', gender: 'ਲਿੰਗ', state: 'ਰਾਜ', district: 'ਜ਼ਿਲ੍ਹਾ',
      landSize: 'ਜ਼ਮੀਨ ਦਾ ਆਕਾਰ (ਏਕੜ)', cropType: 'ਫਸਲ ਦੀ ਕਿਸਮ',
      annualIncome: 'ਸਾਲਾਨਾ ਆਮਦਨ (₹)', farmerCategory: 'ਕਿਸਾਨ ਸ਼੍ਰੇਣੀ',
      irrigationAvail: 'ਸਿੰਚਾਈ ਉਪਲਬਧ?', irrigationYes: 'ਹਾਂ — ਸਿੰਚਾਈ ਉਪਲਬਧ',
      irrigationNo: 'ਨਹੀਂ — ਬਾਰਿਸ਼ ਆਧਾਰਿਤ',
      bankAccount: 'ਬੈਂਕ ਖਾਤਾ', aadhaarCard: 'ਆਧਾਰ ਕਾਰਡ', landRecord: 'ਜ਼ਮੀਨ ਰਿਕਾਰਡ',
      saveProfile: 'ਪ੍ਰੋਫਾਈਲ ਸੁਰੱਖਿਅਤ ਕਰੋ ਅਤੇ ਯੋਜਨਾਵਾਂ ਲੱਭੋ',
      male: 'ਪੁਰਸ਼', female: 'ਔਰਤ', other: 'ਹੋਰ',
      selectGender: 'ਲਿੰਗ ਚੁਣੋ', selectState: 'ਰਾਜ ਚੁਣੋ', selectCategory: 'ਸ਼੍ਰੇਣੀ ਚੁਣੋ',
      smallFarmer: 'ਛੋਟੇ ਕਿਸਾਨ', marginalFarmer: 'ਸੀਮਾਂਤ ਕਿਸਾਨ', largeFarmer: 'ਵੱਡੇ ਕਿਸਾਨ',
      exploreSchemes: 'ਯੋਜਨਾਵਾਂ ਖੋਜੋ', schemeSubtitle: 'ਖੇਤੀਬਾੜੀ ਸਬਸਿਡੀ, ਵਿੱਤੀ ਸਹਾਇਤਾ ਅਤੇ ਹੋਰ ਬਹੁਤ ਕੁਝ।',
      stateFilter: 'ਰਾਜ', cropFilter: 'ਫਸਲ ਕਿਸਮ', categoryFilter: 'ਸ਼੍ਰੇਣੀ',
      searchBtn: 'ਖੋਜੋ', allSchemes: 'ਸਾਰੀਆਂ ਯੋਜਨਾਵਾਂ', financialAid: 'ਵਿੱਤੀ ਸਹਾਇਤਾ',
      irrigation: 'ਸਿੰਚਾਈ', equipment: 'ਉਪਕਰਣ', livestock: 'ਪਸ਼ੂ ਪਾਲਣ',
      horticulture: 'ਬਾਗਬਾਨੀ', socialWelfare: 'ਸਮਾਜਿਕ ਭਲਾਈ', ruralDev: 'ਪੇਂਡੂ ਵਿਕਾਸ',
      agriculture: 'ਖੇਤੀਬਾੜੀ',
      benefits: 'ਫਾਇਦੇ', eligibilityCriteria: 'ਯੋਗਤਾ ਮਾਪਦੰਡ',
      requiredDocuments: 'ਲੋੜੀਂਦੇ ਦਸਤਾਵੇਜ਼', howToApply: 'ਅਰਜ਼ੀ ਕਿਵੇਂ ਦੇਣੀ',
      videoGuide: 'ਵੀਡੀਓ ਗਾਈਡ', watchOnYT: 'YouTube ਤੇ ਦੇਖੋ',
      subsidy: 'ਸਬਸਿਡੀ / ਲਾਭ ਰਾਸ਼ੀ', share: 'ਸਾਂਝਾ ਕਰੋ', copyLink: 'ਲਿੰਕ ਕਾਪੀ ਕਰੋ',
      linkCopied: 'ਲਿੰਕ ਕਾਪੀ ਹੋਇਆ!', relatedSchemes: 'ਸੰਬੰਧਿਤ ਯੋਜਨਾਵਾਂ',
      ministry: 'ਮੰਤਰਾਲਾ', maxLand: 'ਵੱਧ ਤੋਂ ਵੱਧ ਜ਼ਮੀਨ', maxIncome: 'ਵੱਧ ਤੋਂ ਵੱਧ ਆਮਦਨ',
      schemeNotFound: 'ਯੋਜਨਾ ਨਹੀਂ ਮਿਲੀ', goBack: 'ਵਾਪਸ ਜਾਓ',
      goodMorning: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ', eligibleSchemesCount: 'ਯੋਗ ਯੋਜਨਾਵਾਂ',
      mspPrices: 'MSP ਭਾਅ 2024-25', liveLabel: 'ਲਾਈਵ',
      editProfile: 'ਪ੍ਰੋਫਾਈਲ ਸੰਪਾਦਿਤ ਕਰੋ', profileCompletion: 'ਪ੍ਰੋਫਾਈਲ ਪੂਰਨਤਾ',
      findFinancialAid: 'ਵਿੱਤੀ ਸਹਾਇਤਾ ਯੋਜਨਾਵਾਂ ਦੇਖੋ →',
      catAgriculture: 'ਖੇਤੀਬਾੜੀ', catFinancial: 'ਵਿੱਤੀ ਸਹਾਇਤਾ',
      catIrrigation: 'ਸਿੰਚਾਈ', catEquipment: 'ਉਪਕਰਣ',
      catFisheries: 'ਮੱਛੀ ਪਾਲਣ', catLivestock: 'ਪਸ਼ੂ ਪਾਲਣ',
      catHorticulture: 'ਬਾਗਬਾਨੀ', catRural: 'ਪੇਂਡੂ ਵਿਕਾਸ', catSocial: 'ਸਮਾਜਿਕ ਭਲਾਈ',
      cropType: 'ਫਸਲ ਦੀ ਕਿਸਮ', district: 'ਜ਼ਿਲ੍ਹਾ',
      adminSignIn: 'ਐਡਮਿਨ ਸਾਈਨ ਇਨ', adminSignInSubtitle: 'ਕੰਟਰੋਲ ਪੈਨਲ ਤੱਕ ਪਹੁੰਚ ਕਰਨ ਲਈ ਐਡਮਿਨ ਕ੍ਰੈਡੈਂਸ਼ੀਅਲ ਦਾਖਲ ਕਰੋ।',
      readyToApply: 'ਅਰਜ਼ੀ ਦੇਣ ਲਈ ਤਿਆਰ ਹੋ?', readyToApplyDesc: 'ਆਪਣੀ ਅਰਜ਼ੀ ਦਾਖਲ ਕਰਨ ਲਈ ਅਧਿਕਾਰੀ ਸਰਕਾਰੀ ਪੋਰਟਲ ਤੇ ਜਾਓ।',
      schemeInfo: 'ਯੋਜਨਾ ਜਾਣਕਾਰੀ', applicableIn: 'ਲਾਗੂ ਹੁੰਦੀ ਹੈ',
      overview: 'ਸੰਖੇਪ ਜਾਣਕਾਰੀ', addScheme: 'ਯੋਜਨਾ ਜੋੜੋ', manageSchemes: 'ਯੋਜਨਾਵਾਂ ਪ੍ਰਬੰਧ ਕਰੋ', farmers: 'ਕਿਸਾਨ',
      adminDashboard: 'ਐਡਮਿਨ ਡੈਸ਼ਬੋਰਡ', adminPanel: 'ਐਡਮਿਨ ਪੈਨਲ', superAdmin: 'ਸੁਪਰ ਐਡਮਿਨ',
      totalRegisteredFarmers: 'ਕੁੱਲ ਰਜਿਸਟਰਡ ਕਿਸਾਨ', govSchemesAvailable: 'ਉਪਲਬਧ ਸਰਕਾਰੀ ਯੋਜਨਾਵਾਂ',
      eligibleMatches: 'ਯੋਗ ਕਿਸਾਨ ਮੇਲ', farmersBadge: 'ਕਿਸਾਨ', schemesBadge: 'ਯੋਜਨਾਵਾਂ', eligibilityBadge: 'ਯੋਗਤਾ',
      manageSchemesSub: 'ਸਰਕਾਰੀ ਯੋਜਨਾਵਾਂ ਸੋਧੋ ਜਾਂ ਮਿਟਾਓ',
      farmerDatabase: 'ਕਿਸਾਨ ਡੇਟਾਬੇਸ', farmerDatabaseSub: 'ਪਲੇਟਫਾਰਮ ਤੇ ਸਾਰੇ ਰਜਿਸਟਰਡ ਕਿਸਾਨ',
      nameCol: 'ਨਾਮ', emailCol: 'ਈਮੇਲ', landCol: 'ਜ਼ਮੀਨ (ਏਕੜ)', incomeCol: 'ਆਮਦਨ (₹)', profileCol: 'ਪ੍ਰੋਫਾਈਲ',
      deleteSchemeQ: 'ਯੋਜਨਾ ਮਿਟਾਓ?', deleteSchemeDesc: 'ਇਹ ਕਾਰਵਾਈ ਵਾਪਸ ਨਹੀਂ ਕੀਤੀ ਜਾ ਸਕਦੀ। ਯੋਜਨਾ ਸਥਾਈ ਤੌਰ ਤੇ ਹਟਾ ਦਿੱਤੀ ਜਾਵੇਗੀ।',
      basicInfo: 'ਮੁੱਢਲੀ ਜਾਣਕਾਰੀ', basicInfoSub: 'ਯੋਜਨਾ ਦੇ ਮੁੱਖ ਵੇਰਵੇ',
      schemeName: 'ਯੋਜਨਾ ਦਾ ਨਾਮ', stateCoverage: 'ਰਾਜ / ਕਵਰੇਜ', officialApplyLink: 'ਅਧਿਕਾਰੀ ਅਰਜ਼ੀ ਲਿੰਕ',
      eligibilitySub: 'ਕਿਸਾਨਾਂ ਨਾਲ ਆਪਣੇ ਆਪ ਮੇਲ ਕਰਨ ਲਈ', maxAnnualIncome: 'ਵੱਧ ਤੋਂ ਵੱਧ ਸਾਲਾਨਾ ਆਮਦਨ',
      descAndBenefits: 'ਵਰਣਨ ਅਤੇ ਫਾਇਦੇ', descAndBenefitsSub: 'ਯੋਜਨਾ ਵੇਰਵੇ ਪੰਨੇ ਤੇ ਕਿਸਾਨਾਂ ਨੂੰ ਦਿਖਾਇਆ ਗਿਆ',
      description: 'ਵਰਣਨ', benefitsLabel: 'ਫਾਇਦੇ', documentsLabel: 'ਲੋੜੀਂਦੇ ਦਸਤਾਵੇਜ਼',
      videoGuideSub: 'ਕਿਸਾਨਾਂ ਨੂੰ ਯੋਜਨਾ ਸਮਝਣ ਵਿੱਚ ਮਦਦ ਕਰਦਾ ਹੈ', youtubeUrl: 'YouTube ਵੀਡੀਓ URL (ਮੈਨੂਅਲ ਮੋਡ ਲਈ)',
      saveScheme: 'ਯੋਜਨਾ ਸੁਰੱਖਿਅਤ ਕਰੋ',
    },

    ta: {
      appName: 'அக்ரிஸ்கீம்', home: 'முகப்பு', schemes: 'திட்டங்கள்', dashboard: 'டாஷ்போர்டு',
      profile: 'சுயவிவரம்', login: 'உள்நுழை', signup: 'பதிவு செய்', logout: 'வெளியேறு',
      search: 'தேடு', save: 'சேமி', cancel: 'ரத்து செய்', loading: 'ஏற்றுகிறது…',
      edit: 'திருத்து', delete: 'நீக்கு', back: 'பின்', yes: 'ஆம்', no: 'இல்லை',
      allStates: 'அனைத்து மாநிலங்கள்', allCategories: 'அனைத்து வகைகள்',
      viewDetails: 'விவரங்கள் காண்', applyNow: 'இப்போது விண்ணப்பிக்கவும்', visitSite: 'அதிகாரப்பூர்வ தளம்',
      eligible: 'தகுதியானவர்', notEligible: 'தகுதியற்றவர்',
      noSchemesFound: 'திட்டங்கள் எதுவும் கிடைக்கவில்லை', tryChangingFilters: 'வடிகட்டி அல்லது தேடலை மாற்றவும்.',
      refresh: 'புதுப்பி', browseAll: 'அனைத்தையும் காண்', browseSchemes: 'திட்டங்கள் தேடு',
      updateProfile: 'சுயவிவரம் புதுப்பி', mandiPrices: 'சந்தை விலை',
      eligibleSchemes: 'தகுதியான திட்டங்கள்', yourState: 'உங்கள் மாநிலம்', profileComplete: 'சுயவிவரம் முழுமை',
      quickActions: 'விரைவு செயல்கள்', yourEligibleSchemes: 'உங்கள் தகுதியான திட்டங்கள்',
      personalizedProfile: 'உங்கள் பண்ணை விவரத்தின் அடிப்படையில்',
      heroTitle: 'அரசு விவசாய திட்டங்களுக்கான உங்கள் ஸ்மார்ட் நுழைவு',
      heroSubtitle: '340+ அரசு திட்டங்களை கண்டறியவும், தகுதி சரிபார்க்கவும், விண்ணப்பிக்கவும்।',
      getStarted: 'இலவசமாக தொடங்கு', exploreSchemesBtn: 'திட்டங்கள் காண்',
      howItWorks: 'இது எப்படி செயல்படுகிறது', step1Title: 'சுயவிவரம் உருவாக்கு',
      step1Desc: 'உங்கள் பண்ணை, இடம் மற்றும் பயிர் விவரங்களை உள்ளிடவும்.',
      step2Title: 'திட்டங்கள் பொருத்து', step2Desc: 'எங்கள் அமைப்பு உடனடியாக தகுதியான திட்டங்களை கண்டறியும்.',
      step3Title: 'விண்ணப்பிக்கவும்', step3Desc: 'விண்ணப்பிக்கவும் மற்றும் நன்மைகள் பெறவும் வழிகாட்டுதல்.',
      features: 'விவசாயிகளுக்கு தேவையான அனைத்தும்',
      feat1: 'ஸ்மார்ட் தகுதி சரிபார்ப்பு', feat2: 'நேரடி சந்தை விலை', feat3: 'வீடியோ வழிகாட்டிகள்',
      feat4: 'மாநிலவாரி திட்டங்கள்', feat5: 'நிகழ்நேர புதுப்பிப்புகள்', feat6: 'பாதுகாப்பான மற்றும் தனிப்பட்ட',
      categoriesTitle: 'வகை வாரியாக உலாவுக',
      testimonialsTitle: 'விவசாயிகள் அக்ரிஸ்கீமை நம்புகிறார்கள்',
      ctaTitle: '10,000+ விவசாயிகள் ஏற்கனவே பயன்பெறுகிறார்கள்',
      ctaBtn: 'இலவச கணக்கு உருவாக்கு',
      welcomeBack: 'மீண்டும் வரவேற்கிறோம்', loginSubtitle: 'தொடர உள்நுழையவும்.',
      emailAddress: 'மின்னஞ்சல் முகவரி', password: 'கடவுச்சொல்', continueBtn: 'தொடரவும்',
      checkEmail: 'உங்கள் மின்னஞ்சலை சரிபார்க்கவும்', otpSent: 'நாங்கள் 4 இலக்க குறியீட்டை அனுப்பினோம்',
      enterCode: 'சரிபார்ப்பு குறியீட்டை உள்ளிடவும்', verifyBtn: 'குறியீடு சரிபார்',
      noAccount: 'கணக்கு இல்லையா?', alreadyAccount: 'ஏற்கனவே கணக்கு இருக்கிறதா?',
      createAccount: 'உங்கள் கணக்கை உருவாக்கு', signupSubtitle: 'இன்றே ஸ்மார்ட் விவசாயம் தொடங்கு.',
      fullName: 'முழு பெயர்', mobileOptional: 'மொபைல் எண் (விரும்பினால்)',
      createAccountBtn: 'கணக்கு உருவாக்கு',
      farmerProfile: 'விவசாயி சுயவிவரம்', profileSubtitle: 'தகுதியான திட்டங்களை கண்டறிய சுயவிவரத்தை நிரப்பவும்.',
      personalInfo: 'தனிப்பட்ட தகவல்', farmDetails: 'பண்ணை விவரங்கள்', availableDocs: 'கிடைக்கும் ஆவணங்கள்',
      age: 'வயது (ஆண்டுகள்)', gender: 'பாலினம்', state: 'மாநிலம்', district: 'மாவட்டம்',
      landSize: 'நில அளவு (ஏக்கர்)', cropType: 'பயிர் வகை',
      annualIncome: 'வருடாந்திர வருமானம் (₹)', farmerCategory: 'விவசாயி வகை',
      irrigationAvail: 'பாசன வசதி இருக்கிறதா?', irrigationYes: 'ஆம் — பாசன வசதி உள்ளது',
      irrigationNo: 'இல்லை — மழை நீரை சார்ந்தது',
      bankAccount: 'வங்கி கணக்கு', aadhaarCard: 'ஆதார் அட்டை', landRecord: 'நில ஆவணம்',
      saveProfile: 'சுயவிவரத்தை சேமி மற்றும் திட்டங்களை கண்டறி',
      male: 'ஆண்', female: 'பெண்', other: 'மற்றவை',
      selectGender: 'பாலினம் தேர்வு', selectState: 'மாநிலம் தேர்வு', selectCategory: 'வகை தேர்வு',
      smallFarmer: 'சிறு விவசாயி', marginalFarmer: 'குறு விவசாயி', largeFarmer: 'பெரு விவசாயி',
      exploreSchemes: 'திட்டங்களை ஆராயுங்கள்', schemeSubtitle: 'விவசாய மானியங்கள், நிதி உதவி, பாசன ஆதரவு மற்றும் பலவற்றை கண்டறியுங்கள்.',
      stateFilter: 'மாநிலம்', cropFilter: 'பயிர் வகை', categoryFilter: 'வகை',
      searchBtn: 'தேடு', allSchemes: 'அனைத்து திட்டங்கள்', financialAid: 'நிதி உதவி',
      irrigation: 'பாசனம்', equipment: 'கருவிகள்', livestock: 'கால்நடை',
      horticulture: 'தோட்டக்கலை', socialWelfare: 'சமூக நலன்', ruralDev: 'கிராம வளர்ச்சி',
      agriculture: 'விவசாயம்',
      benefits: 'நன்மைகள்', eligibilityCriteria: 'தகுதி அளவுகோல்',
      requiredDocuments: 'தேவையான ஆவணங்கள்', howToApply: 'விண்ணப்பிப்பது எப்படி',
      videoGuide: 'வீடியோ வழிகாட்டி', watchOnYT: 'YouTube-ல் பார்',
      subsidy: 'மானியம் / பலன் தொகை', share: 'பகிர்', copyLink: 'இணைப்பு நகல் எடு',
      linkCopied: 'இணைப்பு நகல் எடுக்கப்பட்டது!', relatedSchemes: 'தொடர்புடைய திட்டங்கள்',
      ministry: 'அமைச்சகம்', maxLand: 'அதிகபட்ச நிலம்', maxIncome: 'அதிகபட்ச வருமானம்',
      schemeNotFound: 'திட்டம் கிடைக்கவில்லை', goBack: 'பின் செல்',
      goodMorning: 'காலை வணக்கம்', eligibleSchemesCount: 'தகுதியான திட்டங்கள்',
      mspPrices: 'MSP விலைகள் 2024-25', liveLabel: 'நேரடி',
      editProfile: 'சுயவிவரம் திருத்து', profileCompletion: 'சுயவிவர முழுமை',
      findFinancialAid: 'நிதி உதவி திட்டங்களை காண →',
      catAgriculture: 'விவசாயம்', catFinancial: 'நிதி உதவி',
      catIrrigation: 'பாசனம்', catEquipment: 'கருவிகள்',
      catFisheries: 'மீன்வளம்', catLivestock: 'கால்நடை',
      catHorticulture: 'தோட்டக்கலை', catRural: 'கிராம வளர்ச்சி', catSocial: 'சமூக நலன்',
      cropType: 'பயிர் வகை', district: 'மாவட்டம்',
      adminSignIn: 'நிர்வாகி உள்நுழைவு', adminSignInSubtitle: 'கட்டுப்பாட்டு பலகையை அணுக நிர்வாகி சான்றுகளை உள்ளிடுக।',
      readyToApply: 'விண்ணப்பிக்க தயாரா?', readyToApplyDesc: 'உங்கள் விண்ணப்பத்தை சமர்ப்பிக்க அதிகாரப்பூர்வ அரசு போர்ட்டலை அணுகவும்.',
      schemeInfo: 'திட்ட தகவல்', applicableIn: 'பொருந்தும் இடம்',
      overview: 'கண்ணோட்டம்', addScheme: 'திட்டம் சேர்', manageSchemes: 'திட்டங்களை நிர்வகி', farmers: 'விவசாயிகள்',
      adminDashboard: 'நிர்வாக டாஷ்போர்டு', adminPanel: 'நிர்வாக பலகை', superAdmin: 'சூப்பர் நிர்வாகி',
      totalRegisteredFarmers: 'மொத்த பதிவு செய்த விவசாயிகள்', govSchemesAvailable: 'கிடைக்கும் அரசு திட்டங்கள்',
      eligibleMatches: 'தகுதியான விவசாயி பொருத்தங்கள்', farmersBadge: 'விவசாயிகள்', schemesBadge: 'திட்டங்கள்', eligibilityBadge: 'தகுதி',
      manageSchemesSub: 'அரசு திட்டங்களை திருத்தவும் அல்லது நீக்கவும்',
      farmerDatabase: 'விவசாயி தரவுத்தளம்', farmerDatabaseSub: 'தளத்தில் அனைத்து பதிவு செய்த விவசாயிகள்',
      nameCol: 'பெயர்', emailCol: 'மின்னஞ்சல்', landCol: 'நிலம் (ஏக்கர்)', incomeCol: 'வருமானம் (₹)', profileCol: 'சுயவிவரம்',
      deleteSchemeQ: 'திட்டத்தை நீக்கவா?', deleteSchemeDesc: 'இந்த செயல் மாற்ற முடியாதது. திட்டம் நிரந்தரமாக நீக்கப்படும்.',
      basicInfo: 'அடிப்படை தகவல்', basicInfoSub: 'முக்கிய திட்ட விவரங்கள்',
      schemeName: 'திட்டத்தின் பெயர்', stateCoverage: 'மாநிலம் / பரப்பு', officialApplyLink: 'அதிகாரப்பூர்வ விண்ணப்ப இணைப்பு',
      eligibilitySub: 'விவசாயிகளை தானாக பொருத்த பயன்படுகிறது', maxAnnualIncome: 'அதிகபட்ச வருடாந்திர வருமானம்',
      descAndBenefits: 'விவரிப்பு மற்றும் நன்மைகள்', descAndBenefitsSub: 'திட்ட விவரங்கள் பக்கத்தில் விவசாயிகளுக்கு காட்டப்படும்',
      description: 'விவரிப்பு', benefitsLabel: 'நன்மைகள்', documentsLabel: 'தேவையான ஆவணங்கள்',
      videoGuideSub: 'விவசாயிகளுக்கு திட்டத்தை புரிந்துகொள்ள உதவுகிறது', youtubeUrl: 'YouTube வீடியோ URL (கைமுறை பயன்முறைக்கு)',
      saveScheme: 'திட்டத்தை சேமி',
    },

    te: {
      appName: 'అగ్రీస్కీమ్', home: 'హోమ్', schemes: 'పథకాలు', dashboard: 'డాష్‌బోర్డ్',
      profile: 'ప్రొఫైల్', login: 'లాగిన్', signup: 'సైన్ అప్', logout: 'లాగ్ అవుట్',
      search: 'వెతకండి', save: 'సేవ్ చేయండి', cancel: 'రద్దు చేయండి', loading: 'లోడ్ అవుతోంది…',
      edit: 'సవరించండి', delete: 'తొలగించండి', back: 'వెనక్కి', yes: 'అవును', no: 'లేదు',
      allStates: 'అన్ని రాష్ట్రాలు', allCategories: 'అన్ని వర్గాలు',
      viewDetails: 'వివరాలు చూడండి', applyNow: 'ఇప్పుడు దరఖాస్తు చేయండి', visitSite: 'అధికారిక సైట్',
      eligible: 'అర్హులు', notEligible: 'అనర్హులు',
      noSchemesFound: 'పథకాలు కనుగొనబడలేదు', tryChangingFilters: 'ఫిల్టర్‌లు లేదా శోధనను మార్చండి.',
      refresh: 'రిఫ్రెష్', browseAll: 'అన్నీ చూడండి', browseSchemes: 'పథకాలు వెతకండి',
      updateProfile: 'ప్రొఫైల్ అప్‌డేట్ చేయండి', mandiPrices: 'మండి ధరలు',
      eligibleSchemes: 'అర్హ పథకాలు', yourState: 'మీ రాష్ట్రం', profileComplete: 'ప్రొఫైల్ పూర్తి',
      quickActions: 'త్వరిత చర్యలు', yourEligibleSchemes: 'మీ అర్హ పథకాలు',
      personalizedProfile: 'మీ వ్యవసాయ ప్రొఫైల్ ఆధారంగా',
      heroTitle: 'ప్రభుత్వ వ్యవసాయ పథకాలకు మీ స్మార్ట్ గేట్‌వే',
      heroSubtitle: '340+ ప్రభుత్వ పథకాలు కనుగొనండి, అర్హత తనిఖీ చేయండి మరియు దరఖాస్తు చేయండి.',
      getStarted: 'ఉచితంగా ప్రారంభించండి', exploreSchemesBtn: 'పథకాలు చూడండి',
      howItWorks: 'ఇది ఎలా పని చేస్తుంది', step1Title: 'ప్రొఫైల్ సృష్టించండి',
      step1Desc: 'మీ వ్యవసాయం, స్థానం మరియు పంట వివరాలు నమోదు చేయండి.',
      step2Title: 'పథకాలు మ్యాచ్ చేయండి', step2Desc: 'మా సిస్టమ్ వెంటనే అర్హ పథకాలు కనుగొంటుంది.',
      step3Title: 'దరఖాస్తు చేయండి', step3Desc: 'దరఖాస్తు చేయడానికి దశల వారీ మార్గదర్శకత.',
      features: 'రైతుకు అన్నీ అవసరాలు',
      feat1: 'స్మార్ట్ అర్హత తనిఖీ', feat2: 'నేరుగా మార్కెట్ ధరలు', feat3: 'వీడియో గైడ్‌లు',
      feat4: 'రాష్ట్రవారీ పథకాలు', feat5: 'రియల్-టైమ్ అప్‌డేట్‌లు', feat6: 'సురక్షితం మరియు వ్యక్తిగతం',
      categoriesTitle: 'వర్గం వారీగా చూడండి',
      testimonialsTitle: 'రైతులు అగ్రీస్కీమ్‌ను విశ్వసిస్తారు',
      ctaTitle: '10,000+ రైతులు ఇప్పటికే ప్రయోజనం పొందుతున్నారు',
      ctaBtn: 'ఉచిత ఖాతా సృష్టించండి',
      welcomeBack: 'తిరిగి స్వాగతం', loginSubtitle: 'కొనసాగించడానికి లాగిన్ చేయండి.',
      emailAddress: 'ఇమెయిల్ చిరునామా', password: 'పాస్‌వర్డ్', continueBtn: 'కొనసాగించండి',
      checkEmail: 'మీ ఇమెయిల్ తనిఖీ చేయండి', otpSent: 'మేము 4-అంక కోడ్ పంపాము',
      enterCode: 'ధృవీకరణ కోడ్ నమోదు చేయండి', verifyBtn: 'కోడ్ ధృవీకరించండి',
      noAccount: 'ఖాతా లేదా?', alreadyAccount: 'ఇప్పటికే ఖాతా ఉందా?',
      createAccount: 'మీ ఖాతా సృష్టించండి', signupSubtitle: 'నేడే స్మార్ట్ వ్యవసాయం ప్రారంభించండి.',
      fullName: 'పూర్తి పేరు', mobileOptional: 'మొబైల్ నంబర్ (ఐచ్ఛికం)',
      createAccountBtn: 'ఖాతా సృష్టించండి',
      farmerProfile: 'రైతు ప్రొఫైల్', profileSubtitle: 'అర్హ పథకాలు కనుగొనడానికి ప్రొఫైల్ పూర్తి చేయండి.',
      personalInfo: 'వ్యక్తిగత సమాచారం', farmDetails: 'వ్యవసాయం వివరాలు', availableDocs: 'అందుబాటులో ఉన్న పత్రాలు',
      age: 'వయసు (సంవత్సరాలు)', gender: 'లింగం', state: 'రాష్ట్రం', district: 'జిల్లా',
      landSize: 'భూమి పరిమాణం (ఎకరాలు)', cropType: 'పంట రకం',
      annualIncome: 'వార్షిక ఆదాయం (₹)', farmerCategory: 'రైతు వర్గం',
      irrigationAvail: 'నీటిపారుదల అందుబాటులో ఉందా?', irrigationYes: 'అవును — నీటిపారుదల అందుబాటులో ఉంది',
      irrigationNo: 'లేదు — వర్షాధారం',
      bankAccount: 'బ్యాంక్ ఖాతా', aadhaarCard: 'ఆధార్ కార్డ్', landRecord: 'భూమి రికార్డ్',
      saveProfile: 'ప్రొఫైల్ సేవ్ చేయండి మరియు పథకాలు కనుగొనండి',
      male: 'పురుషుడు', female: 'స్త్రీ', other: 'ఇతర',
      selectGender: 'లింగం ఎంచుకోండి', selectState: 'రాష్ట్రం ఎంచుకోండి', selectCategory: 'వర్గం ఎంచుకోండి',
      smallFarmer: 'చిన్న రైతు', marginalFarmer: 'అంచు రైతు', largeFarmer: 'పెద్ద రైతు',
      exploreSchemes: 'పథకాలు అన్వేషించండి', schemeSubtitle: 'వ్యవసాయ సబ్సిడీలు, ఆర్థిక సహాయం, నీటిపారుదల మద్దతు మరియు మరిన్ని.',
      stateFilter: 'రాష్ట్రం', cropFilter: 'పంట రకం', categoryFilter: 'వర్గం',
      searchBtn: 'వెతకండి', allSchemes: 'అన్ని పథకాలు', financialAid: 'ఆర్థిక సహాయం',
      irrigation: 'నీటిపారుదల', equipment: 'పరికరాలు', livestock: 'పశువులు',
      horticulture: 'తోటపని', socialWelfare: 'సామాజిక సంక్షేమం', ruralDev: 'గ్రామీణ అభివృద్ధి',
      agriculture: 'వ్యవసాయం',
      benefits: 'ప్రయోజనాలు', eligibilityCriteria: 'అర్హత ప్రమాణాలు',
      requiredDocuments: 'అవసరమైన పత్రాలు', howToApply: 'దరఖాస్తు ఎలా చేయాలి',
      videoGuide: 'వీడియో గైడ్', watchOnYT: 'YouTube లో చూడండి',
      subsidy: 'సబ్సిడీ / ప్రయోజన మొత్తం', share: 'షేర్ చేయండి', copyLink: 'లింక్ కాపీ చేయండి',
      linkCopied: 'లింక్ కాపీ అయింది!', relatedSchemes: 'సంబంధిత పథకాలు',
      ministry: 'మంత్రిత్వ శాఖ', maxLand: 'గరిష్ట భూమి', maxIncome: 'గరిష్ట ఆదాయం',
      schemeNotFound: 'పథకం కనుగొనబడలేదు', goBack: 'వెనక్కి వెళ్ళు',
      goodMorning: 'శుభోదయం', eligibleSchemesCount: 'అర్హ పథకాలు',
      mspPrices: 'MSP ధరలు 2024-25', liveLabel: 'నేరుగా',
      editProfile: 'ప్రొఫైల్ సవరించండి', profileCompletion: 'ప్రొఫైల్ పూర్తి స్థాయి',
      findFinancialAid: 'ఆర్థిక సహాయ పథకాలు చూడండి →',
      catAgriculture: 'వ్యవసాయం', catFinancial: 'ఆర్థిక సహాయం',
      catIrrigation: 'నీటిపారుదల', catEquipment: 'పరికరాలు',
      catFisheries: 'మత్స్య పరిశ్రమ', catLivestock: 'పశువులు',
      catHorticulture: 'తోటపని', catRural: 'గ్రామీణ అభివృద్ధి', catSocial: 'సామాజిక సంక్షేమం',
      cropType: 'పంట రకం', district: 'జిల్లా',
      adminSignIn: 'అడ్మిన్ సైన్ ఇన్', adminSignInSubtitle: 'కంట్రోల్ పానెల్‌ను యాక్సెస్ చేయడానికి అడ్మిన్ క్రెడెన్షియల్‌లు నమోదు చేయండి.',
      readyToApply: 'దరఖాస్తు చేయడానికి సిద్ధంగా ఉన్నారా?', readyToApplyDesc: 'మీ దరఖాస్తు సమర్పించడానికి అధికారిక ప్రభుత్వ పోర్టల్‌ను సందర్శించండి.',
      schemeInfo: 'పథకం వివరాలు', applicableIn: 'వర్తించే చోట',
      overview: 'అవలోకనం', addScheme: 'పథకం జోడించండి', manageSchemes: 'పథకాలు నిర్వహించండి', farmers: 'రైతులు',
      adminDashboard: 'అడ్మిన్ డాష్‌బోర్డ్', adminPanel: 'అడ్మిన్ పానెల్', superAdmin: 'సూపర్ అడ్మిన్',
      totalRegisteredFarmers: 'మొత్తం నమోదైన రైతులు', govSchemesAvailable: 'అందుబాటులో ఉన్న ప్రభుత్వ పథకాలు',
      eligibleMatches: 'అర్హ రైతు జతలు', farmersBadge: 'రైతులు', schemesBadge: 'పథకాలు', eligibilityBadge: 'అర్హత',
      manageSchemesSub: 'ప్రభుత్వ పథకాలను సవరించండి లేదా తొలగించండి',
      farmerDatabase: 'రైతు డేటాబేస్', farmerDatabaseSub: 'ప్లాట్‌ఫారమ్‌లో అన్ని నమోదైన రైతులు',
      nameCol: 'పేరు', emailCol: 'ఇమెయిల్', landCol: 'భూమి (ఎకరాలు)', incomeCol: 'ఆదాయం (₹)', profileCol: 'ప్రొఫైల్',
      deleteSchemeQ: 'పథకం తొలగించాలా?', deleteSchemeDesc: 'ఈ చర్య చేయరాదు. పథకం శాశ్వతంగా తొలగించబడుతుంది.',
      basicInfo: 'ప్రాథమిక సమాచారం', basicInfoSub: 'ముఖ్యమైన పథకం వివరాలు',
      schemeName: 'పథకం పేరు', stateCoverage: 'రాష్ట్రం / కవరేజ్', officialApplyLink: 'అధికారిక దరఖాస్తు లింక్',
      eligibilitySub: 'రైతులను స్వయంచాలకంగా జతపరచడానికి', maxAnnualIncome: 'గరిష్ట వార్షిక ఆదాయం',
      descAndBenefits: 'వివరణ మరియు ప్రయోజనాలు', descAndBenefitsSub: 'పథకం వివరాల పేజీలో రైతులకు చూపబడుతుంది',
      description: 'వివరణ', benefitsLabel: 'ప్రయోజనాలు', documentsLabel: 'అవసరమైన పత్రాలు',
      videoGuideSub: 'రైతులకు పథకాన్ని అర్థం చేసుకోవడానికి సహాయపడుతుంది', youtubeUrl: 'YouTube వీడియో URL (మాన్యువల్ మోడ్ కోసం)',
      saveScheme: 'పథకం సేవ్ చేయండి',
    },
  };

  // ─── LANGUAGE METADATA ─────────────────────────────────────────────────────
  const LANGS = [
    { code: 'en', label: 'EN', native: 'English' },
    { code: 'hi', label: 'हि', native: 'हिंदी' },
    { code: 'mr', label: 'म', native: 'मराठी' },
    { code: 'pa', label: 'ਪੰ', native: 'ਪੰਜਾਬੀ' },
    { code: 'ta', label: 'த', native: 'தமிழ்' },
    { code: 'te', label: 'తె', native: 'తెలుగు' },
  ];

  // ─── ENGINE ────────────────────────────────────────────────────────────────
  const I18N = {
    current: localStorage.getItem('agri_lang') || 'en',

    t(key) {
      const dict = TRANSLATIONS[this.current] || TRANSLATIONS.en;
      return dict[key] || TRANSLATIONS.en[key] || key;
    },

    setLang(code) {
      if (!TRANSLATIONS[code]) return;
      this.current = code;
      localStorage.setItem('agri_lang', code);
      document.documentElement.lang = code;
      this.apply();
      this.updateSwitcher();
      document.dispatchEvent(new CustomEvent('i18n:langchange', { detail: { lang: code } }));
    },

    apply() {
      // data-i18n → textContent
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        el.textContent = this.t(key);
      });
      // data-i18n-placeholder → placeholder
      document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.placeholder = this.t(el.getAttribute('data-i18n-placeholder'));
      });
      // data-i18n-title → title attribute
      document.querySelectorAll('[data-i18n-title]').forEach(el => {
        el.title = this.t(el.getAttribute('data-i18n-title'));
      });
      // data-i18n-aria → aria-label
      document.querySelectorAll('[data-i18n-aria]').forEach(el => {
        el.setAttribute('aria-label', this.t(el.getAttribute('data-i18n-aria')));
      });
    },

    updateSwitcher() {
      document.querySelectorAll('.i18n-lang-btn').forEach(btn => {
        const active = btn.dataset.lang === this.current;
        btn.classList.toggle('i18n-active', active);
      });
    },

    injectSwitcher() {
      const style = document.createElement('style');
      style.textContent = `
        .i18n-widget { position:fixed; bottom:80px; right:16px; z-index:9999; display:flex; flex-direction:column; align-items:flex-end; gap:6px; }
        @media(min-width:768px){ .i18n-widget { bottom:24px; } }
        .i18n-toggle { width:44px; height:44px; border-radius:50%; background:#154212; color:#fff; border:none; cursor:pointer; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 16px rgba(21,66,18,0.35); font-size:18px; transition:transform 0.2s; }
        .i18n-toggle:hover { transform:scale(1.08); }
        .i18n-panel { background:#fff; border-radius:16px; padding:8px; box-shadow:0 8px 32px rgba(0,0,0,0.15); border:1px solid #e5e7eb; display:none; flex-direction:column; gap:2px; min-width:140px; }
        .i18n-panel.open { display:flex; }
        .i18n-lang-btn { display:flex; align-items:center; gap:10px; padding:9px 14px; border:none; background:transparent; border-radius:10px; cursor:pointer; font-family:inherit; font-size:14px; font-weight:600; color:#374151; text-align:left; transition:background 0.15s; width:100%; }
        .i18n-lang-btn:hover { background:#f3f4f6; }
        .i18n-lang-btn.i18n-active { background:#f0fdf4; color:#154212; }
        .i18n-lang-btn .i18n-code { width:28px; height:28px; background:#f9fafb; border-radius:8px; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:800; flex-shrink:0; }
        .i18n-lang-btn.i18n-active .i18n-code { background:#dcfce7; color:#154212; }
        .i18n-lang-btn .i18n-name { flex:1; }
        .i18n-lang-btn .i18n-check { opacity:0; color:#154212; font-size:16px; }
        .i18n-lang-btn.i18n-active .i18n-check { opacity:1; }
      `;
      document.head.appendChild(style);

      const widget = document.createElement('div');
      widget.className = 'i18n-widget';
      widget.innerHTML = `
        <div class="i18n-panel" id="i18nPanel">
          ${LANGS.map(l => `
            <button class="i18n-lang-btn${l.code === this.current ? ' i18n-active' : ''}" data-lang="${l.code}">
              <span class="i18n-code">${l.label}</span>
              <span class="i18n-name">${l.native}</span>
              <span class="i18n-check">✓</span>
            </button>`).join('')}
        </div>
        <button class="i18n-toggle" id="i18nToggle" title="Change Language / भाषा बदलें">🌐</button>
      `;
      document.body.appendChild(widget);

      document.getElementById('i18nToggle').addEventListener('click', () => {
        document.getElementById('i18nPanel').classList.toggle('open');
      });

      // Close when clicking outside
      document.addEventListener('click', (e) => {
        if (!widget.contains(e.target)) {
          document.getElementById('i18nPanel').classList.remove('open');
        }
      });

      widget.querySelectorAll('.i18n-lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          this.setLang(btn.dataset.lang);
          document.getElementById('i18nPanel').classList.remove('open');
        });
      });
    },

    init() {
      document.documentElement.lang = this.current;
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => { this.apply(); this.injectSwitcher(); });
      } else {
        this.apply();
        this.injectSwitcher();
      }
    }
  };

  // Expose globally
  window.i18n = I18N;
  I18N.init();
})();
