document.addEventListener('DOMContentLoaded', () => {
    
    // --- TRANSLATION DATA ---
    const translations = {
        'id': {
            'nav_home': 'Beranda',
            'nav_swebok': 'SWEBOK & Filosofi AI',
            'nav_swot': 'Analisis SWOT',
            'nav_porter': 'Analisis 5F Porter',
            'nav_projects': 'Rencana KP & Skripsi',
            'nav_contact': 'Kontak',
            'hero_hi': 'Hi, It\'s <strong>Aulia</strong>',
            'hero_im_a': 'Saya seorang ',
            'hero_intro': 'Web ini dirancang sebagai bagian dari <strong>Tugas Kapita Selekta</strong>. Fokus saya adalah pengembangan sistem cerdas menggunakan <strong>Deep Learning</strong> (TensorFlow, PyTorch) dan penerapan prinsip rekayasa perangkat lunak SWEBOK.',
            'btn_view_projects': 'Lihat Proyek',
            'btn_contact': 'Hubungi',
            'title_swebok': 'SWEBOK & Filosofi Pengembangan AI',
            'swebok_steroid_title': '<i class="fas fa-brain"></i> Filosofi AI/ML (Kekuatan Steroid)',
            'swebok_steroid_desc': 'Fondasi pengembangan saya didukung oleh Steroid (Digital, Mobile, Personal, Virtual), yang merupakan teknologi pendorong globalisasi. Ini memungkinkan akses ke platform open-source (TensorFlow/PyTorch) dan dataset global, mempercepat proses riset dan kolaborasi.',
            'swebok_pillars_title': '<i class="fas fa-tools"></i> SWEBOK: Pilar Rekayasa Perangkat Lunak',
            'swebok_req_design': 'Requirements & Design: Fokus pada analisis kebutuhan nyata pengguna sebelum implementasi algoritma.',
            'swebok_construction': 'Construction & Testing: Implementasi menggunakan Python/TensorFlow/PyTorch dan pengujian dengan metrik Akurasi, Precision, Recall, atau RMSE.',
            'swebok_practice': 'Professional Practice: Menekankan etika, keamanan data, dan mitigasi bias dalam dataset AI.',
            'title_swot': 'Analisis SWOT: Penilaian Diri dalam AI/ML',
            'swot_s_title': 'Kekuatan (Strengths)',
            'swot_s1': 'Menguasai dasar Python dan framework AI (TensorFlow, PyTorch).',
            'swot_s2': 'Memiliki minat kuat pada AI dan VR.',
            'swot_s3': 'Terbiasa belajar mandiri (jurnal, komunitas).',
            'swot_w_title': 'Kelemahan (Weakness)',
            'swot_w1': 'Kurang pengalaman implementasi proyek skala besar.',
            'swot_w2': 'Manajemen waktu masih perlu ditingkatkan.',
            'swot_w3': 'Pemahaman hardware VR masih terbatas.',
            'swot_o_title': 'Peluang (Opportunity)',
            'swot_o1': 'AI & VR sangat dibutuhkan di berbagai bidang.',
            'swot_o2': 'Banyak dataset dan library open-source tersedia.',
            'swot_o3': 'Peluang kolaborasi luas.',
            'swot_t_title': 'Ancaman (Threat)',
            'swot_t1': 'Persaingan ketat dengan profesional lain di bidang AI.',
            'swot_t2': 'Perkembangan teknologi sangat cepat (cepat usang).',
            'swot_t3': 'Risiko keterbatasan sumber daya (GPU, perangkat VR).',
            'title_porter': 'Analisis 5F Porter: Industri AI/ML',
            'porter_cue': '💡 Klik pada lingkaran (Persaingan Industri) atau kotak kekuatan lain untuk melihat detail analisis.',
            'porter_rivalry_short': 'Persaingan Industri',
            'porter_suppliers_short': 'Daya Tawar Pemasok',
            'porter_buyers_short': 'Daya Tawar Pembeli',
            'porter_new_entrants_short': 'Ancaman Pendatang Baru',
            'porter_substitutes_short': 'Ancaman Produk Substitusi',
            'proj_skripsi_title': 'Skripsi: Hybrid Fraud Detection',
            'proj_skripsi_desc': 'Mendeteksi Fraud Transaksi Digital menggunakan <strong>Hybrid Machine Learning</strong> (Supervised + Unsupervised) untuk mengatasi data <em>fraud</em> yang jarang dan tidak seimbang.',
            'proj_kp_title': 'Kerja Praktik: XAI for Loan Default',
            'proj_kp_desc': 'Prediksi Default Pinjaman Online menggunakan <strong>Explainable AI (XAI)</strong> (SHAP/LIME) untuk menghasilkan keputusan kredit yang lebih transparan dan adil.',
            'title_contact': 'Hubungi Saya',
            'contact_name_ph': 'Nama Anda',
            'contact_email_ph': 'Email',
            'contact_phone_ph': 'Nomor Telepon',
            'contact_subject_ph': 'Subjek',
            'contact_message_ph': 'Pesan Anda',
            'btn_send': 'Kirim Pesan',
            'footer_projects': 'Proyek',
            'footer_copyright': '&copy; 2025 Aulia Rahmi Shakira | Hak Cipta Dilindungi',
            'role_developer': 'AI & VR Developer',
            'role_ml': 'ML Engineer',
            'role_data': 'Data Scientist',
            'role_software': 'Software Architect',
            'porter_s_title': 'Daya Tawar Pemasok',
            'porter_s_level': 'Level: TINGGI',
            'porter_s_desc': 'Kekuatan pemasok perangkat keras (GPU, headset VR) tinggi karena harga mahal. Dataset berkualitas sering berasal dari pihak ketiga/berbayar, meningkatkan ketergantungan.',
            'porter_b_title': 'Daya Tawar Pembeli',
            'porter_b_level': 'Level: TINGGI',
            'porter_b_desc': 'Pengguna memiliki kekuatan besar dan mudah beralih jika sistem AI/VR tidak ramah, tidak efisien, atau tidak memberikan manfaat nyata.',
            'porter_ne_title': 'Ancaman Pendatang Baru',
            'porter_ne_level': 'Level: TINGGI',
            'porter_ne_desc': 'Ancaman tinggi karena modal awal rendah. Banyak mahasiswa, startup, dan komunitas mudah masuk berkat *dataset* dan *framework open-source* gratis.',
            'porter_sub_title': 'Ancaman Produk Substitusi',
            'porter_sub_level': 'Level: SEDANG',
            'porter_sub_desc': 'Aplikasi tradisional (chatbot, AR, e-learning) dapat menjadi pengganti. Sistem harus menawarkan keunggulan dalam interaktivitas atau efektivitas.',
            'porter_r_title': 'Persaingan Industri',
            'porter_r_level': 'Level: SANGAT TINGGI',
            'porter_r_desc': 'Persaingan sangat ketat dari perusahaan besar (Google, Meta, Microsoft). Peluang ada di ceruk pasar yang lebih spesifik, misalnya untuk konteks lokal Indonesia.'
        },
        'en': {
            'nav_home': 'Home',
            'nav_swebok': 'SWEBOK & AI Philosophy',
            'nav_swot': 'SWOT Analysis',
            'nav_porter': 'Porter\'s 5F Analysis',
            'nav_projects': 'Internship & Thesis Plan',
            'nav_contact': 'Contact',
            'hero_hi': 'Hi, It\'s <strong>Aulia</strong>',
            'hero_im_a': 'I\'m a ',
            'hero_intro': 'This website is designed as part of the <strong>Selected Topics Assignment</strong>. My focus is on developing intelligent systems using <strong>Deep Learning</strong> (TensorFlow, PyTorch) and applying SWEBOK software engineering principles.',
            'btn_view_projects': 'View Projects',
            'btn_contact': 'Contact',
            'title_swebok': 'SWEBOK & AI Development Philosophy',
            'swebok_steroid_title': '<i class="fas fa-brain"></i> AI/ML Philosophy (The Steroids Force)',
            'swebok_steroid_desc': 'My development foundation is supported by Steroids (Digital, Mobile, Personal, Virtual), key technologies driving globalization. This allows access to open-source platforms (TensorFlow/PyTorch) and global datasets, accelerating research and collaboration.',
            'swebok_pillars_title': '<i class="fas fa-tools"></i> SWEBOK: Pillars of Software Engineering',
            'swebok_req_design': 'Requirements & Design: Focus on analyzing real user needs before algorithm implementation.',
            'swebok_construction': 'Construction & Testing: Implementation using Python/TensorFlow/PyTorch and testing with metrics like Accuracy, Precision, Recall, or RMSE.',
            'swebok_practice': 'Professional Practice: Emphasizing ethics, data security, and bias mitigation in AI datasets.',
            'title_swot': 'SWOT Analysis: Self-Assessment in AI/ML',
            'swot_s_title': 'Strengths',
            'swot_s1': 'Proficient in Python basics and AI frameworks (TensorFlow, PyTorch).',
            'swot_s2': 'Strong interest in AI and VR.',
            'swot_s3': 'Accustomed to self-learning (journals, communities).',
            'swot_w_title': 'Weaknesses',
            'swot_w1': 'Limited experience implementing large-scale projects.',
            'swot_w2': 'Time management needs improvement.',
            'swot_w3': 'Limited understanding of VR hardware.',
            'swot_o_title': 'Opportunities',
            'swot_o1': 'High demand for AI & VR across various fields.',
            'swot_o2': 'Many open-source datasets and libraries available.',
            'swot_o3': 'Broad collaboration opportunities.',
            'swot_t_title': 'Threats',
            'swot_t1': 'Intense competition from other AI professionals.',
            'swot_t2': 'Rapid technological advancement (quick obsolescence).',
            'swot_t3': 'Risk of limited resources (GPU, VR devices).',
            'title_porter': 'Porter\'s 5F Analysis: AI/ML Industry',
            'porter_cue': '💡 Click on the circle (Industry Rivalry) or other force boxes to see the detailed analysis.',
            'porter_rivalry_short': 'Industry Rivalry',
            'porter_suppliers_short': 'Bargaining Power of Suppliers',
            'porter_buyers_short': 'Bargaining Power of Buyers',
            'porter_new-entrants_short': 'Threat of New Entrants',
            'porter_substitutes_short': 'Threat of Substitutes',
            'proj_skripsi_title': 'Thesis: Hybrid Fraud Detection',
            'proj_skripsi_desc': 'Detecting Digital Transaction Fraud using <strong>Hybrid Machine Learning</strong> (Supervised + Unsupervised) to address rare and unbalanced <em>fraud</em> data.',
            'proj_kp_title': 'Internship: XAI for Loan Default',
            'proj_kp_desc': 'Predicting Online Loan Default using <strong>Explainable AI (XAI)</strong> (SHAP/LIME) to produce more transparent and fair credit decisions.',
            'title_contact': 'Contact Me',
            'contact_name_ph': 'Your Name',
            'contact_email_ph': 'Email',
            'contact_phone_ph': 'Phone Number',
            'contact_subject_ph': 'Subject',
            'contact_message_ph': 'Your Message',
            'btn_send': 'Send Message',
            'footer_projects': 'Projects',
            'footer_copyright': '&copy; 2025 Aulia Rahmi Shakira | All Rights Reserved',
            'role_developer': 'AI & VR Developer',
            'role_ml': 'ML Engineer',
            'role_data': 'Data Scientist',
            'role_software': 'Software Architect',
            'porter_s_title': 'Bargaining Power of Suppliers',
            'porter_s_level': 'Level: HIGH',
            'porter_s_desc': 'The power of hardware suppliers (GPUs, VR headsets) is high due to expensive prices. Quality datasets often come from third parties/paid sources, increasing dependence.',
            'porter_b_title': 'Bargaining Power of Buyers',
            'porter_b_level': 'Level: HIGH',
            'porter_b_desc': 'Users have great power and can easily switch if the AI/VR system is not user-friendly, inefficient, or doesn\'t provide tangible benefits.',
            'porter_ne_title': 'Threat of New Entrants',
            'porter_ne_level': 'Level: HIGH',
            'porter_ne_desc': 'The threat is high because the initial capital is low. Many students, startups, and communities can easily enter thanks to free open-source *datasets* and *frameworks*.',
            'porter_sub_title': 'Threat of Substitutes',
            'porter_sub_level': 'Level: MODERATE',
            'porter_sub_desc': 'Traditional applications (chatbots, AR, e-learning) can be substitutes. The system must offer advantages in interactivity or effectiveness.',
            'porter_r_title': 'Industry Rivalry',
            'porter_r_level': 'Level: VERY HIGH',
            'porter_r_desc': 'Competition is very tight from large companies (Google, Meta, Microsoft). Opportunities exist in more specific market niches, for example, for local Indonesian contexts.'
        }
    };

    let currentLang = document.getElementById('lang-switch').getAttribute('data-current-lang');

    // --- FUNCTION TO SWITCH LANGUAGE ---
    function switchLanguage(lang) {
        const langData = translations[lang];

        // 1. Update text content
        document.querySelectorAll('[data-lang-key]').forEach(element => {
            const key = element.getAttribute('data-lang-key');
            if (langData[key]) {
                // Use innerHTML for titles that include icons or strong tags
                element.innerHTML = langData[key];
            }
        });

        // 2. Update placeholders
        document.querySelectorAll('[data-lang-placeholder]').forEach(element => {
            const key = element.getAttribute('data-lang-placeholder');
            if (langData[key]) {
                element.setAttribute('placeholder', langData[key]);
            }
        });

        // 3. Update Porter Modal Content
        updatePorterModalContent(lang);

        // 4. Update Language Switch Button
        const langSwitchBtn = document.getElementById('lang-switch');
        langSwitchBtn.textContent = lang === 'id' ? 'EN' : 'ID';
        langSwitchBtn.setAttribute('data-current-lang', lang);

        currentLang = lang; // Update global state
    }
    
    // --- EVENT LISTENER FOR LANGUAGE SWITCH ---
    document.getElementById('lang-switch').addEventListener('click', (e) => {
        e.preventDefault();
        const newLang = currentLang === 'id' ? 'en' : 'id';
        switchLanguage(newLang);
    });

    // --- 1. TYPING ANIMATION ---
    const typedTextElement = document.getElementById('typing-text');
    // Roles are kept technical/English for simplicity
    const roles = ["AI & VR Developer", "ML Engineer", "Data Scientist", "Software Architect"];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function type() {
        const currentRole = roles[roleIndex];
        let typingSpeed = 100;
        const delayBetweenRoles = 2000;

        if (!isDeleting) {
            typedTextElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;

            if (charIndex === currentRole.length) {
                isDeleting = true;
                typingSpeed = delayBetweenRoles;
            }
        } else {
            typedTextElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;

            if (charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                typingSpeed = 500;
            }
        }
        
        setTimeout(type, typingSpeed);
    }
    setTimeout(type, 1000); 


    // --- 2. PORTER'S FIVE FORCES INTERACTION (CLICK Logic) ---
    const porterElements = document.querySelectorAll('.porter-force, .porter-center');
    const modal = document.getElementById('porter-modal');
    const closeBtn = document.querySelector('.porter-close-btn');
    const modalTitle = document.getElementById('modal-title');
    const modalLevel = document.getElementById('modal-level');
    const modalDescription = document.getElementById('modal-description');
    
    // Function to update modal content based on current language
    const updatePorterModalContent = (lang) => {
        const langData = translations[lang];
        
        // The object map is simplified to use the translation keys directly
        const porterDetailsMap = {
            'p-suppliers': { title: langData.porter_s_title, level: langData.porter_s_level, desc: langData.porter_s_desc },
            'p-buyers': { title: langData.porter_b_title, level: langData.porter_b_level, desc: langData.porter_b_desc },
            'p-new-entrants': { title: langData.porter_ne_title, level: langData.porter_ne_level, desc: langData.porter_ne_desc },
            'p-substitutes': { title: langData.porter_sub_title, level: langData.porter_sub_level, desc: langData.porter_sub_desc },
            'p-rivalry': { title: langData.porter_r_title, level: langData.porter_r_level, desc: langData.porter_r_desc }
        };

        return porterDetailsMap;
    };


    // Function to display the modal
    const showModal = (key) => {
        const detailsMap = updatePorterModalContent(currentLang);
        const detail = detailsMap[key];
        
        if (detail) {
            modalTitle.textContent = detail.title;
            modalLevel.textContent = detail.level;
            modalDescription.textContent = detail.desc;
            modal.style.display = 'block';
        }
    };
    
    // Function to hide the modal
    const hideModal = () => {
        modal.style.display = 'none';
    };

    // Setting up the click listeners
    porterElements.forEach(element => {
        const key = element.getAttribute('data-key');
        
        element.addEventListener('click', (e) => {
            e.stopPropagation(); 
            showModal(key);
        });
    });

    // Closing modal events
    closeBtn.addEventListener('click', hideModal);

    window.addEventListener('click', (event) => {
        if (event.target === modal) { hideModal(); }
    });


    // --- 3. NAV ACTIVE STATE ON SCROLL ---
    const sections = document.querySelectorAll('.section-padded, .hero');
    const navLinks = document.querySelectorAll('header nav ul li a');

    const updateNav = () => {
        let current = '';
        const offset = 100;

        sections.forEach(section => {
            const id = section.getAttribute('id');
            if (!id) return; 

            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (window.scrollY >= sectionTop - offset && window.scrollY < sectionTop + sectionHeight - offset) {
                current = id;
            }
        });

        navLinks.forEach(a => {
            a.classList.remove('active');
            a.style.textShadow = 'none'; 

            if (a.getAttribute('href').includes(current)) {
                a.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', updateNav);
    window.addEventListener('resize', updateNav); 
    
    // Initialize language and navigation on load
    switchLanguage(currentLang);
    updateNav(); 
});