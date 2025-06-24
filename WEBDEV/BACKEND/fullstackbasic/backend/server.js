import express from 'express';

const app = express();

app.use(express.static('dist'))


// app.get('/',(req ,res)=>{
//     res.send('Server is ready')
// });

// get a list of 5 jokes

app.get('/api/jokes', (req, res) => {
  const jokes = [
    {
      id: 1,
      title: 'A joke',
      content: 'This is a joke'
    },
    {
      id: 2,
      title: 'Another joke',
      content: 'This is another joke'
    },
    {
      id: 3,
      title: 'Dad joke',
      content: 'Why did the scarecrow win an award? Because he was outstanding in his field!'
    },
    {
      id: 4,
      title: 'Tech joke',
      content: 'Why do programmers prefer dark mode? Because light attracts bugs!'
    },
    {
      id: 5,
      title: 'Math joke',
      content: 'Why was the math book sad? Because it had too many problems.'
    }
  ];

  res.json(jokes);
});



const port = process.env.PORT || 3000;

app.listen(port, () =>{
    console.log(`Server at http://localhost:${port}`);
    
})