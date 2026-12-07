const Nightmare = require('nightmare')
const nightmare = Nightmare({ show: true })

nightmare
  .goto('http://www.discord.com/login')
  .wait(1000)
  .type(`input[name="email"]`,'legion.drone.1@gmail.com')
  .type(`input[name="password"]`,'Chesterthed0g')
  .click(`button[type="submit"]`)
  .wait(7000)
  .goto("http://www.discord.com/channels/686677399097835579/721491122878152737")
  .then(()=>{
      console.log('done')
  })