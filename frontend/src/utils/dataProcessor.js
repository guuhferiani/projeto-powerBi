export function normalizeData(data) {
  if (!data || data.length === 0) return { normalizedData: [], error: "Planilha vazia." };
  
  const sample = data.find(row => Object.keys(row).length > 0) || {};
  const keys = Object.keys(sample);
  
  // Function to search ignoring case and accents
  const normalizeString = (str) => str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "").trim();
  const normalizedKeys = keys.map(normalizeString);
  
  const findKey = (patterns) => {
    const idx = normalizedKeys.findIndex(k => patterns.some(p => k.includes(p)));
    return idx >= 0 ? keys[idx] : null;
  };
  
  // Tentar mapear automaticamente colunas:
  const mapping = {
    ano: findKey(['ano', 'year']),
    pais: findKey(['pais', 'country']),
    fabricante: findKey(['fabricante', 'marca', 'manufacturer']),
    categoria: findKey(['categoria', 'category', 'grupo']),
    produto: findKey(['produto', 'item', 'product']),
    valorVendido: findKey(['valor', 'vendid', 'receita', 'venda', 'revenue']),
    lucro: findKey(['lucro', 'profit']),
    quantidade: findKey(['quantidade', 'qtd', 'quantity'])
  };

  // Verifica Colunas Essenciais
  const essential = [
    { label: 'Produto', key: mapping.produto },
    { label: 'Valor Vendido', key: mapping.valorVendido },
    { label: 'Quantidade', key: mapping.quantidade }
  ];
  
  const missing = essential.filter(item => !item.key).map(item => item.label);
  
  if (missing.length > 0) {
    return { error: `Estão faltando colunas essenciais na base de dados: ${missing.join(', ')}.` };
  }

  const normalizedData = data.map(item => {
    return {
      ano: String(item[mapping.ano]) || new Date().getFullYear().toString(),
      pais: String(item[mapping.pais] || 'Indefinido'),
      fabricante: String(item[mapping.fabricante] || 'Indefinido'),
      categoria: String(item[mapping.categoria] || 'Outros'),
      produto: String(item[mapping.produto] || 'Desconhecido'),
      valorVendido: parseFloat(item[mapping.valorVendido]) || 0,
      lucro: parseFloat(item[mapping.lucro]) || 0,
      quantidade: parseInt(item[mapping.quantidade]) || 1,
      original: item
    };
  }).filter(item => item.valorVendido > 0 || item.quantidade > 0);
  
  return { normalizedData, error: null };
}

export function computeKPIs(data) {
  const totalRevenue = data.reduce((acc, curr) => acc + curr.valorVendido, 0);
  const totalProfit = data.reduce((acc, curr) => acc + curr.lucro, 0);
  const totalOrders = data.length;
  const profitMargin = totalRevenue > 0 ? (totalProfit / totalRevenue) * 100 : 0;
  
  return {
    totalRevenue,
    totalProfit,
    totalOrders,
    profitMargin
  };
}

export function generateChartData(data) {
  const reduceByField = (field) => {
    const reduced = data.reduce((acc, item) => {
      const key = item[field] || 'Outros';
      if (!acc[key]) acc[key] = 0;
      acc[key] += item.valorVendido;
      return acc;
    }, {});
    
    return Object.entries(reduced)
      .map(([name, value]) => ({ name, value }))
      .sort((a,b) => b.value - a.value);
  };

  const yearlyChart = [...reduceByField('ano')].sort((a,b) => a.name.localeCompare(b.name));
  const categoryChart = reduceByField('categoria');
  const countryChart = reduceByField('pais');
  const manufacturerChart = reduceByField('fabricante');
  const productRankingChart = reduceByField('produto').slice(0, 10);

  return {
    yearlyChart,
    categoryChart,
    countryChart,
    manufacturerChart,
    productRankingChart
  };
}
