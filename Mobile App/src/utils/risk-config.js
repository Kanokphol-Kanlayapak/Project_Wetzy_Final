const RISK_LEVELS = Object.freeze([
  Object.freeze({ key: 'low', label: 'ต่ำ', min: 0, max: 25, color: '#16A34A', backgroundColor: '#DCFCE7' }),
  Object.freeze({ key: 'moderate', label: 'ปานกลาง', min: 25, max: 50, color: '#EAB308', backgroundColor: '#FEF9C3' }),
  Object.freeze({ key: 'high', label: 'สูง', min: 50, max: 75, color: '#F97316', backgroundColor: '#FFEDD5' }),
  Object.freeze({ key: 'veryHigh', label: 'สูงมาก', min: 75, max: 100, color: '#B91C1C', backgroundColor: '#FEE2E2' }),
]);

const NO_DATA_RISK = Object.freeze({
  key: 'noData',
  label: 'ไม่มีข้อมูล',
  min: null,
  max: null,
  color: '#64748B',
  backgroundColor: '#E2E8F0',
});

function getRiskLevel(probabilityPercent) {
  if (
    typeof probabilityPercent !== 'number'
    || !Number.isFinite(probabilityPercent)
    || probabilityPercent < 0
    || probabilityPercent > 100
  ) {
    return NO_DATA_RISK;
  }

  return RISK_LEVELS.find(({ max }) => probabilityPercent <= max) || NO_DATA_RISK;
}

function getRiskColor(probabilityPercent) {
  return getRiskLevel(probabilityPercent).color;
}

function getRiskBackgroundColor(probabilityPercent) {
  return getRiskLevel(probabilityPercent).backgroundColor;
}

function getRiskMapColor(probabilityPercent) {
  return getRiskColor(probabilityPercent);
}

function getRiskLabel(probabilityPercent) {
  return getRiskLevel(probabilityPercent).label;
}

module.exports = {
  RISK_LEVELS,
  NO_DATA_RISK,
  getRiskLevel,
  getRiskColor,
  getRiskBackgroundColor,
  getRiskMapColor,
  getRiskLabel,
};
