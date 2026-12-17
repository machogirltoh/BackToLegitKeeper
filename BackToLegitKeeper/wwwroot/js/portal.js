const ADMIN_PASSCODE = "PUP-ADMIN-2026";
const ANONYMOUS_AVATAR = makeAvatarSvg("ANON", "#450000", "#FFD700");

const COLOR_MAP = {
    "Maroon": "#660000",
    "Gold / Yellow": "#ffd700",
    "Black": "#1e1e1e",
    "White": "#ffffff",
    "Blue / Navy": "#1b4b82",
    "Red": "#c92a2a",
    "Green": "#2b8a3e",
    "Brown / Tan": "#8c5828",
    "Gray / Silver": "#868e96",
    "Multicolor": "linear-gradient(135deg, #660000, #ffd700, #1b4b82, #2b8a3e)"
};

function makeAvatarSvg(initials, bg, fg) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">
    <rect width="96" height="96" rx="48" fill="${bg}"/>
    <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="${fg}" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="34" font-weight="bold">${initials}</text>
  </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function makeItemIllustration(label, bg, accent) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="320" viewBox="0 0 600 320">
    <rect width="600" height="320" fill="${bg}"/>
    <rect x="24" y="24" width="552" height="272" rx="16" fill="none" stroke="${accent}" stroke-width="3" stroke-dasharray="8 6"/>
    <circle cx="300" cy="132" r="42" fill="${accent}" opacity="0.22"/>
    <text x="300" y="142" text-anchor="middle" fill="${accent}" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="22" font-weight="bold">BACK-TO-LEGIT KEEPER</text>
    <text x="300" y="192" text-anchor="middle" fill="#ffffff" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="24" font-weight="bold">${label}</text>
  </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

const PRESET_AVATARS = [
    { label: "Maroon Gold", url: makeAvatarSvg("PUP", "#660000", "#FFD700") },
    { label: "Gold Maroon", url: makeAvatarSvg("ISKA", "#FFD700", "#450000") },
    { label: "Crimson", url: makeAvatarSvg("ISKO", "#8a1515", "#FFF6CC") },
    { label: "Dark Slate", url: makeAvatarSvg("ISKX", "#2b2118", "#FFD700") }
];

const STORAGE_KEYS = {
    POSTS: "pup_lf_posts_v2",
    ARCHIVED: "pup_lf_archived_v2",
    REPORTS: "pup_lf_reports_v2",
    NOTIFS: "pup_lf_notifications_v2",
    USER: "pup_lf_current_user_v2",
    USERS: "pup_lf_users_v2",
    MEETUPS: "pup_lf_meetups_v2"
};

const INITIAL_USERS = [
    {
        name: "Campus Admin",
        email: "admin@gmail.com",
        contact: "PUP Admin Office",
        password: "password123",
        role: "admin",
        avatar: makeAvatarSvg("ADM", "#450000", "#FFD700")
    },
    {
        name: "Camille Santos",
        email: "csantos.pup@example.com",
        contact: "csantos.pup@example.com",
        password: "password123",
        role: "user",
        avatar: makeAvatarSvg("CS", "#660000", "#FFD700")
    },
    {
        name: "Joaquin Mendoza",
        email: "jmendoza.pup@example.com",
        contact: "m.me/joaquin.mendoza.pup",
        password: "password123",
        role: "user",
        avatar: makeAvatarSvg("JM", "#8a1515", "#FFF6CC")
    }
];

const INITIAL_POSTS = [
    {
        id: "post-101",
        type: "found",
        title: "Insulated Maroon Tumbler with Keychain",
        date: "2026-04-08",
        whereFound: "3rd Floor Corridor, Main Building",
        material: "Metal / Aluminum",
        color: "Maroon",
        contact: "csantos.pup@example.com",
        meetupSpot: "PUP Main Lobby",
        photo: makeItemIllustration("MAROON TUMBLER", "#450000", "#FFD700"),
        description: "Left beside a classroom door after afternoon classes. Has a small gold star charm on the handle.",
        isAnonymous: false,
        posterName: "Camille Santos",
        posterEmail: "csantos.pup@example.com",
        posterAvatar: makeAvatarSvg("CS", "#660000", "#FFD700"),
        approvalStatus: "approved",
        comments: [
            { author: "Joaquin Mendoza", text: "Saw someone carrying a similar tumbler near the 3rd floor earlier.", createdAt: "Apr 8, 4:15 PM" }
        ]
    },
    {
        id: "post-102",
        type: "lost",
        title: "Asking: Black Foldable Umbrella & Pouch",
        date: "2026-04-07",
        whereFound: "Near PUP Lagoon Bench",
        material: "Fabric / Cloth",
        color: "Black",
        contact: "m.me/joaquin.mendoza.pup",
        meetupSpot: "Student Center",
        photo: makeItemIllustration("BLACK UMBRELLA", "#1f2421", "#FFD700"),
        description: "Misplaced during late afternoon rain. Has a white tag stitched inside the sleeve.",
        isAnonymous: true,
        posterName: "Anonymous Iskolar",
        posterEmail: "jmendoza.pup@example.com",
        posterAvatar: ANONYMOUS_AVATAR,
        approvalStatus: "approved",
        comments: []
    },
    {
        id: "post-103",
        type: "found",
        title: "Scientific Calculator in Hard Case",
        date: "2026-04-09",
        whereFound: "2nd Floor Reading Area, Library",
        material: "Plastic / Acrylic",
        color: "Gray / Silver",
        contact: "csantos.pup@example.com",
        meetupSpot: "Library Entrance",
        photo: "",
        description: "Silver-gray scientific calculator inside a sliding hard cover. Name initials written faintly on the back.",
        isAnonymous: false,
        posterName: "Camille Santos",
        posterEmail: "csantos.pup@example.com",
        posterAvatar: makeAvatarSvg("CS", "#660000", "#FFD700"),
        approvalStatus: "pending",
        comments: []
    }
];

const INITIAL_ARCHIVED = [
    {
        id: "arch-1",
        type: "found",
        itemTitle: "Leather Cardholder with Commuter Pass",
        status: "Claimed",
        foundBy: "Camille Santos",
        ownerName: "Joaquin Mendoza",
        claimDate: "2026-04-05",
        proofPhoto: makeItemIllustration("TURNOVER PROOF #01", "#1b4332", "#FFD700")
    }
];

const INITIAL_REPORTS = [
    {
        id: "rep-1",
        postId: "post-102",
        postTitle: "Asking: Black Foldable Umbrella & Pouch",
        reason: "Spam",
        details: "Please double-check if duplicate of another umbrella post.",
        reportedBy: "Camille Santos",
        status: "Open"
    }
];

const INITIAL_NOTIFS = [
    {
        id: "notif-1",
        type: "claim",
        title: "Item Claimed & Archived",
        message: "Leather Cardholder with Commuter Pass was marked Claimed and moved to Archive.",
        createdAt: "Apr 5, 2026",
        read: false
    },
    {
        id: "notif-2",
        type: "report",
        title: "Listing Flagged for Review",
        message: "Asking: Black Foldable Umbrella & Pouch received a user report.",
        createdAt: "Apr 7, 2026",
        read: false
    }
];

let users = [];
let currentUser = null;
let posts = [];
let archivedItems = [];
let reports = [];
let notifications = [];
let meetups = [];
let currentPostMode = "found";
let uploadedPostPhotoData = "";
let selectedRegAvatar = PRESET_AVATARS[0].url;
let uploadedClaimProofData = "";
let activeContactPost = null;
let pendingAdminAction = null;
let pendingAdminTargetId = null;
let pendingAdminSecondaryId = null;

function readLocal(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
}

function writeLocal(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch {
        // Ignore storage quota errors
    }
}

function loadFromLocal() {
    users = readLocal(STORAGE_KEYS.USERS, INITIAL_USERS);
    if (!Array.isArray(users) || users.length === 0) users = [...INITIAL_USERS];

    const savedUser = readLocal(STORAGE_KEYS.USER, null);
    currentUser = savedUser ? users.find(u => u.email === savedUser.email) || savedUser : null;

    posts = readLocal(STORAGE_KEYS.POSTS, INITIAL_POSTS);
    archivedItems = readLocal(STORAGE_KEYS.ARCHIVED, INITIAL_ARCHIVED);
    reports = readLocal(STORAGE_KEYS.REPORTS, INITIAL_REPORTS);
    notifications = readLocal(STORAGE_KEYS.NOTIFS, INITIAL_NOTIFS);
    meetups = readLocal(STORAGE_KEYS.MEETUPS, []);
}

async function syncStateWithServer() {
    try {
        const res = await fetch("/Portal/GetState", { cache: "no-store" });
        if (!res.ok) return;
        const payload = await res.json();
        if (payload && payload.hasSavedState && payload.state) {
            const s = payload.state;
            users = Array.isArray(s.users) && s.users.length ? s.users : [...INITIAL_USERS];
            posts = Array.isArray(s.posts) ? s.posts : [...INITIAL_POSTS];
            archivedItems = Array.isArray(s.archived) ? s.archived : [...INITIAL_ARCHIVED];
            reports = Array.isArray(s.reports) ? s.reports : [...INITIAL_REPORTS];
            notifications = Array.isArray(s.notifications) ? s.notifications : [...INITIAL_NOTIFS];
            meetups = Array.isArray(s.meetups) ? s.meetups : [];
            balikQrTags = Array.isArray(s.qrTags) ? s.qrTags : [];
            currentUser = s.currentUserEmail
                ? users.find(u => u.email.toLowerCase() === s.currentUserEmail.toLowerCase()) || null
                : null;

            writeLocal(STORAGE_KEYS.USERS, users);
            writeLocal(STORAGE_KEYS.POSTS, posts);
            writeLocal(STORAGE_KEYS.ARCHIVED, archivedItems);
            writeLocal(STORAGE_KEYS.REPORTS, reports);
            writeLocal(STORAGE_KEYS.NOTIFS, notifications);
            writeLocal(STORAGE_KEYS.MEETUPS, meetups);
            writeLocal(STORAGE_KEYS.USER, currentUser);
            updateAuthUI();
            refreshAllViews();
        }
    } catch {
        // Offline/initial fallback uses localStorage
    }
}

