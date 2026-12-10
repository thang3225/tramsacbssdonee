if (sessionStorage.getItem('tramSacXanhAdminAuthenticated') !== 'true') {
  window.location.replace('index.html?adminLogin=1');
} else {
const STORAGE_KEY = 'tramSacXanhStationSlots';
const NOTIFICATIONS_KEY = 'tramSacXanhAdminNotifications';
const fallbackStationData = [
  { id: 1, name: 'Trạm sạc khu vực Cầu Rồng', address: 'Đường Trần Hưng Đạo, Sơn Trà', motorcycle: [8, 6, [7, 8]], car: [4, 2, [4]] },
  { id: 2, name: 'Vincom Plaza Ngô Quyền', address: '910A Ngô Quyền, Sơn Trà', motorcycle: [0, 0, []], car: [4, 0, [1, 3]] },
  { id: 3, name: 'Trạm sạc khu vực Công viên 29/3', address: '2 Tháng 9, Hải Châu', motorcycle: [10, 8, [9]], car: [0, 0, []] },
  { id: 4, name: 'Trạm sạc khu vực biển Mỹ Khê', address: 'Võ Nguyên Giáp, Sơn Trà', motorcycle: [8, 0, [2, 5, 7]], car: [4, 0, [1]] },
  { id: 5, name: 'Lotte Mart Đà Nẵng', address: '6 Nại Nam, Hải Châu', motorcycle: [6, 4, [6]], car: [4, 1, [2, 4]] },
  { id: 6, name: 'Trạm sạc khu vực sân bay Đà Nẵng', address: 'Nguyễn Văn Linh, Hải Châu', motorcycle: [8, 0, [4, 7]], car: [0, 0, []] },
  { id: 7, name: 'Trạm sạc cầu Trần Thị Lý', address: 'Đường 2 Tháng 9, Hải Châu', motorcycle: [8, 3, [4, 7]], car: [4, 1, [2, 3]] },
  { id: 8, name: 'Trạm sạc Bến xe trung tâm', address: 'Tôn Đức Thắng, Liên Chiểu', motorcycle: [10, 5, [7, 10]], car: [0, 0, []] },
  { id: 9, name: 'Trạm sạc khu vực Ngũ Hành Sơn', address: 'Lê Văn Hiến, Ngũ Hành Sơn', motorcycle: [6, 1, [3]], car: [6, 2, [3, 6]] }
];
const stationData = window.STATION_DATA
  ? window.STATION_DATA.map((station) => ({
    ...station,
    motorcycle: [station.motorcycleTotal, station.motorcycleSlots, (station.chargingSeeds.motorcycle || []).map((seed) => seed.slot)],
    car: [station.carTotal, station.carSlots, (station.chargingSeeds.car || []).map((seed) => seed.slot)]
  }))
  : fallbackStationData;
const vehicleLabels = { motorcycle: 'Xe máy điện', car: 'Ô tô điện' };
const statusLabels = { free: 'Còn trống', charging: 'Đang sạc', occupied: 'Có xe / đã đầy', booked: 'Đã đặt lịch' };
const stationList = document.getElementById('adminStationList');
const stationFilter = document.getElementById('adminStationFilter');
let bookedSlots = {};
let knownNotificationIds = new Set();
let notificationSnapshotInitialized = false;
let toastTimeout;

function readState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

function getDefaults(station, vehicle) {
  const [total, freeCount, chargingSlots] = station[vehicle];
  return Array.from({ length: total }, (_, index) => {
    if (index < freeCount) return 'free';
    if (chargingSlots.includes(index + 1)) return 'charging';
    return 'occupied';
  });
}

function getCurrentState() {
  const saved = readState();
  return Object.fromEntries(stationData.map((station) => [station.id, Object.fromEntries(
    ['motorcycle', 'car'].map((vehicle) => [
      vehicle,
      saved[station.id]?.[vehicle]?.length === station[vehicle][0]
        ? saved[station.id][vehicle]
        : getDefaults(station, vehicle)
    ])
  )]));
}

function readLocalNotifications() {
  try {
    const notifications = JSON.parse(localStorage.getItem(NOTIFICATIONS_KEY) || '[]');
    return Array.isArray(notifications) ? notifications : [];
  } catch {
    return [];
  }
}

function showBookingToast(notification) {
  const toast = document.getElementById('adminToast');
  const message = document.getElementById('adminToastMessage');
  const jumpButton = document.getElementById('adminToastJump');
  const stationName = stationData.find((station) => station.id === Number(notification.stationId))?.name || notification.stationName || 'Trạm sạc';
  message.textContent = `Có lịch đặt mới: ${stationName} · ${vehicleLabels[notification.vehicle] || 'Phương tiện'} · Ô ${String(Number(notification.slotNumber) || 0).padStart(2, '0')}`;
  jumpButton.onclick = () => {
    if (stationFilter) {
      stationFilter.value = String(notification.stationId);
      renderAdmin(false);
    }
    const slotId = `admin-slot-${notification.stationId}-${notification.vehicle}-${notification.slotNumber}`;
    window.requestAnimationFrame(() => {
      const slot = document.getElementById(slotId);
      if (!slot) return;
      slot.scrollIntoView({ behavior: 'smooth', block: 'center' });
      slot.classList.remove('booking-slot-highlight');
      void slot.offsetWidth;
      slot.classList.add('booking-slot-highlight');
    });
  };
  toast.hidden = false;
  clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => { toast.hidden = true; }, 9000);
}

