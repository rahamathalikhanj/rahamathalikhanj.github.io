/* -------------------------------------------------------------
   RAHAMATH ALIKHAN J - PORTFOLIO INTERACTIVITY SCRIPT
   ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollAnimations();
  initScrollProgress();
  initCodeSandbox();
  initStatsCounter();
  initSkillsSearch();
  initProjectsFilter();
  initModals();
  initEnquiryForm();
  initFloatingWhatsApp();
  initAnalyticsTracking();
});

/* Sticky Floating WhatsApp CTA across all pages */
function initFloatingWhatsApp() {
  if (document.querySelector('.whatsapp-float')) return;
  const wa = document.createElement('a');
  wa.className = 'whatsapp-float';
  const pageTitle = document.title.split('|')[0].trim();
  wa.href = `https://wa.me/918015581405?text=${encodeURIComponent('Hi Rahamath, I visited your page (' + pageTitle + ') and would like a project quote.')}`;
  wa.target = '_blank';
  wa.rel = 'noopener noreferrer';
  wa.setAttribute('aria-label', 'Chat with Rahamath Alikhan on WhatsApp');
  wa.innerHTML = '<i class="fa-brands fa-whatsapp"></i><span>WhatsApp Quote</span>';
  document.body.appendChild(wa);
}

/* Scroll Progress Bar */
function initScrollProgress() {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress-bar';
  document.body.prepend(bar);

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${Math.min(100, Math.max(0, percent))}%`;
  }, { passive: true });
}

/* Scroll-Triggered Staggered Reveal Animations */
function initScrollAnimations() {
  const selectors = [
    '.section-header',
    '.arch-card',
    '.service-card',
    '.product-showcase-card',
    '.skill-category-card',
    '.project-card',
    '.timeline-card',
    '.edu-card',
    '.contact-card',
    '.product-feature-box',
    '.case-study-sidebar-card',
    '.case-study-meta-bar',
    '.product-cta-banner'
  ];

  const elements = document.querySelectorAll(selectors.join(', '));
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('is-visible'));
    return;
  }

  elements.forEach((el, idx) => {
    el.classList.add('reveal');
    const siblingIndex = Array.from(el.parentElement ? el.parentElement.children : []).indexOf(el);
    if (siblingIndex > 0 && siblingIndex < 6) {
      el.style.transitionDelay = `${siblingIndex * 75}ms`;
    }
  });

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
}

/* 1. Navbar Scroll & Active Highlights */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinksContainer = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.padding = '0.6rem 0';
      navbar.style.boxShadow = '0 8px 24px rgba(15, 23, 42, 0.08)';
    } else {
      navbar.style.padding = '1rem 0';
      navbar.style.boxShadow = 'none';
    }

    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  const closeMobileMenu = () => {
    if (!navLinksContainer) return;
    navLinksContainer.classList.remove('mobile-open');
    if (mobileToggle) {
      mobileToggle.setAttribute('aria-expanded', 'false');
      mobileToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
  };

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });

  // Dedicated smooth scroll for all "Hire Me", "Enquiry" & "App Clones" links
  document.querySelectorAll('a[href="#contact"], a[href="#enquiryForm"], a[href="#solutions-clones"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href').slice(1);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (targetId === 'enquiryForm') {
          setTimeout(() => {
            const nameInput = document.getElementById('enqName');
            if (nameInput) nameInput.focus({ preventScroll: true });
          }, 500);
        }
        closeMobileMenu();
      }
    });
  });

  if (mobileToggle && navLinksContainer) {
    mobileToggle.setAttribute('aria-expanded', 'false');
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navLinksContainer.classList.toggle('mobile-open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
      mobileToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
    });

    document.addEventListener('click', (e) => {
      if (navLinksContainer.classList.contains('mobile-open') &&
          !navLinksContainer.contains(e.target) &&
          !mobileToggle.contains(e.target)) {
        closeMobileMenu();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1240) {
        closeMobileMenu();
      }
    });
  }
}

/* 2. Code Architecture Sandbox Toggle */
function initCodeSandbox() {
  const tabKotlin = document.getElementById('tabKotlin');
  const tabFlutter = document.getElementById('tabFlutter');
  const tabBackend = document.getElementById('tabBackend');
  const codeDisplay = document.getElementById('codeDisplay');

  const kotlinCode = `// Kotlin Clean Architecture & Flow State
@HiltViewModel
class RideViewModel @Inject constructor(
    private val getLiveRouteUseCase: GetLiveRouteUseCase
) : ViewModel() {

    val rideState = getLiveRouteUseCase()
        .map { route -> RideUiState.Success(route) }
        .catch { emit(RideUiState.Error(it.message)) }
        .stateIn(viewModelScope, SharingStarted.Lazily, RideUiState.Loading)
}`;

  const flutterCode = `// Flutter Clean Architecture & BLoC Pattern
class LiveRideBloc extends Bloc<RideEvent, RideState> {
  final WatchDriverLocationUseCase watchDriverLocation;

  LiveRideBloc(this.watchDriverLocation) : super(RideInitial()) {
    on<StartTripTracking>((event, emit) async {
      emit(RideLoading());
      await emit.forEach(
        watchDriverLocation(event.tripId),
        onData: (LatLng coord) => RideActive(driverCoord: coord),
        onError: (err, stack) => RideError(err.toString()),
      );
    });
  }
}`;

  const backendCode = `// FastAPI Async Telemetry & Geofence Pipeline
@router.post("/telemetry/stream", response_model=DispatchResponse)
async def process_telemetry(
    payload: TelemetryIngest,
    db: AsyncSession = Depends(get_db_session)
):
    geofence_status = await evaluate_geofence(payload.lat, payload.lng)
    await event_bus.publish(
        topic=f"vehicle.{payload.vehicle_id}.position",
        data={"coords": (payload.lat, payload.lng), "status": geofence_status}
    )
    return DispatchResponse(status="accepted", eta_seconds=payload.eta)`;

  const activateTab = (activeTab, code, color) => {
    [tabKotlin, tabFlutter, tabBackend].forEach(tab => {
      if (tab) tab.classList.remove('active', 'flutter-active');
    });
    if (activeTab) activeTab.classList.add('active');
    if (codeDisplay) {
      codeDisplay.querySelector('code').textContent = code;
      codeDisplay.style.color = color;
    }
  };

  if (tabKotlin) tabKotlin.addEventListener('click', () => activateTab(tabKotlin, kotlinCode, '#A7F3D0'));
  if (tabFlutter) tabFlutter.addEventListener('click', () => activateTab(tabFlutter, flutterCode, '#7DD3FC'));
  if (tabBackend) tabBackend.addEventListener('click', () => activateTab(tabBackend, backendCode, '#C4B5FD'));
}

/* 3. Number Counter Animation */
function initStatsCounter() {
  const stats = document.querySelectorAll('.stat-number');
  let animated = false;

  const runCounter = () => {
    const heroSection = document.getElementById('hero');
    if (!heroSection) return;
    const heroTop = heroSection.getBoundingClientRect().top;
    
    if (heroTop < window.innerHeight && !animated) {
      animated = true;
      stats.forEach(stat => {
        const targetStr = stat.getAttribute('data-target');
        const target = parseFloat(targetStr);
        let count = 0;
        const increment = target / 30;
        const timer = setInterval(() => {
          count += increment;
          if (count >= target) {
            stat.textContent = targetStr + '+';
            clearInterval(timer);
          } else {
            stat.textContent = (targetStr.includes('.') ? count.toFixed(1) : Math.floor(count)) + '+';
          }
        }, 50);
      });
    }
  };

  window.addEventListener('scroll', runCounter);
  runCounter();
}

/* 4. Skills Real-Time Search Filter */
function initSkillsSearch() {
  const input = document.getElementById('skillSearchInput');
  const categoryCards = document.querySelectorAll('.skill-category-card');

  if (!input) return;

  input.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();

    categoryCards.forEach(card => {
      const categoryTitle = card.querySelector('.category-title').textContent.toLowerCase();
      const tags = Array.from(card.querySelectorAll('.skill-tag')).map(t => t.textContent.toLowerCase());

      const matches = categoryTitle.includes(query) || tags.some(t => t.includes(query));
      if (matches || query === '') {
        card.style.display = 'block';
        card.style.animation = 'fadeIn 0.3s ease';
      } else {
        card.style.display = 'none';
      }
    });
  });
}

/* 5. Projects Category Filter */
function initProjectsFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const categories = card.getAttribute('data-category');
        if (filter === 'all' || (categories && categories.includes(filter))) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.4s ease';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* 6. Modals Handler (Resume & Case Study) */
function initModals() {
  const resumeModal = document.getElementById('resumeModal');
  const openResumeBtn = document.getElementById('openResumeBtn');
  const heroResumeBtn = document.getElementById('heroResumeBtn');
  const closeResumeBtn = document.getElementById('closeResumeBtn');

  const projectModal = document.getElementById('projectModal');
  const closeProjectBtn = document.getElementById('closeProjectBtn');
  const projectModalContent = document.getElementById('projectModalContent');

  const openModal = (modal) => {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = (modal) => {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  };

  if (openResumeBtn) openResumeBtn.addEventListener('click', () => openModal(resumeModal));
  if (heroResumeBtn) heroResumeBtn.addEventListener('click', () => openModal(resumeModal));
  if (closeResumeBtn) closeResumeBtn.addEventListener('click', () => closeModal(resumeModal));

  if (closeProjectBtn) closeProjectBtn.addEventListener('click', () => closeModal(projectModal));

  window.addEventListener('click', (e) => {
    if (e.target === resumeModal) closeModal(resumeModal);
    if (e.target === projectModal) closeModal(projectModal);
  });

  // Project Details Data mapping
  const projectDetails = {
    vimo: {
      title: 'Public Booking – Vimo Services',
      client: 'Singapore Limousine & Wheelchair Transport Services',
      type: 'Native Android Application (Kotlin)',
      img: 'assets/vimo-app.webp',
      page: 'projects/vimo-services.html',
      summary: 'Premium chauffeur and limousine booking platform for corporate transportation, airport transfers, wedding charters, wheelchair-accessible transport, and special event bookings.',
      features: [
        'End-to-end native Android app built using Kotlin, Jetpack Compose, Hilt, and MVVM architecture.',
        'Integration of HERE Maps for precise navigation, geofencing, and location-based pricing.',
        'Customer engagement features including rating, driver tip, referral codes, and in-app feedback.',
        'Stripe payment gateway integration with PCI DSS compliant card saving & Google Pay.',
        'Firebase FCM real-time ride notifications and Crashlytics stability tracking.'
      ]
    },
    ajman: {
      title: 'Ajman Taxi, Sixth Limo & Fytch',
      client: 'Dubai Technologies, UAE',
      type: 'Flutter Cross-Platform Mobility Platform',
      img: 'assets/ajman-taxi-app.webp',
      page: 'projects/ajman-taxi.html',
      summary: 'Comprehensive taxi-booking platform for on-demand and scheduled rides in Dubai and UAE, catering to corporate and individual customers.',
      features: [
        'Built with Flutter, BLoC, and Riverpod state management for high performance across iOS and Android.',
        'Google Maps SDK & HERE Maps integration for live driver tracking, ETA calculation, and route optimization.',
        'Instant ride dispatching, scheduled bookings, rebooking, and detailed trip history workflows.',
        'Stripe, PayPal, and Google Pay payment gateway implementations.',
        'Configured automated GitLab CI/CD release pipelines for seamless Google Play Store distribution.'
      ]
    },
    roadaider: {
      title: 'Road Assistant (Roadaider)',
      client: 'Roadaider On-Demand Platform',
      type: 'Native Android (Java)',
      img: 'assets/roadaider-app.webp',
      page: 'projects/roadaider.html',
      summary: 'On-demand roadside assistance mobile app enabling users to request emergency towing, battery jump-starts, fuel delivery, and flat tire service.',
      features: [
        'Native Android developed in Java with robust background service tracking.',
        'Real-time GPS tracking of assigned service vehicle en route to user location.',
        'Stripe payment integration for upfront transparent pricing.',
        'Firebase Push Notifications for status updates (Dispatched, Arrived, Completed).'
      ]
    },
    fts: {
      title: 'Fleet Transport Service (FTS Pro & EHS)',
      client: 'Enterprise Mobility Client',
      type: 'Flutter Enterprise Offline-First App',
      img: 'assets/fts-fleet-app.webp',
      page: 'projects/fts-fleet-transport.html',
      summary: 'Enterprise fleet transport management solution featuring multi-level vehicle approval matrices, maintenance tracking, and an offline-first driver app.',
      features: [
        'Offline-first driver app utilizing Isar local DB for offline data persistence in poor signal zones.',
        'Multi-level approval hierarchy for vehicle dispatch and trip sign-offs.',
        'Real-time vehicle telemetry, maintenance tracking, and fuel consumption logging.'
      ]
    },
    woye: {
      title: 'Public Booking (Woye Transport)',
      client: 'Woye Transport, Ethiopia',
      type: 'Native Android (Java & Jetpack Compose)',
      img: 'assets/ajman-taxi-app.webp',
      page: 'projects/woye-transport.html',
      summary: 'On-demand ride-hailing app with real-time driver tracking and secure payments tailored for transport infrastructure in Ethiopia.',
      features: [
        'Native Java code coupled with Jetpack Compose for modern UI components.',
        'MVVM architecture & Hilt DI for modular testability.',
        'Real-time driver location stream via WebSocket and Firebase.'
      ]
    },
    railway: {
      title: 'Digitization of Signal & Telecom Railway',
      client: 'Southern Railway, India',
      type: 'Native Android GIS App',
      img: 'assets/fts-fleet-app.webp',
      page: 'projects/railway-telecom-digitization.html',
      summary: 'Enterprise mobile app for digitizing railway signal infrastructure, telecom cabling, and station assets using map-based GIS visual asset tracking.',
      features: [
        'GIS map asset visualization of railway signals, relay rooms, and track switches.',
        'Offline survey mode for field engineers with SQLite local sync.',
        'High accuracy GPS location tag for railway asset logging.'
      ]
    },
    ominaigo: {
      title: 'Ominaigo™ / GoLog – Enterprise Transit & MQTT Fleet Telemetry',
      client: 'Ominaigo / GoLog Transit & Logistics (GCC & Global)',
      type: 'Flutter Driver App + MQTT IoT + .NET Core 8 Microservices',
      img: 'assets/ajman-taxi-app.webp',
      page: 'projects/ominaigo-transit-telemetry.html',
      summary: 'High-concurrency ride-hailing and delivery dispatch suite combining a 120Hz Flutter Driver App (Riverpod 2.5, Hive offline storage), TLS MQTT QoS 1 IoT vehicle telemetry ingestion, .NET Core 8 worker microservices, and 500+ Sqitch-governed PostgreSQL 16 routines.',
      features: [
        'TLS-secured MQTT QoS 1 telemetry ingestion (single ping, offline location_batch, vehicle status ACKs) persisted to MongoDB.',
        'Flutter Driver Companion App with Riverpod 2.5, Hive offline caching, background GPS service, and RTL Arabic/English localization.',
        'C# .NET Core 8 Clean Architecture background workers in Docker Alpine with automated unit test suites.',
        '500+ PostgreSQL 16 stored procedures and functions governed via Sqitch deploy/verify/revert migrations.'
      ]
    },
    tripexl: {
      title: 'TripeXL.AI™ – Enterprise On-Demand Ride Hailing & Driver Telematics',
      client: 'Corporate Fleet & Mobility Operators',
      type: 'Cross-Platform Flutter Mobile Suite + Telematics',
      img: 'assets/fts-fleet-app.webp',
      page: 'projects/tripexl-corporate-mobility.html',
      summary: 'Enterprise corporate ride-hailing and driver telemetry platform featuring multi-tier managerial approval gates, Uber/Careem-grade live GPS tracking, and mandatory pre-trip odometer inspections.',
      features: [
        'Uber/Careem-parity live driver GPS tracking on dispatch with Kalman-smoothed coordinate streams.',
        'Mandatory pre-trip digital safety checklist and automatic vehicle odometer sync to corporate ERP.',
        'Approving Authority travel policy workflow with managerial 1-tap Approve/Reject action gates.',
        'Full multi-stop route scheduling, 5-star trip reviews, and automated expense capture.'
      ]
    },
    logiflow: {
      title: 'LogiFlow AI™ – Multi-Channel Logistics Operations & RAG CRM Engine',
      client: 'Global Freight Forwarding & 3PL Supply Chain',
      type: 'AI Operations Pipeline (pgvector + WhatsApp Cloud API + Next.js)',
      img: 'assets/fts-fleet-app.webp',
      page: 'projects/logiflow-logistics-crm.html',
      summary: 'Multi-channel AI operations pipeline unifying Zybo ERP, Microsoft Outlook Graph API, and WhatsApp Business with pgvector semantic RAG for zero-hallucination quote generation.',
      features: [
        'Multi-channel ingestion parsing RFQ emails, packing lists, and MSDS sheets from Outlook & WhatsApp.',
        'pgvector semantic RAG indexing historical tariff sheets and winning proposals for instant rate drafting.',
        'Interactive WhatsApp staff execution with inline action buttons ([ Accept ], [ In Progress ], [ Completed ]).',
        'Executive mobile approval gates on WhatsApp with 1-tap quote dispatch to clients.'
      ]
    },
    edupulse: {
      title: 'EduPulse™ – Interactive LMS & Student Learning Analytics Dashboard',
      client: 'Higher Education & EdTech Bootcamps',
      type: 'Native Android (Jetpack Compose, Kotlin, Target SDK 37)',
      img: 'assets/vimo-app.webp',
      page: '#contact',
      summary: 'Modern Native Android learning management dashboard engineered with 100% Jetpack Compose and Kotlin Coroutines Flow for responsive education analytics and offline course delivery.',
      features: [
        '100% Jetpack Compose declarative UI with Material 3 theming adhering to Android Target SDK 37.',
        'Interactive student study streak telemetry, progress heatmaps, and milestone badges.',
        'ExoPlayer media delivery with variable playback rates, Picture-in-Picture, and offline notes.',
        'Offline-first Room database replication ensuring uninterrupted course playback.'
      ]
    },
    geminiedge: {
      title: 'GeminiEdge™ – On-Device Edge GenAI Mobile Suite (Gemini Nano)',
      client: 'Privacy-Critical Enterprises & Field Operations',
      type: 'Edge AI Native Android (Gemini Nano & Android AICore)',
      img: 'assets/vimo-app.webp',
      page: 'products/ai-workflow-automation-backend-engine.html',
      summary: 'Privacy-first, zero-cloud-latency generative AI running 100% locally on Android hardware using Google Gemini Nano foundation model and Android AICore system service.',
      features: [
        '100% on-device local inference powered by Google Gemini Nano with zero network dependency.',
        'Hardware-accelerated NPU/GPU execution with negligible battery consumption.',
        'Zero data egress security adhering to strict enterprise NDA, GDPR, and HIPAA compliance.',
        '$0.00 cloud token cost architecture eliminating external API dependencies.'
      ]
    },
    foodflow: {
      title: 'FoodFlow – Multi-App On-Demand Delivery Platform',
      client: 'Multi-Branch Cloud Kitchens & Fleet',
      type: '4-in-1 Flutter Suite + Supabase Realtime',
      img: 'assets/roadaider-app.webp',
      page: 'projects/foodflow-delivery-ecosystem.html',
      summary: 'High-concurrency four-application delivery ecosystem (Customer, Restaurant KDS, Rider, Admin) with sub-200ms Supabase Realtime synchronization and Stripe Connect payouts.',
      features: [
        'Sub-200ms order syncing between Customer App, Kitchen Display (KDS), and Delivery Riders.',
        'Automated radius-based driver dispatch with live Google Maps ETA polylines.',
        'Stripe Connect multi-merchant commission splitting and promo coupon engine.',
        'Riverpod 2.5 reactive state management with instant FCM push alerts.'
      ]
    },
    patternpulse: {
      title: 'PatternPulse – On-Device AI Stock Screener',
      client: 'FinTech & Algorithmic Trading Desk',
      type: 'Flutter Desktop & Mobile + ONNX Runtime AI',
      img: 'assets/fts-fleet-app.webp',
      page: 'projects/patternpulse-stock-analyzer.html',
      summary: 'Local on-device 170MB+ ONNX deep learning vision model detecting classical candlestick chart patterns across live market feeds with sub-20ms inference speed.',
      features: [
        'Sub-20ms on-device ONNX Runtime pattern inference running inside dedicated Dart Isolates.',
        'Detects breakouts, flags, head-and-shoulders, and reversal candlestick setups.',
        'Zero cloud GPU inference cost with 60fps custom financial canvas rendering.',
        'Unified Flutter codebase deployed across Android, iOS, macOS, and Windows.'
      ]
    },
    tnnow: {
      title: 'TN NOW – Hyperlocal Civic Discovery Engine',
      client: 'TN NOW Regional Media Network',
      type: 'Flutter Material 3 + Go 1.22+ Microservices',
      img: 'assets/ajman-taxi-app.webp',
      page: 'projects/tn-now-hyperlocal-platform.html',
      summary: 'Ultra-responsive regional civic media & vertical video reels platform backed by high-throughput Go ServeMux microservices, PostgreSQL 16 tsvector search, and Redis 7.',
      features: [
        'District & taluk hyperlocal news feeds with 60fps vertical short-video reels via Cloudflare R2.',
        'Native Go 1.22+ API backend engineered for viral breaking-news traffic spikes.',
        'PostgreSQL 16 full-text search with Redis 7 caching and rate limiting.',
        'Full multilingual Tamil & English UTF-8 typography and instant push alerts.'
      ]
    },
    doctorhelp: {
      title: 'DoctorHelp – Telemedicine & Clinic EHR Platform',
      client: 'Multi-Specialty Clinics & Healthcare Networks',
      type: 'Flutter + Web EHR & Video Consults',
      img: 'assets/vimo-app.webp',
      page: 'projects/doctorhelp-healthcare-ehr.html',
      summary: 'Comprehensive patient management, doctor appointment scheduling, HD video consultation, and digital e-prescription platform built for clinics and health startups.',
      features: [
        'Online/in-clinic slot booking with automated WhatsApp appointment reminders.',
        'Unified doctor EHR workspace with patient vitals, lab uploads, and PDF e-prescriptions.',
        'Role-based access control for receptionists, doctors, pharmacy, and lab partners.',
        'Encrypted records designed for multi-branch clinics in India and GCC.'
      ]
    },
    resumeai: {
      title: 'ResumeAI Pro – AI ATS Resume Optimizer SaaS',
      client: 'Global Career Portals & Job Seekers',
      type: 'AI SaaS (LLM Semantic Matching + PDF Engine)',
      img: 'assets/fts-fleet-app.webp',
      page: 'projects/resumeai-ats-optimizer.html',
      summary: 'Monetizable AI resume builder and ATS keyword optimizer featuring semantic job-description scoring, AI bullet rewriting, and recruiter-ready PDF templates.',
      features: [
        'Instant ATS match score & missing-keyword diagnostics against any job posting.',
        'LLM-powered bullet rewriter using OpenAI / Gemini API adapters.',
        'Clean single & two-column ATS-safe PDF rendering with live preview.',
        'Subscription paywall ready for Stripe & Razorpay recurring billing.'
      ]
    },
    sportpulse: {
      title: 'SportPulse – Live Cricket Telemetry & Analytics',
      client: 'Sports Media & Tournament Organizers',
      type: 'Flutter + WebSockets + Win Probability Engine',
      img: 'assets/roadaider-app.webp',
      page: 'projects/sportpulse-cricket-analytics.html',
      summary: 'Real-time live cricket scoring platform delivering sub-second ball-by-ball commentary, custom wagon wheel charts, Manhattan graphs, and AI win probability.',
      features: [
        'Ultra-low latency WebSocket live score & wicket push alert pipeline.',
        'Custom Flutter canvas wagon wheels, run-rate worms & player head-to-head stats.',
        'Tournament scorer companion mode for local leagues and academies.',
        'High-concurrency Redis fan-out architecture for peak match viewership.'
      ]
    },
    motosaas: {
      title: 'MotoSaaS – Automotive Dealership ERP & 3D Showroom',
      client: 'Two-Wheeler & Car Dealership Groups',
      type: 'Enterprise ERP + WebGL 3D Interactive Showroom',
      img: 'assets/vimo-app.webp',
      page: 'projects/motosaas-dealership-erp.html',
      summary: 'End-to-end automotive dealership management ERP covering 3D interactive vehicle showcases, test-ride bookings, workshop job cards, spare parts inventory & GST/VAT billing.',
      features: [
        'Interactive WebGL 3D showroom with color/variant customization and EMI calculator.',
        'Workshop service bay scheduling, technician job cards, and spare-parts tracking.',
        'Automated WhatsApp service due reminders and digital invoice dispatch.',
        'Multi-branch sales CRM with lead pipeline and conversion analytics.'
      ]
    },
    turfmate: {
      title: 'TurfMate – Sports Arena & Turf Slot Booking SaaS',
      client: 'Football Turfs, Padel Clubs & Box Cricket Venues',
      type: 'Flutter + Node.js + Redis Mutex Slot Engine',
      img: 'assets/roadaider-app.webp',
      page: 'projects/turfmate-booking-platform.html',
      summary: 'Real-time sports venue & padel court slot booking platform featuring atomic Redis mutex slot locking, dynamic peak pricing, partner portal, and QR gate verification.',
      features: [
        'Zero double-booking slot engine using atomic Redis locks during weekend peaks.',
        'Dynamic floodlight/weekend pricing, membership packs & split team payments.',
        'Venue owner console for walk-in blocking, QR check-in & payout ledger.',
        'Razorpay/UPI (India) & Apple Pay/Tap/Stripe (UAE/GCC) payment support.'
      ]
    },
    electconnect: {
      title: 'ElectConnect – Election Digital Platform & Voter GIS',
      client: 'Election Campaign Committees & Observers',
      type: 'Flutter + PostGIS + Encrypted Offline SQLite',
      img: 'assets/ajman-taxi-app.webp',
      page: 'projects/electconnect-voter-analytics.html',
      summary: 'Constituency-scale voter analytics platform featuring sub-second phonetic trigram search across 300,000+ voters, polling booth PostGIS maps, and offline volunteer mobile app.',
      features: [
        'Sub-second phonetic trigram search indexing 300,000+ voter records.',
        'Interactive Leaflet/PostGIS polling booth catchment maps & turnout telemetry.',
        'AES-encrypted offline SQLite mobile app for field booth volunteers.',
        'WhatsApp campaign broadcaster and real-time election-day reporting.'
      ]
    },
    quickcart: {
      title: 'QuickCart – Multi-Store Quick-Commerce Platform',
      client: 'Regional Supermarkets & Retail Networks',
      type: 'Native Kotlin Jetpack Compose + Redis Inventory',
      img: 'assets/roadaider-app.webp',
      page: 'projects/hyperlocal-quick-commerce.html',
      summary: '15-minute hyperlocal grocery & retail ordering platform featuring geofenced dark-store routing, atomic Redis inventory reservation, and 60fps Jetpack Compose UI.',
      features: [
        'Geofenced 15-minute delivery polygon routing to nearest dark store.',
        'Atomic Redis inventory reservation preventing flash-sale overselling.',
        '100% Native Kotlin Jetpack Compose UI with Clean Architecture.',
        'Multi-merchant split payment escrow and live rider OTP/photo POD.'
      ]
    }
  };

  // Attach event listeners to project "Case Study" buttons
  document.querySelectorAll('.view-modal-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-project');
      const data = projectDetails[key];

      if (data && projectModalContent) {
        projectModalContent.innerHTML = `
          <div style="margin-bottom:1.5rem;">
            <span style="font-size:0.75rem; color:var(--android-green); font-weight:700; text-transform:uppercase; letter-spacing:0.05em;">${data.client}</span>
            <h2 style="font-size:1.8rem; margin:0.25rem 0 0.5rem;">${data.title}</h2>
            <span style="display:inline-block; font-size:0.82rem; background:rgba(1,181,246,0.1); color:var(--flutter-cyan); padding:0.2rem 0.6rem; border-radius:4px; font-weight:600;">${data.type}</span>
          </div>

          <div style="width:100%; height:260px; border-radius:12px; overflow:hidden; margin-bottom:1.5rem; border:1px solid var(--border-color);">
            <img src="${data.img}" alt="${data.title}" style="width:100%; height:100%; object-fit:cover;">
          </div>

          <p style="color:var(--text-muted); font-size:0.95rem; line-height:1.6; margin-bottom:1.5rem;">
            ${data.summary}
          </p>

          <h3 style="color:var(--text-main); font-size:1.1rem; margin-bottom:0.75rem;"><i class="fa-solid fa-list-check" style="color:var(--android-green);"></i> Key Architectural Accomplishments</h3>
          <ul style="padding-left:1.25rem; color:var(--text-muted); font-size:0.9rem; line-height:1.7; margin-bottom:1.5rem;">
            ${data.features.map(f => `<li>${f}</li>`).join('')}
          </ul>

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;">
            <a href="${data.page}" class="btn btn-primary btn-sm"><i class="fa-solid fa-arrow-up-right-from-square"></i> Read Full Case Study Page</a>
            <button class="btn btn-secondary btn-sm" id="closeDetailBtn">Close</button>
          </div>
        `;

        openModal(projectModal);

        const closeDetailBtn = document.getElementById('closeDetailBtn');
        if (closeDetailBtn) {
          closeDetailBtn.addEventListener('click', () => closeModal(projectModal));
        }
      }
    });
  });
}

/* 7. Google Analytics 4 (gtag.js) Event Tracking */
function trackEvent(eventName, eventParams) {
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, eventParams);
  } else if (window.dataLayer) {
    window.dataLayer.push({ event: eventName, ...eventParams });
  }
}

/* 7. Project Enquiry Form -> Google Sheets Webhook */
function initEnquiryForm() {
  const form = document.getElementById('enquiryForm');
  if (!form) return;

  // Deployed Google Apps Script Web App URL (saves directly to Portfolio Enquiries Sheet + emails rahamathalikhanj@gmail.com)
  const GOOGLE_SHEET_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbxSq5VrZhc2cqgMa-Dc4YX4LLw_WAdHx6TYbUFZw93pVxMnwbdIb7nb0m8aQ1mHzxIq/exec';

  const submitBtn = document.getElementById('enqSubmitBtn');
  const statusEl = document.getElementById('enqStatus');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const payload = {
      timestamp: new Date().toISOString(),
      name: document.getElementById('enqName').value.trim(),
      email: document.getElementById('enqEmail').value.trim(),
      phone: document.getElementById('enqPhone').value.trim(),
      country: document.getElementById('enqCountry').value,
      client_type: document.getElementById('enqClientType').value,
      project_type: document.getElementById('enqProjectType').value,
      budget: document.getElementById('enqBudget').value,
      message: document.getElementById('enqMessage').value.trim(),
      source: window.location.href
    };

    if (!payload.name || !payload.email || !payload.phone || !payload.message) {
      statusEl.className = 'form-status error';
      statusEl.textContent = 'Please fill in all required fields (*).';
      return;
    }

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending Enquiry...';
    statusEl.className = 'form-status';
    statusEl.textContent = '';

    try {
      if (GOOGLE_SHEET_WEBHOOK_URL) {
        await fetch(GOOGLE_SHEET_WEBHOOK_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload)
        });

        statusEl.className = 'form-status success';
        statusEl.textContent = 'Thank you! Your enquiry has been saved. I will contact you within 24 hours.';
        form.reset();
      } else {
        // Fallback to pre-filled WhatsApp until Google Sheet webhook URL is added
        const waText = `New Project Enquiry:%0AName: ${encodeURIComponent(payload.name)}%0AEmail: ${encodeURIComponent(payload.email)}%0APhone: ${encodeURIComponent(payload.phone)}%0ACountry: ${encodeURIComponent(payload.country)}%0AClient: ${encodeURIComponent(payload.client_type)}%0AProject: ${encodeURIComponent(payload.project_type)}%0ABudget: ${encodeURIComponent(payload.budget)}%0ADetails: ${encodeURIComponent(payload.message)}`;
        window.open(`https://wa.me/918015581405?text=${waText}`, '_blank', 'noopener');
        statusEl.className = 'form-status success';
        statusEl.textContent = 'Opening WhatsApp with your enquiry details...';
      }

      if (typeof trackEvent === 'function') {
        trackEvent('generate_lead', {
          method: GOOGLE_SHEET_WEBHOOK_URL ? 'google_sheet_form' : 'whatsapp_form_fallback',
          project_type: payload.project_type,
          budget: payload.budget,
          country: payload.country
        });
      }
    } catch (err) {
      statusEl.className = 'form-status error';
      statusEl.textContent = 'Could not submit right now. Please message directly on WhatsApp (+91 80155 81405).';
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Project Enquiry';
    }
  });
}

