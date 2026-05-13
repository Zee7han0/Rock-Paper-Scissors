    document.querySelector('.js-rock-button')
      .addEventListener('click', () => {
        playGame('Rock');
      })
    
    document.querySelector('.js-paper-button')
      .addEventListener('click', () => {
        playGame('Paper');
      })

    document.querySelector('.js-scissors-button')
      .addEventListener('click', () => {
        playGame('Scissors');
      })

    document.querySelector('.reset-score')
      .addEventListener('click', () => {
        score.Wins=0;
        score.Loses=0;
        score.Ties=0;
        localStorage.removeItem('score');
        updateScoreElement();
      })

    document.querySelector('.auto-play')
      .addEventListener('click', () => {
        autoPlay();
      })

    document.body.addEventListener('keydown', (event) => {
        if (event.key === 'r' || event.key === 'R') {
          playGame('Rock');
        }
        else if (event.key === 'p' || event.key === 'P') {
          playGame('Paper');
        }
        else if (event.key === 's' || event.key === 'S') {
          playGame('Scissors')
        }
      })
    
    let score= JSON.parse(localStorage.getItem('score')) || {
      Wins: 0,
      Loses: 0,
      Ties: 0
    }


    function playGame(playerMove) {

      const computerMove = randomMove();
      // computerMove === 'Rock' && playerMove === 'Rock' ? result ='Tie':(
      //   computerMove === 'Rock' && playerMove === 'Paper' ? result ='You Win':(
      //     computerMove === 'Rock' && playerMove === 'Scissors' ? result ='You Lose':(
      //       computerMove === 'Paper' && playerMove === 'Rock' ? result ='You Lose':(
      //         computerMove === 'Paper' && playerMove === 'Paper' ? result ='Tie':(
      //           computerMove === 'Paper' && playerMove === 'Scissors' ? result ='You Win':(
      //             computerMove === 'Scissors' && playerMove === 'Rock' ? result ='You Win':(
      //               computerMove === 'Scissors' && playerMove === 'Paper' ? result ='You Lose': result='Tie'
      //             )
      //           )
      //         )
      //       )
      //     )
      //   )
      // )

      let result ='';
      if (computerMove===playerMove) {
        result = 'Tie'
      }
      else if (
        computerMove === 'Rock' && playerMove === 'Paper' ||
        computerMove === 'Paper' && playerMove === 'Scissors' ||
        computerMove === 'Scissors' && playerMove === 'Rock'
      ) {
        result = 'You Win'
      }
      else if (
        computerMove === 'Rock' && playerMove === 'Scissors' ||
        computerMove === 'Paper' && playerMove === 'Rock' ||
        computerMove === 'Scissors' && playerMove === 'Paper'
      ) {
        result = 'You Lose'
      }


      if (result==='You Win') {
        score.Wins ++
      }
      else if(result==='You Lose'){
        score.Loses ++
      }
      else {
        score.Ties ++
      }

      localStorage.setItem('score' , JSON.stringify(score));


      document.getElementById('result').innerHTML = `You picked <img class="all-images" src="${playerMove}-emoji.png"> Computer picked <img class="all-images" src="${computerMove}-emoji.png">${result}`;
      document.getElementById('score').innerHTML =`Wins: ${score.Wins} Loses: ${score.Loses} Ties: ${score.Ties}`;
    }

    function updateScoreElement() {
      document.getElementById('score').innerHTML = `Wins: ${score.Wins} Loses: ${score.Loses} Ties: ${score.Ties}`;
    }

  
    function randomMove() {
    const random = Math.random();
    let move ='';

      random >= 0 && random <1/3 ? move= 'Rock':(
        random >= 1/3 && random <2/3 ? move= 'Paper':(
          random >= 2/3 && random <=1 ? move= 'Scissors' :null
        )
      )
      return move;
    }

    updateScoreElement();

    let decision = false;
    let intervalID;

    function autoPlay() {
    
    if (!decision) {
      intervalID = setInterval (function isPlaying() {
      playGame(randomMove());
      },1000)
    document.querySelector('.auto-play').innerHTML = 'Stop Play';
    decision = true;
    }

    else {
    clearInterval(intervalID);
    decision = false;

    document.querySelector('.auto-play').innerHTML = 'Auto Play';
  }
}