function saveState() {
    writeLocal(STORAGE_KEYS.USERS, users);
    writeLocal(STORAGE_KEYS.POSTS, posts);
    writeLocal(STORAGE_KEYS.ARCHIVED, archivedItems);
    writeLocal(STORAGE_KEYS.REPORTS, reports);
    writeLocal(STORAGE_KEYS.NOTIFS, notifications);
    writeLocal(STORAGE_KEYS.MEETUPS, meetups);
    writeLocal(STORAGE_KEYS.USER, currentUser);

    fetch("/Portal/SaveState", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            users,
            posts,
            archived: archivedItems,
            reports,
            meetups,
            notifications,
            qrTags: balikQrTags,
            currentUserEmail: currentUser ? currentUser.email : null
        })
    }).catch(() => { });
}

function isAdmin() {
    return Boolean(currentUser && currentUser.role === "admin");
}

function showToast(message) {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3200);
}

function escapeHtml(str) {
    if (!str) return "";
    return String(str)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

function formatDateDisplay(dateStr) {
    if (!dateStr) return "N/A";
    const parts = dateStr.split("-");
    if (parts.length !== 3) return dateStr;
    const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function toggleRightDrawer() {
    const drawer = document.getElementById("rightDrawer");
    const backdrop = document.getElementById("rightDrawerBackdrop");
    const toggleBtn = document.getElementById("navToggleBtn");
    const isOpen = drawer.classList.contains("open");
    if (isOpen) {
        closeRightDrawer();
    } else {
        drawer.classList.add("open");
        backdrop.classList.add("open");
        if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "true");
    }
}

function closeRightDrawer() {
    const drawer = document.getElementById("rightDrawer");
    const backdrop = document.getElementById("rightDrawerBackdrop");
    const toggleBtn = document.getElementById("navToggleBtn");
    if (drawer) drawer.classList.remove("open");
    if (backdrop) backdrop.classList.remove("open");
    if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "false");
}
function navigateTo(pageName) {
    if (pageName === "post" && !currentUser) {
        showToast("Please sign in or sign up to post or ask about an item.");
        pageName = "auth";
    }

    if ((pageName === "admin" || pageName === "archived") && !isAdmin()) {
        showToast("Admin access required. Please sign in as System Admin.");
        pageName = "auth";
    }

    writeLocal("pup_lf_current_page_v2", pageName);

    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    const target = document.getElementById("page-" + pageName);
    if (target) target.classList.add("active");

    document.querySelectorAll(".nav-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.page === pageName);
    });

    if (pageName === "feed") renderFeed();
    if (pageName === "post") updatePostFormUserContext();
    if (pageName === "auth") renderAuthSection();
    if (pageName === "admin") renderAdminDashboard();
    if (pageName === "archived") renderArchivedPage();
    if (pageName === "notifications") renderNotificationsPage();

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateAuthUI() {
    const navAuthLabel = document.getElementById("navAuthLabel");
    const navAuthBtn = document.getElementById("navAuthBtn");
    const navUserAvatar = document.getElementById("navUserAvatar");
    const navAdminBtn = document.getElementById("navAdminBtn");
    const navArchivedBtn = document.getElementById("navArchivedBtn");
    const navNotifBtn = document.getElementById("navNotifBtn");
    const feedPP = document.getElementById("feedCurrentUserPP");
    const drawerAuthBtn = document.getElementById("drawerAuthBtn");

    if (currentUser) {
        if (drawerAuthBtn) drawerAuthBtn.style.display = "none";
        navAuthBtn.style.display = "inline-flex";
        navAuthLabel.textContent = "My Profile";

        navAuthBtn.classList.add("has-user");

        navUserAvatar.src =
            currentUser.avatar || PRESET_AVATARS[0].url;

        navUserAvatar.style.display = "inline-block";

        if (feedPP) {
            feedPP.src =
                currentUser.avatar || PRESET_AVATARS[0].url;
        }
    } else {
        if (drawerAuthBtn) drawerAuthBtn.style.display = "flex";
        navAuthBtn.style.display = "none";
        navAuthBtn.classList.remove("has-user");

        navUserAvatar.style.display = "none";
        navUserAvatar.src = "";

        if (feedPP) {
            feedPP.src = PRESET_AVATARS[0].url;
        }
    }

    const adminVisible = isAdmin();

    if (navAdminBtn) {
        navAdminBtn.style.display =
            adminVisible ? "flex" : "none";
    }

    if (navArchivedBtn) {
        navArchivedBtn.style.display =
            adminVisible ? "flex" : "none";
    }

    if (navNotifBtn) {
        navNotifBtn.style.display =
            currentUser ? "flex" : "none";
    }

    updateBadges();
    updatePostFormUserContext();
}


function toggleAdminCodeField(prefix) {
    const radioName = prefix === "login" ? "loginRole" : "regRole";
    const groupId = prefix === "login" ? "loginAdminCodeGroup" : "regAdminCodeGroup";
    const selected = document.querySelector(`input[name="${radioName}"]:checked`);
    const group = document.getElementById(groupId);
    if (group) {
        group.style.display = selected && selected.value === "admin" ? "block" : "none";
    }
}

function switchAuthTab(tab) {
    const isSignIn = tab === "signin";
    document.getElementById("tabSignIn").classList.toggle("active", isSignIn);
    document.getElementById("tabSignUp").classList.toggle("active", !isSignIn);
    document.getElementById("signInForm").style.display = isSignIn ? "block" : "none";
    document.getElementById("signUpForm").style.display = isSignIn ? "none" : "block";
}

function renderPresetAvatarSelectors() {
    const regContainer = document.getElementById("presetAvatarsContainer");
    const regPreview = document.getElementById("regPPPreview");
    if (regPreview && !regPreview.src) regPreview.src = selectedRegAvatar;

    if (regContainer) {
        regContainer.innerHTML = PRESET_AVATARS.map(av => `
      <button type="button" class="preset-avatar-btn ${selectedRegAvatar === av.url ? "selected" : ""}" title="${escapeHtml(av.label)}" onclick="selectRegPresetAvatar('${av.url}')">
        <img src="${av.url}" alt="${escapeHtml(av.label)}" />
      </button>
    `).join("");
    }

    const settingsContainer = document.getElementById("settingsPresetAvatars");
    if (settingsContainer && currentUser) {
        settingsContainer.innerHTML = PRESET_AVATARS.map(av => `
      <button type="button" class="preset-avatar-btn ${currentUser.avatar === av.url ? "selected" : ""}" title="${escapeHtml(av.label)}" onclick="applySettingsPresetAvatar('${av.url}')">
        <img src="${av.url}" alt="${escapeHtml(av.label)}" />
      </button>
    `).join("");
    }
}

function selectRegPresetAvatar(url) {
    selectedRegAvatar = url;
    const preview = document.getElementById("regPPPreview");
    if (preview) preview.src = url;
    renderPresetAvatarSelectors();
}

function previewRegPP(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
        selectedRegAvatar = e.target.result;
        document.getElementById("regPPPreview").src = selectedRegAvatar;
        renderPresetAvatarSelectors();
    };
    reader.readAsDataURL(file);
}

function handleSignIn(event) {
    event.preventDefault();
    const selectedRole = document.querySelector('input[name="loginRole"]:checked')?.value || "user";
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    if (!email.endsWith("@gmail.com")) {
        showToast("Please use a valid @gmail.com email address.");
        return;
    }

    const password = document.getElementById("loginPassword").value;
    const adminCode = document.getElementById("loginAdminCode").value.trim();

    if (selectedRole === "admin" && adminCode !== ADMIN_PASSCODE) {
        showToast("Invalid Admin Passcode.");
        return;
    }

    const existingAccount = users.find(u => u.email.toLowerCase() === email);
    if (!existingAccount) {
        showToast("No account found for that email. Please sign up first.");
        switchAuthTab("signup");
        return;
    }
    if (existingAccount.password !== password) {
        showToast("Invalid password.");
        return;
    }
    const matched = existingAccount;

    if (selectedRole === "admin" && matched.role !== "admin") {
        matched.role = "admin";
    }

    currentUser = matched;
    saveState();
    updateAuthUI();
    renderAuthSection();
    showToast(`Welcome back, ${currentUser.name}!`);
    navigateTo(isAdmin() ? "admin" : "feed");
}

function handleSignUp(event) {
    event.preventDefault();
    const regRole = document.querySelector('input[name="regRole"]:checked')?.value || "user";
    const adminCode = document.getElementById("regAdminCode").value.trim();
    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    if (!email.endsWith("@gmail.com")) {
        showToast("Registration requires a personal @gmail.com email address.");
        document.getElementById("regEmail").focus();
        return;
    }
    const contact = document.getElementById("regContact").value.trim();
    const password = document.getElementById("regPassword").value;
    const agreed = document.getElementById("agreeTerms").checked;

    if (!agreed) {
        showToast("Please agree to the Terms and Conditions first.");
        return;
    }
    if (!isValidContactDetail(contact, false)) {
        showToast("Please enter a valid phone number, email (@), @handle, or Messenger link.");
        document.getElementById("regContact").focus();
        return;
    }

    if (regRole === "admin" && adminCode !== ADMIN_PASSCODE) {
        showToast("Invalid Admin Registration Passcode.");
        return;
    }

    if (users.some(u => u.email.toLowerCase() === email)) {
        showToast("An account with that email already exists.");
        return;
    }

    const newUser = {
        name,
        email,
        contact,
        password,
        role: regRole,
        avatar: selectedRegAvatar || PRESET_AVATARS[0].url
    };

    users.push(newUser);
    currentUser = newUser;
    saveState();
    updateAuthUI();
    renderAuthSection();
    event.target.reset();
    showToast(`Account created for ${name}!`);
    navigateTo("feed");
}

function signOutUser() {
    currentUser = null;
    saveState();
    updateAuthUI();
    renderAuthSection();
    showToast("Signed out.");
    navigateTo("home");
}

