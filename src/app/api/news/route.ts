// API Route para buscar notícias de cibersegurança
// Este arquivo pode ser usado para integrar com APIs reais de notícias

import { NextRequest, NextResponse } from 'next/server';

interface NewsAPIResponse {
  status: string;
  totalResults: number;
  articles: Array<{
    source: { id: string; name: string };
    author: string;
    title: string;
    description: string;
    url: string;
    urlToImage: string;
    publishedAt: string;
    content: string;
  }>;
}

// Configuração da API de notícias (NewsAPI, Guardian, etc.)
const NEWS_API_CONFIG = {
  // Substitua pela sua chave da NewsAPI
  apiKey: process.env.NEWS_API_KEY || 'your-api-key-here',
  baseUrl: 'https://newsapi.org/v2/everything',
  
  // Termos de busca relacionados à cibersegurança
  queries: [
    'cybersecurity breach',
    'data breach',
    'hacker attack',
    'ransomware',
    'cyber attack',
    'vulnerability disclosure',
    'security patch',
    'phishing attack',
    'malware',
    'cyber threat',
    'hackeamento brasil',
    'vazamento dados brasil',
    'segurança cibernética'
  ]
};

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category') || 'all';
    const location = searchParams.get('location') || 'all';
    
    // Se não tiver API key configurada, retorna dados mockados
    if (!process.env.NEWS_API_KEY || process.env.NEWS_API_KEY === 'your-api-key-here') {
      return NextResponse.json(getMockNews(category, location));
    }

    // Monta query baseada nos filtros
    let query = 'cybersecurity OR "cyber attack" OR hacker OR ransomware OR "data breach"';
    
    if (location === 'brasil') {
      query += ' AND (Brazil OR Brasil OR "América Latina")';
    }
    
    if (category !== 'all') {
      switch (category) {
        case 'breach':
          query += ' AND ("data breach" OR vazamento OR "leak")';
          break;
        case 'vulnerability':
          query += ' AND (vulnerability OR CVE OR patch OR "security flaw")';
          break;
        case 'attack':
          query += ' AND (attack OR ransomware OR malware OR phishing)';
          break;
        case 'defense':
          query += ' AND (defense OR protection OR security OR patch)';
          break;
        case 'regulation':
          query += ' AND (LGPD OR GDPR OR regulation OR compliance OR law)';
          break;
      }
    }

    // Faz a requisição para a API de notícias
    const response = await fetch(
      `${NEWS_API_CONFIG.baseUrl}?q=${encodeURIComponent(query)}&language=pt&sortBy=publishedAt&pageSize=20&apiKey=${NEWS_API_CONFIG.apiKey}`
    );

    if (!response.ok) {
      throw new Error('Failed to fetch news');
    }

    const data: NewsAPIResponse = await response.json();
    
    // Processa e formata os artigos
    const processedArticles = data.articles
      .filter(article => article.title && article.description)
      .map(article => ({
        id: Buffer.from(article.url).toString('base64').slice(0, 16),
        title: article.title,
        summary: article.description,
        content: article.content || article.description,
        source: article.source.name,
        publishedAt: article.publishedAt,
        url: article.url,
        imageUrl: article.urlToImage,
        category: categorizeArticle(article.title, article.description),
        severity: getSeverityLevel(article.title, article.description),
        location: getLocation(article.title, article.description),
        tags: extractTags(article.title, article.description)
      }))
      .slice(0, 10); // Limita a 10 artigos

    return NextResponse.json({
      success: true,
      articles: processedArticles,
      total: processedArticles.length
    });

  } catch (error) {
    console.error('Error fetching news:', error);
    
    // Em caso de erro, retorna dados mockados
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category') || 'all';
    const location = searchParams.get('location') || 'all';
    return NextResponse.json(getMockNews(category, location));
  }
}

