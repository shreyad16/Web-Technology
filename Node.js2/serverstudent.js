const http = require('http');
const url = require('url');
const fs = require('fs');

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    const query = parsedUrl.query;

    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });

    if (pathname === '/') {
        res.end(`
            <h2>Student Attendance System</h2>
            <p><a href="/add?usn=01&name=Rahul&status=Present">Add Rahul's Attendance</a></p>
            <p><a href="/view">View All Records</a></p>
            <p><a href="/search?usn=01">Search USN 01</a></p>
        `);
    }
    else if (pathname === '/add') {
        const usn = query.usn;
        const name = query.name;
        const status = query.status;

        if (!usn || !name || !status) {
            res.end('Please provide USN, name and status.');
            return;
        }

        const record = `USN: ${usn}, Name: ${name}, Status: ${status}\\n`;

        fs.appendFile('attendance.txt', record, (err) => {
            if (err) {
                res.end('Error saving attendance.');
            } else {
                res.end('Attendance added successfully!');
            }
        });
    }
    else if (pathname === '/view') {
        fs.readFile('attendance.txt', 'utf8', (err, data) => {
            if (err) {
                res.end('Error reading attendance file.');
            } else {
                res.end(`<h2>Attendance Records</h2><pre>${data || 'No records found.'}</pre>`);
            }
        });
    }
    else if (pathname === '/search') {
        const usn = query.usn;

        if (!usn) {
            res.end('Please provide a USN to search.');
            return;
        }

        fs.readFile('attendance.txt', 'utf8', (err, data) => {
            if (err) {
                res.end('Error reading attendance file.');
            } else {
                const records = data.split('\\n');
                const result = records.filter(record => record.includes(`USN: ${usn},`));
                res.end(`<h2>Search Result</h2><pre>${result.join('\\n') || 'Student not found.'}</pre>`);
            }
        });
    }
    else {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('404 - Page Not Found');
    }
});

server.listen(8080, () => {
    console.log('Server running at http://localhost:8080');
});
