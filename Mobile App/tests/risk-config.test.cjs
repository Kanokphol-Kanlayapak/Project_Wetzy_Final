const assert = require('node:assert/strict');
const test = require('node:test');

const {
  NO_DATA_RISK,
  getRiskBackgroundColor,
  getRiskColor,
  getRiskLabel,
  getRiskLevel,
  getRiskMapColor,
} = require('../src/utils/risk-config');

test('maps inclusive percentage boundaries to the shared risk levels', () => {
  const cases = [
    [0, 'low', 'ต่ำ', '#16A34A', '#DCFCE7'],
    [25, 'low', 'ต่ำ', '#16A34A', '#DCFCE7'],
    [26, 'moderate', 'ปานกลาง', '#EAB308', '#FEF9C3'],
    [50, 'moderate', 'ปานกลาง', '#EAB308', '#FEF9C3'],
    [51, 'high', 'สูง', '#F97316', '#FFEDD5'],
    [75, 'high', 'สูง', '#F97316', '#FFEDD5'],
    [76, 'veryHigh', 'สูงมาก', '#B91C1C', '#FEE2E2'],
    [100, 'veryHigh', 'สูงมาก', '#B91C1C', '#FEE2E2'],
  ];

  for (const [probability, key, label, color, backgroundColor] of cases) {
    assert.equal(getRiskLevel(probability).key, key);
    assert.equal(getRiskLabel(probability), label);
    assert.equal(getRiskColor(probability), color);
    assert.equal(getRiskMapColor(probability), color);
    assert.equal(getRiskBackgroundColor(probability), backgroundColor);
  }
});

test('uses the no-data colors and label for missing or invalid percentages', () => {
  for (const probability of [null, undefined, Number.NaN, -1, 101, '25']) {
    assert.equal(getRiskLevel(probability), NO_DATA_RISK);
    assert.equal(getRiskColor(probability), '#64748B');
    assert.equal(getRiskBackgroundColor(probability), '#E2E8F0');
    assert.equal(getRiskLabel(probability), 'ไม่มีข้อมูล');
  }
});
