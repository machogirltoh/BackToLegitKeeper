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
    MEETUPS: "pup_lf_meetups_v2",
    CURRENT_PAGE: "pup_lf_current_page_v2"
};

const INITIAL_USERS = [
    {
        name: "Campus Admin",
        email: "admin@pup.edu.ph",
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
            { author: "Joaquin Mendoza", authorEmail: "jmendoza.pup@example.com", text: "Saw someone carrying a similar tumbler near the 3rd floor earlier.", createdAt: "Apr 8, 4:15 PM" }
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
        read: false,
        recipientEmails: ["csantos.pup@example.com", "jmendoza.pup@example.com"],
        targetRole: "",
        actorEmail: "admin@pup.edu.ph",
        postId: ""
    },
    {
        id: "notif-2",
        type: "report",
        title: "Listing Flagged for Review",
        message: "Asking: Black Foldable Umbrella & Pouch received a user report.",
        createdAt: "Apr 7, 2026",
        read: false,
        recipientEmail: "",
        recipientEmails: [],
        targetRole: "admin",
        actorEmail: "csantos.pup@example.com",
        postId: "post-102"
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
const openCommentPostIds = new Set();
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

let pendingSavesCount = 0;
let stateVersion = 0;

async function syncStateWithServer() {
    if (pendingSavesCount > 0) return;
    const versionAtStart = stateVersion;

    try {
        const res = await fetch("/Portal/GetState", { cache: "no-store" });
        if (!res.ok) return;
        const payload = await res.json();

        if (pendingSavesCount > 0 || stateVersion !== versionAtStart) return;

        if (payload && payload.hasSavedState && payload.state) {
            const s = payload.state;
            users = Array.isArray(s.users) && s.users.length ? s.users : [...INITIAL_USERS];
            posts = Array.isArray(s.posts) ? s.posts : [...INITIAL_POSTS];
            archivedItems = Array.isArray(s.archived) ? s.archived : [...INITIAL_ARCHIVED];
            reports = Array.isArray(s.reports) ? s.reports : [...INITIAL_REPORTS];
            notifications = Array.isArray(s.notifications) ? s.notifications : [...INITIAL_NOTIFS];
            meetups = Array.isArray(s.meetups) ? s.meetups : [];
            balikQrTags = Array.isArray(s.qrTags) ? s.qrTags : [];
            const localUser = readLocal(STORAGE_KEYS.USER, null);
            currentUser = localUser && localUser.email
                ? users.find(u => u.email.toLowerCase() === localUser.email.toLowerCase()) || null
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
    }
}

setInterval(() => {
    const active = document.activeElement;
    const isTyping = active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA" || active.tagName === "SELECT");
    if (!isTyping && pendingSavesCount === 0) {
        syncStateWithServer();
    }
}, 5000);

function getCsrfToken() {
    return document.querySelector('meta[name="csrf-token"]')?.content || "";
}

let saveQueue = Promise.resolve();

function saveState() {
    stateVersion++;
    writeLocal(STORAGE_KEYS.USERS, users);
    writeLocal(STORAGE_KEYS.POSTS, posts);
    writeLocal(STORAGE_KEYS.ARCHIVED, archivedItems);
    writeLocal(STORAGE_KEYS.REPORTS, reports);
    writeLocal(STORAGE_KEYS.NOTIFS, notifications);
    writeLocal(STORAGE_KEYS.MEETUPS, meetups);
    writeLocal(STORAGE_KEYS.USER, currentUser);

    const snapshot = JSON.stringify({
        users,
        posts,
        archived: archivedItems,
        reports,
        meetups,
        notifications,
        qrTags: balikQrTags,
        currentUserEmail: currentUser ? currentUser.email : null
    });

    pendingSavesCount++;
    saveQueue = saveQueue.then(async () => {
        try {
            const res = await fetch("/Portal/SaveState", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "RequestVerificationToken": getCsrfToken()
                },
                body: snapshot
            });
            if (!res.ok) {
                console.error("SaveState failed:", res.status, res.statusText);
                showToast("Could not save changes to server. Please refresh (Ctrl+Shift+R) and try again.");
            }
        } catch (err) {
            console.error("SaveState network error:", err);
            showToast("Network error while saving changes to server.");
        } finally {
            pendingSavesCount--;
        }
    });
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

    const target = document.getElementById("page-" + pageName);
    if (!target) {
        pageName = "home";
    }

    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    const resolvedTarget = document.getElementById("page-" + pageName);
    if (resolvedTarget) resolvedTarget.classList.add("active");

    document.querySelectorAll(".nav-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.page === pageName);
    });

    try {
        localStorage.setItem(STORAGE_KEYS.CURRENT_PAGE, pageName);
        if (window.location.hash !== "#" + pageName) {
            history.replaceState(null, "", "#" + pageName);
        }
    } catch {
    }

    if (pageName === "feed") renderFeed();
    if (pageName === "post") updatePostFormUserContext();
    if (pageName === "auth") renderAuthSection();
    if (pageName === "admin") renderAdminDashboard();
    if (pageName === "archived") renderArchivedPage();
    if (pageName === "notifications") renderNotificationsPage();
    if (pageName === "qr") renderBalikQrTagsList();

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
    const homeAuthBtn = document.getElementById("homeAuthBtn");

    if (currentUser) {
        if (drawerAuthBtn) drawerAuthBtn.style.display = "none";
        if (homeAuthBtn) homeAuthBtn.style.display = "none";
        navAuthBtn.style.display = "inline-flex";
        navAuthLabel.textContent = "My Profile";
        navAuthBtn.classList.add("has-user");
        navUserAvatar.src = currentUser.avatar || PRESET_AVATARS[0].url;
        navUserAvatar.style.display = "inline-block";

        if (feedPP) {
            feedPP.src = currentUser.avatar || PRESET_AVATARS[0].url;
        }
    } else {
        if (drawerAuthBtn) drawerAuthBtn.style.display = "flex";
        if (homeAuthBtn) homeAuthBtn.style.display = "inline-flex";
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
    const password = document.getElementById("loginPassword").value;
    const adminCode = document.getElementById("loginAdminCode").value.trim();

    if (selectedRole === "admin" && adminCode !== ADMIN_PASSCODE) {
        showToast("Invalid Admin Passcode.");
        return;
    }

    const matched = users.find(u => u.email.toLowerCase() === email && u.password === password);
    if (!matched) {
        showToast("Invalid email or password.");
        return;
    }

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
    const contact = document.getElementById("regContact").value.trim();
    const password = document.getElementById("regPassword").value;
    const agreed = document.getElementById("agreeTerms").checked;

    if (!agreed) {
        showToast("Please agree to the Terms and Conditions first.");
        return;
    }
    if (!contact || contact.length < 3) {
        showToast("Please enter your phone number or Messenger name/link.");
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
    const settingsAdminShortcut = document.getElementById("settingsAdminShortcut");
    if (settingsAdminShortcut) {
        settingsAdminShortcut.style.display = isAdmin() ? "inline-flex" : "none";
    }
    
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

    const userQr = typeof getUserPersonalQrTag === "function" ? getUserPersonalQrTag() : null;
    if (userQr) {
        userQr.ownerName = `${newName} (${newContact})`;
        fetch("/Portal/RegisterQrTag", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "RequestVerificationToken": getCsrfToken()
            },
            body: JSON.stringify(userQr)
        }).catch(() => {});
        if (typeof renderBalikQrTagsList === "function") renderBalikQrTagsList();
    }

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
    const targetEmail = currentUser.email.trim().toLowerCase();

    openDeleteModal("Are you sure you want to permanently delete your account? This cannot be undone.", () => {
        const deletedPostIds = new Set(
            posts.filter(p => (p.posterEmail || "").trim().toLowerCase() === targetEmail).map(p => p.id)
        );

        users = users.filter(u => (u.email || "").trim().toLowerCase() !== targetEmail);
        posts = posts.filter(p => !deletedPostIds.has(p.id));
        reports = reports.filter(r => !deletedPostIds.has(r.postId));
        meetups = meetups.filter(m =>
            !deletedPostIds.has(m.postId) &&
            (m.senderEmail || "").trim().toLowerCase() !== targetEmail
        );
        balikQrTags = balikQrTags.filter(t => (t.ownerEmail || "").trim().toLowerCase() !== targetEmail);
        currentUser = null;

        saveState();
        updateAuthUI();
        renderAuthSection();
        showToast("Your account has been permanently deleted.");
        navigateTo("home");
    });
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
            "Optional if posting anonymously (e.g., 0917-000-0000 or iskolar@pup.edu.ph)";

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
            "e.g., 0917-000-0000 or iskolar@pup.edu.ph";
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

    if (/^[A-Za-z0-9\s._\-@:\/]+$/.test(trimmed) && trimmed.length >= 3) {
        return true;
    }

    return false;
}





    async function handleCreatePost(event) {
    event.preventDefault();

    const title = document.getElementById("postTitle").value.trim();
    const date = document.getElementById("postDate").value;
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
                headers: {
                    "Content-Type": "application/json",
                    "RequestVerificationToken": getCsrfToken()
                },
                body: JSON.stringify(newPost)
            });
            const result = await res.json();
            if (!res.ok || !result.ok) {
                showToast(result.message || "Post validation failed.");
                return;
            }
        } catch {
        }


    posts.unshift(newPost);
    addNotification("approval", "New Post Pending Approval", `"${title}" was submitted for admin approval.`, {
        targetRole: "admin",
        actorEmail: realEmail,
        postId: newPost.id
    });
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
        const commentsHtml = (post.comments || []).map(c => `
      <div class="comment-item">
        <strong>${escapeHtml(c.author)}</strong> <span style="color:var(--text-muted); font-size:0.75rem;">&bull; ${escapeHtml(c.createdAt)}</span>
        <div>${escapeHtml(c.text)}</div>
      </div>
    `).join("");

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

         ${post.photo ? `
         <div class="item-photo-wrap" onclick="openFeedPhotoModal('${escapeHtml(post.id)}')" title="Click to view full photo">
           <img class="item-photo ${post.type === "found" ? "item-photo-blurred" : ""}" src="${post.photo}" alt="${escapeHtml(post.title)}" />
           <span class="item-photo-hint">${post.type === "found" ? "Partially blurred • Click to view full photo" : "Click to view full photo"}</span>
         </div>` : ""}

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

        <div class="comments-section ${openCommentPostIds.has(post.id) ? "open" : ""}" id="comments-${escapeHtml(post.id)}">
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
    if (!sec) return;
    const willOpen = !sec.classList.contains("open");
    sec.classList.toggle("open", willOpen);
    if (willOpen) {
        openCommentPostIds.add(postId);
    } else {
        openCommentPostIds.delete(postId);
    }
}

