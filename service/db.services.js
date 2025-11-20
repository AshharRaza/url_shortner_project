import {Pool} from 'pg'
const pool = new Pool({
    host: process.env.PGHOST,
    database: process.env.PGDATABASE,
    user: process.env.PGUSER,
    password:process.env.PGPASSWORD,
    port: 5432,
    ssl:{
        require:true
    }
})


export const StoreDataOnDatabase= async(data) => {
const client = await pool.connect()

    const {id,originalUrl,Code,click,create_at} = data
    console.log("Inserting:", id, originalUrl, Code, click, create_at);

    try {
        const query =  `
      INSERT INTO "urlShortner".urls
      (id, original_url, short_code, clicks, last_click, created_at)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *;
    `;
   const values = [id, originalUrl, Code, click, null, create_at];

    const data = await client.query(query, values);
    console.log(data)
    return data

    } catch (error) {
        res.status(400).json({messgae:"Field not entered"})
        
    }
    finally{
        client.release()
    }
}

export const GetAllUrls = async () => {
  const result = await pool.query(`
    SELECT * FROM "urlShortner".urls
    ORDER BY created_at DESC
  `);
  return result.rows;
};

export const DeleteUrlById = async (id) => {
    console.log(id)
  const query = `
    DELETE FROM "urlShortner".urls
    WHERE id = $1
    RETURNING *;
  `;

  const values = [id];

  const result = await pool.query(query, values);
  return result.rows[0];
};

export const UpdateClicks = async(shortCode) => {
const client = await pool.connect()
    
    try {
          const query = `
      UPDATE "urlShortner".urls
      SET clicks = clicks + 1,
          last_click = NOW()
      WHERE short_code = $1
      RETURNING *;
    `;

    const result = await client.query(query, [shortCode]);
    return result.rows[0];
    } catch (error) {
        console.log(error)
        
    }
}