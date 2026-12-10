const stations = window.STATION_DATA || [
  {
    id: 1,
    name: 'Trạm sạc khu vực Cầu Rồng',
    operator: 'Điểm sạc tham khảo',
    address: 'Đường Trần Hưng Đạo, Sơn Trà',
    distance: '0,8 km',
    vehicles: ['motorcycle', 'car'],
    motorcycleSlots: 6,
    motorcycleTotal: 8,
    carSlots: 2,
    carTotal: 4,
    batteryFull: 12,
    batteryTotal: 20,
    chargingSeeds: { motorcycle: [{ slot: 7, percent: 72, minutes: 18 }, { slot: 8, percent: 35, minutes: 48 }], car: [{ slot: 4, percent: 54, minutes: 32 }] },
    updated: 'Dữ liệu mẫu'
  },
  {
    id: 2,
    name: 'Vincom Plaza Ngô Quyền',
    mapUrl: 'https://maps.app.goo.gl/DnME8fzqn2xnN7We7',
    operator: 'Điểm sạc tham khảo',
    address: '910A Ngô Quyền, Sơn Trà',
    distance: '1,4 km',
    vehicles: ['car'],
    motorcycleSlots: 0,
    motorcycleTotal: 0,
    carSlots: 0,
    carTotal: 4,
    chargingSeeds: { car: [{ slot: 1, percent: 83, minutes: 12 }, { slot: 3, percent: 46, minutes: 37 }] },
    updated: 'Dữ liệu mẫu'
  },
  {
    id: 3,
    name: 'Trạm sạc khu vực Công viên 29/3',
    operator: 'Điểm sạc tham khảo',
    address: '2 Tháng 9, Hải Châu',
    distance: '2,1 km',
    vehicles: ['motorcycle'],
    motorcycleSlots: 8,
    motorcycleTotal: 10,
    carSlots: 0,
    carTotal: 0,
    batteryFull: 8,
    batteryTotal: 16,
    chargingSeeds: { motorcycle: [{ slot: 9, percent: 61, minutes: 24 }] },
    updated: 'Dữ liệu mẫu'
  },
  {
    id: 4,
    name: 'Trạm sạc khu vực biển Mỹ Khê',
    operator: 'Điểm sạc tham khảo',
    address: 'Võ Nguyên Giáp, Sơn Trà',
    distance: '1,2 km',
    vehicles: ['motorcycle', 'car'],
    motorcycleSlots: 0,
    motorcycleTotal: 8,
    carSlots: 0,
    carTotal: 4,
    batteryFull: 3,
    batteryTotal: 12,
    chargingSeeds: { motorcycle: [{ slot: 2, percent: 90, minutes: 8 }, { slot: 5, percent: 41, minutes: 39 }, { slot: 7, percent: 67, minutes: 21 }], car: [{ slot: 1, percent: 28, minutes: 56 }] },
    updated: 'Dữ liệu mẫu'
  },
  {
    id: 5,
    name: 'Lotte Mart Đà Nẵng',
    operator: 'Điểm sạc tham khảo',
    address: '6 Nại Nam, Hải Châu',
    distance: '1,7 km',
    vehicles: ['motorcycle', 'car'],
    motorcycleSlots: 4,
    motorcycleTotal: 6,
    carSlots: 1,
    carTotal: 4,
    batteryFull: 15,
    batteryTotal: 24,
    chargingSeeds: { motorcycle: [{ slot: 6, percent: 76, minutes: 16 }], car: [{ slot: 2, percent: 65, minutes: 25 }, { slot: 4, percent: 32, minutes: 49 }] },
    updated: 'Dữ liệu mẫu'
  },
  {
    id: 6,
    name: 'Trạm sạc khu vực sân bay Đà Nẵng',
    operator: 'Điểm sạc tham khảo',
    address: 'Nguyễn Văn Linh, Hải Châu',
    distance: '2,5 km',
    vehicles: ['motorcycle'],
    motorcycleSlots: 0,
    motorcycleTotal: 8,
    carSlots: 0,
    carTotal: 0,
    batteryFull: 5,
    batteryTotal: 16,
    chargingSeeds: { motorcycle: [{ slot: 4, percent: 57, minutes: 29 }, { slot: 7, percent: 88, minutes: 10 }] },
    updated: 'Dữ liệu mẫu'
  },
  {
    id: 7,
    name: 'Trạm sạc cầu Trần Thị Lý',
    operator: 'Điểm sạc tham khảo',
    address: 'Đường 2 Tháng 9, Hải Châu',
    distance: '2,8 km',
    vehicles: ['motorcycle', 'car'],
    motorcycleSlots: 3,
    motorcycleTotal: 8,
    carSlots: 1,
    carTotal: 4,
    batteryFull: 9,
    batteryTotal: 18,
    chargingSeeds: { motorcycle: [{ slot: 4, percent: 18, minutes: 55 }, { slot: 7, percent: 93, minutes: 5 }], car: [{ slot: 2, percent: 39, minutes: 41 }, { slot: 3, percent: 71, minutes: 19 }] },
    updated: 'Dữ liệu mẫu'
  },
  {
    id: 8,
    name: 'Trạm sạc Bến xe trung tâm',
    operator: 'Điểm sạc tham khảo',
    address: 'Tôn Đức Thắng, Liên Chiểu',
    distance: '5,6 km',
    vehicles: ['motorcycle'],
    motorcycleSlots: 5,
    motorcycleTotal: 10,
    carSlots: 0,
    carTotal: 0,
    batteryFull: 2,
    batteryTotal: 14,
    chargingSeeds: { motorcycle: [{ slot: 7, percent: 49, minutes: 34 }, { slot: 10, percent: 12, minutes: 58 }] },
    updated: 'Dữ liệu mẫu'
  },
  {
    id: 9,
    name: 'Trạm sạc khu vực Ngũ Hành Sơn',
    operator: 'Điểm sạc tham khảo',
    address: 'Lê Văn Hiến, Ngũ Hành Sơn',
    distance: '6,2 km',
    vehicles: ['motorcycle', 'car'],
    motorcycleSlots: 1,
    motorcycleTotal: 6,
    carSlots: 2,
    carTotal: 6,
    batteryFull: 17,
    batteryTotal: 24,
    chargingSeeds: { motorcycle: [{ slot: 3, percent: 64, minutes: 23 }], car: [{ slot: 3, percent: 22, minutes: 51 }, { slot: 6, percent: 86, minutes: 9 }] },
    updated: 'Dữ liệu mẫu'
  }
];

