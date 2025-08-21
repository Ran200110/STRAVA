// script.js
const form = document.getElementById('activityForm');
const activityList = document.getElementById('activityList');
const totalDistanceEl = document.getElementById('totalDistance');
const totalCaloriesEl = document.getElementById('totalCalories');

let activities = JSON.parse(localStorage.getItem('activities')) || [];

// Fungsi: Hitung kecepatan (km/jam)
function hitungKecepatan(jarak, menit) {
  const jam = menit / 60;
  return jam > 0 ? (jarak / jam).toFixed(2) : 0;
}

// Fungsi: Estimasi kalori (sederhana)
function hitungKalori(jenis, jarak) {
  const faktor = jenis === 'Lari' ? 70 : 40; // kal/km
  return Math.round(jarak * faktor);
}

// Fungsi: Tampilkan aktivitas
function tampilkanAktivitas() {
  activityList.innerHTML = '';
  let totalDistance = 0;
  let totalCalories = 0;

  activities.forEach((act, index) => {
    const tr = document.createElement('tr');

    const kecepatan = hitungKecepatan(act.distance, act.duration);
    const kalori = hitungKalori(act.type, act.distance);

    totalDistance += act.distance;
    totalCalories += kalori;

    tr.innerHTML = `
      <td>${act.type}</td>
      <td>${act.distance}</td>
      <td>${act.duration}</td>
      <td>${act.date}</td>
      <td>${kecepatan}</td>
      <td>${kalori}</td>
      <td><button class="delete" data-index="${index}">Hapus</button></td>
    `;

    activityList.appendChild(tr);
  });

  totalDistanceEl.textContent = totalDistance.toFixed(2);
  totalCaloriesEl.textContent = totalCalories;
}

// Tambah aktivitas
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const type = document.getElementById('type').value;
  const distance = parseFloat(document.getElementById('distance').value);
  const duration = parseFloat(document.getElementById('duration').value);
  const date = document.getElementById('date').value;

  const newActivity = { type, distance, duration, date };
  activities.push(newActivity);

  // Simpan ke localStorage
  localStorage.setItem('activities', JSON.stringify(activities));

  // Tampilkan ulang
  tampilkanAktivitas();
  form.reset();
});

// Hapus aktivitas
activityList.addEventListener('click', (e) => {
  if (e.target.classList.contains('delete')) {
    const index = e.target.dataset.index;
    activities.splice(index, 1);
    localStorage.setItem('activities', JSON.stringify(activities));
    tampilkanAktivitas();
  }
});

// Inisialisasi saat halaman dimuat
tampilkanAktivitas();