function initAnalyticsTracking() {
  // Track Resume Views
  const openResumeBtn = document.getElementById('openResumeBtn');
  const heroResumeBtn = document.getElementById('heroResumeBtn');
  if (openResumeBtn) {
    openResumeBtn.addEventListener('click', () => trackEvent('view_resume', { location: 'navbar' }));
  }
  if (heroResumeBtn) {
    heroResumeBtn.addEventListener('click', () => trackEvent('view_resume', { location: 'hero' }));
  }

  // Track Contact CTAs & Lead Generation
  document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
    link.addEventListener('click', () => trackEvent('generate_lead', { method: 'email', value: link.getAttribute('href') }));
  });
  document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.addEventListener('click', () => trackEvent('generate_lead', { method: 'phone', value: link.getAttribute('href') }));
  });
  document.querySelectorAll('a[href*="linkedin.com"]').forEach(link => {
    link.addEventListener('click', () => trackEvent('contact_click', { platform: 'linkedin' }));
  });
  document.querySelectorAll('a[href*="github.com"]').forEach(link => {
    link.addEventListener('click', () => trackEvent('contact_click', { platform: 'github' }));
  });

  // Track Case Study & Product Clicks
  document.querySelectorAll('.view-modal-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const proj = btn.getAttribute('data-project');
      trackEvent('select_content', { content_type: 'case_study_modal', item_id: proj });
    });
  });
  document.querySelectorAll('.case-study-page-link').forEach(link => {
    link.addEventListener('click', () => {
      trackEvent('select_content', { content_type: 'case_study_page', url: link.getAttribute('href') });
    });
  });
  document.querySelectorAll('.product-cta, .product-showcase-card a').forEach(link => {
    link.addEventListener('click', () => {
      trackEvent('select_content', { content_type: 'product_page', url: link.getAttribute('href') });
    });
  });
}

