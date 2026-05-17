require('dotenv').config();
const fs = require('fs');
const csv = require('csv-parser');
const mongoose = require('mongoose');

// Connect to MongoDB — uses same database as the app
mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/farmer-app")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.log(err));

// Scheme Model (same as in index.js)
const schemeSchema = new mongoose.Schema({
  name: String,
  description: String,
  category: String,
  state: String,
  cropType: String,
  maxLand: Number,
  maxIncome: Number,
  eligibility: [String],
  benefits: [String],
  documents: [String],
  subsidy: String,
  duration: String,
  ministry: String,
  faqs: [{
    question: String,
    answer: String
  }],
  applyLink: String,
  youtubeVideo: String,
  image: String
});

const Scheme = mongoose.model("Scheme", schemeSchema);

// Keywords to identify farmer-related schemes
const farmerKeywords = [
  'farmer', 'agriculture', 'crop', 'farming', 'agricultural', 'cultivation',
  'paddy', 'sugarcane', 'irrigation', 'land', 'seed', 'fertilizer', 'manure',
  'horticulture', 'fisheries', 'fisherman', 'livestock', 'dairy', 'poultry',
  'rural', 'kisan', 'krishi', 'agri', 'farm pond', 'soil', 'harvest'
];

// Function to check if scheme is farmer-related
function isFarmerRelated(scheme) {
  const searchText = `${scheme.scheme_name} ${scheme.details} ${scheme.tags}`.toLowerCase();
  return farmerKeywords.some(keyword => searchText.includes(keyword));
}

// Function to parse and map CSV data to our schema
function mapSchemeData(csvRow) {
  // Extract eligibility criteria
  const eligibility = csvRow.eligibility ? 
    csvRow.eligibility.split('.').filter(e => e.trim().length > 0).map(e => e.trim()) : [];
  
  // Extract benefits
  const benefits = csvRow.benefits ? 
    csvRow.benefits.split('.').filter(b => b.trim().length > 0).map(b => b.trim()) : [];
  
  // Extract documents
  const documents = csvRow.documents ? 
    csvRow.documents.split('.').filter(d => d.trim().length > 0).map(d => d.trim()) : [];
  
  // Determine category based on schemeCategory
  let category = 'General';
  if (csvRow.schemeCategory) {
    if (csvRow.schemeCategory.includes('Agriculture')) category = 'Agriculture';
    else if (csvRow.schemeCategory.includes('Social')) category = 'Social Welfare';
    else if (csvRow.schemeCategory.includes('Business')) category = 'Business';
    else if (csvRow.schemeCategory.includes('Education')) category = 'Education';
  }
  
  // Determine state
  let state = 'All';
  if (csvRow.level === 'State') {
    // Try to extract state from scheme name or details
    const stateNames = ['Andhra Pradesh', 'Maharashtra', 'Karnataka', 'Tamil Nadu', 'Kerala', 
                        'Gujarat', 'Rajasthan', 'Madhya Pradesh', 'Uttar Pradesh', 'Bihar',
                        'West Bengal', 'Odisha', 'Punjab', 'Haryana', 'Jharkhand', 'Chhattisgarh',
                        'Uttarakhand', 'Himachal Pradesh', 'Assam', 'Tripura', 'Meghalaya',
                        'Manipur', 'Nagaland', 'Goa', 'Arunachal Pradesh', 'Mizoram', 'Sikkim',
                        'Telangana', 'Puducherry', 'Jammu', 'Kashmir', 'Lakshadweep'];
    
    for (const stateName of stateNames) {
      if (csvRow.scheme_name.includes(stateName) || csvRow.details.includes(stateName)) {
        state = stateName;
        break;
      }
    }
  }
  
  // Determine crop type (if applicable)
  let cropType = 'All';
  const cropTypes = ['Paddy', 'Wheat', 'Sugarcane', 'Cotton', 'Rice', 'Maize', 'Pulses', 'Vegetables'];
  for (const crop of cropTypes) {
    if (csvRow.scheme_name.toLowerCase().includes(crop.toLowerCase()) || 
        csvRow.details.toLowerCase().includes(crop.toLowerCase())) {
      cropType = crop;
      break;
    }
  }
  
  return {
    name: csvRow.scheme_name.replace(/^"|"$/g, '').trim(),
    description: csvRow.details.replace(/^"|"$/g, '').trim(),
    category: category,
    state: state,
    cropType: cropType,
    maxLand: null, // Not available in CSV
    maxIncome: null, // Not available in CSV
    eligibility: eligibility.slice(0, 10), // Limit to 10 items
    benefits: benefits.slice(0, 10), // Limit to 10 items
    documents: documents.slice(0, 15), // Limit to 15 items
    subsidy: csvRow.benefits ? csvRow.benefits.substring(0, 200) : '',
    duration: '', // Not available in CSV
    ministry: csvRow.level === 'Central' ? 'Central Government' : 'State Government',
    faqs: [],
    applyLink: csvRow.application || '',
    youtubeVideo: '',
    image: ''
  };
}

// Main import function
async function importSchemes() {
  const schemes = [];
  let totalCount = 0;
  let farmerRelatedCount = 0;
  
  console.log('📖 Reading CSV file...');
  
  fs.createReadStream('updated_data.csv')
    .pipe(csv())
    .on('data', (row) => {
      totalCount++;
      if (isFarmerRelated(row)) {
        farmerRelatedCount++;
        const mappedScheme = mapSchemeData(row);
        schemes.push(mappedScheme);
      }
    })
    .on('end', async () => {
      console.log(`\n📊 CSV Processing Complete:`);
      console.log(`   Total schemes in CSV: ${totalCount}`);
      console.log(`   Farmer-related schemes found: ${farmerRelatedCount}`);
      
      if (schemes.length === 0) {
        console.log('\n⚠️  No farmer-related schemes found to import.');
        process.exit(0);
      }
      
      try {
        // Clear existing schemes (optional - comment out if you want to keep existing data)
        console.log('\n🗑️  Clearing existing schemes...');
        await Scheme.deleteMany({});
        
        // Insert new schemes
        console.log('💾 Importing schemes to MongoDB...');
        const result = await Scheme.insertMany(schemes);
        
        console.log(`\n✅ Successfully imported ${result.length} farmer-related schemes!`);
        console.log('\n📋 Sample schemes imported:');
        result.slice(0, 5).forEach((scheme, index) => {
          console.log(`   ${index + 1}. ${scheme.name}`);
        });
        
        console.log('\n🎉 Import completed successfully!');
        process.exit(0);
      } catch (error) {
        console.error('\n❌ Error importing schemes:', error);
        process.exit(1);
      }
    })
    .on('error', (error) => {
      console.error('❌ Error reading CSV file:', error);
      process.exit(1);
    });
}

// Run the import
importSchemes();

// Made with Bob