function handleAddComment(event, postId) {
    event.preventDefault();
    const input = document.getElementById("comment-input-" + postId);
    const text = input.value.trim();
    if (!text) return;

    const post = posts.find(p => p.id === postId);
    if (!post) return;

    const author = currentUser ? currentUser.name : "Iskolar Visitor";
    const authorEmail = currentUser ? currentUser.email : "";
    const createdAt = new Date().toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });

    post.comments = post.comments || [];
    post.comments.push({ author, authorEmail, text, createdAt });
    input.value = "";

    const associatedEmails = [
        post.posterEmail,
        ...post.comments.map(c => c.authorEmail)
    ].filter(Boolean);

    addNotification(
        "comment",
        "New Comment on Listing",
        `${author} commented on "${post.title}": "${text}"`,
        {
            recipientEmails: associatedEmails,
            actorEmail: authorEmail,
            postId: post.id
        }
    );

    openCommentPostIds.add(postId);
    saveState();
    renderFeed();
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
        senderEmail: currentUser ? currentUser.email : "",
        senderAvatar: currentUser ? (currentUser.avatar || PRESET_AVATARS[0].url) : ANONYMOUS_AVATAR,
        senderContact: document.getElementById("senderContact").value.trim(),
        meetupPlace: document.getElementById("meetupPlace").value.trim(),
        meetupDateTime: document.getElementById("meetupDateTime").value,
        message: document.getElementById("meetupMessage").value.trim(),
        sentAt: new Date().toLocaleString()
    };

    meetups.push(req);
    addNotification("meetup", "Meetup Request Received", `${req.senderName} requested a meetup at your post "${req.postTitle}".`, {
        recipientEmail: activeContactPost.posterEmail || "",
        actorEmail: currentUser ? currentUser.email : "",
        postId: activeContactPost.id,
        meetupId: req.id
    });
    saveState();
    document.getElementById("meetupForm").reset();
    closeContactModal();
    showToast("Meetup request recorded and notification sent!");
}

