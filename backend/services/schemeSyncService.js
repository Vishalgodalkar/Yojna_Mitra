require('dotenv').config();
const fs = require('fs');
const csv = require('csv-parser');
const path = require('path');
const Scheme = require('../models/Scheme');
const logger = require('../utils/logger');

const FARMER_KEYWORDS = [
  'farmer', 'agriculture', 'crop', 'farming', 'agricultural', 'cultivation',
  'paddy', 'sugarcane', 'irrigation', 'land', 'seed', 'fertilizer', 'manure',
  'horticulture', 'fisheries', 'fisherman', 'livestock', 'dairy', 'poultry',
  'rural', 'kisan', 'krishi', 'agri', 'farm pond', 'soil', 'harvest'
];

const STATE_NAMES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa',
  'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala',
  'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland',
  'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
];

function isFarmerRelated(row) {
  const text = `${row.scheme_name || ''} ${row.details || ''} ${row.tags || ''}`.toLowerCase();
  return FARMER_KEYWORDS.some(kw => text.includes(kw));
}

function mapCategory(csvRow) {
  const cat = (csvRow.schemeCategory || '').toLowerCase();
  const name = (csvRow.scheme_name || '').toLowerCase();
  const details = (csvRow.details || '').toLowerCase();
  const text = `${cat} ${name} ${details}`;

  if (text.includes('irrigation') || text.includes('water')) return 'Irrigation';
  if (text.includes('equipment') || text.includes('machinery') || text.includes('tractor')) return 'Equipment';
  if (text.includes('fisheries') || text.includes('fish')) return 'Fisheries';
  if (text.includes('livestock') || text.includes('animal') || text.includes('cattle') || text.includes('poultry') || text.includes('dairy')) return 'Livestock';
  if (text.includes('horticulture') || text.includes('fruit') || text.includes('vegetable')) return 'Horticulture';
  if (text.includes('rural') || text.includes('village') || text.includes('mgnrega')) return 'Rural Development';
  if (text.includes('social') || text.includes('welfare') || text.includes('pension') || text.includes('insurance')) return 'Social Welfare';
  if (text.includes('business') || text.includes('entrepreneur') || text.includes('loan') || text.includes('credit')) return 'Financial Aid';
  return 'Agriculture'; // default — valid enum value
}

function mapRow(row) {
  const eligibility = row.eligibility
    ? row.eligibility.split('.').map(e => e.trim()).filter(Boolean).slice(0, 10)
    : [];
  const benefits = row.benefits
    ? row.benefits.split('.').map(b => b.trim()).filter(Boolean).slice(0, 10)
    : [];
  const documents = row.documents
    ? row.documents.split('.').map(d => d.trim()).filter(Boolean).slice(0, 15)
    : [];

  let state = 'All';
  if (row.level === 'State') {
    for (const s of STATE_NAMES) {
      if ((row.scheme_name || '').includes(s) || (row.details || '').includes(s)) {
        state = s;
        break;
      }
    }
  }

  const cropTypes = ['Paddy', 'Wheat', 'Sugarcane', 'Cotton', 'Rice', 'Maize', 'Pulses', 'Vegetables'];
  let cropType = 'All';
  for (const crop of cropTypes) {
    if (
      (row.scheme_name || '').toLowerCase().includes(crop.toLowerCase()) ||
      (row.details || '').toLowerCase().includes(crop.toLowerCase())
    ) {
      cropType = crop;
      break;
    }
  }

  return {
    name: (row.scheme_name || '').replace(/^"|"$/g, '').trim(),
    description: (row.details || '').replace(/^"|"$/g, '').trim(),
    category: mapCategory(row),
    state,
    cropType,
    eligibility,
    benefits,
    documents,
    subsidy: row.benefits ? row.benefits.substring(0, 200) : '',
    ministry: row.level === 'Central' ? 'Central Government' : 'State Government',
    applyLink: row.application || '',
    isActive: true
  };
}

// Auto-seeds schemes from updated_data.csv if the DB collection is empty.
async function autoSeedSchemes() {
  try {
    const count = await Scheme.countDocuments();
    if (count > 0) {
      logger.info(`Schemes already present: ${count} records — skipping seed`);
      return count;
    }

    const csvPath = path.join(__dirname, '../../updated_data.csv');
    if (!fs.existsSync(csvPath)) {
      logger.warn('updated_data.csv not found — cannot auto-seed schemes');
      return 0;
    }

    logger.info('No schemes in DB — seeding from updated_data.csv …');
    console.log('\n📥 Auto-seeding schemes from CSV (first run only)...');

    const schemes = await new Promise((resolve, reject) => {
      const rows = [];
      fs.createReadStream(csvPath)
        .pipe(csv())
        .on('data', row => {
          if (isFarmerRelated(row) && row.scheme_name) {
            rows.push(mapRow(row));
          }
        })
        .on('end', () => resolve(rows))
        .on('error', reject);
    });

    if (!schemes.length) {
      logger.warn('No farmer-related schemes found in CSV');
      return 0;
    }

    // Deduplicate by name before inserting
    const unique = [];
    const seen = new Set();
    for (const s of schemes) {
      if (s.name && !seen.has(s.name)) {
        seen.add(s.name);
        unique.push(s);
      }
    }

    const result = await Scheme.insertMany(unique, { ordered: false });
    const msg = `✅ Seeded ${result.length} schemes into DB`;
    logger.info(msg);
    console.log(`\n${msg}\n`);
    return result.length;

  } catch (err) {
    // insertMany with ordered:false can partially succeed — log but don't crash
    if (err.code === 11000) {
      logger.warn('Some schemes skipped (duplicate names)');
      return 0;
    }
    logger.error(`Auto-seed error: ${err.message}`);
    return 0;
  }
}

module.exports = { autoSeedSchemes };
