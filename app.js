let activeYear = '2026';
let currentRole = 'super';
const UPI_ID = 'after22september2025@oksbi';

function payViaUPI() {
    const amt = document.getElementById('upi-amount-input').value;
    let upiUrl = `upi://pay?pa=${UPI_ID}&pn=Adarsh%20Kala%20Parishad%20Rehua&cu=INR&tn=Saraswati%20Puja%20Chanda`;
    if (amt && Number(amt) > 0) upiUrl += `&am=${amt}`;
    window.location.href = upiUrl;
}

function copyUPI() {
    navigator.clipboard.writeText(UPI_ID);
    alert('UPI ID कॉपी हो गई: ' + UPI_ID);
}

function startCountdown() {
    const targetDate = new Date('February 12, 2027 08:00:00').getTime();
    setInterval(() => {
        const now = new Date().getTime();
        const diff = targetDate - now;
        if (diff > 0) {
            document.getElementById('cd-days').innerText = Math.floor(diff / (1000 * 60 * 60 * 24));
            document.getElementById('cd-hours').innerText = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            document.getElementById('cd-mins').innerText = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            document.getElementById('cd-secs').innerText = Math.floor((diff % (1000 * 60)) / 1000);
        }
    }, 1000);
}

function searchWebsite() {
    const q = document.getElementById('site-search').value.toLowerCase();
    document.querySelectorAll('.searchable').forEach(sec => {
        sec.style.display = sec.innerText.toLowerCase().includes(q) ? 'block' : 'none';
    });
}

let isEnglish = false;
function toggleLanguage() {
    isEnglish = !isEnglish;
    document.querySelectorAll('[data-hi]').forEach(el => {
        el.innerText = isEnglish ? el.getAttribute('data-en') : el.getAttribute('data-hi');
    });
    document.getElementById('hero-heading').innerText = isEnglish
        ? 'Adarsh Kala Parishad Saraswati Puja Samiti'
        : 'आदर्श कला परिषद सरस्वती पूजा समिति';
}

function openLoginModal() { document.getElementById('login-modal').style.display = 'flex'; }
function closeLoginModal() { document.getElementById('login-modal').style.display = 'none'; }

function checkLogin() {
    const role = document.getElementById('login-role').value;
    const pass = document.getElementById('admin-pass').value;
    const savedSuperPass = localStorage.getItem('akp_super_pass') || '12345';

    if (role === 'super' && pass === savedSuperPass) {
        currentRole = 'super';
        unlockAdmin('Super Admin (अध्यक्ष)');
    } else if (role === 'accountant' && pass === 'chanda123') {
        currentRole = 'accountant';
        unlockAdmin('Koshadhyaksh (कोषाध्यक्ष)');
    } else {
        alert('❌ गलत पासवर्ड!');
    }
}

function unlockAdmin(roleLabel) {
    closeLoginModal();
    document.getElementById('logged-role-badge').innerText = roleLabel;
    document.getElementById('admin-panel').style.display = 'block';
    document.getElementById('admin-panel').scrollIntoView({ behavior: 'smooth' });
}

function logoutAdmin() { document.getElementById('admin-panel').style.display = 'none'; }

function changeAdminPassword() {
    if (currentRole !== 'super') return alert('सिर्फ Super Admin ही पासवर्ड बदल सकता है!');
    const newPass = document.getElementById('new-admin-pass').value;
    if (newPass.length < 4) return alert('कम से कम 4 अक्षरों का पासवर्ड रखें!');
    localStorage.setItem('akp_super_pass', newPass);
    alert('✅ पासवर्ड सफलतापूर्वक बदल दिया गया है!');
}

function switchTab(tabId, event) {
    if (currentRole === 'accountant' && tabId !== 'tab-hisab') {
        return alert('कोषाध्यक्ष लॉगिन से केवल चंदा व खर्च हिसाब देखा जा सकता है!');
    }
    ['tab-nimantran', 'tab-idcard', 'tab-hisab', 'tab-media', 'tab-approvals', 'tab-security'].forEach(id => {
        document.getElementById(id).style.display = (id === tabId) ? 'block' : 'none';
    });
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');
}

function changeActiveYear() {
    activeYear = document.getElementById('admin-year-select').value;
    document.getElementById('public-year-label').innerText = activeYear;
    document.getElementById('hisab-year-title').innerText = activeYear;
    loadAllData();
}

function addTransaction() {
    const type = document.getElementById('tx-type').value;
    const amount = Number(document.getElementById('tx-amount').value);
    const desc = document.getElementById('tx-desc').value;
    const date = new Date().toLocaleDateString('hi-IN');

    if (!amount || !desc) return alert('कृपया राशि और विवरण भरें!');
    const key = 'akp_tx_' + activeYear;
    const list = JSON.parse(localStorage.getItem(key) || '[]');
    list.push({ id: Date.now(), type, amount, desc, date });
    localStorage.setItem(key, JSON.stringify(list));

    document.getElementById('tx-amount').value = '';
    document.getElementById('tx-desc').value = '';
    loadAllData();
}

