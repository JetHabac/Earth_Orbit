const canvas = document.getElementById('simulationCanvas');
const ctx = canvas.getContext('2d');
const timeSlider = document.getElementById('timeSlider');
const monthSlider = document.getElementById('monthSlider');
const timeValue = document.getElementById('timeValue');
const monthValue = document.getElementById('monthValue');
const solsticeInfo = document.getElementById('solsticeInfo');
const latitudeInput = document.getElementById('latitude');
const longitudeInput = document.getElementById('longitude');
const sunInfo = document.getElementById('sunInfo');
const shadowInfo = document.getElementById('shadowInfo');

const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

const BUILDING_WIDTH = 60;
const BUILDING_HEIGHT = 120;
const BASE_SUN_ELEVATION = 150;

timeSlider.addEventListener('input', updateSimulation);
monthSlider.addEventListener('input', updateSimulation);
latitudeInput.addEventListener('input', updateSimulation);
longitudeInput.addEventListener('input', updateSimulation);

function updateSimulation() {
    const time = parseFloat(timeSlider.value);
    const month = parseInt(monthSlider.value);
    const latitude = parseFloat(latitudeInput.value);
    const longitude = parseFloat(longitudeInput.value);

    updateDisplay(time, month);
    const sunPosition = calculateSunPosition(time, month, latitude, longitude);
    drawSimulation(time, month, sunPosition);
    checkSolstice(month);
}

function updateDisplay(time, month) {
    timeValue.textContent = `${Math.floor(time)}:${((time % 1) * 60).toFixed(0).padStart(2, '0')}`;
    monthValue.textContent = months[month - 1];
}

function drawSimulation(time, month, sunPosition) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawSky(time);
    drawGround();
    drawBuilding();
    drawSun(time, sunPosition);
    drawShadow(sunPosition.elevation, sunPosition.azimuth);

    const sunElevationDeg = (sunPosition.elevation * (180 / Math.PI)).toFixed(1);
    const sunAzimuthDeg = (sunPosition.azimuth * (180 / Math.PI)).toFixed(1);
    sunInfo.textContent = `Sun Elevation: ${sunElevationDeg}° | Sun Azimuth: ${sunAzimuthDeg}°`;
}

function drawSky(time) {
    ctx.fillStyle = time >= 5 && time <= 19 ? '#87CEEB' : '#001a33';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawGround() {
    ctx.fillStyle = '#2ecc71';
    ctx.fillRect(0, canvas.height * 0.7, canvas.width, canvas.height * 0.3);
}

function drawBuilding() {
    const buildingX = canvas.width / 2 - BUILDING_WIDTH / 2;
    const buildingY = canvas.height * 0.7 - BUILDING_HEIGHT;
    ctx.fillStyle = '#7f8c8d';
    ctx.fillRect(buildingX, buildingY, BUILDING_WIDTH, BUILDING_HEIGHT);
}

function drawSun(time, sunPosition) {
    if (time >= 5 && time <= 19) {
        const sunX = ((sunPosition.hourAngle + Math.PI) / (2 * Math.PI)) * canvas.width;
        const sunY = canvas.height * 0.7 - BASE_SUN_ELEVATION - (sunPosition.elevation * 80);
        ctx.fillStyle = 'yellow';
        ctx.beginPath();
        ctx.arc(sunX, sunY, 15, 0, Math.PI * 2);
        ctx.fill();
    }
}

function drawShadow(sunElevation, sunAzimuth) {
    if (sunElevation <= 0) return; // No shadow at night

    const buildingX = canvas.width / 2 - BUILDING_WIDTH / 2;
    const buildingY = canvas.height * 0.7 - BUILDING_HEIGHT;
    const shadowLength = BUILDING_HEIGHT / Math.tan(sunElevation);

    const shadowStartX = buildingX + BUILDING_WIDTH / 2;
    const shadowStartY = buildingY + BUILDING_HEIGHT;
    const shadowEndX = shadowStartX + Math.sin(sunAzimuth) * shadowLength;
    const shadowEndY = shadowStartY + Math.cos(sunAzimuth) * shadowLength;

    const gradient = ctx.createLinearGradient(shadowStartX, shadowStartY, shadowEndX, shadowEndY);
    gradient.addColorStop(0, 'rgba(0, 0, 0, 0.3)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.moveTo(shadowStartX, shadowStartY);
    ctx.lineTo(shadowEndX, shadowEndY);
    ctx.lineTo(shadowEndX + 10, shadowEndY); // Adds thickness
    ctx.lineTo(shadowStartX + 10, shadowStartY);
    ctx.fill();

    const shadowLengthMeters = shadowLength.toFixed(2);
    shadowInfo.textContent = `Shadow Length: ${shadowLengthMeters} meters`;
}

function calculateSunPosition(time, month, latitude, longitude) {
    const latitudeRad = latitude * Math.PI / 180;
    const dayOfYear = Math.floor((month - 1) * 30.44 + time);
    const gamma = 2 * Math.PI / 365 * (dayOfYear - 1 + 0.5);
    const eqtime = 229.18 * (0.000075 + 0.001868 * Math.cos(gamma) - 0.032077 * Math.sin(gamma)
                             - 0.014615 * Math.cos(2 * gamma) - 0.040849 * Math.sin(2 * gamma));
    const decl = 0.006918 - 0.399912 * Math.cos(gamma) + 0.070257 * Math.sin(gamma)
                 - 0.006758 * Math.cos(2 * gamma) + 0.000907 * Math.sin(2 * gamma)
                 - 0.002697 * Math.cos(3 * gamma) + 0.00148 * Math.sin(3 * gamma);
    const timeOffset = eqtime + 4 * longitude - 60;
    const tst = (time + timeOffset / 60) * 60;
    const haDeg = (tst / 4) - 180;
    const haRad = haDeg * Math.PI / 180;

    const sinElevation = Math.sin(decl) * Math.sin(latitudeRad) + Math.cos(decl) * Math.cos(latitudeRad) * Math.cos(haRad);
    const sunElevation = Math.asin(sinElevation);

    const cosAzimuth = (Math.sin(decl) - Math.sin(sunElevation) * Math.sin(latitudeRad)) / (Math.cos(sunElevation) * Math.cos(latitudeRad));
    let sunAzimuth = Math.acos(Math.min(Math.max(cosAzimuth, -1), 1));
    sunAzimuth = haDeg > 0 ? 2 * Math.PI - sunAzimuth : sunAzimuth;

    return {
        elevation: sunElevation,
        azimuth: sunAzimuth,
        hourAngle: haRad
    };
}

function checkSolstice(month) {
    solsticeInfo.textContent = month === 6 ? '☀️ Summer Solstice (Longest Day)' :
                             month === 12 ? '❄️ Winter Solstice (Shortest Day)' : '';
}

updateSimulation();
