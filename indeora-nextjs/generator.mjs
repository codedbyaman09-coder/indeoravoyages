import pool from './backend/config/database.js';
import fs from 'fs';

async function buildSeeder() {
  console.log('Fetching live data from database...');
  const [admins] = await pool.query('SELECT * FROM admins ORDER BY id ASC');
  const [navbar_links] = await pool.query('SELECT * FROM navbar_links ORDER BY id ASC');
  const [destination_ctas] = await pool.query('SELECT * FROM destination_ctas ORDER BY id ASC');
  const [destination_mores] = await pool.query('SELECT * FROM destination_mores ORDER BY id ASC');
  const [destination_places] = await pool.query('SELECT * FROM destination_places ORDER BY id ASC');
  const [destination_preparations] = await pool.query('SELECT * FROM destination_preparations ORDER BY id ASC');
  const [destination_questions] = await pool.query('SELECT * FROM destination_questions ORDER BY id ASC');
  const [destination_themes] = await pool.query('SELECT * FROM destination_themes ORDER BY id ASC');
  const [destination_whys] = await pool.query('SELECT * FROM destination_whys ORDER BY id ASC');
  const [settings] = await pool.query('SELECT * FROM settings ORDER BY id ASC');

  console.log('Rows count:', {
    admins: admins.length,
    navbar_links: navbar_links.length,
    destination_ctas: destination_ctas.length,
    destination_mores: destination_mores.length,
    destination_places: destination_places.length,
    destination_preparations: destination_preparations.length,
    destination_questions: destination_questions.length,
    destination_themes: destination_themes.length,
    destination_whys: destination_whys.length,
    settings: settings.length
  });

  const output = [];
  output.push("import pool from './backend/config/database.js';");
  output.push("import bcrypt from 'bcryptjs';");
  output.push("");
  output.push("/**");
  output.push(" * ==========================================================================");
  output.push(" * INDEORA COMPLETE PROJECT MASTER SEEDER (SINGLE MASTER FILE)");
  output.push(" * ==========================================================================");
  output.push(" * All database tables, initial admin accounts, configurations, and full page");
  output.push(" * CMS contents are seeded in strict dependency order with transactions,");
  output.push(" * auto table verification, bcrypt security, and safe duplicate handling.");
  output.push(" */");
  output.push("");

  output.push("// 1. Admins Dataset");
  output.push("const ADMINS_DATA = " + JSON.stringify(admins, null, 2) + ";");
  output.push("");

  output.push("// 2. Navbar Links Dataset");
  output.push("const NAVBAR_LINKS_DATA = " + JSON.stringify(navbar_links, null, 2) + ";");
  output.push("");

  output.push("// 3. Destination CTAs Dataset");
  output.push("const DESTINATION_CTAS_DATA = " + JSON.stringify(destination_ctas, null, 2) + ";");
  output.push("");

  output.push("// 4. Destination Mores Dataset");
  output.push("const DESTINATION_MORES_DATA = " + JSON.stringify(destination_mores, null, 2) + ";");
  output.push("");

  output.push("// 5. Destination Places Dataset");
  output.push("const DESTINATION_PLACES_DATA = " + JSON.stringify(destination_places, null, 2) + ";");
  output.push("");

  output.push("// 6. Destination Preparations Dataset");
  output.push("const DESTINATION_PREPARATIONS_DATA = " + JSON.stringify(destination_preparations, null, 2) + ";");
  output.push("");

  output.push("// 7. Destination Questions Dataset");
  output.push("const DESTINATION_QUESTIONS_DATA = " + JSON.stringify(destination_questions, null, 2) + ";");
  output.push("");

  output.push("// 8. Destination Themes Dataset");
  output.push("const DESTINATION_THEMES_DATA = " + JSON.stringify(destination_themes, null, 2) + ";");
  output.push("");

  output.push("// 9. Destination Whys Dataset");
  output.push("const DESTINATION_WHYS_DATA = " + JSON.stringify(destination_whys, null, 2) + ";");
  output.push("");

  output.push("// 10. Complete Settings (CMS Content for all pages & modules)");
  output.push("const SETTINGS_DATA = " + JSON.stringify(settings, null, 2) + ";");
  output.push("");

  output.push(`
// ==========================================
// TABLE DEFINITION & VERIFICATION
// ==========================================
async function ensureTables(conn) {
  console.log('Ensuring all 10 tables exist...');

  await conn.query(\`
    CREATE TABLE IF NOT EXISTS \\\`admins\\\` (
      \\\`id\\\` int NOT NULL AUTO_INCREMENT,
      \\\`name\\\` varchar(100) NOT NULL,
      \\\`email\\\` varchar(255) NOT NULL,
      \\\`password\\\` varchar(255) NOT NULL,
      \\\`role\\\` varchar(50) DEFAULT 'admin',
      \\\`status\\\` varchar(20) DEFAULT 'active',
      \\\`created_at\\\` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
      \\\`updated_at\\\` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      PRIMARY KEY (\\\`id\\\`),
      UNIQUE KEY \\\`email\\\` (\\\`email\\\`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
  \`);

  await conn.query(\`
    CREATE TABLE IF NOT EXISTS \\\`destination_ctas\\\` (
      \\\`id\\\` int NOT NULL AUTO_INCREMENT,
      \\\`region\\\` varchar(255) NOT NULL,
      \\\`eyebrow\\\` varchar(255) DEFAULT NULL,
      \\\`title\\\` varchar(255) DEFAULT NULL,
      \\\`description\\\` text,
      \\\`button_text\\\` varchar(255) DEFAULT NULL,
      \\\`button_url\\\` varchar(255) DEFAULT NULL,
      \\\`created_at\\\` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
      \\\`updated_at\\\` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      PRIMARY KEY (\\\`id\\\`),
      UNIQUE KEY \\\`region_unique\\\` (\\\`region\\\`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
  \`);

  await conn.query(\`
    CREATE TABLE IF NOT EXISTS \\\`destination_mores\\\` (
      \\\`id\\\` int NOT NULL AUTO_INCREMENT,
      \\\`region\\\` varchar(255) NOT NULL,
      \\\`eyebrow\\\` varchar(255) DEFAULT NULL,
      \\\`title\\\` varchar(255) DEFAULT NULL,
      \\\`nav1_text\\\` varchar(255) DEFAULT NULL,
      \\\`nav1_url\\\` varchar(255) DEFAULT NULL,
      \\\`nav2_text\\\` varchar(255) DEFAULT NULL,
      \\\`nav2_url\\\` varchar(255) DEFAULT NULL,
      \\\`nav3_text\\\` varchar(255) DEFAULT NULL,
      \\\`nav3_url\\\` varchar(255) DEFAULT NULL,
      \\\`description\\\` text,
      \\\`source1_text\\\` varchar(255) DEFAULT NULL,
      \\\`source1_url\\\` varchar(255) DEFAULT NULL,
      \\\`source2_text\\\` varchar(255) DEFAULT NULL,
      \\\`source2_url\\\` varchar(255) DEFAULT NULL,
      \\\`source3_text\\\` varchar(255) DEFAULT NULL,
      \\\`source3_url\\\` varchar(255) DEFAULT NULL,
      \\\`source4_text\\\` varchar(255) DEFAULT NULL,
      \\\`source4_url\\\` varchar(255) DEFAULT NULL,
      \\\`source5_text\\\` varchar(255) DEFAULT NULL,
      \\\`source5_url\\\` varchar(255) DEFAULT NULL,
      \\\`created_at\\\` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
      \\\`updated_at\\\` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      PRIMARY KEY (\\\`id\\\`),
      UNIQUE KEY \\\`region_unique\\\` (\\\`region\\\`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
  \`);

  await conn.query(\`
    CREATE TABLE IF NOT EXISTS \\\`destination_places\\\` (
      \\\`id\\\` int NOT NULL AUTO_INCREMENT,
      \\\`region\\\` varchar(255) NOT NULL,
      \\\`place_number\\\` varchar(50) NOT NULL,
      \\\`place_name\\\` varchar(255) NOT NULL,
      \\\`description1\\\` text,
      \\\`description2\\\` text,
      \\\`link_text\\\` varchar(255) DEFAULT NULL,
      \\\`link_url\\\` varchar(255) DEFAULT NULL,
      \\\`created_at\\\` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
      \\\`updated_at\\\` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      PRIMARY KEY (\\\`id\\\`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
  \`);

  await conn.query(\`
    CREATE TABLE IF NOT EXISTS \\\`destination_preparations\\\` (
      \\\`id\\\` int NOT NULL AUTO_INCREMENT,
      \\\`region\\\` varchar(255) NOT NULL,
      \\\`eyebrow\\\` varchar(255) DEFAULT NULL,
      \\\`title\\\` varchar(255) DEFAULT NULL,
      \\\`art1_title\\\` varchar(255) DEFAULT NULL,
      \\\`art1_desc1\\\` text,
      \\\`art1_desc2\\\` text,
      \\\`art1_link_text\\\` varchar(255) DEFAULT NULL,
      \\\`art1_link_url\\\` varchar(255) DEFAULT NULL,
      \\\`art2_title\\\` varchar(255) DEFAULT NULL,
      \\\`art2_desc1\\\` text,
      \\\`art2_desc2\\\` text,
      \\\`art2_link_text\\\` varchar(255) DEFAULT NULL,
      \\\`art2_link_url\\\` varchar(255) DEFAULT NULL,
      \\\`created_at\\\` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
      \\\`updated_at\\\` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      PRIMARY KEY (\\\`id\\\`),
      UNIQUE KEY \\\`region_unique\\\` (\\\`region\\\`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
  \`);

  await conn.query(\`
    CREATE TABLE IF NOT EXISTS \\\`destination_questions\\\` (
      \\\`id\\\` int NOT NULL AUTO_INCREMENT,
      \\\`region\\\` varchar(255) NOT NULL,
      \\\`eyebrow\\\` varchar(255) DEFAULT NULL,
      \\\`title\\\` varchar(255) DEFAULT NULL,
      \\\`q1_title\\\` varchar(255) DEFAULT NULL,
      \\\`q1_desc\\\` text,
      \\\`q2_title\\\` varchar(255) DEFAULT NULL,
      \\\`q2_desc\\\` text,
      \\\`created_at\\\` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
      \\\`updated_at\\\` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      PRIMARY KEY (\\\`id\\\`),
      UNIQUE KEY \\\`region_unique\\\` (\\\`region\\\`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
  \`);

  await conn.query(\`
    CREATE TABLE IF NOT EXISTS \\\`destination_themes\\\` (
      \\\`id\\\` int NOT NULL AUTO_INCREMENT,
      \\\`region\\\` varchar(255) NOT NULL,
      \\\`theme_id\\\` varchar(50) NOT NULL,
      \\\`eyebrow\\\` varchar(255) DEFAULT NULL,
      \\\`title\\\` varchar(255) DEFAULT NULL,
      \\\`desc1\\\` text,
      \\\`desc2\\\` text,
      \\\`link_text\\\` varchar(255) DEFAULT NULL,
      \\\`link_url\\\` varchar(255) DEFAULT NULL,
      \\\`created_at\\\` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
      \\\`updated_at\\\` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      PRIMARY KEY (\\\`id\\\`),
      UNIQUE KEY \\\`region_theme\\\` (\\\`region\\\`,\\\`theme_id\\\`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
  \`);

  await conn.query(\`
    CREATE TABLE IF NOT EXISTS \\\`destination_whys\\\` (
      \\\`id\\\` int NOT NULL AUTO_INCREMENT,
      \\\`region\\\` varchar(255) NOT NULL,
      \\\`eyebrow\\\` varchar(255) DEFAULT NULL,
      \\\`title_start\\\` varchar(255) DEFAULT NULL,
      \\\`title_em\\\` varchar(255) DEFAULT NULL,
      \\\`link_text\\\` varchar(255) DEFAULT NULL,
      \\\`link_url\\\` varchar(255) DEFAULT NULL,
      \\\`box1_title\\\` varchar(255) DEFAULT NULL,
      \\\`box1_desc\\\` text,
      \\\`box2_title\\\` varchar(255) DEFAULT NULL,
      \\\`box2_desc\\\` text,
      \\\`box3_title\\\` varchar(255) DEFAULT NULL,
      \\\`box3_desc\\\` text,
      \\\`box4_title\\\` varchar(255) DEFAULT NULL,
      \\\`box4_desc\\\` text,
      \\\`box1_img\\\` varchar(255) DEFAULT NULL,
      \\\`box2_img\\\` varchar(255) DEFAULT NULL,
      \\\`box3_img\\\` varchar(255) DEFAULT NULL,
      \\\`box4_img\\\` varchar(255) DEFAULT NULL,
      \\\`created_at\\\` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
      \\\`updated_at\\\` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      PRIMARY KEY (\\\`id\\\`),
      UNIQUE KEY \\\`region_unique\\\` (\\\`region\\\`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
  \`);

  await conn.query(\`
    CREATE TABLE IF NOT EXISTS \\\`navbar_links\\\` (
      \\\`id\\\` int NOT NULL AUTO_INCREMENT,
      \\\`label\\\` varchar(100) NOT NULL,
      \\\`url\\\` varchar(255) NOT NULL,
      \\\`position\\\` varchar(20) DEFAULT 'left',
      \\\`is_button\\\` tinyint(1) DEFAULT '0',
      \\\`order_index\\\` int DEFAULT '0',
      \\\`status\\\` varchar(20) DEFAULT 'active',
      \\\`category\\\` varchar(100) DEFAULT NULL,
      \\\`created_at\\\` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
      \\\`updated_at\\\` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      PRIMARY KEY (\\\`id\\\`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
  \`);

  await conn.query(\`
    CREATE TABLE IF NOT EXISTS \\\`settings\\\` (
      \\\`id\\\` int NOT NULL AUTO_INCREMENT,
      \\\`setting_key\\\` varchar(100) NOT NULL,
      \\\`setting_value\\\` text NOT NULL,
      \\\`created_at\\\` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
      \\\`updated_at\\\` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      PRIMARY KEY (\\\`id\\\`),
      UNIQUE KEY \\\`setting_key\\\` (\\\`setting_key\\\`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
  \`);

  console.log('All 10 tables verified successfully.');
}

// ==========================================
// SEED EXECUTION LOGIC
// ==========================================
export async function seedAll() {
  const conn = await pool.getConnection();
  try {
    console.log('--- Starting Complete Master Seeder Execution ---');
    await conn.beginTransaction();

    await ensureTables(conn);

    // 1. Admins
    console.log('Seeding Admins...');
    for (const admin of ADMINS_DATA) {
      const passwordHash = admin.password.startsWith('$2')
        ? admin.password
        : await bcrypt.hash(admin.password, 10);

      await conn.query(\`
        INSERT INTO admins (id, name, email, password, role, status)
        VALUES (?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          name = VALUES(name),
          password = VALUES(password),
          role = VALUES(role),
          status = VALUES(status)
      \`, [admin.id, admin.name, admin.email, passwordHash, admin.role || 'admin', admin.status || 'active']);
    }

    // 2. Navbar Links
    console.log('Seeding Navbar Links...');
    for (const link of NAVBAR_LINKS_DATA) {
      await conn.query(\`
        INSERT INTO navbar_links (id, label, url, position, is_button, order_index, status, category)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          label = VALUES(label),
          url = VALUES(url),
          position = VALUES(position),
          is_button = VALUES(is_button),
          order_index = VALUES(order_index),
          status = VALUES(status),
          category = VALUES(category)
      \`, [
        link.id,
        link.label,
        link.url,
        link.position || 'left',
        link.is_button ? 1 : 0,
        link.order_index || 0,
        link.status || 'active',
        link.category || null
      ]);
    }

    // 3. Destination CTAs
    console.log('Seeding Destination CTAs...');
    for (const item of DESTINATION_CTAS_DATA) {
      await conn.query(\`
        INSERT INTO destination_ctas (id, region, eyebrow, title, description, button_text, button_url)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          region = VALUES(region),
          eyebrow = VALUES(eyebrow),
          title = VALUES(title),
          description = VALUES(description),
          button_text = VALUES(button_text),
          button_url = VALUES(button_url)
      \`, [item.id, item.region, item.eyebrow, item.title, item.description, item.button_text, item.button_url]);
    }

    // 4. Destination Mores
    console.log('Seeding Destination Mores...');
    for (const item of DESTINATION_MORES_DATA) {
      await conn.query(\`
        INSERT INTO destination_mores (
          id, region, eyebrow, title,
          nav1_text, nav1_url, nav2_text, nav2_url, nav3_text, nav3_url,
          description,
          source1_text, source1_url, source2_text, source2_url,
          source3_text, source3_url, source4_text, source4_url, source5_text, source5_url
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          region = VALUES(region),
          eyebrow = VALUES(eyebrow),
          title = VALUES(title),
          nav1_text = VALUES(nav1_text),
          nav1_url = VALUES(nav1_url),
          nav2_text = VALUES(nav2_text),
          nav2_url = VALUES(nav2_url),
          nav3_text = VALUES(nav3_text),
          nav3_url = VALUES(nav3_url),
          description = VALUES(description),
          source1_text = VALUES(source1_text),
          source1_url = VALUES(source1_url),
          source2_text = VALUES(source2_text),
          source2_url = VALUES(source2_url),
          source3_text = VALUES(source3_text),
          source3_url = VALUES(source3_url),
          source4_text = VALUES(source4_text),
          source4_url = VALUES(source4_url),
          source5_text = VALUES(source5_text),
          source5_url = VALUES(source5_url)
      \`, [
        item.id, item.region, item.eyebrow, item.title,
        item.nav1_text, item.nav1_url, item.nav2_text, item.nav2_url, item.nav3_text, item.nav3_url,
        item.description,
        item.source1_text, item.source1_url, item.source2_text, item.source2_url,
        item.source3_text, item.source3_url, item.source4_text, item.source4_url, item.source5_text, item.source5_url
      ]);
    }

    // 5. Destination Places
    console.log('Seeding Destination Places...');
    for (const item of DESTINATION_PLACES_DATA) {
      await conn.query(\`
        INSERT INTO destination_places (id, region, place_number, place_name, description1, description2, link_text, link_url)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          region = VALUES(region),
          place_number = VALUES(place_number),
          place_name = VALUES(place_name),
          description1 = VALUES(description1),
          description2 = VALUES(description2),
          link_text = VALUES(link_text),
          link_url = VALUES(link_url)
      \`, [item.id, item.region, item.place_number, item.place_name, item.description1, item.description2, item.link_text, item.link_url]);
    }

    // 6. Destination Preparations
    console.log('Seeding Destination Preparations...');
    for (const item of DESTINATION_PREPARATIONS_DATA) {
      await conn.query(\`
        INSERT INTO destination_preparations (
          id, region, eyebrow, title,
          art1_title, art1_desc1, art1_desc2, art1_link_text, art1_link_url,
          art2_title, art2_desc1, art2_desc2, art2_link_text, art2_link_url
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          region = VALUES(region),
          eyebrow = VALUES(eyebrow),
          title = VALUES(title),
          art1_title = VALUES(art1_title),
          art1_desc1 = VALUES(art1_desc1),
          art1_desc2 = VALUES(art1_desc2),
          art1_link_text = VALUES(art1_link_text),
          art1_link_url = VALUES(art1_link_url),
          art2_title = VALUES(art2_title),
          art2_desc1 = VALUES(art2_desc1),
          art2_desc2 = VALUES(art2_desc2),
          art2_link_text = VALUES(art2_link_text),
          art2_link_url = VALUES(art2_link_url)
      \`, [
        item.id, item.region, item.eyebrow, item.title,
        item.art1_title, item.art1_desc1, item.art1_desc2, item.art1_link_text, item.art1_link_url,
        item.art2_title, item.art2_desc1, item.art2_desc2, item.art2_link_text, item.art2_link_url
      ]);
    }

    // 7. Destination Questions
    console.log('Seeding Destination Questions...');
    for (const item of DESTINATION_QUESTIONS_DATA) {
      await conn.query(\`
        INSERT INTO destination_questions (id, region, eyebrow, title, q1_title, q1_desc, q2_title, q2_desc)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          region = VALUES(region),
          eyebrow = VALUES(eyebrow),
          title = VALUES(title),
          q1_title = VALUES(q1_title),
          q1_desc = VALUES(q1_desc),
          q2_title = VALUES(q2_title),
          q2_desc = VALUES(q2_desc)
      \`, [item.id, item.region, item.eyebrow, item.title, item.q1_title, item.q1_desc, item.q2_title, item.q2_desc]);
    }

    // 8. Destination Themes
    console.log('Seeding Destination Themes...');
    for (const item of DESTINATION_THEMES_DATA) {
      await conn.query(\`
        INSERT INTO destination_themes (id, region, theme_id, eyebrow, title, desc1, desc2, link_text, link_url)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          region = VALUES(region),
          theme_id = VALUES(theme_id),
          eyebrow = VALUES(eyebrow),
          title = VALUES(title),
          desc1 = VALUES(desc1),
          desc2 = VALUES(desc2),
          link_text = VALUES(link_text),
          link_url = VALUES(link_url)
      \`, [item.id, item.region, item.theme_id, item.eyebrow, item.title, item.desc1, item.desc2, item.link_text, item.link_url]);
    }

    // 9. Destination Whys
    console.log('Seeding Destination Whys...');
    for (const item of DESTINATION_WHYS_DATA) {
      await conn.query(\`
        INSERT INTO destination_whys (
          id, region, eyebrow, title_start, title_em, link_text, link_url,
          box1_title, box1_desc, box1_img,
          box2_title, box2_desc, box2_img,
          box3_title, box3_desc, box3_img,
          box4_title, box4_desc, box4_img
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          region = VALUES(region),
          eyebrow = VALUES(eyebrow),
          title_start = VALUES(title_start),
          title_em = VALUES(title_em),
          link_text = VALUES(link_text),
          link_url = VALUES(link_url),
          box1_title = VALUES(box1_title),
          box1_desc = VALUES(box1_desc),
          box1_img = VALUES(box1_img),
          box2_title = VALUES(box2_title),
          box2_desc = VALUES(box2_desc),
          box2_img = VALUES(box2_img),
          box3_title = VALUES(box3_title),
          box3_desc = VALUES(box3_desc),
          box3_img = VALUES(box3_img),
          box4_title = VALUES(box4_title),
          box4_desc = VALUES(box4_desc),
          box4_img = VALUES(box4_img)
      \`, [
        item.id, item.region, item.eyebrow, item.title_start, item.title_em, item.link_text, item.link_url,
        item.box1_title, item.box1_desc, item.box1_img || null,
        item.box2_title, item.box2_desc, item.box2_img || null,
        item.box3_title, item.box3_desc, item.box3_img || null,
        item.box4_title, item.box4_desc, item.box4_img || null
      ]);
    }

    // 10. Settings (all 500+ records)
    console.log('Seeding Settings (' + SETTINGS_DATA.length + ' records)...');
    for (const setting of SETTINGS_DATA) {
      await conn.query(\`
        INSERT INTO settings (id, setting_key, setting_value)
        VALUES (?, ?, ?)
        ON DUPLICATE KEY UPDATE
          setting_value = VALUES(setting_value)
      \`, [setting.id, setting.setting_key, setting.setting_value]);
    }

    await conn.commit();
    console.log('✓ Master Seeder finished successfully: all 10 tables fully populated/updated.');
  } catch (error) {
    await conn.rollback();
    console.error('✗ Seeder execution failed:', error);
    process.exit(1);
  } finally {
    conn.release();
    process.exit(0);
  }
}

seedAll();
`);

  fs.writeFileSync('seeder.mjs', output.join('\n'), 'utf8');
  console.log('Master seeder written successfully to seeder.mjs');
  process.exit(0);
}

buildSeeder();