function renderAuthSection() {
    renderPresetAvatarSelectors();
    const profileCard = document.getElementById("profileCard");
    const authFormsCard = document.getElementById("authFormsCard");

    if (!currentUser) {
        profileCard.style.display = "none";
        authFormsCard.style.display = "block";
        return;
    }

    profileCard.style.display = "block";
    authFormsCard.style.display = "none";

    document.getElementById("profilePPAvatar").src = currentUser.avatar || PRESET_AVATARS[0].url;
    document.getElementById("profileNameDisplay").textContent = currentUser.name;
    document.getElementById("profileEmailDisplay").textContent = currentUser.email;
    document.getElementById("profileContactDisplay").textContent = "Contact: " + currentUser.contact;

    const roleBadge = document.getElementById("profileRoleBadge");
    roleBadge.textContent = currentUser.role === "admin" ? "System Admin" : "Iskolar User";
    roleBadge.className = "status-badge " + (currentUser.role === "admin" ? "badge-admin" : "badge-user");

    document.getElementById("settingsNameInput").value = currentUser.name;
    document.getElementById("settingsContactInput").value = currentUser.contact;
    document.getElementById("settingsAdminShortcut").style.display = isAdmin() ? "inline-flex" : "none";
}

function handleUpdateUserDetails(event) {
    event.preventDefault();
    if (!currentUser) return;
    const newName = document.getElementById("settingsNameInput").value.trim();
    const newContact = document.getElementById("settingsContactInput").value.trim();
    if (!newName || !newContact) return;

    if (!isValidContactDetail(newContact, false)) {
        showToast("Please enter a valid phone number, email (@), @handle, or Messenger link.");
        document.getElementById("settingsContactInput").focus();
        return;
    }

    currentUser.name = newName;
    currentUser.contact = newContact;

    const idx = users.findIndex(u => u.email === currentUser.email);
    if (idx !== -1) {
        users[idx].name = newName;
        users[idx].contact = newContact;
    }

    posts.forEach(p => {
        if (p.posterEmail === currentUser.email && !p.isAnonymous) {
            p.posterName = newName;
        }
    });

    saveState();
    updateAuthUI();
    renderAuthSection();
    showToast("Profile details updated!");
}

function applySettingsPresetAvatar(url) {
    if (!currentUser) return;
    currentUser.avatar = url;
    const idx = users.findIndex(u => u.email === currentUser.email);
    if (idx !== -1) users[idx].avatar = url;
    posts.forEach(p => {
        if (p.posterEmail === currentUser.email && !p.isAnonymous) {
            p.posterAvatar = url;
        }
    });
    saveState();
    updateAuthUI();
    renderAuthSection();
    showToast("Profile picture updated!");
}

function handleProfilePictureChange(event) {
    const file = event.target.files[0];
    if (!file || !currentUser) return;
    const reader = new FileReader();
    reader.onload = e => {
        applySettingsPresetAvatar(e.target.result);
    };
    reader.readAsDataURL(file);
}

function handleDeleteOwnAccount() {
    if (!currentUser) return;
    if (!confirm("Permanently delete your account and all posts created under it?")) return;

    const targetEmail = currentUser.email;
    users = users.filter(u => u.email !== targetEmail);
    posts = posts.filter(p => p.posterEmail !== targetEmail);
    currentUser = null;
    saveState();
    updateAuthUI();
    renderAuthSection();
    showToast("Your account has been permanently deleted.");
    navigateTo("home");
}

function setPostMode(mode) {
    currentPostMode = mode;
    const foundBtn = document.getElementById("modeFoundBtn");
    const lostBtn = document.getElementById("modeLostBtn");
    const dateLabel = document.getElementById("postDateLabel");
    const whereLabel = document.getElementById("postWhereLabel");
    const submitBtn = document.getElementById("submitPostBtn");
    const contactLabel = document.getElementById("postContactLabel");
    const contactInput = document.getElementById("postContact");


    if (mode === "found") {
        foundBtn.classList.add("active-found");
        lostBtn.classList.remove("active-lost");
        dateLabel.textContent = "Date Found *";
        whereLabel.textContent = "Where Was the Item Found? (Specific Campus Location) *";
        submitBtn.textContent = "Submit Found Item for Approval";
        contactLabel.textContent =
            "Contact Info (Phone Number or @ Handle / Email)";

        contactInput.required = false;
        contactInput.placeholder =
            "Optional if posting anonymously (e.g., 0917-000-0000 or iskolar@gmail.com)";

    } else {
        lostBtn.classList.add("active-lost");
        foundBtn.classList.remove("active-found");
        dateLabel.textContent = "Date Lost / Last Seen *";
        whereLabel.textContent = "Where Was the Item Last Seen? (Specific Campus Location) *";
        submitBtn.textContent = "Submit Lost Item Request for Approval";
        contactLabel.textContent =
            "Contact Info (Phone Number or @ Handle / Email) *";

        contactInput.required = true;
        contactInput.placeholder =
            "e.g., 0917-000-0000 or iskolar@gmail.com";    
    }
}

function updatePostFormUserContext() {
    const badge = document.getElementById("postingAsBadge");

    if (!badge) return;

    if (currentUser) {
        badge.textContent =
            `Posting as ${currentUser.name} (${currentUser.role === "admin" ? "Admin" : "User"})`;
    } else {
        badge.textContent = "Posting as Guest Iskolar";
    }
}


function previewItemPhoto(event) {
    const file = event.target.files[0];
    const img = document.getElementById("postPhotoPreview");
    if (!file) {
        uploadedPostPhotoData = "";
        img.style.display = "none";
        return;
    }
    const reader = new FileReader();
    reader.onload = e => {
        uploadedPostPhotoData = e.target.result;
        img.src = uploadedPostPhotoData;
        img.style.display = "block";
    };
    reader.readAsDataURL(file);
}

function isValidContactDetail(value, allowEmptyOrFallback = false) {
    const trimmed = (value || "").trim();
    const fallback = "In-App Comments / Meetup Only";

    if (!trimmed) return allowEmptyOrFallback;
    if (allowEmptyOrFallback && trimmed.toLowerCase() === fallback.toLowerCase()) return true;

    if (trimmed.includes("@") && !trimmed.startsWith("@")) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
    }

    const digitsOnly = trimmed.replace(/[\s\-\(\)\+]/g, "");
    if (/^[\d\s\-\(\)\+]+$/.test(trimmed) && digitsOnly.length >= 7 && digitsOnly.length <= 15) {
        return true;
    }

    if (/^@[A-Za-z0-9._]{2,}$/.test(trimmed) ||
        /^(https?:\/\/)?(www\.)?(m\.me|fb\.com|facebook\.com|t\.me)\/[^\s]+$/i.test(trimmed) ||
        trimmed.toLowerCase() === "pup admin office") {
        return true;
    }

    return false;
}

    async function handleCreatePost(event) {
    event.preventDefault();
        if (!currentUser) {
            showToast("Please sign in or sign up before posting.");
            navigateTo("auth");
            return;
        }

    const title = document.getElementById("postTitle").value.trim();
    const date = document.getElementById("postDate").value;
        const currentYear = new Date().getFullYear();
        const postYear = date ? new Date(date + "T00:00:00").getFullYear() : NaN;
        if (postYear !== currentYear) {
            showToast(`Date must be within the current year (${currentYear}).`);
            document.getElementById("postDate").focus();
            return;
        }
    const whereFound = document.getElementById("postWhereFound").value.trim();
    const material = document.getElementById("postMaterial").value;
    const color = document.getElementById("postColor").value;
    const contact = document.getElementById("postContact").value.trim();

    const allowFallback = currentPostMode === "found";
    if (!isValidContactDetail(contact, allowFallback)) {
        showToast(
            currentPostMode === "lost"
                ? "Please enter a valid phone number, email (@), @handle, or Messenger link for your lost item request."
                : "Please enter a valid phone number, email (@), @handle, or Messenger link—or leave contact blank for found items."
        );
        document.getElementById("postContact").focus();
        return;
    }


    const finalContact =
        contact || "In-App Comments / Meetup Only";

    const meetupSpot = document.getElementById("postMeetupSpot").value.trim();
    const description = document.getElementById("postDesc").value.trim();
    const isAnonymous = document.getElementById("postAnonymous").checked;

    const realName = currentUser ? currentUser.name : "Guest Iskolar";
    const realEmail = currentUser ? currentUser.email : "guest@pup.edu.ph";
    const realAvatar = currentUser ? currentUser.avatar : PRESET_AVATARS[0].url;

    const newPost = {
        id: "post-" + Date.now(),
        type: currentPostMode,
        title,
        date,
        whereFound,
        locationZones: [...selectedLocationZones],
        material,
        color,
        contact: finalContact,
        meetupSpot,
        photo: uploadedPostPhotoData || "",
        description,
        isAnonymous,
        posterName: isAnonymous ? "Anonymous Iskolar" : realName,
        posterEmail: realEmail,
        posterAvatar: isAnonymous ? ANONYMOUS_AVATAR : realAvatar,
        approvalStatus: "pending",
        comments: []
    };

        try {
            const res = await fetch("/Portal/ValidatePost", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newPost)
            });
            const result = await res.json();
            if (!res.ok || !result.ok) {
                showToast(result.message || "Post validation failed.");
                return;
            }
        } catch {
            // Fallback if offline: client-side isValidContactDetail already validated
        }


    posts.unshift(newPost);
    addNotification("approval", "New Post Pending Approval", `"${title}" was submitted for admin approval.`);
    saveState();

    event.target.reset();
    selectedLocationZones = [];
    document.querySelectorAll('#postLocationDropdownMenu input[type="checkbox"]').forEach(cb => cb.checked = false);
    handleLocationSelectionChange();
    uploadedPostPhotoData = "";
    document.getElementById("postPhotoPreview").style.display = "none";
    setPostMode("found");
    showToast("Submitted for admin approval! Once approved, it will appear in the feed.");
    navigateTo("feed");
}

function resetFilters() {
    document.getElementById("filterType").value = "all";
    document.getElementById("sortDate").value = "newest";
    document.getElementById("filterExactDate").value = "";
    document.getElementById("filterMaterial").value = "all";
    document.getElementById("filterColor").value = "all";
    document.getElementById("filterSearch").value = "";
    renderFeed();
}

