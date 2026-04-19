import fs from 'fs';
import xlsx from 'xlsx';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log("Iniciando ETL dos dados base...");

const dimsPath = path.join(__dirname, 'USSales', 'bi_dimensions.xlsx');
const wbDims = xlsx.readFile(dimsPath);

// Produtos
const productRaw = xlsx.utils.sheet_to_json(wbDims.Sheets['product'], { header: 1 });
const products = {};
let currentCategory = 'Mix';
for (let i = 2; i < productRaw.length; i++) {
  const row = productRaw[i];
  if (!row || !row[0]) continue;
  if (row[2]) currentCategory = row[2];

  products[row[0]] = {
    name: String(row[1]).split('|')[0], // Clean name
    category: currentCategory,
    manufacturerId: row[3]
  };
}

// Fabricantes
const manRaw = xlsx.utils.sheet_to_json(wbDims.Sheets['manufacturer'], { header: 1 });
const manufacturers = {};
const manIds = manRaw[1].slice(1);
const manNames = manRaw[2].slice(1);
manIds.forEach((id, index) => {
  manufacturers[id] = manNames[index];
});

// Processar Vendas (US + Int)
const masterData = [];

function loadSales(filePath, defaultCountry) {
    if (!fs.existsSync(filePath)) return;
    const salesFile = fs.readFileSync(filePath, 'utf-8');
    const lines = salesFile.split('\n');

    for (let i = 1; i < Math.min(lines.length, 60000); i++) { 
    const line = lines[i].trim();
    if (!line) continue;
    const parts = line.split(',');
    if (parts.length < 5) continue;
    
    const pId = parseInt(parts[0]);
    const dateStr = parts[1];
    const units = parseInt(parts[3]) || 1;
    const revenue = parseFloat(parts[4]) || 0;
    const country = parts[5] || defaultCountry;
    
    const prod = products[pId] || {};
    const manuf = manufacturers[prod.manufacturerId] || 'Outros';

    masterData.push({
        ano: dateStr.split('-')[0],
        produto: prod.name || 'Desconhecido',
        categoria: prod.category || 'Outros',
        fabricante: manuf,
        pais: country,
        quantidade: units,
        valorVendido: parseFloat(revenue.toFixed(2)),
        lucro: parseFloat((revenue * 0.25).toFixed(2)) // Margem estática para ex
    });
    }
}

loadSales(path.join(__dirname, 'USSales', 'sales.csv'), 'USA');
loadSales(path.join(__dirname, 'InternationalSales', 'Canada.csv'), 'Canada');
loadSales(path.join(__dirname, 'InternationalSales', 'Australia.csv'), 'Australia');

fs.writeFileSync(path.join(__dirname, 'master_dataset.json'), JSON.stringify(masterData));
console.log("ETL concluído com sucesso. Gerou", masterData.length, "registros para o Front-End!");