function openReportModal(postId) {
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

    addNotification("report", "Listing Reported", `"${post ? post.title : postId}" flagged for ${reason} by ${reportedBy}.`, {
        targetRole: "admin",
        actorEmail: currentUser ? currentUser.email : "",
        postId: post ? post.id : postId
    });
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
    addNotification("approval", "Post Approved", `"${post.title}" is now live on the feed.`, {
        recipientEmail: post.posterEmail || "",
        actorEmail: currentUser ? currentUser.email : "",
        postId: post.id
    });
    saveState();
    renderAdminDashboard();
    renderFeed();
    showToast("Post approved and published to feed.");
}

function deletePostById(postId) {
    const post = posts.find(p => p.id === postId);
    posts = posts.filter(p => p.id !== postId);
    reports = reports.filter(r => r.postId !== postId);
    meetups = meetups.filter(m => m.postId !== postId);
    notifications = notifications.filter(n => n.postId !== postId);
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
    meetups = meetups.filter(m => m.postId !== postId);
    notifications = notifications.filter(n => n.postId !== postId);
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

    const matchedOwner = users.find(u => (u.name || "").trim().toLowerCase() === ownerName.toLowerCase());
    addNotification("claim", "Item Archived", `"${post.title}" (${status}) archived with owner ${ownerName}.`, {
        recipientEmails: [post.posterEmail, matchedOwner ? matchedOwner.email : ""].filter(Boolean),
        actorEmail: currentUser ? currentUser.email : ""
    });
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
    const img = document.getElementById("proofViewerImg");
    img.classList.remove("item-photo-blurred");
    img.src = src;
    document.getElementById("proofViewerModal").classList.add("open");
}