function renderFeed() {
    const container = document.getElementById("feedContainer");
    const summary = document.getElementById("feedResultSummary");
    if (!container) return;

    const typeFilter = document.getElementById("filterType").value;
    const sortOrder = document.getElementById("sortDate").value;
    const exactDate = document.getElementById("filterExactDate").value;
    const materialFilter = document.getElementById("filterMaterial").value;
    const colorFilter = document.getElementById("filterColor").value;
    const keyword = document.getElementById("filterSearch").value.trim().toLowerCase();

    let list = posts.filter(p => p.approvalStatus === "approved");

    if (typeFilter !== "all") list = list.filter(p => p.type === typeFilter);
    if (exactDate) list = list.filter(p => p.date === exactDate);
    if (materialFilter !== "all") list = list.filter(p => p.material === materialFilter);
    if (colorFilter !== "all") list = list.filter(p => p.color === colorFilter);
    if (keyword) {
        list = list.filter(p =>
            p.title.toLowerCase().includes(keyword) ||
            p.description.toLowerCase().includes(keyword) ||
            p.whereFound.toLowerCase().includes(keyword) ||
            p.meetupSpot.toLowerCase().includes(keyword) ||
            p.posterName.toLowerCase().includes(keyword)
        );
    }

    list.sort((a, b) => {
        const da = a.date || "";
        const db = b.date || "";
        return sortOrder === "newest" ? db.localeCompare(da) : da.localeCompare(db);
    });

    if (summary) {
        summary.textContent = `Showing ${list.length} approved ${list.length === 1 ? "post" : "posts"}`;
    }

    if (list.length === 0) {
        container.innerHTML = `<div class="card" style="text-align:center; color:var(--text-muted);">No matching approved posts found. Try clearing one or more filters.</div>`;
        return;
    }

    container.innerHTML = list.map(post => {
        const badgeClass = post.type === "found" ? "badge-found" : "badge-lost";
        const badgeText = post.type === "found" ? "Found Item" : "Asked / Lost Item";
        const dotBg = COLOR_MAP[post.color] || "#660000";

        const isPostOwner = currentUser && post.posterEmail === currentUser.email;
        const commentsHtml = (post.comments || []).map((c, idx) => {
            const isCommentOwner = currentUser && (c.authorEmail ? c.authorEmail === currentUser.email : c.author === currentUser.name);
            const canEdit = isCommentOwner || isPostOwner;
            const canRemove = isCommentOwner || isPostOwner || isAdmin();

            return `
      <div class="comment-item">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
          <div>
            <strong>${escapeHtml(c.author)}</strong>
            <span style="color:var(--text-muted); font-size:0.75rem;">&bull; ${escapeHtml(c.createdAt)}${c.edited ? " (edited)" : ""}</span>
          </div>
          ${(canEdit || canRemove) ? `
            <div style="display:flex; gap:0.35rem;">
              ${canEdit ? `<button type="button" class="btn btn-outline-maroon btn-sm" onclick="editComment('${escapeHtml(post.id)}', ${idx})">Edit</button>` : ""}
              ${canRemove ? `<button type="button" class="btn btn-danger btn-sm" onclick="removeComment('${escapeHtml(post.id)}', ${idx})">Remove</button>` : ""}
            </div>
          ` : ""}
        </div>
             <div id="comment-body-${escapeHtml(post.id)}-${idx}">${escapeHtml(c.text)}</div>
      </div>
    `;
        }).join("");

        return `
      <article class="post-card" id="post-${escapeHtml(post.id)}">
        <div class="post-top">
          <div class="poster-info">
            <img class="pp-avatar" src="${post.posterAvatar || ANONYMOUS_AVATAR}" alt="${escapeHtml(post.posterName)}" />
            <div>
              <div class="poster-name">${escapeHtml(post.posterName)}</div>
              <div class="poster-meta">Date: ${escapeHtml(formatDateDisplay(post.date))} &bull; Meetup: ${escapeHtml(post.meetupSpot)}</div>
            </div>
          </div>
          <span class="status-badge ${badgeClass}">${badgeText}</span>
        </div>

        <h3 class="post-title">${escapeHtml(post.title)}</h3>
        <p class="post-desc">${escapeHtml(post.description)}</p>

        ${post.photo ? `<img class="item-photo" src="${post.photo}" alt="${escapeHtml(post.title)}" />` : ""}

        <div class="found-spot-banner">
          <strong>${post.type === "found" ? "Where Found:" : "Where Last Seen:"}</strong> ${escapeHtml(post.whereFound)}
        </div>

        <div class="attr-tags">
          <span class="attr-tag">Material: ${escapeHtml(post.material)}</span>
          <span class="attr-tag">
            <span class="color-dot" style="background:${dotBg};"></span>
            Color: ${escapeHtml(post.color)}
          </span>
          <span class="attr-tag">Contact: ${escapeHtml(post.contact)}</span>
        </div>

        <div class="post-actions">
          <button class="btn btn-maroon btn-sm" onclick="openContactModal('${escapeHtml(post.id)}')">Contact &amp; Arrange Meetup</button>
          <button class="btn btn-outline-maroon btn-sm" onclick="toggleComments('${escapeHtml(post.id)}')">Comments (${(post.comments || []).length})</button>
          <button class="btn btn-outline-maroon btn-sm" onclick="openReportModal('${escapeHtml(post.id)}')">Report / Flag</button>
          ${isAdmin() ? `
            <button class="btn btn-success btn-sm" onclick="openClaimArchiveModal('${escapeHtml(post.id)}')">Mark Claimed &amp; Archive</button>
            <button class="btn btn-outline-maroon btn-sm" onclick="openEditPostModal('${escapeHtml(post.id)}')">Edit</button>

            <button class="btn btn-danger btn-sm" onclick="openAdminConfirmModal('delete', '${escapeHtml(post.id)}')">Delete</button>
          ` : ""}
        </div>

        <div class="comments-section" id="comments-${escapeHtml(post.id)}">
          <div id="comments-list-${escapeHtml(post.id)}">${commentsHtml}</div>
          <form class="comment-form" onsubmit="handleAddComment(event, '${escapeHtml(post.id)}')">
            <input type="text" class="form-control" id="comment-input-${escapeHtml(post.id)}" required placeholder="Write a helpful comment or question..." />
            <button type="submit" class="btn btn-gold btn-sm">Send</button>
          </form>
        </div>
      </article>
    `;
    }).join("");
}

function toggleComments(postId) {
    const sec = document.getElementById("comments-" + postId);
    if (sec) sec.classList.toggle("open");
}
function handleAddComment(event, postId) {
    event.preventDefault();
    if (!currentUser) {
        showToast("Please sign in or sign up first.");
        return;
    }

    const input = document.getElementById("comment-input-" + postId);
    const text = input.value.trim();
    if (!text) return;

    const post = posts.find(p => p.id === postId);
    if (!post) return;

    const author = currentUser.name;
    const createdAt = new Date().toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });

    post.comments = post.comments || [];
    post.comments.push({
        author,
        authorEmail: currentUser.email,
        text,
        createdAt
    });
    input.value = "";

    addNotification("comment", "New Comment on Listing", `${author} commented on "${post.title}": "${text}"`);
    saveState();
    renderFeed();
    const sec = document.getElementById("comments-" + postId);
    if (sec) sec.classList.add("open");
}


function editComment(postId, commentIndex) {
    if (!currentUser) {
        showToast("Please sign in first.");
        navigateTo("auth");
        return;
    }

    const post = posts.find(p => p.id === postId);
    if (!post || !post.comments || !post.comments[commentIndex]) return;

    const comment = post.comments[commentIndex];
    const isCommentOwner = comment.authorEmail ? comment.authorEmail === currentUser.email : comment.author === currentUser.name;
    const isPostOwner = post.posterEmail === currentUser.email;

    if (!isCommentOwner && !isPostOwner) {
        showToast("You can only edit your own comments or comments on your post.");
        return;
    }

    const bodyEl = document.getElementById(`comment-body-${postId}-${commentIndex}`);
    if (!bodyEl) return;

    bodyEl.innerHTML = `
      <form onsubmit="saveInlineComment(event, '${escapeHtml(postId)}', ${commentIndex})" style="display:flex; gap:0.5rem; margin-top:0.35rem;">
        <input type="text" class="form-control" id="edit-comment-input-${escapeHtml(postId)}-${commentIndex}" value="${escapeHtml(comment.text)}" required />
        <button type="submit" class="btn btn-gold btn-sm">Save</button>
        <button type="button" class="btn btn-outline-maroon btn-sm" onclick="cancelInlineComment('${escapeHtml(postId)}')">Cancel</button>
      </form>
    `;

    const input = document.getElementById(`edit-comment-input-${postId}-${commentIndex}`);
    if (input) {
        input.focus();
        input.select();
    }
}

function saveInlineComment(event, postId, commentIndex) {
    event.preventDefault();
    const post = posts.find(p => p.id === postId);
    if (!post || !post.comments || !post.comments[commentIndex]) return;

    const input = document.getElementById(`edit-comment-input-${postId}-${commentIndex}`);
    const trimmed = input ? input.value.trim() : "";
    if (!trimmed) {
        showToast("Comment cannot be empty.");
        return;
    }

    post.comments[commentIndex].text = trimmed;
    post.comments[commentIndex].edited = true;
    saveState();
    renderFeed();

    const sec = document.getElementById("comments-" + postId);
    if (sec) sec.classList.add("open");
    showToast("Comment updated.");
}

function cancelInlineComment(postId) {
    renderFeed();
    const sec = document.getElementById("comments-" + postId);
    if (sec) sec.classList.add("open");
}