let selectedVehicle = 'motorcycle';
let selectedStationId = null;
let bookingIntent = false;
const stationGrid = document.getElementById('stationGrid');
const emptyState = document.getElementById('emptyState');
const searchInput = document.getElementById('searchInput');
const availableOnlyInput = document.getElementById('availableOnly');
const sortStationsInput = document.getElementById('sortStations');
const moneyFormatter = new Intl.NumberFormat('vi-VN');
const chargeRates = { motorcycle: 5000, car: 30000 };
const paymentLabels = {
  cash: 'Tiền mặt tại trạm',
  bank: 'Chuyển khoản / QR',
  wallet: 'Ví điện tử'
};
const STORAGE_KEY = 'tramSacXanhStationSlots';
const NOTIFICATIONS_KEY = 'tramSacXanhAdminNotifications';
let pendingSlotAction = null;

function readSavedSlots() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

let savedSlots = readSavedSlots();

function formatCurrency(amount) {
  return `${moneyFormatter.format(amount)}₫`;
}

function createSlot(status = 'free', percent = 0, minutes = 0) {
  const now = Date.now();
  return {
    status,
    startPercent: percent,
    startedAt: now,
    endsAt: now + minutes * 60000,
    durationMinutes: minutes
  };
}

function initializeSlots(station) {
  station.slotStatus = {};
  ['motorcycle', 'car'].forEach((vehicle) => {
    const total = station[`${vehicle}Total`];
    const available = station[`${vehicle}Slots`];
    const seeds = station.chargingSeeds[vehicle] || [];
    const savedStatus = savedSlots[station.id]?.[vehicle];
    station.slotStatus[vehicle] = Array.from({ length: total }, (_, index) => {
      if (savedStatus?.[index] === 'free') return createSlot();
      if (savedStatus?.[index] === 'occupied') return createSlot('occupied');
      if (savedStatus?.[index] === 'charging') return createSlot('charging', 50, 30);
      if (index < available) return createSlot();
      const seed = seeds.find((item) => item.slot === index + 1);
      return seed
        ? createSlot('charging', seed.percent, seed.minutes)
        : createSlot('occupied');
    });
  });
}

