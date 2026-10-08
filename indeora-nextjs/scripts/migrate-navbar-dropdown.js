import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();

async function migrate() {
  const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '1234',
    database: process.env.DB_NAME || 'indeora_db',
    port: process.env.DB_PORT || 3306,
  });

  try {
    // Add category column if not exists
    try {
      await pool.query('ALTER TABLE navbar_links ADD COLUMN category VARCHAR(100) DEFAULT NULL');
      console.log('Category column added to navbar_links');
    } catch (e) {
      if (e.code === 'ER_DUP_FIELDNAME') {
        console.log('Category column already exists');
      } else {
        throw e;
      }
    }

    // Seed dropdown links
    const dropdownLinks = [
      { label: 'Destinations', url: '/destinations', category: "EXPLORER L'INDE" },
      { label: 'Nos voyages', url: '/voyages', category: "EXPLORER L'INDE" },
      { label: 'Inspirations & festivals', url: '/inspirations', category: "EXPLORER L'INDE" },
      { label: 'Voyage sur mesure', url: '/sur-mesure', category: "EXPLORER L'INDE" },
      { label: 'Yoga & Ayurveda', url: '/yoga', category: "EXPLORER L'INDE" },
      { label: 'Notre équipe', url: '/equipe', category: 'LA MAISON INDEORA' },
      { label: "L'esprit Indeora", url: '/esprit', category: 'LA MAISON INDEORA' },
      { label: 'Expériences en Inde', url: '/experiences', category: 'LA MAISON INDEORA' },
      { label: 'Guide pratique', url: '/conseils-pratiques', category: 'LA MAISON INDEORA' },
      { label: 'Questions fréquentes', url: '/faq', category: 'LA MAISON INDEORA' },
      { label: 'Parlons de votre voyage', url: '/contact', category: 'LA MAISON INDEORA' },
    ];

    let order = 10;
    for (const link of dropdownLinks) {
      // Check if exists
      const [existing] = await pool.query('SELECT id FROM navbar_links WHERE label = ? AND position = "dropdown"', [link.label]);
      if (existing.length === 0) {
        await pool.query(
          'INSERT INTO navbar_links (label, url, position, is_button, order_index, category) VALUES (?, ?, ?, ?, ?, ?)',
          [link.label, link.url, 'dropdown', false, order, link.category]
        );
        order++;
      }
    }
    console.log('Dropdown links seeded successfully.');

  } catch (err) {
    console.error(err);
  } finally {
    await pool.end();
    process.exit(0);
  }
}

migrate();
