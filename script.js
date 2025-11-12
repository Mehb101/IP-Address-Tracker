const form = document.querySelector('form');
const ipInput = document.getElementById('ip-input');
const ipEl = document.getElementById('ip-info');
const locationEl = document.getElementById('location-info');
const timezoneEl = document.getElementById('time-info');
const ispEl = document.getElementById('isp-info');

const map = L.map('map').setView([0, 0], 13);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

const locationIcon = L.icon({
  iconUrl: 'images/icon-location.svg',
  iconSize: [35, 35],
  iconAnchor: [15, 15]
});

let marker = L.marker([0, 0], { icon: locationIcon }).addTo(map);

async function getIpDetails(ip = '') {
  const apiKey = 'at_FQDtspCOL16ykVv4WBN8Ux3vTNedI';
  const url = `https://geo.ipify.org/api/v2/country,city?apiKey=${apiKey}&ipAddress=${ip}`;

    try{
        const response = await fetch(url);
        if (!response.ok) throw new Error('Failed to fetch IP data');
        const data = await response.json();
        updateUI(data);
    } catch (error) {
    console.error('Error fetching IP info:', error.message);
  }
}


function updateUI(data) {
  ipEl.textContent = data.ip;
  locationEl.textContent = `${data.location.city}, ${data.location.region}, ${data.location.country}`;
  timezoneEl.textContent = `UTC ${data.location.timezone}`;
  ispEl.textContent = data.isp;

  const { lat, lng } = data.location;
  marker.setLatLng([lat, lng]);
  map.setView([lat, lng], 13);
  marker.bindPopup(`<b>${data.ip}</b>`).openPopup();
}


form.addEventListener('submit', (e) => {
  e.preventDefault();
  const ipValue = ipInput.value.trim();
  getIpDetails(ipValue);
  form.reset();
});


window.addEventListener('load', () => {
  getIpDetails();
});