stations.forEach(initializeSlots);

function getChargeDetails(slot) {
  if (slot.status !== 'charging') return null;
  return {
    percent: slot.startPercent || 0,
    minutesLeft: slot.durationMinutes || 0,
    complete: false
  };
}

function getAvailableCount(station, vehicle) {
  return station.slotStatus[vehicle].filter((slot) => slot.status === 'free').length;
}

function getSlotText(station) {
  const vehicles = selectedVehicle === 'all' ? station.vehicles : [selectedVehicle];
  return vehicles.filter((vehicle) => station.vehicles.includes(vehicle)).map((vehicle) => {
    const label = vehicle === 'motorcycle' ? 'xe máy' : 'ô tô';
    return `${getAvailableCount(station, vehicle)} chỗ ${label}`;
  }).join(' · ');
}

function findNearestAvailableStation(station) {
  const compatibleVehicles = selectedVehicle === 'all' ? station.vehicles : [selectedVehicle];
  return stations
    .filter((candidate) => candidate.id !== station.id)
    .filter((candidate) => compatibleVehicles.some((vehicle) =>
      candidate.vehicles.includes(vehicle) && getAvailableCount(candidate, vehicle) > 0
    ))
    .sort((a, b) => Number.parseFloat(a.distance.replace(',', '.')) - Number.parseFloat(b.distance.replace(',', '.')))[0];
}

function getDirectionsUrl(station) {
  const destination = `${station.name}, ${station.address}, Đà Nẵng`;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}

function renderSlotGroup(station, vehicle) {
  const isMotorcycle = vehicle === 'motorcycle';
  const label = isMotorcycle ? 'Xe máy điện' : 'Ô tô điện';
  const slots = station.slotStatus[vehicle];
  const freeSlots = getAvailableCount(station, vehicle);
  const chargingSlots = slots.filter((slot) => slot.status === 'charging').length;
  const buttons = slots.map((slot, index) => {
    const details = getChargeDetails(slot);
    const statusLabel = slot.status === 'free'
      ? 'Còn trống'
      : slot.status === 'charging'
        ? `${details.complete ? 'Sạc xong' : 'Đang sạc'}${details.complete ? '' : ` ${details.percent}%, còn ${details.minutesLeft} phút`}`
        : 'Có xe, không sạc';
    const buttonClass = slot.status === 'free'
      ? 'slot-free'
      : slot.status === 'charging'
        ? (details.complete ? 'slot-charged' : 'slot-charging')
        : 'slot-occupied';
    const canSelect = slot.status === 'free';
    return `
      <button class="slot-button ${buttonClass}" type="button"
        data-station-id="${station.id}" data-vehicle="${vehicle}" data-slot-index="${index}"
        aria-label="${label}, ô ${index + 1}: ${statusLabel}${canSelect ? '. Nhấn để chọn đặt lịch' : ''}"
        title="${canSelect ? 'Nhấn để chọn đặt lịch tại ô này' : statusLabel}"
        ${canSelect ? '' : 'disabled'}>
        ${String(index + 1).padStart(2, '0')}
      </button>
    `;
  }).join('');
  const chargingDetails = slots.map((slot, index) => {
    if (slot.status !== 'charging') return '';
    const charge = getChargeDetails(slot);
    return `
      <div class="charge-detail ${charge.complete ? 'charge-complete' : ''}">
        <div class="charge-detail-top"><strong>Ô ${String(index + 1).padStart(2, '0')} · ${charge.complete ? 'Sạc xong' : `Đang sạc ${charge.percent}%`}</strong><span>${charge.complete ? 'Pin đã đầy' : `Còn ${charge.minutesLeft} phút`}</span></div>
        <div class="charge-progress" role="progressbar" aria-valuenow="${charge.percent}" aria-valuemin="0" aria-valuemax="100" aria-label="Tiến độ sạc ô ${index + 1}"><span style="width: ${charge.percent}%"></span></div>
      </div>
    `;
  }).join('');

  return `
    <div class="slot-group">
      <div class="slot-group-heading"><span>${isMotorcycle ? '♧' : '▰'} ${label}</span><strong>${freeSlots}/${slots.length} trống · ${chargingSlots} đang sạc</strong></div>
      <div class="slot-map" aria-label="Sơ đồ ô sạc ${label}">${buttons}</div>
      ${chargingDetails ? `<div class="charging-list">${chargingDetails}</div>` : ''}
    </div>
  `;
}