function removeComment(postId, commentIndex) {
    if (!currentUser) {
        showToast("Please sign in first.");
        navigateTo("auth");
        return;
    }

    const post = posts.find(p => p.id === postId);
    if (!post || !post.comments || !post.comments[commentIndex]) return;

    const comment = post.comments[commentIndex];
    const isCommentOwner = comment.authorEmail ? comment.authorEmail === currentUser.email : comment.author === currentUser.name;
    const isPostOwner = post.posterEmail === currentUser.email;

    if (!isCommentOwner && !isPostOwner && !isAdmin()) {
        showToast("You do not have permission to remove this comment.");
        return;
    }

    const bodyEl = document.getElementById(`comment-body-${postId}-${commentIndex}`);
    if (!bodyEl) return;

    const promptText = isAdmin() && !isCommentOwner && !isPostOwner
        ? "Remove this comment for violating Terms & Conditions?"
        : "Remove this comment?";

    bodyEl.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; margin-top:0.35rem; flex-wrap:wrap;">
        <span style="font-size:0.85rem; color:#800000; font-weight:600;">${promptText}</span>
        <div style="display:flex; gap:0.35rem;">
          <button type="button" class="btn btn-danger btn-sm" onclick="confirmRemoveComment('${escapeHtml(postId)}', ${commentIndex})">Confirm</button>
          <button type="button" class="btn btn-outline-maroon btn-sm" onclick="cancelInlineComment('${escapeHtml(postId)}')">Cancel</button>
        </div>
      </div>
    `;
}

function confirmRemoveComment(postId, commentIndex) {
    const post = posts.find(p => p.id === postId);
    if (!post || !post.comments || !post.comments[commentIndex]) return;

    post.comments.splice(commentIndex, 1);
    saveState();
    renderFeed();

    const sec = document.getElementById("comments-" + postId);
    if (sec) sec.classList.add("open");
    showToast("Comment removed.");
}

function openContactModal(postId) {
    const post = posts.find(p => p.id === postId);
    if (!post) return;
    activeContactPost = post;

    document.getElementById("contactModalItemInfo").innerHTML = `
    <strong>${escapeHtml(post.title)}</strong> (${post.type === "found" ? "Found" : "Lost"})<br/>
    Posted by: <strong>${escapeHtml(post.posterName)}</strong> &bull; Contact: <strong>${escapeHtml(post.contact)}</strong><br/>
    Suggested Meetup: <strong>${escapeHtml(post.meetupSpot)}</strong>
  `;
    document.getElementById("senderName").value = currentUser ? currentUser.name : "";
    document.getElementById("senderContact").value = currentUser ? (currentUser.contact || currentUser.email) : "";
    document.getElementById("meetupPlace").value = post.meetupSpot || "";
    document.getElementById("contactModal").classList.add("open");
}

function closeContactModal() {
    document.getElementById("contactModal").classList.remove("open");
    activeContactPost = null;
}

function handleSendMeetupRequest(event) {
    event.preventDefault();
    if (!activeContactPost) return;

    const req = {
        id: "meetup-" + Date.now(),
        postId: activeContactPost.id,
        postTitle: activeContactPost.title,
        senderName: document.getElementById("senderName").value.trim(),
        senderContact: document.getElementById("senderContact").value.trim(),
        meetupPlace: document.getElementById("meetupPlace").value.trim(),
        meetupDateTime: document.getElementById("meetupDateTime").value,
        message: document.getElementById("meetupMessage").value.trim(),
        sentAt: new Date().toLocaleString()
    };

    meetups.push(req);
    addNotification("meetup", "Meetup Request Sent", `${req.senderName} proposed a meetup at ${req.meetupPlace} for "${req.postTitle}".`);
    saveState();
    document.getElementById("meetupForm").reset();
    closeContactModal();
    showToast("Meetup request recorded and notification sent!");
}

function openReportModal(postId) {
    if (!currentUser) {
        showToast("Please sign in or sign up to report a listing.");

        return;
    }

    const post = posts.find(p => p.id === postId);
    if (!post) return;
    document.getElementById("reportPostId").value = postId;
    document.getElementById("reportTargetTitle").textContent = `Flagging listing: "${post.title}"`;
    document.getElementById("reportModal").classList.add("open");
}

function closeReportModal() {
    document.getElementById("reportModal").classList.remove("open");
}

function handleSubmitReport(event) {
    event.preventDefault();
    if (!currentUser) {
        showToast("Please sign in or sign up to submit a report.");
        closeReportModal();
        return;
    }
    const postId = document.getElementById("reportPostId").value;
    const post = posts.find(p => p.id === postId);
    const reason = document.getElementById("reportReason").value;
    const details = document.getElementById("reportDetails").value.trim();
    const reportedBy = currentUser ? currentUser.name : "Iskolar Visitor";

    reports.unshift({
        id: "rep-" + Date.now(),
        postId,
        postTitle: post ? post.title : "Unknown Post",
        reason,
        details,
        reportedBy,
        status: "Open"
    });

    addNotification("report", "Listing Reported", `"${post ? post.title : postId}" flagged for ${reason} by ${reportedBy}.`);
    saveState();
    event.target.reset();
    closeReportModal();
    updateBadges();
    showToast("Report submitted to System Admin.");
}


function renderAdminDashboard() {
    if (!isAdmin()) return;
    updateBadges();

    const pending = posts.filter(p => p.approvalStatus === "pending");
    const pendingBody = document.getElementById("adminPendingTableBody");
    if (pendingBody) {
        pendingBody.innerHTML = pending.length === 0
            ? `<tr><td colspan="6" style="text-align:center; color:var(--text-muted);">No pending posts waiting for approval.</td></tr>`
            : pending.map(p => `
        <tr>
          <td><span class="status-badge ${p.type === "found" ? "badge-found" : "badge-lost"}">${p.type}</span></td>
          <td><strong>${escapeHtml(p.title)}</strong></td>
          <td>${escapeHtml(p.posterName)}</td>
          <td>${escapeHtml(formatDateDisplay(p.date))}</td>
          <td>${escapeHtml(p.whereFound)}</td>
          <td>
            <div class="admin-actions-cell">
              <button class="btn btn-success btn-sm" onclick="openAdminConfirmModal('approve', '${escapeHtml(p.id)}')">Approve</button>
              <button class="btn btn-danger btn-sm" onclick="openAdminConfirmModal('reject', '${escapeHtml(p.id)}')">Reject / Delete</button>
            </div>
          </td>
        </tr>
      `).join("");
    }

    const postSearch = (document.getElementById("adminPostSearch")?.value || "").trim().toLowerCase();
    const approvedPosts = posts.filter(p => p.approvalStatus === "approved").filter(p =>
        !postSearch || p.title.toLowerCase().includes(postSearch) || p.posterName.toLowerCase().includes(postSearch)
    );
    const postsBody = document.getElementById("adminPostsTableBody");
    if (postsBody) {
        postsBody.innerHTML = approvedPosts.length === 0
            ? `<tr><td colspan="7" style="text-align:center; color:var(--text-muted);">No approved posts match your filter.</td></tr>`
            : approvedPosts.map(p => `
        <tr>
          <td><span class="status-badge ${p.type === "found" ? "badge-found" : "badge-lost"}">${p.type}</span></td>
          <td><strong>${escapeHtml(p.title)}</strong></td>
          <td>${escapeHtml(p.posterName)}</td>
          <td>${escapeHtml(formatDateDisplay(p.date))}</td>
          <td>${escapeHtml(p.material)} &bull; ${escapeHtml(p.color)}</td>
          <td>${escapeHtml(p.whereFound)}</td>
          <td>
            <div class="admin-actions-cell">
              <button class="btn btn-gold btn-sm" onclick="openClaimArchiveModal('${escapeHtml(p.id)}')">Claim &amp; Archive</button>
              <button class="btn btn-outline-maroon btn-sm" onclick="openEditPostModal('${escapeHtml(p.id)}')">Modify</button>
              <button class="btn btn-danger btn-sm" onclick="openAdminConfirmModal('delete', '${escapeHtml(p.id)}')">Delete</button>
            </div>
          </td>
        </tr>
      `).join("");
    }

    const reportsBody = document.getElementById("adminReportsTableBody");
    if (reportsBody) {
        reportsBody.innerHTML = reports.length === 0
            ? `<tr><td colspan="5" style="text-align:center; color:var(--text-muted);">No user reports at this time.</td></tr>`
            : reports.map(r => `
        <tr>
          <td><strong>${escapeHtml(r.postTitle)}</strong></td>
          <td><span class="status-badge badge-pending">${escapeHtml(r.reason)}</span></td>
          <td>${escapeHtml(r.details)}</td>
          <td>${escapeHtml(r.reportedBy)}</td>
          <td>
            <div class="admin-actions-cell">
              <button class="btn btn-outline-maroon btn-sm" onclick="openAdminConfirmModal('dismiss', '${escapeHtml(r.id)}')">Dismiss</button>
              <button class="btn btn-danger btn-sm" onclick="openAdminConfirmModal('delete', '${escapeHtml(r.postId)}', '${escapeHtml(r.id)}')">Remove Post</button>
            </div>
          </td>
        </tr>
      `).join("");
    }

    const userSearch = (document.getElementById("adminUserSearch")?.value || "").trim().toLowerCase();
    const filteredUsers = users.filter(u =>
        !userSearch || u.name.toLowerCase().includes(userSearch) || u.email.toLowerCase().includes(userSearch)
    );
    const usersBody = document.getElementById("adminUsersTableBody");
    if (usersBody) {
        usersBody.innerHTML = filteredUsers.map(u => `
      <tr>
        <td><img class="pp-avatar" style="width:34px; height:34px;" src="${u.avatar || PRESET_AVATARS[0].url}" alt="${escapeHtml(u.name)}" /></td>
        <td><strong>${escapeHtml(u.name)}</strong></td>
        <td>${escapeHtml(u.email)}</td>
        <td>${escapeHtml(u.contact)}</td>
        <td><span class="status-badge ${u.role === "admin" ? "badge-admin" : "badge-user"}">${escapeHtml(u.role)}</span></td>
        <td>
          <div class="admin-actions-cell">
            <button class="btn btn-outline-maroon btn-sm" onclick="openEditUserModal('${escapeHtml(u.email)}')">Modify</button>
            <button class="btn btn-danger btn-sm" onclick="deleteUserByEmail('${escapeHtml(u.email)}')">Delete</button>
          </div>
        </td>
      </tr>
    `).join("");
    }
}

function approvePost(postId) {
    const post = posts.find(p => p.id === postId);
    if (!post) return;
    post.approvalStatus = "approved";
    addNotification("approval", "Post Approved", `"${post.title}" is now live on the feed.`);
    saveState();
    renderAdminDashboard();
    renderFeed();
    showToast("Post approved and published to feed.");
}

function deletePostById(postId) {
    const post = posts.find(p => p.id === postId);
    posts = posts.filter(p => p.id !== postId);
    reports = reports.filter(r => r.postId !== postId);
    saveState();
    renderAdminDashboard();
    renderFeed();
    showToast(post ? `Removed "${post.title}".` : "Post removed.");
}

function dismissReport(reportId) {
    reports = reports.filter(r => r.id !== reportId);
    saveState();
    renderAdminDashboard();
    showToast("Report dismissed.");
}

function deletePostAndReport(postId, reportId) {
    posts = posts.filter(p => p.id !== postId);
    reports = reports.filter(r => r.id !== reportId && r.postId !== postId);
    saveState();
    renderAdminDashboard();
    renderFeed();
    showToast("Flagged post deleted.");
}

function openAdminConfirmModal(action, targetId, secondaryId = null) {
    pendingAdminAction = action;
    pendingAdminTargetId = targetId;
    pendingAdminSecondaryId = secondaryId;

    const titleEl = document.getElementById("adminConfirmTitle");
    const msgEl = document.getElementById("adminConfirmMessage");
    const confirmBtn = document.getElementById("adminConfirmProceedBtn");

    confirmBtn.className = "btn";

    if (action === "approve") {
        const post = posts.find(p => p.id === targetId);
        titleEl.textContent = "Confirm Post Approval";
        msgEl.textContent = `Approve "${post ? post.title : "this post"}" and publish it to the public feed?`;
        confirmBtn.textContent = "Approve Post";
        confirmBtn.classList.add("btn-success");
    } else if (action === "reject") {
        const post = posts.find(p => p.id === targetId);
        titleEl.textContent = "Confirm Post Rejection";
        msgEl.textContent = `Reject and remove pending post "${post ? post.title : "this post"}"? This cannot be undone.`;
        confirmBtn.textContent = "Reject & Delete";
        confirmBtn.classList.add("btn-danger");
    } else if (action === "delete") {
        const post = posts.find(p => p.id === targetId);
        titleEl.textContent = "Confirm Post Deletion";
        msgEl.textContent = secondaryId
            ? `Remove flagged post "${post ? post.title : "this post"}" and resolve its report?`
            : `Permanently delete "${post ? post.title : "this post"}"?`;
        confirmBtn.textContent = "Delete Post";
        confirmBtn.classList.add("btn-danger");
    } else if (action === "dismiss") {
        const rep = reports.find(r => r.id === targetId);
        titleEl.textContent = "Confirm Report Dismissal";
        msgEl.textContent = `Dismiss the report on "${rep ? rep.postTitle : "this listing"}"?`;
        confirmBtn.textContent = "Dismiss Report";
        confirmBtn.classList.add("btn-outline-maroon");
    }

    document.getElementById("adminConfirmModal").classList.add("open");
}

function closeAdminConfirmModal() {
    const modal = document.getElementById("adminConfirmModal");
    if (modal) modal.classList.remove("open");
    pendingAdminAction = null;
    pendingAdminTargetId = null;
    pendingAdminSecondaryId = null;
}

function executePendingAdminAction() {
    const action = pendingAdminAction;
    const targetId = pendingAdminTargetId;
    const secondaryId = pendingAdminSecondaryId;

    closeAdminConfirmModal();

    if (!action || !targetId) return;

    if (action === "approve") {
        approvePost(targetId);
    } else if (action === "reject") {
        deletePostById(targetId);
    } else if (action === "delete") {
        if (secondaryId) {
            deletePostAndReport(targetId, secondaryId);
        } else {
            deletePostById(targetId);
        }
    } else if (action === "dismiss") {
        dismissReport(targetId);
    }
}


function openClaimArchiveModal(postId) {
    const post = posts.find(p => p.id === postId);
    if (!post) return;
    document.getElementById("claimPostId").value = postId;
    document.getElementById("claimOwnerName").value = "";
    document.getElementById("claimStatusSelect").value = "Claimed";
    document.getElementById("claimDateInput").value = new Date().toISOString().split("T")[0];
    document.getElementById("claimProofFile").value = "";
    uploadedClaimProofData = "";
    const prev = document.getElementById("claimProofPreview");
    prev.src = "";
    prev.style.display = "none";
    document.getElementById("claimArchiveModal").classList.add("open");
}

function closeClaimArchiveModal() {
    document.getElementById("claimArchiveModal").classList.remove("open");
}

function previewClaimProof(event) {
    const file = event.target.files[0];
    const img = document.getElementById("claimProofPreview");
    if (!file) {
        uploadedClaimProofData = "";
        img.style.display = "none";
        return;
    }
    const reader = new FileReader();
    reader.onload = e => {
        uploadedClaimProofData = e.target.result;
        img.src = uploadedClaimProofData;
        img.style.display = "block";
    };
    reader.readAsDataURL(file);
}

function handleConfirmClaimArchive(event) {
    event.preventDefault();
    const postId = document.getElementById("claimPostId").value;
    const post = posts.find(p => p.id === postId);
    if (!post) return;

    const ownerName = document.getElementById("claimOwnerName").value.trim();
    const status = document.getElementById("claimStatusSelect").value;
    const claimDate = document.getElementById("claimDateInput").value;

    archivedItems.unshift({
        id: "arch-" + Date.now(),
        type: post.type,
        itemTitle: post.title,
        status,
        foundBy: post.posterName,
        ownerName,
        claimDate,
        proofPhoto: uploadedClaimProofData || ""
    });

    posts = posts.filter(p => p.id !== postId);
    reports = reports.filter(r => r.postId !== postId);

    addNotification("claim", "Item Archived", `"${post.title}" (${status}) archived with owner ${ownerName}.`);
    saveState();
    closeClaimArchiveModal();
    renderAdminDashboard();
    renderFeed();
    renderArchivedPage();
    showToast("Item moved to Archived tab!");
}

function renderArchivedPage() {
    if (!isAdmin()) return;
    const tbody = document.getElementById("archivedTableBody");
    if (!tbody) return;

    if (archivedItems.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:var(--text-muted);">No archived items yet.</td></tr>`;
        return;
    }

    tbody.innerHTML = archivedItems.map(item => `
    <tr>
      <td><span class="status-badge ${item.type === "found" ? "badge-found" : "badge-lost"}">${escapeHtml(item.type)}</span></td>
      <td><strong>${escapeHtml(item.itemTitle)}</strong></td>
      <td><span class="status-badge ${item.status === "Claimed" ? "badge-found" : "badge-pending"}">${escapeHtml(item.status)}</span></td>
      <td>${escapeHtml(item.foundBy)}</td>
      <td>${escapeHtml(item.ownerName)}</td>
      <td>${escapeHtml(formatDateDisplay(item.claimDate))}</td>
      <td>
        <div class="admin-actions-cell" style="align-items:center;">
          ${item.proofPhoto ? `<img class="proof-thumb" src="${item.proofPhoto}" alt="Proof" onclick="viewProofPhoto('${item.proofPhoto}', '${escapeHtml(item.itemTitle)}')" />` : `<span style="font-size:0.76rem; color:var(--text-muted);">No proof yet</span>`}
          <label class="btn btn-outline-maroon btn-sm" style="cursor:pointer; margin:0;">
            Upload Proof
            <input type="file" accept="image/*" style="display:none;" onchange="handleArchiveRowProofUpload(event, '${escapeHtml(item.id)}')" />
          </label>
        </div>
      </td>
    </tr>
  `).join("");
}