function openFeedPhotoModal(postId) {
    const post = posts.find(p => p.id === postId);
    if (!post || !post.photo) return;
    document.getElementById("proofViewerTitle").textContent = post.title || "Item Photo";
    const img = document.getElementById("proofViewerImg");
    img.classList.toggle("item-photo-blurred", post.type === "found");
    img.src = post.photo;
    img.alt = post.title || "Item photo";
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
    const targetEmail = (email || "").trim().toLowerCase();
    if (currentUser && (currentUser.email || "").trim().toLowerCase() === targetEmail) {
        showToast("Use 'Delete My Account Permanently' in User Settings to delete your active session.");
        return;
    }

    openDeleteModal(`Delete user account (${email}) and all of their posts, meetups, and QR tag?`, () => {
        const deletedPostIds = new Set(
            posts.filter(p => (p.posterEmail || "").trim().toLowerCase() === targetEmail).map(p => p.id)
        );

        users = users.filter(u => (u.email || "").trim().toLowerCase() !== targetEmail);
        posts = posts.filter(p => !deletedPostIds.has(p.id));
        reports = reports.filter(r => !deletedPostIds.has(r.postId));
        meetups = meetups.filter(m =>
            !deletedPostIds.has(m.postId) &&
            (m.senderEmail || "").trim().toLowerCase() !== targetEmail
        );
        balikQrTags = balikQrTags.filter(t => (t.ownerEmail || "").trim().toLowerCase() !== targetEmail);

        saveState();
        renderAdminDashboard();
        renderFeed();
        showToast("User account deleted.");
    });
}
function getNotificationsForCurrentUser() {
    if (!currentUser || !currentUser.email) return [];
    const myEmail = currentUser.email.trim().toLowerCase();

    return notifications.filter(n => {
        const actor = (n.actorEmail || "").trim().toLowerCase();
        if (actor && actor === myEmail) return false;

        const singleRecipient = (n.recipientEmail || "").trim().toLowerCase();
        const multiRecipients = Array.isArray(n.recipientEmails)
            ? n.recipientEmails.map(e => (e || "").trim().toLowerCase())
            : [];

        const matchesEmail = singleRecipient === myEmail || multiRecipients.includes(myEmail);
        const matchesRole = n.targetRole === "admin" && isAdmin();

        return matchesEmail || matchesRole;
    });
}