function renderStations() {
  const query = searchInput.value.trim().toLocaleLowerCase('vi');
  const visibleStations = stations.filter((station) => {
    const matchesSelectedStation = selectedStationId !== null && station.id === selectedStationId;
    const supportsVehicle = selectedVehicle === 'all' || station.vehicles.includes(selectedVehicle);
    const matchesSearch = `${station.name} ${station.address} ${station.operator}`
      .toLocaleLowerCase('vi')
      .includes(query);
    const availabilityVehicles = selectedVehicle === 'all' ? station.vehicles : [selectedVehicle];
    const hasAvailableSlot = availabilityVehicles.some((vehicle) => getAvailableCount(station, vehicle) > 0);
    return matchesSelectedStation && supportsVehicle && matchesSearch && (!availableOnlyInput.checked || hasAvailableSlot);
  });

  if (sortStationsInput.value === 'available') {
    visibleStations.sort((a, b) => {
      const getFreeSlots = (station) => (selectedVehicle === 'all' ? station.vehicles : [selectedVehicle])
        .reduce((sum, vehicle) => sum + getAvailableCount(station, vehicle), 0);
      return getFreeSlots(b) - getFreeSlots(a)
        || Number.parseFloat(a.distance.replace(',', '.')) - Number.parseFloat(b.distance.replace(',', '.'));
    });
  } else {
    visibleStations.sort((a, b) => Number.parseFloat(a.distance.replace(',', '.')) - Number.parseFloat(b.distance.replace(',', '.')));
  }

  const stats = visibleStations.reduce((totals, station) => {
    const vehicles = selectedVehicle === 'all' ? station.vehicles : [selectedVehicle];
    vehicles.forEach((vehicle) => {
      station.slotStatus[vehicle].forEach((slot) => {
        if (slot.status === 'free') totals.free += 1;
        else if (slot.status === 'charging') totals.charging += 1;
        else totals.occupied += 1;
      });
    });
    return totals;
  }, { free: 0, charging: 0, occupied: 0 });
  document.getElementById('stationCount').textContent = visibleStations.length;
  document.getElementById('statStations').textContent = visibleStations.length;
  document.getElementById('statFree').textContent = stats.free;
  document.getElementById('statCharging').textContent = stats.charging;
  document.getElementById('statOccupied').textContent = stats.occupied;
  emptyState.hidden = visibleStations.length !== 0;
  stationGrid.innerHTML = visibleStations.map((station) => {
    const availabilityVehicles = selectedVehicle === 'all' ? station.vehicles : [selectedVehicle];
    const availableSlots = availabilityVehicles.reduce((sum, vehicle) => sum + getAvailableCount(station, vehicle), 0);
    const isAvailable = availableSlots > 0;
    const vehicleTags = `<span class="vehicle-tag supported">${selectedVehicle === 'motorcycle' ? '♧ Xe máy điện' : '▰ Ô tô điện'}</span>`;
    const slotGroups = renderSlotGroup(station, selectedVehicle);
    const batteryPanel = selectedVehicle === 'motorcycle' && station.vehicles.includes('motorcycle') ? `
      <div class="battery-stock">
        <div><strong>🔋 Pin đổi đầy</strong><span>Còn ${station.batteryFull}/${station.batteryTotal} pin sẵn sàng · dữ liệu minh họa</span></div>
      </div>
    ` : '';

    return `
      <article class="station-card" id="station-card-${station.id}">
        <div class="card-top">
          <div>
            <h3 class="station-name">${station.name}</h3>
            <p class="operator">${station.operator}</p>
          </div>
          <span class="distance">⌖ ${station.distance}</span>
        </div>
        <a class="station-address map-link" href="${getDirectionsUrl(station)}" aria-label="Mở chỉ đường đến ${station.name} trên Google Maps">⌖ &nbsp;${station.address} · Mở chỉ đường Google Maps <span aria-hidden="true">↗</span></a>
        <div class="vehicle-tags">${vehicleTags}</div>
        <a class="station-detail-link" href="#station-slots-${station.id}">Xem tình trạng ô sạc <span aria-hidden="true">↓</span></a>
        <div class="slot-map-panel" id="station-slots-${station.id}">
          <div class="slot-map-title">Sơ đồ ô sạc <span>Chọn ô trống để cập nhật</span></div>
          ${slotGroups}
        </div>
        ${batteryPanel}
        <div class="card-divider"></div>
        <div class="card-bottom">
          <div>
            <span class="availability ${isAvailable ? 'available' : 'full'}">
              <i class="status-dot ${isAvailable ? 'available-dot' : 'full-dot'}"></i>
              ${isAvailable ? 'Còn chỗ trống' : 'Hết chỗ trống'}
            </span>
            <div class="slot-count">${getSlotText(station)} · ${station.updated}</div>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function saveStationSlots() {
  const nextSavedSlots = {};
  stations.forEach((item) => {
    nextSavedSlots[item.id] = {};
    Object.entries(item.slotStatus).forEach(([vehicle, slots]) => {
      nextSavedSlots[item.id][vehicle] = slots.map((itemSlot) => itemSlot.status);
    });
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(nextSavedSlots));
  savedSlots = nextSavedSlots;
}

const adminNotificationChannel = 'BroadcastChannel' in window
  ? new BroadcastChannel(NOTIFICATIONS_KEY)
  : null;

async function addAdminNotification(notification) {
  let localSaved = false;
  const savedNotification = {
    ...notification,
    id: `${Date.now()}-${Math.random()}`,
    createdAt: new Date().toISOString()
  };
  try {
    let notifications = JSON.parse(localStorage.getItem(NOTIFICATIONS_KEY) || '[]');
    if (!Array.isArray(notifications)) notifications = [];
    notifications.unshift(savedNotification);
    localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(notifications.slice(0, 100)));
    adminNotificationChannel?.postMessage(savedNotification);
    localSaved = true;
  } catch {
    // Continue and try sending to the server.
  }
  try {
    const response = await fetch('/api/notifications', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(notification)
    });
    return response.ok;
  } catch {
    return false && localSaved;
  }
}

const bookingPanel = document.getElementById('bookingPanel');
const bookingDateTimeInput = document.getElementById('bookingDateTime');

stationGrid.addEventListener('click', (event) => {
  const slotButton = event.target.closest('.slot-button[data-station-id]');
  if (!slotButton || slotButton.disabled) return;
  const station = stations.find((item) => item.id === Number(slotButton.dataset.stationId));
  const vehicle = slotButton.dataset.vehicle;
  const slotIndex = Number(slotButton.dataset.slotIndex);
  const slot = station?.slotStatus[vehicle]?.[slotIndex];
  if (!station || !slot || slot.status !== 'free') return;

  pendingSlotAction = { station, vehicle, slotIndex };
  document.getElementById('bookingSlotDetails').textContent = `${station.name} · ${vehicle === 'motorcycle' ? 'Xe máy điện' : 'Ô tô điện'} · Ô ${String(slotIndex + 1).padStart(2, '0')}`;
  const minDate = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  bookingDateTimeInput.min = minDate;
  bookingDateTimeInput.value = '';
  bookingPanel.hidden = false;
  bookingPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
  bookingDateTimeInput.focus({ preventScroll: true });
});

document.getElementById('cancelBooking').addEventListener('click', () => {
  pendingSlotAction = null;
  bookingPanel.hidden = true;
});
document.getElementById('confirmBooking').addEventListener('click', async () => {
  if (!pendingSlotAction) return;
  if (!bookingDateTimeInput.value || new Date(bookingDateTimeInput.value).getTime() < Date.now()) {
    bookingDateTimeInput.setCustomValidity('Vui lòng chọn thời gian đặt lịch trong tương lai.');
    bookingDateTimeInput.reportValidity();
    return;
  }

  const { station, vehicle, slotIndex } = pendingSlotAction;
  if (station.slotStatus[vehicle][slotIndex].status !== 'free') {
    window.alert('Ô này vừa được chọn bởi người khác. Vui lòng chọn một ô còn trống khác.');
    pendingSlotAction = null;
    bookingPanel.hidden = true;
    renderStations();
    return;
  }

  bookingDateTimeInput.setCustomValidity('');
  const sentToServer = await addAdminNotification({
    type: 'booking', stationId: station.id, stationName: station.name,
    vehicle, slotNumber: slotIndex + 1, bookingAt: new Date(bookingDateTimeInput.value).toISOString()
  });
  pendingSlotAction = null;
  bookingPanel.hidden = true;
  window.alert(sentToServer
    ? 'Đã gửi yêu cầu đặt lịch đến Admin.'
    : 'Yêu cầu chỉ được lưu trên trình duyệt này, chưa gửi được đến máy chủ nên Admin ở thiết bị khác chưa nhận được. Vui lòng kiểm tra kết nối máy chủ và thử lại.');
});
bookingDateTimeInput.addEventListener('input', () => bookingDateTimeInput.setCustomValidity(''));

window.addEventListener('storage', (event) => {
  if (event.key !== STORAGE_KEY) return;
  savedSlots = readSavedSlots();
  stations.forEach(initializeSlots);
  renderStations();
});

const preferredStationInput = document.getElementById('preferredStation');
const preferredVehicleInput = document.getElementById('preferredVehicle');
const stationsSection = document.getElementById('stations');
const stationNavigationLink = document.querySelector('#stationsNavigation .nav-link');

stations.forEach((station) => {
  const option = document.createElement('option');
  option.value = station.id;
  option.textContent = `${station.name} — ${station.address}`;
  preferredStationInput.append(option);
});

function updateVehicleOptions() {
  const station = stations.find((item) => item.id === Number(preferredStationInput.value));
  preferredVehicleInput.innerHTML = '';
  (station?.vehicles || ['motorcycle', 'car']).forEach((vehicle) => {
    const option = document.createElement('option');
    option.value = vehicle;
    option.textContent = vehicle === 'motorcycle' ? 'Xe máy điện' : 'Ô tô điện';
    preferredVehicleInput.append(option);
  });
}

preferredStationInput.addEventListener('change', updateVehicleOptions);
updateVehicleOptions();

const rolePanel = document.getElementById('rolePanel');
const surveyPanel = document.getElementById('surveyPanel');
const adminLoginPanel = document.getElementById('adminLoginPanel');
const adminLoginForm = document.getElementById('adminLoginForm');
const ADMIN_SESSION_KEY = 'tramSacXanhAdminAuthenticated';

function showGuestStationPicker(forBooking = false) {
  bookingIntent = forBooking;
  selectedStationId = null;
  rolePanel.hidden = true;
  adminLoginPanel.hidden = true;
  surveyPanel.hidden = false;
  stationsSection.hidden = true;
  document.getElementById('homeHero').hidden = true;
  document.getElementById('how-it-works').hidden = true;
  document.getElementById('updateLink').textContent = '⌖ Chọn trạm';
}

document.getElementById('chooseUser').addEventListener('click', () => showGuestStationPicker());
document.getElementById('chooseAdmin').addEventListener('click', () => {
  rolePanel.hidden = true;
  adminLoginPanel.hidden = false;
  document.getElementById('adminUsername').focus();
});
document.getElementById('backToRoles').addEventListener('click', () => {
  adminLoginPanel.hidden = true;
  rolePanel.hidden = false;
  document.getElementById('loginError').hidden = true;
});

adminLoginForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const username = document.getElementById('adminUsername').value.trim();
  const password = document.getElementById('adminPassword').value;
  const loginError = document.getElementById('loginError');
  loginError.hidden = true;
  try {
    const response = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    if (response.headers.get('content-type')?.includes('application/json')) {
      const result = await response.json();
      if (!response.ok || !result.token) throw new Error('login-failed');
      sessionStorage.setItem('tramSacXanhAdminApiToken', result.token);
      sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
      window.location.href = 'admin.html';
      return;
    }
  } catch (error) {
    if (error.message === 'login-failed') {
      loginError.hidden = false;
      return;
    }
  }
  // Local demo fallback when the site is opened without the Node.js backend.
  if (username === 'nhom21trambss' && password === 'tramsacnhom21@') {
    sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
    window.location.href = 'admin.html';
    return;
  }
  loginError.hidden = false;
});

if (new URLSearchParams(window.location.search).get('adminLogin') === '1') {
  rolePanel.hidden = true;
  adminLoginPanel.hidden = false;
}

function returnToHome(event) {
  if (event) event.preventDefault();
  bookingIntent = false;
  selectedStationId = null;
  rolePanel.hidden = false;
  adminLoginPanel.hidden = true;
  surveyPanel.hidden = true;
  document.getElementById('homeHero').hidden = true;
  stationsSection.hidden = true;
  document.getElementById('how-it-works').hidden = true;
  document.getElementById('updateLink').textContent = '⌖ Chọn trạm';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('.brand').forEach((brand) => {
  brand.addEventListener('click', returnToHome);
});
document.getElementById('updateLink').addEventListener('click', (event) => {
  event.preventDefault();
  showGuestStationPicker();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
stationNavigationLink.addEventListener('click', returnToHome);

document.getElementById('welcomeForm').addEventListener('submit', (event) => {
  event.preventDefault();
  selectedStationId = Number(preferredStationInput.value);
  selectedVehicle = preferredVehicleInput.value;
  searchInput.value = '';
  document.getElementById('surveyPanel').hidden = true;
  stationsSection.hidden = false;
  document.getElementById('homeHero').hidden = true;
  document.getElementById('how-it-works').hidden = true;
  document.getElementById('updateLink').textContent = '⌖ Chọn trạm khác';
  renderStations();
  stationsSection.scrollIntoView({ behavior: 'smooth' });
});

document.querySelectorAll('.vehicle-tab').forEach((button) => {
  button.addEventListener('click', () => {
    selectedVehicle = button.dataset.vehicle;
    document.querySelectorAll('.vehicle-tab').forEach((tab) => {
      const isActive = tab === button;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-pressed', String(isActive));
    });
    renderStations();
  });
});

searchInput.addEventListener('input', renderStations);
availableOnlyInput.addEventListener('change', renderStations);
sortStationsInput.addEventListener('change', renderStations);

const chargingForm = document.getElementById('chargingForm');
const chargeVehicleInput = document.getElementById('chargeVehicle');
const chargeDurationInput = document.getElementById('chargeDuration');
const paymentMethodInput = document.getElementById('paymentMethod');

function updateChargingEstimate() {
  const vehicle = chargeVehicleInput.value;
  const duration = Number(chargeDurationInput.value);
  const totalElement = document.getElementById('chargingTotal');
  const summaryElement = document.getElementById('chargingSummary');
  if (!Number.isFinite(duration) || duration < 0.5 || duration > 24) {
    totalElement.textContent = '—';
    summaryElement.textContent = 'Chọn thời lượng từ 0,5 đến 24 giờ';
    return;
  }

  const vehicleLabel = vehicle === 'motorcycle' ? 'Xe máy điện' : 'Ô tô điện';
  const durationLabel = `${duration.toLocaleString('vi-VN')} giờ`;
  totalElement.textContent = formatCurrency(Math.round(chargeRates[vehicle] * duration / 500) * 500);
  summaryElement.textContent = `${vehicleLabel} · ${durationLabel} · ${paymentLabels[paymentMethodInput.value]}`;
}

chargingForm.addEventListener('submit', (event) => event.preventDefault());
chargingForm.addEventListener('input', updateChargingEstimate);
chargingForm.addEventListener('change', updateChargingEstimate);
updateChargingEstimate();

function showTime() {
  const now = new Date();
  document.getElementById('currentTime').textContent = `Xem lúc ${now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}`;
}

showTime();
renderStations();
setInterval(() => {
  showTime();
  renderStations();
}, 60000);