function deleteTx(id) {
    if (currentRole !== 'super') return alert('एंट्री हटाने की अनुमति केवल Super Admin को है!');
    if (!confirm('क्या आप इस एंट्री को हटाना चाहते हैं?')) return;
    const key = 'akp_tx_' + activeYear;
    const list = JSON.parse(localStorage.getItem(key) || '[]').filter(t => t.id !== id);
    localStorage.setItem(key, JSON.stringify(list));
    loadAllData();
}

function updateNimantran() {
    document.getElementById('nim-name-text').innerText = document.getElementById('input-nim-name').value;
    document.getElementById('nim-date-text').innerText = document.getElementById('input-nim-date').value;
}

function updateIdPreview() {
    document.getElementById('id-name-val').innerText = document.getElementById('id-in-name').value || 'Dilkhush Kumar';
    document.getElementById('id-so-val').innerText = document.getElementById('id-in-so').value || 'Shankar Singh';
    document.getElementById('id-phone-val').innerText = document.getElementById('id-in-phone').value || '9709627830';
    document.getElementById('id-post-val').innerText = document.getElementById('id-in-post').value || 'Treasurer';
}

function previewIdPhoto(event) {
    const reader = new FileReader();
    reader.onload = () => { document.getElementById('id-photo-val').src = reader.result; };
    reader.readAsDataURL(event.target.files[0]);
}

function saveMember() {
    const name = document.getElementById('id-in-name').value;
    const so = document.getElementById('id-in-so').value;
    const phone = document.getElementById('id-in-phone').value;
    const post = document.getElementById('id-in-post').value;
    const photo = document.getElementById('id-photo-val').src;

    if (!name || !post) return alert('कृपया नाम और पद भरें!');
    const members = JSON.parse(localStorage.getItem('akp_members') || '[]');
    members.push({ name, so, phone, post, photo });
    localStorage.setItem('akp_members', JSON.stringify(members));
    loadAllData();
    alert('✅ सदस्य टीम लिस्ट में जुड़ गया!');
}

function downloadElement(id, filename) {
    html2canvas(document.getElementById(id), { useCORS: true, scale: 2 }).then(canvas => {
        const a = document.createElement('a');
        a.download = filename;
        a.href = canvas.toDataURL('image/png');
        a.click();
    });
}

function uploadGalleryPhoto(event) {
    const reader = new FileReader();
    reader.onload = () => {
        const photos = JSON.parse(localStorage.getItem('akp_photos') || '[]');
        photos.push(reader.result);
        localStorage.setItem('akp_photos', JSON.stringify(photos));
        loadAllData();
        alert('✅ फोटो गैलरी में जुड़ गई!');
    };
    reader.readAsDataURL(event.target.files[0]);
}

function addVideoLink() {
    const url = document.getElementById('yt-link-input').value;
    if (!url) return;
    const videos = JSON.parse(localStorage.getItem('akp_videos') || '[]');
    videos.push(url);
    localStorage.setItem('akp_videos', JSON.stringify(videos));
    document.getElementById('yt-link-input').value = '';
    loadAllData();
    alert('✅ वीडियो लिंक जुड़ गया!');
}

function updateNotice() {
    const txt = document.getElementById('notice-input').value;
    if (!txt) return;
    localStorage.setItem('akp_notice', txt);
    document.getElementById('live-notice-text').innerText = txt;
    alert('✅ सूचना अपडेट हो गई!');
}

function submitRegistration() {
    const name = document.getElementById('reg-name').value;
    const so = document.getElementById('reg-so').value;
    const phone = document.getElementById('reg-phone').value;
    const role = document.getElementById('reg-role').value;
    if (!name || !phone) return alert('कृपया नाम और मोबाइल नंबर भरें!');
    const regs = JSON.parse(localStorage.getItem('akp_regs') || '[]');
    regs.push({ id: Date.now(), name, so, phone, role });
    localStorage.setItem('akp_regs', JSON.stringify(regs));
    alert('✅ आपका आवेदन समिति को भेज दिया गया है!');
    loadAllData();
}

function approveMember(id) {
    const regs = JSON.parse(localStorage.getItem('akp_regs') || '[]');
    const req = regs.find(r => r.id === id);
    if (req) {
        const members = JSON.parse(localStorage.getItem('akp_members') || '[]');
        members.push({ name: req.name, so: req.so, phone: req.phone, post: req.role, photo: 'logo.png' });
        localStorage.setItem('akp_members', JSON.stringify(members));
        localStorage.setItem('akp_regs', JSON.stringify(regs.filter(r => r.id !== id)));
        loadAllData();
        alert('✅ सदस्य स्वीकृत कर लिया गया!');
    }
}