function handleArchiveRowProofUpload(event, archiveId) {
    const file = event.target.files[0];
    if (!file) return;
    const item = archivedItems.find(a => a.id === archiveId);
    if (!item) return;

    const reader = new FileReader();
    reader.onload = e => {
        item.proofPhoto = e.target.result;
        saveState();
        renderArchivedPage();
        showToast(`Proof photo uploaded for "${item.itemTitle}".`);
    };
    reader.readAsDataURL(file);
}

function viewProofPhoto(src, title) {
    document.getElementById("proofViewerTitle").textContent = "Proof Photo — " + title;
    document.getElementById("proofViewerImg").src = src;
    document.getElementById("proofViewerModal").classList.add("open");
}

function closeProofViewerModal() {
    document.getElementById("proofViewerModal").classList.remove("open");
}

function openEditPostModal(postId) {
    const post = posts.find(p => p.id === postId);
    if (!post) return;
    document.getElementById("editPostId").value = post.id;
    document.getElementById("editPostType").value = post.type;
    document.getElementById("editPostDate").value = post.date;
    document.getElementById("editPostTitle").value = post.title;
    document.getElementById("editPostWhere").value = post.whereFound;
    document.getElementById("editPostMaterial").value = post.material;
    document.getElementById("editPostColor").value = post.color;
    document.getElementById("editPostMeetup").value = post.meetupSpot;
    document.getElementById("editPostDesc").value = post.description;
    document.getElementById("editPostModal").classList.add("open");
}

function closeEditPostModal() {
    document.getElementById("editPostModal").classList.remove("open");
}

function handleAdminSavePost(event) {
    event.preventDefault();
    const postId = document.getElementById("editPostId").value;
    const post = posts.find(p => p.id === postId);
    if (!post) return;

    post.type = document.getElementById("editPostType").value;
    post.date = document.getElementById("editPostDate").value;
    post.title = document.getElementById("editPostTitle").value.trim();
    post.whereFound = document.getElementById("editPostWhere").value.trim();
    post.material = document.getElementById("editPostMaterial").value;
    post.color = document.getElementById("editPostColor").value;
    post.meetupSpot = document.getElementById("editPostMeetup").value.trim();
    post.description = document.getElementById("editPostDesc").value.trim();

    saveState();
    closeEditPostModal();
    renderAdminDashboard();
    renderFeed();
    showToast("Post updated!");
}

