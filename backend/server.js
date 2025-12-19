// server.js
import express from 'express'
import mysql from 'mysql2/promise'
import cors from 'cors'
import bcrypt from 'bcrypt'
import multer from 'multer'
import path from 'path'
import { fileURLToPath } from 'url'

const app = express()

// Necesario para rutas absolutas
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Configuración de subida de archivos
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/')
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname))
  },
})

const upload = multer({ storage })

// Servir imágenes subidas
app.use('/uploads', express.static('uploads'))

// CORS para frontend en Docker
app.use(
  cors({
    origin: ['http://localhost:9000'],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type'],
  })
)

app.use(express.json())

// ============================
//  SERVIR EL FRONTEND
// ============================
app.use(express.static(path.join(__dirname, 'public'))) // <<<<<< AGREGADO
// ============================

// 🔌 Config MySQL especial para Docker
const dbConfig = {
  host: 'mysql',
  user: 'root',
  password: 'root',
  database: 'cine_db',
}

let db

async function initDB() {
  try {
    db = await mysql.createPool(dbConfig)
    console.log('✅ Conectado a MySQL (Docker)')
  } catch (error) {
    console.error('❌ Error al conectar a MySQL:', error)
    process.exit(1)
  }
}

initDB()

// REGISTRO
app.post('/register', async (req, res) => {
  const { nombre, email, password } = req.body
  if (!nombre || !email || !password) return res.json({ success: false, message: 'Faltan datos' })

  try {
    const hashedPassword = await bcrypt.hash(password, 10)
    await db.execute('INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, ?)', [
      nombre,
      email,
      hashedPassword,
      'usuario',
    ])
    res.json({ success: true, message: 'Usuario registrado correctamente' })
  } catch (error) {
    console.error('❌ Error en /register:', error)
    res.status(500).json({ success: false, message: 'Error al registrar usuario' })
  }
})

// LOGIN
app.post('/login', async (req, res) => {
  const { email, password } = req.body
  if (!email || !password) return res.json({ success: false, message: 'Faltan datos' })

  try {
    const [rows] = await db.execute('SELECT * FROM usuarios WHERE email = ?', [email])
    if (rows.length === 0) return res.json({ success: false, message: 'Usuario no encontrado' })

    const match = await bcrypt.compare(password, rows[0].password)
    if (!match) return res.json({ success: false, message: 'Contraseña incorrecta' })

    res.json({ success: true, rol: rows[0].rol })
  } catch (error) {
    console.error('❌ Error en /login:', error)
    res.status(500).json({ success: false, message: 'Error en el servidor' })
  }
})

// CRUD Películas
app.get('/peliculas', async (req, res) => {
  const [rows] = await db.execute('SELECT * FROM peliculas ORDER BY id DESC')

  res.json(
    rows.map((r) => ({
      ...r,
      dias: r.dias ? r.dias.split(',') : [],
      horarios: r.horarios ? r.horarios.split(',') : [],
      imagen: r.imagen,
    }))
  )
})

app.post('/peliculas', upload.single('imagen'), async (req, res) => {
  try {
    const { titulo, genero, anio, duracion, calificacion } = req.body

    const dias = req.body.dias ? JSON.parse(req.body.dias) : []
    const horarios = req.body.horarios ? JSON.parse(req.body.horarios) : []

    const imagen = req.file ? req.file.filename : null

    await db.execute(
      `INSERT INTO peliculas (titulo, genero, anio, duracion, calificacion, dias, horarios, imagen)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        titulo,
        genero,
        anio,
        duracion || null,
        calificacion || null,
        dias.join(','),
        horarios.join(','),
        imagen,
      ]
    )

    res.json({ success: true })
  } catch (err) {
    console.error('❌ Error en POST /peliculas:', err)
    res.status(500).json({ success: false, error: err.message })
  }
})

app.delete('/peliculas/:id', async (req, res) => {
  const { id } = req.params
  try {
    await db.execute('DELETE FROM peliculas WHERE id = ?', [id])
    res.json({ success: true, message: 'Película eliminada' })
  } catch (error) {
    console.error('❌ Error en DELETE /peliculas:', error)
    res.status(500).json({ success: false, message: 'Error al eliminar película' })
  }
})

app.put('/peliculas/:id', upload.single('imagen'), async (req, res) => {
  const { id } = req.params
  const { titulo, genero, anio, duracion, calificacion, imagenActual } = req.body

  const dias = req.body.dias ? JSON.parse(req.body.dias) : []
  const horarios = req.body.horarios ? JSON.parse(req.body.horarios) : []

  let nuevaImagen = imagenActual

  if (req.file) nuevaImagen = req.file.filename

  try {
    await db.execute(
      `UPDATE peliculas SET
        titulo = ?, genero = ?, anio = ?, duracion = ?, calificacion = ?,
        dias = ?, horarios = ?, imagen = ? WHERE id = ?`,
      [
        titulo,
        genero,
        anio,
        duracion || null,
        calificacion || null,
        dias.join(','),
        horarios.join(','),
        nuevaImagen,
        id,
      ]
    )

    res.json({ success: true })
  } catch (err) {
    console.error('❌ Error en PUT /peliculas/:id:', err)
    res.status(500).json({ success: false })
  }
})

// ============================
//  FRONTEND CATCH-ALL (SPA)
// ============================
//app.get(/.*/, (req, res) => {
//  res.sendFile(path.join(__dirname, 'public', 'index.html'))
//})
// ============================

const PORT = 3001
app.listen(PORT, () => console.log(`✅ Backend en http://localhost:${PORT}`))
