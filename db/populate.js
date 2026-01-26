const { Client } = require('pg');

const SQL = `
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  author VARCHAR ( 255 ),
  message VARCHAR ( 255 ),
  added TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO messages (author, message) 
VALUES
    ('Amando', 'Hi there!'),
    ('Charles', 'Hello World!'),
    ('John', 'My name is John.'),
    ('Jane', 'My name is Jane.');
`;

async function main() {
    console.log('Seeding...');
    const client = new Client({
        connectionString: `postgresql://${process.env.DB_USER}:${process.env.DB_PASS}@${process.env.DB_URI}/${process.env.DB_NAME}?sslmode=require&channel_binding=require`
    });

    await client.connect();
    await client.query(SQL);
    await client.end();
    console.log('Seeding completed.');
}

main();