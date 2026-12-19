var exec = require('child_process').exec

exec(
  'openssl req -x509 -nodes -newkey rsa:2048' +
  ' -keyout ./test/fixtures/server.key' +
  ' -out ./test/fixtures/server.crt' +
  ' -days 3650' +
  ' -subj "/C=US/ST=Illinois/L=Chicago/O=node-express-session/CN=express-session.local"',
  function (error) {
    if (error) {
      console.error(error)
      process.exit(1)
    }
  }
)
