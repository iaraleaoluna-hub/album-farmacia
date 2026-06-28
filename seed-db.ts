import { getDb } from './server/db';
import { medicines } from './drizzle/schema';
import { sql } from 'drizzle-orm';
import fs from 'fs';
import path from 'path';

async function seed() {
  const db = await getDb();
  if (!db) {
    console.error("Banco de dados não disponível");
    process.exit(1);
  }

  // Verificar se já existem dados
  const existing = await db.select().from(medicines).limit(1);
  if (existing.length > 0) {
    console.log("Banco já populado");
    process.exit(0);
  }

  console.log("Populando banco de dados a partir do HTML...");
  
  const htmlPath = path.join(process.cwd(), 'client/public/index-album.html');
  const html = fs.readFileSync(htmlPath, 'utf-8');
  
  // Regex simples para extrair dados básicos dos cards no HTML
  const cardRegex = /<div class="card" data-name="([^"]+)">[\s\S]*?<h2 class="card-title">([^<]+)<\/h2>[\s\S]*?<span class="badge">([^<]+)<\/span>[\s\S]*?<div class="info-value posology">([^<]+)<\/div>[\s\S]*?<div class="info-value alerts">([^<]+)<\/div>/g;
  
  let match;
  const items = [];
  while ((match = cardRegex.exec(html)) !== null) {
    items.push({
      name: match[2].trim(),
      form: match[3].trim(),
      posology: match[4].trim(),
      observations: match[5].trim(),
      stockStatus: 'available' as const
    });
  }

  if (items.length > 0) {
    await db.insert(medicines).values(items);
    console.log(`✓ ${items.length} medicamentos importados com sucesso`);
  } else {
    console.log("Nenhum medicamento encontrado no HTML");
  }
  
  process.exit(0);
}

seed().catch(console.error);