let notificationRefreshInProgress = false;

async function renderNotifications() {
  if (notificationRefreshInProgress) return;
  notificationRefreshInProgress = true;
  try {
    const container = document.getElementById('adminNotifications');
    let notifications = readLocalNotifications();
    const token = sessionStorage.getItem('tramSacXanhAdminApiToken');
    if (token) {
      try {
        const response = await fetch('/api/notifications', { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' });
        if (response.ok) {
          const serverNotifications = await response.json();
          if (Array.isArray(serverNotifications)) notifications = serverNotifications;
        }
      } catch {
        // Keep the same-browser notifications visible if the API is temporarily unavailable.
      }
    }
    if (!Array.isArray(notifications)) notifications = [];

    const nextBookedSlots = {};
    notifications.forEach((notification) => {
      if (notification.type !== 'booking' || !notification.stationId || !notification.slotNumber || !['motorcycle', 'car'].includes(notification.vehicle)) return;
      const key = `${notification.stationId}:${notification.vehicle}:${notification.slotNumber}`;
      if (!nextBookedSlots[key]) nextBookedSlots[key] = notification;
    });
    bookedSlots = nextBookedSlots;

    let newestBooking = null;
    notifications.forEach((notification) => {
      const id = String(notification.id || `${notification.type}:${notification.createdAt}:${notification.stationId}:${notification.vehicle}:${notification.slotNumber}`);
      if (notificationSnapshotInitialized && notification.type === 'booking' && !knownNotificationIds.has(id)) newestBooking = notification;
      knownNotificationIds.add(id);
    });
    notificationSnapshotInitialized = true;
    if (newestBooking) showBookingToast(newestBooking);

    if (!notifications.length) {
      container.innerHTML = '<p class="admin-empty-notifications">Chưa có thông báo mới. Thông báo sẽ xuất hiện khi người dùng đặt lịch hoặc đăng ký ô sạc.</p>';
    } else {
      container.innerHTML = notifications.map((notification) => {
        const isBooking = notification.type === 'booking';
        const vehicle = notification.vehicle === 'motorcycle' ? 'Xe máy điện' : 'Ô tô điện';
        const createdDate = new Date(notification.createdAt);
        const receivedAt = Number.isNaN(createdDate.getTime()) ? '' : createdDate.toLocaleString('vi-VN');
        const bookingDate = notification.bookingAt ? new Date(notification.bookingAt) : null;
        const bookingTime = bookingDate && !Number.isNaN(bookingDate.getTime()) ? bookingDate.toLocaleString('vi-VN') : '';
        const stationName = stationData.find((station) => station.id === Number(notification.stationId))?.name || notification.stationName || 'Trạm sạc';
        return `<article class="admin-notification ${isBooking ? 'booking-notification' : ''}">
          <span class="notification-icon" aria-hidden="true">${isBooking ? '◷' : '✓'}</span>
          <div><strong>${isBooking ? 'Có lịch đặt ô sạc' : 'Người dùng đã đăng ký ô sạc'}</strong>
            <p>${stationName} · ${vehicle} · Ô ${String(Number(notification.slotNumber) || 0).padStart(2, '0')}${bookingTime ? ` · Lịch: ${bookingTime}` : ''}</p>
            <small>${receivedAt ? `Nhận lúc ${receivedAt}` : ''}</small>
          </div>
        </article>`;
      }).join('');
    }

    // Rebuild slot labels after every refresh so new bookings appear immediately.
    renderAdmin(false);
  } finally {
    notificationRefreshInProgress = false;
  }
}

function renderAdmin(updateNotifications = true) {
  if (updateNotifications) renderNotifications();
  const state = getCurrentState();
  const totals = { free: 0, charging: 0, occupied: 0, booked: 0 };
  const stationSummaries = {};
  stationData.forEach((station) => {
    const summary = { free: 0, charging: 0, occupied: 0, booked: 0 };
    ['motorcycle', 'car'].forEach((vehicle) => {
      state[station.id][vehicle].forEach((status, index) => {
        const shownStatus = bookedSlots[`${station.id}:${vehicle}:${index + 1}`] ? 'booked' : status;
        summary[shownStatus] += 1;
      });
    });
    stationSummaries[station.id] = summary;
  });
  const visibleStations = stationData.filter((station) => !stationFilter || stationFilter.value === 'all' || String(station.id) === stationFilter.value);
  visibleStations.forEach((station) => {
    Object.keys(totals).forEach((status) => { totals[status] += stationSummaries[station.id][status]; });
  });
  const totalSlots = totals.free + totals.charging + totals.occupied + totals.booked;
  document.getElementById('overviewStations').textContent = visibleStations.length;
  document.getElementById('overviewSlots').textContent = totalSlots;
  document.getElementById('overviewFree').textContent = totals.free;
  document.getElementById('overviewCharging').textContent = totals.charging;
  document.getElementById('overviewOccupied').textContent = totals.occupied;
  document.getElementById('overviewBooked').textContent = totals.booked;

  stationList.innerHTML = visibleStations.map((station) => {
    const summary = stationSummaries[station.id];
    const total = summary.free + summary.charging + summary.occupied + summary.booked;
    const freeWidth = total ? summary.free / total * 100 : 0;
    const chargingWidth = total ? summary.charging / total * 100 : 0;
    const occupiedWidth = total ? summary.occupied / total * 100 : 0;
    const bookedWidth = total ? summary.booked / total * 100 : 0;
    return `
    <article class="admin-station-card">
      <header class="admin-station-header">
        <div><h2>${station.name}</h2><p>⌖ ${station.address}</p></div>
        <a href="index.html#station-card-${station.id}">Trang người dùng ↗</a>
      </header>
      <div class="admin-card-status" aria-label="Tổng hợp tình trạng ${station.name}">
        <div class="admin-card-counts">
          <span class="admin-count-free"><i></i>${summary.free} trống</span>
          <span class="admin-count-charging"><i></i>${summary.charging} đang sạc</span>
          <span class="admin-count-occupied"><i></i>${summary.occupied} có xe / đầy</span>
          <span class="admin-count-booked"><i></i>${summary.booked} đã đặt lịch</span>
        </div>
        <div class="admin-status-bar" role="img" aria-label="${summary.free} ô trống, ${summary.charging} ô đang sạc, ${summary.occupied} ô có xe hoặc đã đầy, ${summary.booked} ô đã đặt lịch">
          <span class="bar-free" style="width:${freeWidth}%"></span>
          <span class="bar-charging" style="width:${chargingWidth}%"></span>
          <span class="bar-occupied" style="width:${occupiedWidth}%"></span>
          <span class="bar-booked" style="width:${bookedWidth}%"></span>
        </div>
      </div>
      <div class="admin-vehicle-groups">
        ${['motorcycle', 'car'].filter((vehicle) => station[vehicle][0] > 0).map((vehicle) => `
          <section class="admin-vehicle-group" aria-label="${vehicleLabels[vehicle]}">
            <h3>${vehicleLabels[vehicle]}</h3>
            <div class="admin-slot-list">
              ${state[station.id][vehicle].map((status, index) => {
                const booking = bookedSlots[`${station.id}:${vehicle}:${index + 1}`];
                const shownStatus = booking ? 'booked' : status;
                const bookingDate = booking?.bookingAt ? new Date(booking.bookingAt) : null;
                const bookingTitle = bookingDate && !Number.isNaN(bookingDate.getTime()) ? `Lịch đặt: ${bookingDate.toLocaleString('vi-VN')}` : '';
                return `
                <label id="admin-slot-${station.id}-${vehicle}-${index + 1}" class="admin-slot-row ${booking ? 'is-booked-slot' : ''}" ${bookingTitle ? `title="${bookingTitle}"` : ''}>
                  <span>Ô ${String(index + 1).padStart(2, '0')}</span>
                  <span class="admin-slot-status status-${shownStatus}" aria-label="${station.name}, ${vehicleLabels[vehicle]}, ô ${index + 1}: ${statusLabels[shownStatus]}">${statusLabels[shownStatus]}</span>
                </label>
              `;
              }).join('')}
            </div>
          </section>
        `).join('') || '<p class="admin-no-slots">Chưa có ô sạc cho phương tiện này.</p>'}
      </div>
    </article>
  `;
  }).join('');
  document.getElementById('adminSummary').textContent = `${visibleStations.length} trạm · ${totalSlots} ô sạc đang được quản lý`;
}

window.addEventListener('storage', (event) => {
  if (event.key === STORAGE_KEY) renderAdmin();
  if (event.key === NOTIFICATIONS_KEY) renderNotifications();
});

if ('BroadcastChannel' in window) {
  const adminNotificationChannel = new BroadcastChannel(NOTIFICATIONS_KEY);
  adminNotificationChannel.addEventListener('message', renderNotifications);
}

// Refresh on return to the tab and periodically in case a storage event was missed.
window.addEventListener('focus', renderNotifications);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) renderNotifications();
});
window.setInterval(renderNotifications, 2000);

document.getElementById('clearNotifications').addEventListener('click', async () => {
  localStorage.removeItem(NOTIFICATIONS_KEY);
  const token = sessionStorage.getItem('tramSacXanhAdminApiToken');
  if (token) {
    try {
      await fetch('/api/notifications', { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
    } catch {
      // Local notifications are still cleared if the API is unavailable.
    }
  }
  renderNotifications();
});

document.getElementById('adminLogout').addEventListener('click', (event) => {
  event.preventDefault();
  sessionStorage.removeItem('tramSacXanhAdminAuthenticated');
  window.location.href = 'index.html';
});

stationData.forEach((station) => {
  const option = document.createElement('option');
  option.value = String(station.id);
  option.textContent = station.name;
  stationFilter?.append(option);
});
stationFilter?.addEventListener('change', () => renderAdmin(false));

renderAdmin();
}
