const express = require('express');
const app = express();
const port = 3000;

app.set('query parser', 'extended');

app.get('/', (req,res) => {
  const redirectUri = req.query.redirect_uri;
  console.log(req.query);

  if(!redirectUri) {
    return res.send('redirect_uri is required');
  }

  if (redirectUri !== "https://example.com") {
    return res.send('Invalid redirect_uri')
  }

  return res.send(`
    <script>
      location = new URLSearchParams(window.location.search).get('redirect_uri');
       
    </script>
`)
})

app.listen(port, () => {
  console.log(`LAB 0 LISTENING ON PORT ${port}`)
})