function submitGuestbook() {
    const name = document.getElementById('gb-name').value;
    const msg = document.getElementById('gb-msg').value;
    if (!name || !msg) return;
    const gbs = JSON.parse(localStorage.getItem('akp_gb') || '[]');
    gbs.unshift({ name, msg });
    localStorage.setItem('akp_gb', JSON.stringify(gbs));
    document.getElementById('gb-name').value = '';
    document.getElementById('gb-msg').value = '';
    loadAllData();
}

function submitFeedback() {
    const name = document.getElementById('fb-name').value;
    const msg = document.getElementById('fb-msg').value;
    if (!name || !msg) return;
    const fbs = JSON.parse(localStorage.getItem('akp_fb') || '[]');
    fbs.unshift({ name, msg });
    localStorage.setItem('akp_fb', JSON.stringify(fbs));
    alert('✅ आपका सुझाव दर्ज कर लिया गया है!');
    loadAllData();
}

function backupDatabase() {
    const backup = JSON.stringify(localStorage);
    const blob = new Blob([backup], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `AKP-Rehua-Backup-${activeYear}.json`;
    a.click();
}

function restoreDatabase(event) {
    const reader = new FileReader();
    reader.onload = () => {
        const data = JSON.parse(reader.result);
        Object.keys(data).forEach(k => localStorage.setItem(k, data[k]));
        loadAllData();
        alert('✅ डेटा सफलतापूर्वक रीस्टोर हो गया!');
    };
    reader.readAsText(event.target.files[0]);
}

function loadAllData() {
    const savedNotice = localStorage.getItem('akp_notice');
    if (savedNotice) document.getElementById('live-notice-text').innerText = savedNotice;

    const txs = JSON.parse(localStorage.getItem('akp_tx_' + activeYear) || '[]');
    let totalChanda = 0, totalKharch = 0;
    const adminTbody = document.getElementById('admin-hisab-table');
    const donorTbody = document.getElementById('public-donor-list');
    adminTbody.innerHTML = '';
    donorTbody.innerHTML = '';

    txs.forEach(t => {
        if (t.type === 'chanda') {
            totalChanda += Number(t.amount);
            donorTbody.innerHTML += `<tr><td>${t.desc}</td><td><b>₹ ${t.amount}</b></td><td>${t.date}</td></tr>`;
        } else {
            totalKharch += Number(t.amount);
        }
        adminTbody.innerHTML += `<tr><td>${t.date}</td><td>${t.type === 'chanda' ? '🟢 चंदा' : '🔴 खर्च'}</td><td>${t.desc}</td><td>₹ ${t.amount}</td><td><button onclick="deleteTx(${t.id})">❌</button></td></tr>`;
    });

    document.getElementById('pub-total-chanda').innerText = '₹ ' + totalChanda;
    document.getElementById('pub-total-kharch').innerText = '₹ ' + totalKharch;
    document.getElementById('pub-net-balance').innerText = '₹ ' + (totalChanda - totalKharch);

    const members = JSON.parse(localStorage.getItem('akp_members') || '[]');
    if (members.length > 0) {
        document.getElementById('public-members-list').innerHTML = members.map(m => `
            <div class="card member-card">
                <img src="${m.photo || 'logo.png'}" alt="${m.name}">
                <h4>${m.name}</h4>
                <p>${m.so ? 'S/O: ' + m.so : ''}</p>
                <span class="badge">${m.post}</span>
            </div>
        `).join('');
    }

    const extraPhotos = JSON.parse(localStorage.getItem('akp_photos') || '[]');
    const gal = document.getElementById('public-photo-gallery');
    extraPhotos.forEach(src => {
        const img = document.createElement('img');
        img.src = src;
        img.className = 'gallery-img';
        gal.appendChild(img);
    });

    const videos = JSON.parse(localStorage.getItem('akp_videos') || '[]');
    document.getElementById('public-video-list').innerHTML = videos.map(v => `<p>▶️ <a href="${v}" target="_blank">${v}</a></p>`).join('');

    const gbs = JSON.parse(localStorage.getItem('akp_gb') || '[]');
    document.getElementById('guestbook-list').innerHTML = gbs.map(g => `<p><b>${g.name}:</b> ${g.msg}</p>`).join('');

    const regs = JSON.parse(localStorage.getItem('akp_regs') || '[]');
    document.getElementById('admin-reg-list').innerHTML = regs.map(r => `<p>${r.name} (${r.role} - ${r.phone}) <button class="btn-primary" onclick="approveMember(${r.id})">✅ Approve</button></p>`).join('') || 'कोई नया आवेदन नहीं';

    const fbs = JSON.parse(localStorage.getItem('akp_fb') || '[]');
    document.getElementById('admin-fb-list').innerHTML = fbs.map(f => `<p><b>${f.name}:</b> ${f.msg}</p>`).join('') || 'कोई सुझाव नहीं';
}

let visits = Number(localStorage.getItem('akp_visits') || 0) + 1;
localStorage.setItem('akp_visits', visits);
document.getElementById('analytics-visitors').innerText = visits;
document.getElementById('footer-visitors').innerText = visits;

startCountdown();
loadAllData();