function openNotificationTarget(notifId) {
    const n = notifications.find(item => item.id === notifId);
    if (!n) return;

    n.read = true;
    saveState();
    updateBadges();

    if (n.type === "meetup" && n.meetupId) {
        renderNotificationsPage();
        openMeetupDetailsModal(n.meetupId, n.postId);
        return;
    }

    if (!n.postId) {
        renderNotificationsPage();
        return;
    }

    const post = posts.find(p => p.id === n.postId && p.approvalStatus === "approved");
    if (!post) {
        renderNotificationsPage();
        showToast("This post is no longer available on the feed.");
        return;
    }

    if (n.type === "comment") {
        openCommentPostIds.add(post.id);
    }

    navigateTo("feed");

    setTimeout(() => {
        const postEl = document.getElementById("post-" + post.id);
        if (postEl) {
            postEl.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        if (n.type === "comment") {
            const sec = document.getElementById("comments-" + post.id);
            if (sec) sec.classList.add("open");
        }
    }, 60);
}

function openMeetupDetailsModal(meetupId, fallbackPostId) {
    const req = meetups.find(m => m.id === meetupId);
    const modal = document.getElementById("meetupDetailsModal");
    const body = document.getElementById("meetupDetailsBody");
    const viewPostBtn = document.getElementById("meetupDetailsViewPostBtn");
    if (!modal || !body) return;

    if (!req) {
        showToast("Meetup request details could not be found.");
        return;
    }

    const senderProfile = req.senderEmail
        ? users.find(u => (u.email || "").trim().toLowerCase() === req.senderEmail.trim().toLowerCase())
        : null;
    const avatarUrl = (senderProfile && senderProfile.avatar) || req.senderAvatar || ANONYMOUS_AVATAR;
    const displayName = (senderProfile && senderProfile.name) || req.senderName || "Iskolar Visitor";
    const displayEmail = (senderProfile && senderProfile.email) || req.senderEmail || "";
    const displayContact = req.senderContact || (senderProfile && senderProfile.contact) || "Not provided";

    let formattedDateTime = req.meetupDateTime || "Not specified";
    if (req.meetupDateTime) {
        const parsed = new Date(req.meetupDateTime);
        if (!Number.isNaN(parsed.getTime())) {
            formattedDateTime = parsed.toLocaleString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
                hour: "numeric",
                minute: "2-digit"
            });
        }
    }

    body.innerHTML = `
      <div style="display:flex; align-items:center; gap:0.75rem; padding:0.75rem; background:var(--bg-subtle); border-radius:var(--radius-sm); margin-bottom:0.9rem;">
        <img class="pp-avatar" src="${avatarUrl}" alt="${escapeHtml(displayName)}" />
        <div>
          <div style="font-weight:700; font-size:0.95rem;">${escapeHtml(displayName)}</div>
          ${displayEmail ? `<div style="font-size:0.8rem; color:var(--text-muted);">${escapeHtml(displayEmail)}</div>` : ""}
          <div style="font-size:0.84rem; margin-top:0.2rem;"><strong>Contact:</strong> ${escapeHtml(displayContact)}</div>
        </div>
      </div>
      <div style="display:grid; gap:0.55rem; font-size:0.88rem;">
        <div><strong>Post:</strong> ${escapeHtml(req.postTitle || "Lost/Found Listing")}</div>
        <div><strong>Meetup Spot:</strong> ${escapeHtml(req.meetupPlace || "Not specified")}</div>
        <div><strong>Proposed Date &amp; Time:</strong> ${escapeHtml(formattedDateTime)}</div>
        <div style="background:var(--bg-subtle); padding:0.65rem 0.75rem; border-radius:var(--radius-sm);">
          <div style="font-weight:600; margin-bottom:0.2rem;">Message / Verification Note</div>
          <div>${escapeHtml(req.message || "No message provided.")}</div>
        </div>
        ${req.sentAt ? `<div style="font-size:0.76rem; color:var(--text-muted);">Sent: ${escapeHtml(req.sentAt)}</div>` : ""}
      </div>
    `;

    const targetPostId = req.postId || fallbackPostId || "";
    const targetPost = targetPostId ? posts.find(p => p.id === targetPostId && p.approvalStatus === "approved") : null;
    if (viewPostBtn) {
        viewPostBtn.style.display = targetPost ? "" : "none";
        viewPostBtn.onclick = () => {
            closeMeetupDetailsModal();
            navigateTo("feed");
            setTimeout(() => {
                const postEl = document.getElementById("post-" + targetPost.id);
                if (postEl) postEl.scrollIntoView({ behavior: "smooth", block: "center" });
            }, 60);
        };
    }

    modal.classList.add("open");
}

function closeMeetupDetailsModal() {
    const modal = document.getElementById("meetupDetailsModal");
    if (modal) modal.classList.remove("open");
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

    const userNotifs = getNotificationsForCurrentUser();
    if (userNotifs.length === 0) {
        container.innerHTML = `<div style="text-align:center; color:var(--text-muted); padding:1rem;">No notifications yet.</div>`;
        return;
    }

    container.innerHTML = userNotifs.map(n => {
        const isMeetup = n.type === "meetup" && Boolean(n.meetupId);
        const hasTarget = isMeetup || Boolean(n.postId);
        const actionHint = isMeetup ? "Click to view meetup details" : "Click to view post";
        return `
      <div class="notif-item ${n.read ? "" : "unread"}"
           ${hasTarget ? `onclick="openNotificationTarget('${escapeHtml(n.id)}')"` : ""}
           style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.75rem; padding:0.75rem 0.9rem; border-bottom:1px solid var(--border-soft, #e5e7eb); ${hasTarget ? "cursor:pointer;" : ""}">
        <div>
          <div style="font-weight:600; font-size:0.9rem;">${escapeHtml(n.title || "Notification")}</div>
          <div style="font-size:0.84rem; color:var(--text-muted); margin-top:0.15rem;">${escapeHtml(n.message || "")}</div>
          <div style="font-size:0.75rem; color:var(--text-muted); margin-top:0.25rem;">
            ${escapeHtml(n.createdAt || "")}${hasTarget ? ` &bull; <span style="color:var(--maroon, #660000); font-weight:600;">${actionHint}</span>` : ""}
          </div>
        </div>
        <div style="display:flex; gap:0.35rem; flex-shrink:0;" onclick="event.stopPropagation()">
          ${!n.read
            ? `<button class="btn btn-outline-maroon btn-sm" onclick="markNotificationRead('${escapeHtml(n.id)}')">Mark Read</button>`
            : `<span style="font-size:0.76rem; color:var(--text-muted); padding:0.2rem 0.4rem;">Read</span>`}
        </div>
      </div>
    `;
    }).join("");
}