function openEditUserModal(email) {
    const user = users.find(u => u.email === email);
    if (!user) return;
    document.getElementById("editUserOriginalEmail").value = user.email;
    document.getElementById("editUserName").value = user.name;
    document.getElementById("editUserEmail").value = user.email;
    document.getElementById("editUserContact").value = user.contact;
    document.getElementById("editUserRole").value = user.role;
    document.getElementById("editUserModal").classList.add("open");
}

function closeEditUserModal() {
    document.getElementById("editUserModal").classList.remove("open");
}

function handleAdminSaveUser(event) {
    event.preventDefault();
    const origEmail = document.getElementById("editUserOriginalEmail").value;
    const user = users.find(u => u.email === origEmail);
    if (!user) return;

    user.name = document.getElementById("editUserName").value.trim();
    user.email = document.getElementById("editUserEmail").value.trim().toLowerCase();
    user.contact = document.getElementById("editUserContact").value.trim();
    user.role = document.getElementById("editUserRole").value;

    if (currentUser && currentUser.email === origEmail) {
        currentUser = { ...user };
    }

    saveState();
    closeEditUserModal();
    updateAuthUI();
    renderAdminDashboard();
    showToast("User account updated!");
}

function deleteUserByEmail(email) {
    if (currentUser && currentUser.email === email) {
        showToast("Use 'Delete My Account Permanently' in User Settings to delete your active session.");
        return;
    }
    if (!confirm(`Delete user account (${email})?`)) return;
    users = users.filter(u => u.email !== email);
    saveState();
    renderAdminDashboard();
    showToast("User account deleted.");
}
function renderNotificationsPage() {
    const loggedInBox = document.getElementById("notificationsLoggedInView");
    const guestBox = document.getElementById("notificationsGuestView");
    const container = document.getElementById("notificationsContainer");

    if (!currentUser) {
        if (loggedInBox) loggedInBox.style.display = "none";
        if (guestBox) guestBox.style.display = "block";
        if (container) container.innerHTML = "";
        return;
    }

    if (loggedInBox) loggedInBox.style.display = "block";
    if (guestBox) guestBox.style.display = "none";
    if (!container) return;

    if (notifications.length === 0) {
        container.innerHTML = `<div style="text-align:center; color:var(--text-muted); padding:1rem;">No notifications yet.</div>`;
        return;
    }

    container.innerHTML = notifications.map(n => `
      <div class="notif-item ${n.read ? "" : "unread"}" style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.75rem; padding:0.75rem 0.9rem; border-bottom:1px solid var(--border-soft, #e5e7eb);">
        <div>
          <div style="font-weight:600; font-size:0.9rem;">${escapeHtml(n.title || "Notification")}</div>
          <div style="font-size:0.84rem; color:var(--text-muted); margin-top:0.15rem;">${escapeHtml(n.message || "")}</div>
          <div style="font-size:0.75rem; color:var(--text-muted); margin-top:0.25rem;">${escapeHtml(n.createdAt || "")}</div>
        </div>
        <div style="display:flex; gap:0.35rem; flex-shrink:0;">
          ${!n.read
            ? `<button class="btn btn-outline-maroon btn-sm" onclick="markNotificationRead('${escapeHtml(n.id)}')">Mark Read</button>`
            : `<span style="font-size:0.76rem; color:var(--text-muted); padding:0.2rem 0.4rem;">Read</span>`}
        </div>
      </div>
    `).join("");
}

function addNotification(type, title, message) {
    const nowStr = new Date().toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit"
    });

    notifications.unshift({
        id: "notif-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
        type: type || "info",
        title: title || "Update",
        message: message || "",
        createdAt: nowStr,
        read: false
    });

    updateBadges();
}

function updateBadges() {
    const pendingCount = posts.filter(p => p.approvalStatus === "pending").length;
    const unreadCount = currentUser ? notifications.filter(n => !n.read).length : 0;

    const adminBadge = document.getElementById("adminPendingBadge");
    const notifBadge = document.getElementById("notifUnreadCount");
    if (adminBadge) adminBadge.textContent = String(pendingCount);
    if (notifBadge) {
        notifBadge.textContent = String(unreadCount);
        notifBadge.style.display = unreadCount > 0 ? "" : "none";
    }

    const statPending = document.getElementById("adminStatPending");
    const statPosts = document.getElementById("adminStatPosts");
    const statReports = document.getElementById("adminStatReports");
    const statUsers = document.getElementById("adminStatUsers");

    if (statPending) statPending.textContent = String(pendingCount);
    if (statPosts) statPosts.textContent = String(posts.filter(p => p.approvalStatus === "approved").length);
    if (statReports) statReports.textContent = String(reports.length);
    if (statUsers) statUsers.textContent = String(users.length);
}



function markNotificationRead(id) {
    const n = notifications.find(item => item.id === id);
    if (n) n.read = true;
    saveState();
    updateBadges();
    renderNotificationsPage();
}

function markAllNotificationsRead() {
    notifications.forEach(n => { n.read = true; });
    saveState();
    updateBadges();
    renderNotificationsPage();
}

function clearNotifications() {
    notifications = [];
    saveState();
    updateBadges();
    renderNotificationsPage();
}
function refreshAllViews() {
    renderFeed();
    renderAuthSection();
    if (currentUser) {
        renderNotificationsPage();
    }
    if (isAdmin()) {
        renderAdminDashboard();
        renderArchivedPage();
    }
}

document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
        closeRightDrawer();
        closeContactModal();
        closeReportModal();
        closeClaimArchiveModal();
        closeEditPostModal();
        closeEditUserModal();
        closeProofViewerModal();
        closeAdminConfirmModal();
    }
});

document.addEventListener("DOMContentLoaded", () => {
    loadFromLocal();
    renderPresetAvatarSelectors();
    updateAuthUI();

    const savedPage = readLocal("pup_lf_current_page_v2", "home");
    const safePage = ((savedPage === "admin" || savedPage === "archived") && !isAdmin())
        ? "home"
        : savedPage;

    if (safePage && safePage !== "home") {
        navigateTo(safePage);
    } else {
        renderFeed();
    }

    syncStateWithServer();
});



let selectedLocationZones = [];

function getSelectedLocationZones() {
    const checkboxes = document.querySelectorAll('#postLocationDropdownMenu input[type="checkbox"]:checked');
    return Array.from(checkboxes).map(cb => cb.value);
}

function toggleLocationDropdown(forceState) {
    const menu = document.getElementById("postLocationDropdownMenu");
    if (!menu) return;
    if (typeof forceState === "boolean") {
        menu.classList.toggle("open", forceState);
    } else {
        menu.classList.toggle("open");
    }
}

function removeLocationZone(zoneName) {
    const checkboxes = document.querySelectorAll('#postLocationDropdownMenu input[type="checkbox"]');
    checkboxes.forEach(cb => {
        if (cb.value === zoneName) {
            cb.checked = false;
        }
    });
    handleLocationSelectionChange();
}

function updateLocationSummary() {
    const label = document.getElementById("postLocationDropdownLabel");
    if (!label) return;
    if (selectedLocationZones.length === 0) {
        label.textContent = "Select one or more campus locations";
    } else if (selectedLocationZones.length === 1) {
        label.textContent = selectedLocationZones[0];
    } else {
        label.textContent = `${selectedLocationZones.length} campus locations selected`;
    }
}
function renderLocationChips() {
    const chipsContainer = document.getElementById("postSelectedLocationsChips");
    if (!chipsContainer) return;
    if (selectedLocationZones.length === 0) {
        chipsContainer.innerHTML = "";
        return;
    }
    chipsContainer.innerHTML = selectedLocationZones.map(zone => `
        <span class="location-chip">
            <span>${zone}</span>
            <button type="button" onclick="removeLocationZone('${zone.replace(/'/g, "\\'")}')" aria-label="Remove ${zone}">&times;</button>
        </span>
    `).join("");
}

function handleLocationSelectionChange() {
    selectedLocationZones = getSelectedLocationZones();
    updateLocationSummary();
    renderLocationChips();
}

document.addEventListener("click", function (e) {
    const picker = document.getElementById("postLocationPicker");
    const menu = document.getElementById("postLocationDropdownMenu");
    if (picker && menu && !picker.contains(e.target)) {
        menu.classList.remove("open");
    }
});

let balikQrTags = [];
let qrCameraStream = null;
let qrCameraScanTimer = null;

function drawBalikQrMatrix(canvas, codeText) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const size = canvas.width;
    ctx.clearRect(0, 0, size, size);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, size, size);

    const gridCount = 21;
    const margin = 16;
    const cellSize = Math.floor((size - margin * 2) / gridCount);
    const offset = Math.floor((size - cellSize * gridCount) / 2);

    let hash = 2166136261;
    for (let i = 0; i < codeText.length; i++) {
        hash ^= codeText.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
    }

    const isFinderCell = (r, c) => {
        const inTopLeft = r < 7 && c < 7;
        const inTopRight = r < 7 && c >= gridCount - 7;
        const inBottomLeft = r >= gridCount - 7 && c < 7;
        if (!inTopLeft && !inTopRight && !inBottomLeft) return false;

        const lr = r >= gridCount - 7 ? r - (gridCount - 7) : r;
        const lc = c >= gridCount - 7 ? c - (gridCount - 7) : c;
        const onOuterBorder = lr === 0 || lr === 6 || lc === 0 || lc === 6;
        const inInnerCore = lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4;
        return onOuterBorder || inInnerCore;
    };

    ctx.fillStyle = "#3a0000";
    for (let r = 0; r < gridCount; r++) {
        for (let c = 0; c < gridCount; c++) {
            if (isFinderCell(r, c)) {
                ctx.fillRect(offset + c * cellSize, offset + r * cellSize, cellSize, cellSize);
            } else {
                const bitSeed = ((hash >>> ((r * gridCount + c) % 24)) ^ (r * 31 + c * 17)) & 1;
                if (bitSeed === 1) {
                    ctx.fillRect(offset + c * cellSize, offset + r * cellSize, cellSize, cellSize);
                }
            }
        }
    }
}

