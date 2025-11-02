const interns =[ 
    {name: "Emeka", scores:[10, 8, 5, 6, 2]},
    {name: "Chinonso", scores:[ 7, 5, 8, 9, 4]},
    {name:"Confidence", scores:[10, 8, 5, 4, 3]},
    {name:"Miracle", scores:[8, 6, 2, 4, 9]},
    {name:"Favour", scores:[10, 5, 8, 9, 5]},
    ];

    function calculateAverageScores(scores){
        const totalScores = scores.reduce((sum, scores) => sum + scores);
        return totalScores/scores.length;
    }

    
    interns.forEach(genie => {
        const average= calculateAverageScores(genie.scores);
        console.log(`${genie.name} - Average Score: ${average}`);

    })