// Função para categorizar artigos baseado no conteúdo
function categorizeArticle(title: string, description: string): string {
  const text = (title + ' ' + description).toLowerCase();
  
  if (text.includes('breach') || text.includes('vazamento') || text.includes('leak')) {
    return 'breach';
  }
  if (text.includes('vulnerability') || text.includes('cve') || text.includes('patch')) {
    return 'vulnerability';
  }
  if (text.includes('attack') || text.includes('ransomware') || text.includes('malware')) {
    return 'attack';
  }
  if (text.includes('defense') || text.includes('protection') || text.includes('security')) {
    return 'defense';
  }
  if (text.includes('lgpd') || text.includes('gdpr') || text.includes('regulation')) {
    return 'regulation';
  }
  
  return 'attack'; // default
}

// Função para determinar nível de severidade
function getSeverityLevel(title: string, description: string): string {
  const text = (title + ' ' + description).toLowerCase();
  
  if (text.includes('critical') || text.includes('major') || text.includes('milhões') || text.includes('government')) {
    return 'critical';
  }
  if (text.includes('serious') || text.includes('importante') || text.includes('widespread')) {
    return 'high';
  }
  if (text.includes('moderate') || text.includes('medium') || text.includes('companies')) {
    return 'medium';
  }
  
  return 'low';
}

// Função para determinar localização
function getLocation(title: string, description: string): string {
  const text = (title + ' ' + description).toLowerCase();
  
  if (text.includes('brasil') || text.includes('brazil') || text.includes('brazilian')) {
    return 'brasil';
  }
  
  return 'mundial';
}

// Função para extrair tags relevantes
function extractTags(title: string, description: string): string[] {
  const text = (title + ' ' + description).toLowerCase();
  const tags: string[] = [];
  
  const keywords = [
    'ransomware', 'phishing', 'malware', 'ddos', 'sql injection',
    'xss', 'vulnerability', 'patch', 'update', 'microsoft',
    'google', 'apple', 'android', 'windows', 'ios',
    'government', 'hospital', 'bank', 'financial',
    'lgpd', 'gdpr', 'compliance', 'regulation'
  ];
  
  keywords.forEach(keyword => {
    if (text.includes(keyword)) {
      tags.push(keyword.charAt(0).toUpperCase() + keyword.slice(1));
    }
  });
  
  return tags.slice(0, 5); // Máximo 5 tags
}

// Função que retorna dados mockados quando a API não está disponível
function getMockNews(category: string, location: string) {
  const mockArticles = [
    {
      id: '1',
      title: 'Novo ransomware ataca sistemas hospitalares no Brasil',
      summary: 'Grupo criminoso exige resgate de R$ 10 milhões após criptografar dados de 15 hospitais brasileiros.',
      content: 'Um novo tipo de ransomware foi detectado atacando especificamente sistemas hospitalares no Brasil. O malware, batizado de "HealthLocker", conseguiu penetrar nas redes de 15 hospitais em diferentes estados...',
      source: 'Folha de S.Paulo',
      publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 horas atrás
      url: 'https://folha.uol.com.br/ransomware-hospitais',
      imageUrl: '/api/placeholder/400/200',
      category: 'attack',
      severity: 'critical',
      location: 'brasil',
      tags: ['Ransomware', 'Hospitais', 'Saúde']
    },
    {
      id: '2',
      title: 'Microsoft corrige vulnerabilidade crítica no Windows',
      summary: 'Falha permitia execução remota de código e afetava mais de 1 bilhão de dispositivos Windows.',
      content: 'A Microsoft lançou hoje uma atualização de segurança emergencial para corrigir uma vulnerabilidade crítica descoberta no Windows...',
      source: 'TechCrunch',
      publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), // 4 horas atrás
      url: 'https://techcrunch.com/microsoft-patch',
      imageUrl: '/api/placeholder/400/200',
      category: 'vulnerability',
      severity: 'critical',
      location: 'mundial',
      tags: ['Microsoft', 'Windows', 'Patch']
    }
  ];

  return {
    success: true,
    articles: mockArticles.filter(article => {
      const categoryMatch = category === 'all' || article.category === category;
      const locationMatch = location === 'all' || article.location === location;
      return categoryMatch && locationMatch;
    }),
    total: mockArticles.length,
    mock: true
  };
}
