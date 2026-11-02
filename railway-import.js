const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');

async function runInternalImport() {
    const backupPath = path.join(__dirname, 'berger_backup.sql');
    if (!fs.existsSync(backupPath)) {
        console.error('❌ berger_backup.sql not found!');
        process.exit(1);
    }

    console.log('📖 Reading berger_backup.sql...');
    const content = fs.readFileSync(backupPath, 'utf8');
    const statements = content
        .split(/;\s*$/m)
        .map(s => s.trim())
        .filter(s => s.length > 0 && !s.startsWith('--') && !s.startsWith('/*') && !s.startsWith('/*!'));

    console.log(`📦 Found ${statements.length} SQL statements. Connecting via internal Railway network...`);

    // Use internal Railway address which has no proxy packet limits or timeouts
    const connection = await mysql.createConnection({
        host: 'mysql.railway.internal',
        port: 3306,
        user: 'root',
        password: 'ubeACtlPWQEhzJKXxgNpWSCuyZBBNLcH',
        database: 'railway',
        multipleStatements: true
    });

    console.log('🚀 Executing database import internally...');
    for (let i = 0; i < statements.length; i++) {
        try {
            await connection.query(statements[i]);
        } catch (err) {
            if (!err.message.includes('already exists')) {
                console.warn(`⚠️ Warning at statement ${i + 1}:`, err.message);
            }
        }
    }

    await connection.end();
    console.log('🎉 Database imported and synchronized successfully via internal network!');
}

runInternalImport().catch(err => {
    console.error('❌ Import failed:', err);
});