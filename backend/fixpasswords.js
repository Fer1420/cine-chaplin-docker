import bcrypt from 'bcrypt'
import mysql from 'mysql2/promise'

const db = await mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'cine_db',
})

const saltRounds = 10
const hashed = await bcrypt.hash('1234', saltRounds)

await db.execute('UPDATE usuarios SET password = ? WHERE email = ?', [hashed, 'admin@cine.com'])
await db.execute('UPDATE usuarios SET password = ? WHERE email = ?', [hashed, 'user@cine.com'])

console.log('Contraseñas actualizadas con bcrypt ✅')