function renderBalikQrTagsList() {
    const container = document.getElementById("qrSavedTagsList");
    if (!container) return;

    if (!Array.isArray(balikQrTags) || balikQrTags.length === 0) {
        container.innerHTML = `<div style="font-size:0.84rem; color:var(--text-muted);">No QR tags generated yet. Name an item above to create your first printable sticker.</div>`;
        return;
    }

    container.innerHTML = balikQrTags.map(tag => `
        <div class="qr-tag-item">
            <div>
                <strong>${tag.tagId}</strong> — ${tag.itemName || "Unnamed Item"}
                ${tag.note ? `<div style="font-size:0.78rem; color:var(--text-muted);">Note: ${tag.note}</div>` : ""}
            </div>
            <button type="button" class="btn btn-outline-maroon btn-sm" onclick="selectBalikQrTag('${tag.tagId.replace(/'/g, "\\'")}')">Preview / Lookup</button>
        </div>
    `).join("");
}

function selectBalikQrTag(tagId) {
    const match = balikQrTags.find(t => t.tagId === tagId);
    if (!match) return;

    const manualInput = document.getElementById("qrManualCodeInput");
    if (manualInput) manualInput.value = match.tagId;

    const caption = document.getElementById("qrStickerCaption");
    if (caption) caption.textContent = `${match.tagId} • ${match.itemName}`;

    drawBalikQrMatrix(document.getElementById("qrStickerCanvas"), match.tagId);
    lookupManualQrCode();
}


async function generateBalikQrTag() {
    if (!isUserLoggedIn()) {
        if (typeof showToast === "function") {
            showToast("Please sign in first to generate a QR tag.");
        }
        if (typeof navigateTo === "function") {
            navigateTo("auth");
        }
        return;
    }
    const itemInput = document.getElementById("qrItemLabel");
    const noteInput = document.getElementById("qrOwnerInfo");
    const itemName = itemInput ? itemInput.value.trim() : "";
    const returnNote = noteInput ? noteInput.value.trim() : "";

    if (!itemName) {
        if (typeof showToast === "function") {
            showToast("Please enter an item name to tag.");
        }
        return;
    }

    const activeUser = typeof currentUser !== "undefined" && currentUser ? currentUser : null;
    const ownerName = activeUser ? (activeUser.name || activeUser.fullName || "Registered Iskolar") : "Registered Iskolar";
    const ownerEmail = activeUser ? (activeUser.email || "") : "";
    const ownerContact = activeUser && activeUser.contact ? ` (${activeUser.contact})` : "";

    const tagId = `BALIK-QR-${Date.now().toString(36).toUpperCase()}`;
    const payload = {
        tagId,
        itemName,
        note: returnNote,
        ownerEmail,
        ownerName: `${ownerName}${ownerContact}`
    };

    try {
        const res = await fetch("/Portal/RegisterQrTag", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (res.ok && data.tag) {
            balikQrTags = [data.tag, ...balikQrTags.filter(t => t.tagId !== data.tag.tagId)];
        } else {
            balikQrTags = [payload, ...balikQrTags];
        }
    } catch {
        balikQrTags = [payload, ...balikQrTags];
    }

    const previewBox = document.getElementById("qrStickerPreview");
    if (previewBox) previewBox.style.display = "block";

    drawBalikQrMatrix(document.getElementById("qrStickerCanvas"), tagId);
    const caption = document.getElementById("qrStickerCaption");
    if (caption) caption.textContent = `${tagId} • ${itemName}`;

    const manualInput = document.getElementById("qrManualCodeInput");
    if (manualInput) manualInput.value = tagId;

    if (itemInput) itemInput.value = "";
    if (noteInput) noteInput.value = "";

    renderBalikQrTagsList();
    if (typeof saveState === "function") saveState();
    if (typeof showToast === "function") showToast(`Generated QR tag ${tagId}`);
}

function downloadBalikQrSticker() {
    const canvas = document.getElementById("qrStickerCanvas");
    const caption = document.getElementById("qrStickerCaption")?.textContent || "balik-qr-tag";
    if (!canvas) return;

    const link = document.createElement("a");
    link.download = `${caption.replace(/[^a-z0-9-_]+/gi, "_").toLowerCase()}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
}

function renderQrLookupResult(htmlContent) {
    const box = document.getElementById("qrScannedOwnerResult");
    if (box) {
        box.style.display = "block";
        box.innerHTML = htmlContent;
    }
}


async function lookupManualQrCode() {
    const input = document.getElementById("qrManualCodeInput");
    const rawValue = input ? input.value.trim() : "";
    if (!rawValue) {
        renderQrLookupResult("Please enter or scan a QR Tag ID.");
        return;
    }

    const tagIdMatch = rawValue.match(/BALIK-QR-[A-Z0-9]+/i);
    const tagId = tagIdMatch ? tagIdMatch[0].toUpperCase() : rawValue;

    try {
        const res = await fetch(`/Portal/LookupQrTag?tagId=${encodeURIComponent(tagId)}`);
        const data = await res.json();
        if (res.ok && data.tag) {
            renderQrLookupResult(`
                <div><strong>Tag ID:</strong> ${data.tag.tagId}</div>
                <div><strong>Item:</strong> ${data.tag.itemName || "N/A"}</div>
                <div><strong>Owner Info:</strong> ${data.tag.ownerName || data.tag.note || "N/A"}</div>
                ${data.tag.ownerEmail ? `<div><strong>Email:</strong> ${data.tag.ownerEmail}</div>` : ""}
            `);
            return;
        }
    } catch {
        // Fall through to message below
    }

    renderQrLookupResult(`No registered server record found for <strong>${tagId}</strong>. Verify the Tag ID or enter it manually.`);
}

async function handleQrImageUpload(event) {
    const file = event.target?.files?.[0];
    if (!file) return;

    if ("BarcodeDetector" in window) {
        try {
            const bitmap = await createImageBitmap(file);
            const detector = new BarcodeDetector({ formats: ["qr_code"] });
            const barcodes = await detector.detect(bitmap);
            if (barcodes && barcodes.length > 0 && barcodes[0].rawValue) {
                const manualInput = document.getElementById("qrManualCodeInput");
                if (manualInput) manualInput.value = barcodes[0].rawValue;
                await lookupManualQrCode();
                return;
            }
        } catch {
            // Fall through to manual entry prompt
        }
    }

    renderQrLookupResult("Could not automatically decode the uploaded image in this browser. Please type or paste the QR Tag ID in the manual entry box above.");
}

function stopQrCameraScanner() {
    if (qrCameraScanTimer) {
        clearInterval(qrCameraScanTimer);
        qrCameraScanTimer = null;
    }
    if (qrCameraStream) {
        qrCameraStream.getTracks().forEach(track => track.stop());
        qrCameraStream = null;
    }
    const video = document.getElementById("qrCameraVideo");
    if (video) {
        video.style.display = "none";
        video.srcObject = null;
    }
}

async function toggleQrCameraScanner() {
    const video = document.getElementById("qrCameraVideo");
    if (!video) return;

    if (qrCameraStream) {
        stopQrCameraScanner();
        renderQrLookupResult("Camera scanner stopped.");
        return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        renderQrLookupResult("Camera access is not supported in this browser. Use QR image upload or manual QR code entry.");
        return;
    }

    try {
        qrCameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
        video.srcObject = qrCameraStream;
        video.style.display = "block";
        await video.play();

        if ("BarcodeDetector" in window) {
            const detector = new BarcodeDetector({ formats: ["qr_code"] });
            qrCameraScanTimer = setInterval(async () => {
                if (video.readyState === video.HAVE_ENOUGH_DATA) {
                    try {
                        const codes = await detector.detect(video);
                        if (codes && codes.length > 0 && codes[0].rawValue) {
                            const manualInput = document.getElementById("qrManualCodeInput");
                            if (manualInput) manualInput.value = codes[0].rawValue;
                            stopQrCameraScanner();
                            await lookupManualQrCode();
                        }
                    } catch {
                        // Ignore frame errors while scanning
                    }
                }
            }, 500);
        } else {
            renderQrLookupResult("Camera active. Automatic QR decoding is not supported in this browser—enter the QR Tag ID manually above.");
        }
    } catch {
        renderQrLookupResult("Unable to access camera. Please allow camera permission or use manual QR code entry.");
    }
}
function isUserLoggedIn() {
    if (typeof currentUser !== "undefined" && currentUser) {
        return true;
    }
    return false;
}

function switchQrTab(tab) {
    if (tab === "generate" && !isUserLoggedIn()) {
        if (typeof showToast === "function") {
            showToast("Please sign in first to generate a QR tag.");
        }
        const scanTab = document.getElementById("tabQrScan");
        const genTab = document.getElementById("tabQrGenerate");
        const scanPanel = document.getElementById("qrScanPanel");
        const genPanel = document.getElementById("qrGeneratePanel");

        if (scanTab) scanTab.classList.add("active");
        if (genTab) genTab.classList.remove("active");
        if (scanPanel) scanPanel.style.display = "block";
        if (genPanel) genPanel.style.display = "none";

        if (typeof navigateTo === "function") {
            navigateTo("auth");
        }
        return;
    }

    const isScan = tab === "scan";
    const scanTab = document.getElementById("tabQrScan");
    const genTab = document.getElementById("tabQrGenerate");
    const scanPanel = document.getElementById("qrScanPanel");
    const genPanel = document.getElementById("qrGeneratePanel");

    if (scanTab) scanTab.classList.toggle("active", isScan);
    if (genTab) genTab.classList.toggle("active", !isScan);
    if (scanPanel) scanPanel.style.display = isScan ? "block" : "none";
    if (genPanel) genPanel.style.display = isScan ? "none" : "block";

    if (!isScan) {
        stopQrCameraScanner();
        renderBalikQrTagsList();
    }
}

function switchQrScanMethod(method) {
    const cameraBox = document.getElementById("qrCameraMethodBox");
    const pasteBox = document.getElementById("qrPasteMethodBox");

    if (method === "camera") {
        if (cameraBox) cameraBox.style.display = "block";
        if (pasteBox) pasteBox.style.display = "none";
        if (!qrCameraStream) toggleQrCameraScanner();
    } else {
        stopQrCameraScanner();
        if (cameraBox) cameraBox.style.display = "none";
        if (pasteBox) pasteBox.style.display = "grid";
    }
}