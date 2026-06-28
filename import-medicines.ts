import mysql from 'mysql2/promise';
import fs from 'fs';

const medicinesData = JSON.parse(fs.readFileSync('/home/ubuntu/medicines_data.json', 'utf-8'));

const connection = await mysql.createConnection(process.env.DATABASE_URL!);

try {
  for (const medicine of medicinesData) {
    await connection.execute(
      'INSERT INTO medicines (name, dosage, form, posology, observations, stockStatus) VALUES (?, ?, ?, ?, ?, ?)',
      [
        medicine.name,
        medicine.dosage || null,
        medicine.form,
        medicine.posology,
        medicine.observations,
        medicine.stockStatus
      ]
    );
  }
  console.log(`✓ ${medicinesData.length} medicamentos importados com sucesso`);
} catch (error) {
  console.error('Erro ao importar medicamentos:', error);
} finally {
  await connection.end();
}
