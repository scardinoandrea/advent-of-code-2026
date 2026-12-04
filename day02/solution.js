const fs = require('fs');
const path = require('path');

// Switch between 'sample.txt' and 'input.txt'
const rawInput = fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf-8').trim();
const lines = rawInput.split('');

const stepsOrder = ["r", "o","y","g","b","v","r","o","y","g","b","v"]

function rearrangePathLongerDistance(path){
    

    let newPath = [...path];

    let currentStep = "r";
    let nextStep = newPath[0];

   

    for(let [position, step] of newPath.entries()){
        const nextPosition= position +1;

        let data = {current: currentStep, next: nextStep, distance: sumSteps(currentStep, nextStep)};

        for (let i = position; i < newPath.length; i++) {
           const stepsSum = sumSteps(currentStep, newPath[i])

           if(stepsSum > data.distance){
            
            data.next= newPath[i]
            data.distance = stepsSum;
            [newPath[position], newPath[i]] = [newPath[i], newPath[position]]
           }

        }
        
        currentStep=newPath[position]
        nextStep=newPath[nextPosition]

    }



    return newPath;
}

function sumSteps(currentStep, nextStep){

    if(currentStep === undefined || nextStep === undefined){
        return 0;
    }

    if(currentStep === nextStep){
        return 6;
    }
   
    const start= stepsOrder.indexOf(currentStep)

    const end = stepsOrder.indexOf(nextStep, start)

    return end-start
}

function sumTotalSteps(path){
    let currentStep = "r";
    let nextStep = path[0];
    let totalSteps = 0;
        
    for(const [position, step] of path.entries()){
        totalSteps+=sumSteps(currentStep, nextStep)
        currentStep=step
        nextStep=path[position+1]
    }

    return totalSteps;
}

function solve(path) {
    // P1
    const originalTotalSteps= sumTotalSteps(path)

    //P2
    const newPath = rearrangePathLongerDistance(path)
    const arrangedTotalSteps = sumTotalSteps(newPath)

  return {'P1': originalTotalSteps, 'P2': arrangedTotalSteps};
}

console.log('Answer:', solve(lines));