function addNotification(type, title, message, options = {}) {
    const actorEmail = (options.actorEmail || "").trim().toLowerCase();
    const recipientEmail = (options.recipientEmail || "").trim().toLowerCase();
    const recipientEmails = Array.isArray(options.recipientEmails)
        ? [...new Set(options.recipientEmails.map(e => (e || "").trim().toLowerCase()).filter(e => e && e !== actorEmail))]
        : [];
    const targetRole = options.targetRole || "";
    const postId = options.postId || "";
    const meetupId = options.meetupId || "";

    const hasRecipient = (recipientEmail && recipientEmail !== actorEmail) || recipientEmails.length > 0 || Boolean(targetRole);
    if (!hasRecipient) return;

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
        read: false,
        recipientEmail: recipientEmail === actorEmail ? "" : recipientEmail,
        recipientEmails,
        targetRole,
        actorEmail,
        postId,
        meetupId
    });

    updateBadges();
}

function updateBadges() {
    const pendingCount = posts.filter(p => p.approvalStatus === "pending").length;
    const unreadCount = currentUser ? getNotificationsForCurrentUser().filter(n => !n.read).length : 0;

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
    const userNotifIds = new Set(getNotificationsForCurrentUser().map(n => n.id));
    notifications.forEach(n => {
        if (userNotifIds.has(n.id)) n.read = true;
    });
    saveState();
    updateBadges();
    renderNotificationsPage();
}

function clearNotifications() {
    const userNotifIds = new Set(getNotificationsForCurrentUser().map(n => n.id));
    notifications = notifications.filter(n => !userNotifIds.has(n.id));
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
        closeMeetupDetailsModal();
    }
});

document.addEventListener("DOMContentLoaded", () => {
    loadFromLocal();
    renderPresetAvatarSelectors();
    updateAuthUI();

    const hashPage = window.location.hash ? window.location.hash.replace(/^#/, "") : "";
    let savedPage = "home";
    try {
        savedPage = hashPage || localStorage.getItem(STORAGE_KEYS.CURRENT_PAGE) || "home";
    } catch {
        savedPage = hashPage || "home";
    }

    navigateTo(savedPage);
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

function drawBalikQrMatrix(canvas, codeText, itemName = "", ownerName = "") {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;

    ctx.fillStyle = "#FFF9E6";
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "#660000";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.fillStyle = "#FFD700";
    ctx.fillRect(10, 10, w - 20, 8);

    ctx.textAlign = "center";
    ctx.fillStyle = "#660000";
    ctx.font = "800 32px 'Plus Jakarta Sans', Arial, sans-serif";
    ctx.fillText("IS IT LOST?", w / 2, 62);

    ctx.fillStyle = "#4a3b3b";
    ctx.font = "700 13px 'Plus Jakarta Sans', Arial, sans-serif";
    ctx.fillText("BACK-TO-LEGIT KEEPER \u2022 PUP STA. MESA", w / 2, 86);

    ctx.fillStyle = "#1f1414";
    ctx.font = "700 22px 'Plus Jakarta Sans', Arial, sans-serif";
    const displayItem = (itemName || "Tagged Item").slice(0, 32);
    ctx.fillText(displayItem, w / 2, 126);

    const qrBoxSize = 290;
    const qrBoxX = (w - qrBoxSize) / 2;
    const qrBoxY = 144;

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(qrBoxX, qrBoxY, qrBoxSize, qrBoxSize);
    ctx.strokeStyle = "#660000";
    ctx.lineWidth = 3;
    ctx.strokeRect(qrBoxX, qrBoxY, qrBoxSize, qrBoxSize);

    if (typeof qrcode === "function") {
        const qr = qrcode(0, "M");
        qr.addData(codeText);
        qr.make();

        const count = qr.getModuleCount();
        const pad = 18;
        const inner = qrBoxSize - pad * 2;
        const cell = inner / count;

        ctx.fillStyle = "#4A0000";
        for (let r = 0; r < count; r++) {
            for (let c = 0; c < count; c++) {
                if (qr.isDark(r, c)) {
                    ctx.fillRect(
                        qrBoxX + pad + c * cell,
                        qrBoxY + pad + r * cell,
                        Math.ceil(cell),
                        Math.ceil(cell)
                    );
                }
            }
        }
    }

    ctx.fillStyle = "#1f1414";
    ctx.font = "700 18px 'Plus Jakarta Sans', Arial, sans-serif";
    ctx.fillText(`Owner: ${ownerName || "Registered Iskolar"}`, w / 2, 472);

    ctx.fillStyle = "#4a3b3b";
    ctx.font = "600 14px 'Plus Jakarta Sans', Arial, sans-serif";
    ctx.fillText(`Tag ID: ${codeText}`, w / 2, 500);

    ctx.fillStyle = "#660000";
    ctx.font = "800 28px 'Plus Jakarta Sans', Arial, sans-serif";
    ctx.fillText("SCAN ME", w / 2, 548);
}

function getUserPersonalQrTag() {
    if (!currentUser || !currentUser.email || !Array.isArray(balikQrTags)) return null;
    return balikQrTags.find(t => (t.ownerEmail || "").toLowerCase() === currentUser.email.toLowerCase()) || null;
}

function renderBalikQrTagsList() {
    const container = document.getElementById("qrSavedTagsList");
    const genBtn = document.querySelector('button[onclick="generateBalikQrTag()"]');
    const personalTag = getUserPersonalQrTag();

    if (genBtn) {
        if (personalTag) {
            genBtn.disabled = true;
            genBtn.textContent = "Personal QR Already Generated (Synced to Profile)";
            genBtn.style.opacity = "0.7";
            genBtn.style.cursor = "not-allowed";
        } else {
            genBtn.disabled = false;
            genBtn.textContent = "Generate Printable QR Sticker";
            genBtn.style.opacity = "1";
            genBtn.style.cursor = "pointer";
        }
    }

    if (personalTag) {
        const previewBox = document.getElementById("qrStickerPreview");
        if (previewBox) previewBox.style.display = "block";
        drawBalikQrMatrix(document.getElementById("qrStickerCanvas"), personalTag.tagId, personalTag.itemName, personalTag.ownerName);
        const caption = document.getElementById("qrStickerCaption");
        if (caption) caption.textContent = `${personalTag.tagId} • ${personalTag.itemName || "Personal Belongings"}`;
    }

    if (!container) return;

    const visibleTags = currentUser
        ? balikQrTags.filter(t => (t.ownerEmail || "").toLowerCase() === currentUser.email.toLowerCase())
        : [];

    if (!Array.isArray(visibleTags) || visibleTags.length === 0) {
        container.innerHTML = `<div style="font-size:0.84rem; color:var(--text-muted);">No personal QR tag generated yet. Generate once to link it to your profile.</div>`;
        return;
    }

    container.innerHTML = visibleTags.map(tag => `
        <div class="qr-tag-item">
            <div>
                <strong>${tag.tagId}</strong> — ${tag.itemName || "Personal Belongings"}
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

    const previewBox = document.getElementById("qrStickerPreview");
    if (previewBox) previewBox.style.display = "block";
    drawBalikQrMatrix(document.getElementById("qrStickerCanvas"), match.tagId, match.itemName, match.ownerName);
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

    const existingTag = getUserPersonalQrTag();
    if (existingTag) {
        if (typeof showToast === "function") {
            showToast("You already have your personal QR tag synced to your profile. It can only be generated once.");
        }
        selectBalikQrTag(existingTag.tagId);
        return;
    }

    const itemInput = document.getElementById("qrItemLabel");
    const noteInput = document.getElementById("qrOwnerInfo");
    const itemName = (itemInput ? itemInput.value.trim() : "") || "Personal Belongings";
    const returnNote = noteInput ? noteInput.value.trim() : "";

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
            headers: {
                "Content-Type": "application/json",
                "RequestVerificationToken": getCsrfToken()
            },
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

    drawBalikQrMatrix(document.getElementById("qrStickerCanvas"), tagId, itemName, ownerName);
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
    }

    renderQrLookupResult(`No registered server record found for <strong>${tagId}</strong>. Verify the Tag ID or enter it manually.`);
}

function decodeQrWithJsQr(source, srcWidth, srcHeight) {
    if (typeof jsQR !== "function" || !srcWidth || !srcHeight) return null;
    const maxDim = 900;
    const scale = Math.min(1, maxDim / Math.max(srcWidth, srcHeight));
    const w = Math.max(1, Math.round(srcWidth * scale));
    const h = Math.max(1, Math.round(srcHeight * scale));

    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return null;

    ctx.drawImage(source, 0, 0, w, h);
    const imageData = ctx.getImageData(0, 0, w, h);
    const result = jsQR(imageData.data, w, h, { inversionAttempts: "attemptBoth" });
    return result && result.data ? result.data : null;
}

async function handleQrImageUpload(event) {
    const file = event.target?.files?.[0];
    if (!file) return;

    renderQrLookupResult("Scanning QR image...");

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
        }
    }

    try {
        const imgUrl = URL.createObjectURL(file);
        const img = new Image();
        img.onload = async () => {
            try {
                const decoded = decodeQrWithJsQr(img, img.naturalWidth, img.naturalHeight);
                URL.revokeObjectURL(imgUrl);
                if (decoded) {
                    const manualInput = document.getElementById("qrManualCodeInput");
                    if (manualInput) manualInput.value = decoded;
                    await lookupManualQrCode();
                    return;
                }
            } catch {
                URL.revokeObjectURL(imgUrl);
            }
            renderQrLookupResult("Could not detect a QR code in that photo. Try a clearer photo or type the Tag ID manually.");
        };
        img.onerror = () => {
            URL.revokeObjectURL(imgUrl);
            renderQrLookupResult("Unable to read the selected image file.");
        };
        img.src = imgUrl;
        return;
    } catch {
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
        renderQrLookupResult("Live camera requires HTTPS on mobile browsers. Tap 'Take Photo of QR Code' above to scan using your phone's camera.");
        return;
    }

    try {
        qrCameraStream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: { ideal: "environment" } },
            audio: false
        });
        video.srcObject = qrCameraStream;
        video.muted = true;
        video.setAttribute("playsinline", "true");
        video.style.display = "block";
        await video.play();

        const hasBarcodeDetector = "BarcodeDetector" in window;
        const detector = hasBarcodeDetector ? new BarcodeDetector({ formats: ["qr_code"] }) : null;

        if (!hasBarcodeDetector && typeof jsQR !== "function") {
            renderQrLookupResult("Camera active, but QR decoding is unavailable in this browser. Tap 'Take Photo of QR Code' or enter the Tag ID manually.");
            return;
        }

        renderQrLookupResult("Camera active. Point your phone at a BaLiK QR sticker...");

        qrCameraScanTimer = setInterval(async () => {
            if (video.readyState < 2 || !video.videoWidth || !video.videoHeight) return;

            let decodedValue = null;
            if (detector) {
                try {
                    const codes = await detector.detect(video);
                    if (codes && codes.length > 0 && codes[0].rawValue) {
                        decodedValue = codes[0].rawValue;
                    }
                } catch {
                }
            }

            if (!decodedValue && typeof jsQR === "function") {
                decodedValue = decodeQrWithJsQr(video, video.videoWidth, video.videoHeight);
            }

            if (decodedValue) {
                const manualInput = document.getElementById("qrManualCodeInput");
                if (manualInput) manualInput.value = decodedValue;
                stopQrCameraScanner();
                await lookupManualQrCode();
            }
        }, 300);
    } catch {
        renderQrLookupResult("Unable to access live camera (check permission or use HTTPS). Tap 'Take Photo of QR Code' above or enter the Tag ID manually.");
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

let pendingDeleteAction = null;

function openDeleteModal(message, onConfirm) {
    const modal = document.getElementById("deleteConfirmModal");
    const text = document.getElementById("deleteConfirmText");
    if (!modal) return;

    if (text) text.textContent = message;
    pendingDeleteAction = onConfirm;
    modal.style.display = "flex";
}

function closeDeleteModal() {
    const modal = document.getElementById("deleteConfirmModal");
    if (modal) modal.style.display = "none";
    pendingDeleteAction = null;
}

document.addEventListener("DOMContentLoaded", () => {
    const cancelBtn = document.getElementById("cancelDeleteBtn");
    const confirmBtn = document.getElementById("confirmDeleteBtn");
    const modal = document.getElementById("deleteConfirmModal");

    if (cancelBtn) cancelBtn.addEventListener("click", closeDeleteModal);
    if (confirmBtn) {
        confirmBtn.addEventListener("click", () => {
            if (typeof pendingDeleteAction === "function") {
                pendingDeleteAction();
            }
            closeDeleteModal();
        });
    }
    if (modal) {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) closeDeleteModal();
        });
    }
});